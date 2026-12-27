import { PRICE } from '../region';
import { LANG_COUNT } from './languages';
// Comparison pages. ACCURACY-CRITICAL: claims about competitors must be fair and
// defensible. Competitors genuinely offer AI notes, optional E2EE and some EU
// residency — we say so. Our real, honest differentiators are per-listener live
// translation, meeting privacy and browser access.
// State values: 'yes' (does it), 'partial' (conditional/limited), 'no' (not offered).

export type Cell = { state: 'yes' | 'partial' | 'no'; note?: string };

export interface Dimension {
  label: string;
  ollasync: Cell;
}

// Shared dimensions; each competitor supplies its own cell per row (by index).
export const DIMENSIONS: string[] = [
  'AI meeting notes & action items',
  'Optional end-to-end encrypted meetings',
  `Live translated captions (${LANG_COUNT} languages)`,
  'Spoken translated audio, per listener',
  'No-download browser join',
];

export const OLLASYNC_CELLS: Cell[] = [
  { state: 'yes', note: 'After the meeting' },
  { state: 'yes', note: 'Per-meeting E2EE mode' },
  { state: 'yes', note: 'Per-listener, in the meeting' },
  { state: 'yes', note: 'AI voice for each listener' },
  { state: 'yes', note: 'Guests join with no account' },
];

export interface Competitor {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  fair: string; // credit where due — keeps the page honest and credible
  alongside: string[]; // how a team runs Ollasync next to this tool — most don't switch everything on day one
  cells: Cell[]; // aligned to DIMENSIONS by index
  switchReasons: string[];
  faq: { q: string; a: string }[];
}

export const COMPETITORS: Competitor[] = [
  {
    slug: 'zoom',
    name: 'Zoom',
    metaTitle: 'A Zoom Alternative Built for Teaching', // matches the anchor text networkershome.com links with
    metaDescription:
      'Looking for a Zoom alternative for teaching? Ollasync adds live voice translation, AI class notes and optional end-to-end encryption to browser meetings.',
    eyebrow: 'Ollasync vs Zoom',
    intro: "Ollasync brings live translated captions, spoken translation and AI notes to browser meetings. Use it for team conversations, client calls and live training with participants who choose their own language.",
    fair: "Zoom is a familiar choice for video meetings. When evaluating Ollasync, compare the meeting workflow, language support, host controls and pricing that your team needs.",
    alongside: [
      "Most teams don’t cancel Zoom on the first day. They keep it for the meetings that already work and move the calls where language gets in the way to an Ollasync link: the weekly sync with a regional office, the client review where one stakeholder is more comfortable in Spanish or Hindi, the training session for a team that reads English better than it listens to it.",
      "Nobody has to install anything. Guests open the link in a browser on a laptop or phone, without an account, and pick their language from the captions menu. The host speaks as normal; each person reads translated captions or hears a spoken translation, a beat behind, like listening through an interpreter.",
      "After a few weeks, compare the bills. On Zoom, translated captions and spoken translation sit on higher plans or paid add-ons. On Ollasync, translated captions come with every plan, and spoken translation is included by the hour: 4 hours a month on Free, 20 on Pro and unlimited on Business.",
    ],
    cells: [
      { state: 'yes', note: 'AI Companion' },
      { state: 'yes', note: 'Opt-in; disables some features' },
      { state: 'partial', note: 'Translated captions (add-on)' },
      { state: 'partial', note: 'Paid add-on or ZoomMate' },
      { state: 'partial', note: 'App often pushed' },
    ],
    switchReasons: [
      'You want every participant to follow in their own language — captions and spoken audio.',
      'You want AI notes and end-to-end encryption without paying enterprise-tier prices.',
      'You want recordings, transcripts and AI notes alongside your meetings.',
    ],
    faq: [
      { q: 'Is Ollasync a Zoom alternative for online classes?', a: 'Yes. Trainers, tutors and coaches get the same one-click browser meeting — screen share, recording — plus live voice translation so each learner follows in their own language, and class notes written automatically after the session.' },
      { q: 'Is Ollasync a drop-in Zoom replacement?', a: 'For the core experience — one-click, no-download browser meetings with screen share, recording and AI notes — yes. Ollasync adds translated captions and spoken translation for every listener on every plan, where Zoom sells them as add-ons.' },
      { q: 'Can students join without a download?', a: 'Yes. Learners join from a link in the browser, with no account and no app; Zoom often pushes its desktop app on join.' },
      { q: 'Does Zoom offer end-to-end encryption?', a: 'Yes — Zoom has an optional E2EE meeting mode you enable per meeting, though it disables some features. Ollasync also offers optional per-meeting E2EE.' },
    ],
  },
  {
    slug: 'microsoft-teams',
    name: 'Microsoft Teams',
    metaTitle: 'Microsoft Teams Alternative for Training — Ollasync vs Teams',
    metaDescription:
      'A Microsoft Teams alternative for live training: browser meetings with live voice translation, AI meeting notes and recordings. Fair comparison.',
    eyebrow: 'Ollasync vs Microsoft Teams',
    intro: "Ollasync offers browser meetings with live translated captions and spoken audio per participant, recordings and AI notes. Teams using Microsoft 365 can evaluate it for multilingual conversations and training.",
    fair: "Microsoft Teams brings meetings into the Microsoft 365 workflow. Consider how your team uses that suite alongside its requirements for meeting translation, browser access and host controls.",
    alongside: [
      "If your company runs on Microsoft 365, Teams stays where it is: chat, files and channels don’t move. Ollasync is for the meetings inside that week where people don’t share a first language — a project call with a supplier in Shenzhen, an all-hands for a plant where most of the floor speaks Marathi, a sales review with a team in Brazil.",
      "Paste the Ollasync link into the calendar invite you already send. People join in the browser without signing in to anything, which matters for suppliers and customers outside your tenant. Business plans add single sign-on for your own staff.",
      "The cost difference is the licence model. Spoken translation in Teams comes with the interpreter agent, which needs a Microsoft 365 Copilot licence for each listener. In Ollasync, only hosts need a seat; guests and listeners join free and hear the translation.",
    ],
    cells: [
      { state: 'yes', note: 'Copilot' },
      { state: 'partial', note: '1:1 calls only, opt-in' },
      { state: 'partial', note: 'Live-translated captions' },
      { state: 'partial', note: 'Interpreter agent (Copilot licence)' },
      { state: 'partial', note: 'Desktop app pushed' },
    ],
    switchReasons: [
      'You want spoken translation for every listener, not just captions.',
      'You need confidentiality beyond one-to-one calls, with optional E2EE for group meetings.',
      'You want a focused, lightweight tool rather than a full collaboration suite.',
    ],
    faq: [
      { q: 'Does Microsoft Teams have end-to-end encryption?', a: 'Teams offers opt-in end-to-end encryption for one-to-one calls. Group meetings and chat are encrypted in transit and at rest but not end-to-end encrypted. Ollasync offers optional per-meeting E2EE covering the group.' },
      { q: 'We’re a Microsoft shop — can we still use Ollasync?', a: 'Yes. Ollasync integrates with your identity provider (including Entra ID) via OIDC single sign-on, so you can use it for confidential meetings alongside your existing collaboration tools.' },
    ],
  },
  {
    slug: 'google-meet',
    name: 'Google Meet',
    metaTitle: 'Google Meet Alternative for Tutors — Ollasync vs Meet',
    metaDescription:
      'A Google Meet alternative for tutors and trainers: learners hear your class in their own language and the notes write themselves. Fair comparison.',
    eyebrow: 'Ollasync vs Google Meet',
    intro: "Ollasync offers browser meetings where participants choose translated captions or spoken audio, with recordings, AI notes and optional end-to-end encryption.",
    fair: "Google Meet fits into the Google Workspace workflow. Compare the language options, meeting controls and recording workflow that matter to your participants.",
    alongside: [
      "Meet is the default in Google Workspace companies, and for a quick internal call it is hard to beat. The gap shows up when the people on the call don’t share a language: translated captions and speech translation are tied to specific Workspace editions, so a tutor, a trainer or a small team on a basic plan can’t turn them on.",
      "Ollasync runs in the same place Meet does — the browser — so nothing changes for participants: they click a link and join. The difference is the language menu. Each person picks one of 19 languages and reads captions or hears a spoken translation, and up to 5 languages run in one meeting at the same time.",
      "A tutor teaching in English to learners in Spain, India and Saudi Arabia can keep Meet for parent calls and use Ollasync for the class itself, then send everyone the AI notes when it ends.",
    ],
    cells: [
      { state: 'yes', note: 'Gemini' },
      { state: 'partial', note: 'Client-side enc. on some tiers' },
      { state: 'partial', note: 'Translated captions (some tiers)' },
      { state: 'partial', note: 'Business Standard and up' },
      { state: 'yes', note: 'Browser-native' },
    ],
    switchReasons: [
      'You want encryption and live translation without needing a specific enterprise Workspace tier.',
      'You want every learner to hear the class in their own language.',
      'You want meeting recordings and AI notes in one workspace.',
    ],
    faq: [
      { q: 'Is Google Meet end-to-end encrypted?', a: 'Standard Meet calls are encrypted in transit and at rest but not end-to-end encrypted. Google offers optional client-side encryption on certain enterprise Workspace editions. Ollasync offers optional per-meeting E2EE on any plan.' },
      { q: 'Does Ollasync work in the browser like Meet?', a: 'Yes. Ollasync meetings run in any modern browser with no download, and guests can join without an account.' },
    ],
  },
  {
    slug: 'webex',
    name: 'Cisco Webex',
    metaTitle: 'Cisco Webex Alternative for Training — Ollasync vs Webex',
    metaDescription:
      'A modern alternative to Cisco Webex. Compare live translation, end-to-end encryption and browser meetings.',
    eyebrow: 'Ollasync vs Cisco Webex',
    intro: "Ollasync focuses on browser meetings with live translation, captions, recordings and AI notes, plus optional end-to-end encryption for sensitive conversations.",
    fair: "Webex serves teams using Cisco collaboration tools. Evaluate your meeting workflow, participant access and language needs when considering Ollasync.",
    alongside: [
      "Webex is often bought with Cisco calling and room hardware, and that investment usually stays. Teams reach for Ollasync when a meeting needs spoken translation: Webex sells real-time translation as a paid add-on for captions, and its spoken translation for meetings is announced but not yet available.",
      "Use Ollasync for those sessions — a global customer briefing, training for a multilingual support team, a partner call across three countries — and keep Webex for everything else. External guests join from a browser link with no account and no client to install.",
      `Pricing is published and per seat: free to start, then ${PRICE.pro} or ${PRICE.business} per host a month, less on annual billing. Translation is part of the plan, not a separate licence.`,
    ],
    cells: [
      { state: 'yes', note: 'Webex AI Assistant' },
      { state: 'yes', note: 'Opt-in E2EE meetings' },
      { state: 'partial', note: 'Real-time translation (add-on)' },
      { state: 'no', note: 'Captions only' },
      { state: 'partial', note: 'App-oriented' },
    ],
    switchReasons: [
      'You want a modern, browser-native experience without a heavy client or enterprise suite.',
      'You want live translated audio for every attendee.',
      'You want translation included in the plan rather than bought as a separate yearly licence.',
    ],
    faq: [
      { q: 'Does Webex support end-to-end encryption?', a: 'Yes — Webex offers opt-in end-to-end encryption for meetings. Ollasync also offers optional per-meeting E2EE, in a lighter, browser-first product.' },
      { q: 'Is Ollasync simpler than Webex?', a: 'Yes. Ollasync is a focused, browser-first platform — meetings, live translation, recordings and AI notes — without the surface area of a full enterprise collaboration suite.' },
    ],
  },
  {
    slug: 'bigbluebutton',
    name: 'BigBlueButton',
    metaTitle: 'BigBlueButton Alternative with Live Translation — Ollasync',
    metaDescription:
      'A BigBlueButton alternative for online classes: live voice translation per learner, AI meeting notes and recordings, nothing to host yourself.',
    eyebrow: 'Ollasync vs BigBlueButton',
    intro:
      'BigBlueButton is the open-source standard for virtual classrooms — whiteboard, breakout rooms, polls, and deep LMS integrations, run by many schools on their own servers. What it doesn’t do is translate: every learner hears the class in the language it was taught in, notes are whoever wrote them, and recordings management is basic. Ollasync is the AI-classroom take: your voice translated live into each learner’s language, class notes written automatically, and replays kept behind access control.',
    fair:
      'BigBlueButton is free, open source, education-first and integrates tightly with LMS platforms via LTI — for an institution with the ops capacity to run it, a serious offer. The gap opens when your learners span languages, when you want the class notes written for you, or when nobody on staff wants to operate video infrastructure.',
    alongside: [
      'Schools that already run BigBlueButton rarely tear it out: the LMS links, the whiteboard habits and the server are all in place. Ollasync tends to arrive for one kind of class first — the cohort whose learners speak different first languages, or the short course an instructor teaches to learners in several countries.',
      'The instructor teaches in English as usual. Each learner picks a language and follows as captions or spoken audio, and can record the class on their own device in that language. When the class is recorded in the workspace, the transcript, summary and action items are written automatically and can be emailed to the invite list.',
      'There is nothing to host: no media servers to scale, no recording storage to manage. Paste the class link into a course page, and access to replays is controlled per person in the workspace.',
    ],
    cells: [
      { state: 'no', note: 'No native AI notes' },
      { state: 'no', note: 'Media not end-to-end encrypted' },
      { state: 'partial', note: 'Auto subtitles; no translation' },
      { state: 'no', note: 'Original audio only' },
      { state: 'yes', note: 'Fully browser-based' },
    ],
    switchReasons: [
      'Your learners don’t all share one language — each should follow the class in their own.',
      'You want the transcript, summary and action items produced automatically after every class.',
      'You want replays access-controlled per cohort without running your own video servers.',
      'You want meeting recordings and live translation in one managed workspace.',
    ],
    faq: [
      { q: 'Is BigBlueButton free?', a: 'The software is open source and free; running it well is not — servers, scaling, recordings storage and upgrades are on you or a hosting partner. Ollasync is a managed per-seat service.' },
      { q: 'Does BigBlueButton translate classes?', a: `No. It offers captioning in the spoken language, but not live translation. Ollasync translates the trainer’s voice into each learner’s chosen language — captions and spoken audio, ${LANG_COUNT} languages.` },
      { q: 'Can Ollasync integrate with an LMS?', a: 'BigBlueButton’s LTI integrations are deeper today. Ollasync classes are joined from a link you can place inside any LMS, and the replay library is access-controlled per cohort.' },
    ],
  },
];

// What it costs to get translation in a meeting, per platform. ACCURACY-CRITICAL: every competitor figure is a
// published list price from the vendor's own page (sources below), USD per user per month on annual billing, as
// checked on PRICES_CHECKED. Where a vendor does not publish a price we say so — never estimate. Re-check before
// changing any number; the matching quotes live in content-engine/competitor-facts.json (C11–C24).
export const PRICES_CHECKED = '6 November 2026';

export interface TranslationPriceRow {
  name: string;
  captions: string;
  voice: string;
  price: string;
  priceNote?: string;
  sources: { label: string; url: string }[];
}

export const TRANSLATION_PRICING: TranslationPriceRow[] = [
  {
    name: 'Ollasync',
    captions: 'Included on every plan',
    voice: `Included: 4 h a month on Free, 20 h on Pro, unlimited on Business`,
    price: `Free, or from ${PRICE.pro}`,
    priceNote: 'Per host seat. Guests and learners join free and hear the translation.',
    sources: [{ label: 'Ollasync pricing', url: '/pricing/' }],
  },
  {
    name: 'Google Meet',
    captions: 'Business Standard edition and up',
    voice: 'Business Standard and up, up to 90 minutes per meeting',
    price: 'From $14',
    priceNote: 'Business Standard on an annual plan; $16.80 on the flexible plan.',
    sources: [
      { label: 'Translated captions', url: 'https://support.google.com/meet/answer/10964115?hl=en' },
      { label: 'Speech translation', url: 'https://support.google.com/meet/answer/16221730?hl=en' },
      { label: 'Business edition prices', url: 'https://knowledge.workspace.google.com/admin/getting-started/editions/business-editions' },
    ],
  },
  {
    name: 'Zoom',
    captions: 'Business Plus and up, or the Translated Captions add-on (price from Zoom sales)',
    voice: 'Live Translation add-on (price not published) or ZoomMate',
    price: 'From $16.67',
    priceNote: 'ZoomMate on annual billing ($20 monthly), on top of your Zoom plan.',
    sources: [
      { label: 'Translated captions requirements', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0059081' },
      { label: 'Voice translator requirements', url: 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0084896' },
      { label: 'ZoomMate pricing', url: 'https://zoom.us/pricing/aic' },
    ],
  },
  {
    name: 'Microsoft Teams',
    captions: 'Teams Premium add-on ($10) on a paid Teams plan',
    voice: 'Interpreter agent with a Microsoft 365 Copilot licence, 20 h a month; each listener needs a licence',
    price: 'From $25',
    priceNote: 'Microsoft 365 Business Basic ($7) plus Copilot Business ($18 offer price until 31 Dec 2026; $21 list).',
    sources: [
      { label: 'Translated captions licensing', url: 'https://learn.microsoft.com/en-us/microsoftteams/meeting-transcription-captions' },
      { label: 'Interpreter agent', url: 'https://learn.microsoft.com/en-us/microsoftteams/interpreter-agent-teams' },
      { label: 'Copilot Business pricing', url: 'https://www.microsoft.com/en-us/copilot/pricing/business' },
      { label: 'Teams Premium pricing', url: 'https://www.microsoft.com/en-us/microsoft-teams/premium' },
    ],
  },
  {
    name: 'Cisco Webex',
    captions: 'Real-time translation paid add-on',
    voice: 'Not available in Webex Meetings yet (announced for early 2027)',
    price: 'From $37',
    priceNote: 'Webex Meet ($12, billed yearly) plus the Real-Time Translation licence ($300 a year, or $25 a month). Captions only.',
    sources: [
      { label: 'Real-time translation', url: 'https://help.webex.com/en-us/article/nqzpeei/show-real-time-translation-and-transcription-in-meetings-and-webinars' },
      { label: 'Webex pricing', url: 'https://pricing.webex.com/us/en/' },
    ],
  },
];
