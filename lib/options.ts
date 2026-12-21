import { withBase } from './base';
// Funnel choices shared by the client form, the server validator and the PDF.
// Copy rule: no em dashes or en dashes; use "to" for ranges.

// Patch types Panther Patch makes, as pantherpatch.com lists them. Photos are from pantherpatch.com.
export const PATCH_TYPES = [
  { key: 'emb', label: 'Embroidered', img: withBase('/assets/types/embroidered.webp'), desc: 'Raised thread, the classic patch.' },
  { key: 'wov', label: 'Woven', img: withBase('/assets/types/woven.webp'), desc: 'Fine detail and small lettering.' },
  { key: 'pvc', label: 'PVC', img: withBase('/assets/types/pvc.webp'), desc: 'Molded, waterproof, built for outdoors.' },
  { key: 'uvp', label: 'UV PVC', img: withBase('/assets/types/uv-pvc.webp'), desc: 'Full color detail on a rubber base.' },
  { key: 'che', label: 'Chenille', img: withBase('/assets/types/chenille.webp'), desc: 'Soft raised yarn, the varsity look.' },
  { key: 'sub', label: 'Printed', img: withBase('/assets/types/printed.webp'), desc: 'Sublimated, full color printed detail.' },
  { key: 'lea', label: 'Leather', img: withBase('/assets/types/leather.webp'), desc: 'Genuine or faux leather, debossed or laser engraved.' },
  { key: 'uns', label: 'Not sure', img: '', desc: '' },
] as const;

// Panther's minimum is 25 pieces per design, so there is no smaller bucket.
export const QUANTITIES = ['25 to 49', '50 to 99', '100 to 249', '250 to 499', '500 to 999', '1,000+', 'Not sure yet'] as const;

// The backings pantherpatch.com offers. Sew on is included; iron on and velcro cost a little more.
export const BACKINGS = [
  { label: 'Sew on', desc: 'Included' },
  { label: 'Iron on', desc: 'Heat applied' },
  { label: 'Velcro', desc: 'Hook and loop' },
  { label: 'Not sure', desc: 'We will recommend' },
] as const;

// PVC patches come only with sew on or velcro backing, so those are the only two choices for them.
export const NO_IRON_ON_TYPES: readonly string[] = ['PVC', 'UV PVC'];
export const PVC_BACKINGS: readonly string[] = ['Sew on', 'Velcro'];
export function backingsFor(patchType: string) {
  return NO_IRON_ON_TYPES.includes(patchType) ? BACKINGS.filter((b) => PVC_BACKINGS.includes(b.label)) : BACKINGS;
}

export const DEADLINES = ['ASAP', 'Within 2 weeks', 'Within 1 month', '1 to 2 months', 'Just exploring', 'Specific deadline'] as const;

export const CONTACT_METHODS = ['WhatsApp', 'Phone', 'SMS', 'Email'] as const;

export const ARTWORK_EXTENSIONS = ['png', 'jpg', 'jpeg', 'pdf', 'ai', 'eps', 'svg'] as const;

export const ARTWORK_MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  pdf: 'application/pdf',
  ai: 'application/postscript',
  eps: 'application/postscript',
  svg: 'image/svg+xml',
};

export const DEFAULT_MAX_MB = 25;

// Everything that names the business lives here. Fields left empty are hidden on the page,
// in emails and in the quote PDF. Phone and email are the ones pantherpatch.com publishes; Vercel settings
// can override them: NEXT_PUBLIC_BUSINESS_PHONE (digits with country code, also the
// WhatsApp number), NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY and NEXT_PUBLIC_BUSINESS_EMAIL.
export const BUSINESS = {
  name: 'Panther Patch',
  nameUpper: 'PANTHER PATCH',
  tagline: 'Factory direct custom patches',
  codePrefix: 'PNT', // quote codes look like PNT-482913
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || '(847) 912-0605',
  phoneTel: (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '18479120605').replace(/\D/g, ''), // also the WhatsApp number
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'hello@pantherpatch.com',
  website: 'https://www.pantherpatch.com',
  websiteLabel: 'pantherpatch.com',
  hours: 'Monday to Friday',
  address: '',
  trustpilotUrl: '', // review page link; the reviews block stays hidden until real reviews exist
};

// "Panther Patch, address, phone, email" with empty parts left out.
export function contactLine(sep = ', '): string {
  return [BUSINESS.name, BUSINESS.address, BUSINESS.phoneDisplay, BUSINESS.email].filter(Boolean).join(sep);
}

export const QUOTE_CODE_RE = new RegExp(`^${BUSINESS.codePrefix}-\\d{6}$`);
// Finds a quote code inside a WhatsApp message, tolerant of a missing dash or a space.
export const QUOTE_CODE_IN_TEXT = new RegExp(`${BUSINESS.codePrefix}-?\\s?(\\d{6})`, 'i');
// What the customer's WhatsApp opens with on the thank you page and in emails.
export const waVerifyText = (code: string) => `Hi ${BUSINESS.name}, my quote code is ${code}`;

export function extOf(name: string): string {
  const m = /\.([a-z0-9]+)$/i.exec(name);
  return m ? m[1].toLowerCase() : '';
}

export function formatDeadline(deadline: string, date?: string): string {
  if (deadline === 'Specific deadline' && date) {
    return new Date(date + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  return deadline;
}
