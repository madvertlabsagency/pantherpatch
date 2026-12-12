import 'server-only';
import { env } from './env';
import { db } from './supabase';
import { ensurePdf, signedUrl, updateRow } from './service';
import type { QuoteRow } from './sync';

// Panther Patch's own Partner Desk gets a copy of every lead, with the same details the Madvert Labs CRM gets.
// Set PARTNER_DESK_URL and PARTNER_DESK_KEY in Vercel (server only; the key never reaches the page).
// Never throws: a failure is saved on the row and the cron retries it, like the CRM forward.
const LINK_SECONDS = 7 * 24 * 3600; // artwork and PDF links stay valid for a week

type Row = QuoteRow & { event_id?: string; partner_forwarded_at?: string | null };

export function partnerDeskOn(): boolean {
  return !!(env.partnerDeskUrl() && env.partnerDeskKey());
}

export async function forwardToPartnerDesk(row: Row): Promise<boolean> {
  if (row.partner_forwarded_at) return true;
  if (!partnerDeskOn()) return false;
  try {
    if (!row.pdf_path) await ensurePdf(row).catch((e) => console.error('pdf before Partner Desk forward failed', e));
    const files = [];
    for (const f of row.files) {
      const url = await signedUrl(f.path, LINK_SECONDS);
      if (url) files.push({ name: f.name, ext: f.ext, url });
    }
    const pdfUrl = row.pdf_path ? await signedUrl(row.pdf_path, LINK_SECONDS) : null;
    const res = await fetch(env.partnerDeskUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.partnerDeskKey()}` },
      body: JSON.stringify({
        source: 'Panther Patch quote funnel',
        lead: {
          eventId: row.event_id,
          quoteCode: row.verify_code,
          createdAt: row.created_at,
          firstName: row.first_name,
          lastName: row.last_name,
          business: row.business,
          email: row.email,
          phone: row.phone_e164,
          contactMethod: row.contact_method,
          patchType: row.patch_type,
          quantity: row.quantity,
          width: row.width,
          height: row.height,
          sizeUnsure: row.size_unsure,
          backing: row.backing,
          deadline: row.deadline,
          deadlineDate: row.deadline_date,
          notes: row.notes,
          noArtwork: row.no_artwork,
          leadScore: row.lead_score,
          leadGrade: row.lead_grade,
          tags: row.tags,
          tracking: row.tracking || {},
          whatsappVerifiedAt: row.whatsapp_verified_at,
          page: env.siteUrl(),
        },
        files,
        pdf: row.pdf_path && pdfUrl ? { name: row.pdf_path.split('/').pop() || 'quote.pdf', url: pdfUrl } : null,
      }),
    });
    if (!res.ok) {
      const text = (await res.text().catch(() => '')).slice(0, 200);
      throw new Error(`Partner Desk answered ${res.status}: ${text}`);
    }
    await updateRow(row.id, { partner_forwarded_at: new Date().toISOString(), partner_forward_error: null });
    return true;
  } catch (e) {
    const msg = (e instanceof Error ? e.message : String(e)).slice(0, 500);
    console.error('Partner Desk forward failed', msg);
    await updateRow(row.id, { partner_forward_error: msg }).catch(() => undefined);
    return false;
  }
}

// Leads from the last 7 days the Partner Desk does not have yet.
export async function partnerDeskPending(limit = 25): Promise<number> {
  if (!partnerDeskOn()) return 0;
  const since = new Date(Date.now() - 7 * 24 * 3600000).toISOString();
  const { data, error } = await db().from('quote_requests').select('*').is('partner_forwarded_at', null).gte('created_at', since).order('created_at').limit(limit);
  if (error) return 0; // columns not added yet: run the Partner Desk lines of supabase/schema.sql
  let sent = 0;
  for (const row of data || []) if (await forwardToPartnerDesk(row as Row)) sent++;
  return sent;
}
