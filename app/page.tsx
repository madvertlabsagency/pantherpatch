import Image from 'next/image';
import QuoteForm from './components/QuoteForm';
import FunnelTracker from './components/FunnelTracker';
import { HeroQuiz, OrderReels, PickTypeLink, StickyCta, UploadCta, ViewContentObserver } from './components/Interactive';
import { BUSINESS, PATCH_TYPES } from '@/lib/options';
import { withBase } from '@/lib/base';

// Claims on this page are only what pantherpatch.com itself says (home, /guarantee, /about, /contact, /ai-info):
// factory direct, from 25 pieces per design, free shipping to the 48 contiguous US states, free artwork setup,
// a free Digital Mockup within 24 hours with unlimited revisions, one real Production Proof photographed before the
// rest is made, about two weeks of production for embroidered and woven, a real person replying within 4 hours
// Monday to Friday, Pantone matched colors, a saved design record for reorders, no setup fees, and a 100% quality
// guarantee (remake or refund when a patch is not right because of them). The three reviews and the 5.0 rating from
// 8 ratings are the ones the homepage shows. Photos are Panther's own, from pantherpatch.com.

const work = (name: string) => withBase(`/assets/work/${name}.webp`);
const logo = withBase('/assets/brand/mark-160.webp');

const Arrow = () => (
  <span className="cta-arrow">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

// Thin line icons drawn inline, so they stay sharp and cost no requests.
const ICONS: Record<string, React.ReactNode> = {
  eye: <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  swatch: <path d="M4 4h7v16H4z M11 8l5-3 4 7-9 5 M7.5 16.5h0" />,
  save: <path d="M5 3h11l3 3v15H5z M8 3v5h7V3 M8 21v-7h8v7" />,
  chat: <path d="M4 5h16v11H9l-5 4z M8 10h8 M8 13h5" />,
  calendar: <path d="M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5" />,
  tag: <path d="M3 12V4h8l10 10-8 8z M7.5 8a.5.5 0 1 0 0-.1" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z M8.5 12l2.4 2.4 4.6-4.6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};
const Ico = ({ n, size = 24 }: { n: keyof typeof ICONS; size?: number }) => (
  <svg className="pp-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>
);

const Word = () => (
  <span className="pp-word"><b>PANTHER</b><b>PATCH</b></span>
);

// One line under each patch type in the hero survey, as pantherpatch.com describes them.
const QUIZ_NOTES: Record<string, string> = {
  emb: 'Raised thread',
  wov: 'Fine detail',
  pvc: 'Waterproof',
  uvp: 'Full color rubber',
  che: 'Varsity yarn',
  sub: 'Full color print',
  lea: 'Genuine or faux',
  uns: 'We will recommend',
};

const PERKS = ['Free shipping, contiguous US', 'Free artwork setup', 'Unlimited Digital Mockup revisions'];

const STATS: [string, string][] = [
  ['24 hr', 'Free Digital Mockup, unlimited mockup revisions'],
  ['1 real patch', 'Your Production Proof, photographed before we make the rest'],
  ['About 2 weeks', 'Embroidered and woven production after approval'],
  ['4 hr', 'A real person replies, Monday to Friday'],
];

// Quoted from the reviews on pantherpatch.com.
const REVIEWS: [string, string][] = [
  ['Panther patch had EXCELLENT communication through the process and worked with me to meet a time line (then beat that timeline!). The end result is such great quality. They were able to create our dreamed up design and we are just thrilled with it.', 'Jamie'],
  ['Great communication throughout the process. Patches were high quality and exceeded my expectations. They delivered on time. Highly recommend.', 'Bryce'],
  ['They look great!', 'Stephen'],
];

const WORK: { src: string; label: string }[] = [
  { src: 'camp-madeleine', label: 'Camp Madeleine' },
  { src: 'phoenix-pvc', label: 'Phoenix, PVC' },
  { src: 'vfw-post-7108', label: 'VFW Post 7108' },
  { src: 'aoe-professional-services', label: 'AOE Professional Services' },
  { src: 'black-friday-pub-crawl', label: 'Black Friday Pub Crawl' },
  { src: 'new-england-rescue', label: 'New England Rescue, UV PVC' },
  { src: 'parker-and-company', label: 'Parker & Company' },
  { src: 'daddy-o-hat-co', label: 'Daddy-O Hat Co' },
];

// Short clips cut from the client's own order videos (Drive: 31 Oct edited videos).
const reel = (name: string) => ({ src: withBase(`/assets/reels/${name}.mp4`), poster: withBase(`/assets/reels/${name}.webp`) });
const REELS = [
  { ...reel('embroidered-veterans-day'), type: 'Embroidered', name: 'VFW Post 7108' },
  { ...reel('woven-aoe'), type: 'Woven', name: 'AOE Professional Services' },
  { ...reel('uv-pvc-charles-county'), type: 'UV PVC', name: "Charles County Sheriff's Office" },
  { ...reel('embroidered-wildcard'), type: 'Embroidered', name: 'Wildcard' },
  { ...reel('woven-dark-woods'), type: 'Woven', name: 'The Dark Woods' },
  { ...reel('uv-pvc-map'), type: 'UV PVC', name: 'New England Rescue' },
];

const STEPS: [string, string, string][] = [
  ['01', 'Tell us about your patch', 'Type, size, quantity, backing and your artwork. A rough sketch or photo works too.'],
  ['02', 'Approve your Digital Mockup', 'It arrives within 24 hours, with unlimited revisions until it is right.'],
  ['03', 'Approve your Production Proof', 'We make one real patch and send you photos of it. We make the rest only after you approve it.'],
  ['04', 'Production and delivery', 'About two weeks of production for embroidered and woven, then a quality check and tracked shipping.'],
];

// The seven promises on pantherpatch.com/guarantee.
const PROMISES: [keyof typeof ICONS, string, string][] = [
  ['eye', 'You approve before the rest are made', 'A free Digital Mockup, then one real Production Proof patch. We never approve on your behalf.'],
  ['swatch', 'The exact colors you picked', 'Matched to Pantone references and shown on a real patch in your Production Proof.'],
  ['save', 'Reorders start from your approved design', 'Your design record is saved, so there is no setup to redo and no setup fee.'],
  ['chat', 'You are never in the dark', 'Live order tracking and a real person who replies within four hours during business hours.'],
  ['calendar', 'Deadlines confirmed on request', 'Tell us your date and we confirm what is possible, including the earliest date we can realistically hit.'],
  ['tag', 'Honest pricing, no surprises', 'Free mockups, free shipping to the 48 contiguous US states, no setup fees and no small order fees.'],
  ['shield', 'Backed by a 100% guarantee', 'If a patch is not right because of something on our end, we remake it free or refund you in full.'],
];

const INDUSTRIES = ['Fire, Police & EMS', 'Military & Tactical', 'Sports Teams', 'Schools & Clubs', 'Corporate & Uniform', 'Faith & Non-Profit', 'Fashion & Streetwear', 'Biker & MC', 'Hat patches', 'Event patches'];

// Answers as pantherpatch.com gives them.
const FAQ: [string, string][] = [
  ['What is the minimum order?', '25 pieces per design. 50 pieces or more gets better value pricing, and 500 pieces is the best value.'],
  ['What is included in the price?', 'Digitizing and artwork setup, a Digital Mockup with unlimited mockup revisions, one physical Production Proof patch, and shipping to the 48 contiguous US states. There are no setup fees.'],
  ['Will I see my patch before you make the order?', 'Yes. Every new design gets a free Digital Mockup within 24 hours, then one real Production Proof patch, made and photographed for your approval in about a week. We make the rest only after you approve it, and we never auto approve a proof.'],
  ['How long does it take?', 'About 4 to 5 weeks from order to your door for embroidered and woven, and 5 to 6 weeks for PVC and UV PVC, with prompt approvals. Have a deadline? Tell us and we will confirm what is possible. Rush options are available.'],
  ['Which backing can I choose?', 'Sew on is included. Iron on and velcro (hook and loop) are available for a small extra charge. PVC and leather are not offered with iron on.'],
  ['What sizes do you make?', 'Embroidered, woven, chenille and printed in 2, 3, 4, 5 and 7 inches. PVC, UV PVC and leather in 2 to 5 inches. Size is the longest side, and any custom shape is the same price. Other sizes are quoted by hand.'],
  ['Where do you ship?', 'Shipping is free to the 48 contiguous US states. Alaska, Hawaii, US territories, APO/FPO and international orders get a custom quote for the address.'],
  ['Where are the patches made?', 'Panther Patch is a US based business. Patches are produced factory direct through domestic and overseas production facilities, depending on the patch type, quantity and turnaround.'],
];

export default function Page() {
  const quizTypes = PATCH_TYPES.map((t) => ({ label: t.label, img: t.img, note: QUIZ_NOTES[t.key] }));
  const products = PATCH_TYPES.filter((t) => t.key !== 'uns');
  return (
    <div className="pp" style={{ minHeight: '100%' }}>
      <div className="pp-ribbon">
        {PERKS.map((p, i) => (
          <span key={p} className={i === 2 ? 'hide-sm' : undefined}><Ico n="check" size={15} />{p}</span>
        ))}
      </div>

      <header className="pp-top">
        <div className="pp-top-in">
          <a href="#top" className="pp-logo" aria-label={`${BUSINESS.name} home`}>
            <Image src={logo} alt="" width={48} height={48} priority />
            <Word />
          </a>
          <div className="pp-top-right">
            {BUSINESS.phoneTel && (
              <a href={`tel:${BUSINESS.phoneTel}`} data-cta="header_phone" className="pp-phone hide-sm">
                <Ico n="phone" size={18} />
                <span><small>Call or text</small>{BUSINESS.phoneDisplay}</span>
              </a>
            )}
            <a href="#quote" className="btn pp-btn" data-cta="header_quote">Get my&nbsp;<span className="xs-hide">free&nbsp;</span>quote</a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="pp-hero">
          <div className="hero-grid wrap">
            <div className="pp-hero-copy">
              <span className="pp-kicker"><i aria-hidden="true" /><span className="hide-sm">Custom patches ·&nbsp;</span>Factory direct · From 25 pieces</span>
              <h1 className="hd">See your real patch before we make the rest</h1>
              <HeroQuiz types={quizTypes} id="hq-m" className="hq-mobile" />
              <p className="pp-lead">Approve your design, then see photos of your actual patch before the rest of your order goes into production. Embroidered, woven, PVC, UV PVC, chenille, printed and leather.</p>
              <div className="pp-hero-ctas">
                <a href="#quote" className="btn cta-main" data-cta="hero_quote">Get my free quote<Arrow /></a>
                <UploadCta />
              </div>
              <dl className="pp-stats">
                {STATS.map(([a, b]) => (
                  <div key={a}><dt className="hd">{a}</dt><dd>{b}</dd></div>
                ))}
              </dl>
              <p className="pp-guarantee"><Ico n="shield" size={18} />100% quality guarantee</p>
            </div>
            <div className="pp-quiz-frame hq-desktop">
              <span className="pp-quiz-tag">Start your quote</span>
              <HeroQuiz types={quizTypes} id="hq-d" />
            </div>
          </div>
        </section>

        <section className="pp-reviews" aria-label="Customer reviews">
          <div className="wrap pp-reviews-in">
            <div className="pp-score">
              <strong className="hd">5.0</strong>
              <span className="pp-stars" aria-hidden="true">★★★★★</span>
              <small>8 ratings on pantherpatch.com</small>
            </div>
            {REVIEWS.map(([q, who]) => (
              <figure key={who} className="pp-review">
                <blockquote>“{q}”</blockquote>
                <figcaption>{who}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <div className="pp-head">
              <span className="pp-eyebrow">Real patches we have made</span>
              <h2 className="hd pp-h2">Finished orders, not mockups</h2>
              <p>Photos of real customer orders, shown with the customer&apos;s permission.</p>
            </div>
            <div className="pp-work">
              {WORK.map((w) => (
                <figure key={w.src}>
                  <img src={work(w.src)} alt={`${w.label} custom patch made by ${BUSINESS.name}`} width={640} height={640} loading="lazy" decoding="async" />
                  <figcaption>{w.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec pp-reels-sec">
          <div className="wrap">
            <div className="pp-head light">
              <span className="pp-eyebrow">Real orders on video</span>
              <h2 className="hd pp-h2">See the detail up close</h2>
              <p>Short clips of real customer orders. See the stitching, the colors and the edges before you order.</p>
            </div>
            <OrderReels reels={REELS} />
            <div className="pp-reels-cta">
              <a href="#quote" className="btn cta-main" data-cta="reels_quote">Get my free quote<Arrow /></a>
            </div>
          </div>
        </section>

        <section className="pp-sec pp-types-sec">
          <div className="wrap">
            <div className="pp-head">
              <span className="pp-eyebrow">Patch types</span>
              <h2 className="hd pp-h2">Pick the patch that fits the job</h2>
              <p>Not sure which one? Choose Not sure in the quote form and we will recommend the right type for your design.</p>
            </div>
            <div className="pp-types">
              {products.map((t) => (
                <article className="pp-type" key={t.key}>
                  <div className="pp-type-img">
                    <img src={t.img} alt={`${t.label} patch`} width={480} height={384} loading="lazy" decoding="async" />
                  </div>
                  <div className="pp-type-body">
                    <strong>{t.label}</strong>
                    <span>{t.desc}</span>
                    <PickTypeLink type={t.label} text="Get a quote" />
                  </div>
                </article>
              ))}
              <article className="pp-type pp-type-help">
                <span className="pp-type-q hd" aria-hidden="true">?</span>
                <div className="pp-type-body">
                  <strong>Not sure?</strong>
                  <span>Send your artwork and how the patch will be used. We will recommend the best type.</span>
                  <PickTypeLink type="Not sure" text="Help me choose" />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec pp-proof">
          <div className="wrap pp-proof-in">
            <div className="pp-head left light">
              <span className="pp-eyebrow">How it works</span>
              <h2 className="hd pp-h2">One real patch first. Then the rest.</h2>
              <p>Every new design gets a free Digital Mockup and one real Production Proof patch. Take all the time you need: we never approve a proof on your behalf.</p>
              <a href="#quote" className="btn cta-main" data-cta="proof_quote">Start my free quote<Arrow /></a>
            </div>
            <ol className="pp-steps">
              {STEPS.map(([n, title, text]) => (
                <li key={n}>
                  <span className="pp-step-n hd">{n}</span>
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <div className="pp-head">
              <span className="pp-eyebrow">Our promise</span>
              <h2 className="hd pp-h2">Seven promises on every order</h2>
            </div>
            <ul className="pp-promises">
              {PROMISES.map(([i, title, text]) => (
                <li key={title}>
                  <span className="pp-promise-ico"><Ico n={i} size={22} /></span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
              <li className="pp-promise-cta">
                <strong className="hd">Ready when you are</strong>
                <span>Your free Digital Mockup arrives within 24 hours.</span>
                <a href="#quote" className="btn cta-main" data-cta="promise_quote">Get my free quote<Arrow /></a>
              </li>
            </ul>
          </div>
        </section>

        <section id="quote" className="quote pp-quote">
          <ViewContentObserver />
          <div className="wrap">
            <span className="pp-eyebrow light">Free quote, about a minute</span>
            <h2 className="hd pp-h2">Start your patch</h2>
            <p className="pp-quote-sub">Seven quick steps. A real person reviews your project and sends your private quote, and your free Digital Mockup follows within 24 hours.</p>
            <QuoteForm />
          </div>
        </section>

        <section className="pp-sec pp-who">
          <div className="wrap">
            <div className="pp-head">
              <span className="pp-eyebrow">Who we make for</span>
              <h2 className="hd pp-h2">Patches for every kind of team</h2>
            </div>
            <ul className="pp-chips">
              {INDUSTRIES.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="pp-sec pp-contact-sec">
          <div className="wrap pp-contact">
            <div>
              <span className="pp-eyebrow light">Talk to a real person</span>
              <h2 className="hd">Questions about size, backing or a deadline?</h2>
              <p>Email, call or text us. A real person replies within 4 hours, {BUSINESS.hours}.</p>
            </div>
            <div className="pp-contact-links">
              {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`} data-cta="local_phone"><Ico n="phone" />Call or text {BUSINESS.phoneDisplay}</a>}
              {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}><Ico n="mail" />{BUSINESS.email}</a>}
              <a href="#quote" data-cta="local_quote"><Ico n="bolt" />Start my free quote</a>
            </div>
          </div>
        </section>

        <section className="pp-sec pp-faq-sec">
          <div className="pp-faq-in">
            <div className="pp-head">
              <span className="pp-eyebrow">Good to know</span>
              <h2 className="hd pp-h2">Questions, answered</h2>
            </div>
            <div className="pp-faq">
              {FAQ.map(([q, a]) => (
                <details className="faq" key={q}>
                  <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-final">
          <div className="wrap pp-final-in">
            <h2 className="hd">Order with total confidence</h2>
            <p>A free mockup in 24 hours and a real Production Proof before we make the rest. Every promise comes standard.</p>
            <a href="#quote" className="btn cta-main dark" data-cta="final_quote">Get my free quote<Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="pp-footer">
        <div className="wrap pp-footer-in">
          <span className="pp-logo">
            <Image src={logo} alt="" width={40} height={40} />
            <Word />
          </span>
          <div className="pp-footer-links">
            {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>}
            {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>}
            <a href={BUSINESS.website} target="_blank" rel="noopener">{BUSINESS.websiteLabel}</a>
            <a href={withBase('/privacy')}>Privacy Policy</a>
            <a href={withBase('/terms')}>Terms</a>
          </div>
        </div>
        <p className="pp-copy">{BUSINESS.name}. {BUSINESS.tagline}. Operated by Premium Kreations LLC.</p>
      </footer>

      <StickyCta />
      <FunnelTracker />
    </div>
  );
}
