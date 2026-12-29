import { PRICE, REGION } from '../region';
import { LANG_COUNT, LANGS_PER_SESSION, LANG_LIST_SENTENCE } from './languages';
// Product feature pages. Claims are whitepaper-accurate (cloud SaaS; a self-hosted option exists for regulated industries):
//  - meeting media = encrypted in transit (DTLS-SRTP); OPT-IN per-meeting end-to-end encryption (NOT default)
//  - in-meeting chat/DMs = server-blind ONLY inside an E2EE meeting; otherwise transit-encrypted + server-side
//  - recordings = access-controlled, in your workspace; AI = opt-in, post-meeting, never on E2EE meetings
//  - do NOT claim standalone MLS "team messaging" (not shipped), SOC2/ISO, HIPAA, or self-host specifics (install steps, infrastructure).
//  - owner rule 2026-12-27: say what Ollasync has. Never list what it lacks, and never run competitors down.
//  - video goes up to 4K (product-facts F21); webinars are not offered (F20) — never position a feature as a webinar tool.
// Written for MEETINGS (2026-11-25): metaTitles target the meeting keywords (real-time meeting translation, live
// translated captions, 4K video meetings, AI meeting notes). Classroom copy lives on /virtual-classroom-software.

export interface Feature {
  slug: string;
  icon: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  capabilities: { icon: string; title: string; body: string }[];
  securityNote: string;
  faq: { q: string; a: string }[];
  /** "How it works" — a real sequence, rendered numbered. */
  steps?: { title: string; body: string }[];
  /** Heading over the steps; defaults to "Three steps, no setup per participant". */
  stepsTitle?: string;
  /** "Who it's for" — audience cards rendered under the capability grid. */
  audiences?: { title: string; items: { icon: string; title: string; body: string }[] };
  /** Deeper, alternating sections under the capability grid (the "truly detailed" part of a feature page). */
  sections?: { eyebrow: string; title: string; body: string; bullets?: string[] }[];
  /** A plain three-column comparison table (generic approaches only — never competitor names or claims). */
  comparison?: { eyebrow: string; title: string; intro?: string; columns: [string, string, string]; rows: [string, string, string][] };
  /** Cross-links rendered as "Works with" (feature slugs, 'use-cases/<slug>', or '/languages'). */
  related?: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: 'live-translation',
    icon: 'globe',
    label: 'Live translation',
    metaTitle: 'Live Translation App for Real-Time Meetings',
    metaDescription: `Live AI translation built into the video meeting: each participant hears the speaker in their own language or reads translated captions. ${LANG_COUNT} languages, no bot, no add-on.`,
    eyebrow: 'Real-time translation',
    title: 'Live translation: speak once.',
    titleAccent: 'Everyone hears their own language.',
    lead: `Real-time AI voice translation built into the meeting itself — not a bot and not an add-on. Each participant picks a language and reads translated captions or also hears it spoken, independently, while you talk exactly as you do today. ${LANG_COUNT} languages, including ten Indian languages.`,
    steps: [
      { title: 'You speak in your language', body: 'Talk normally into a decent microphone. Nothing to configure per participant, no language pairs to set up.' },
      { title: 'Each participant picks theirs', body: 'From the Captions menu, anyone chooses one of the shipped languages — translated captions, with spoken audio as an extra toggle.' },
      { title: 'They follow a beat behind you', body: 'Captions appear as you speak and refine as the sentence completes; spoken audio arrives a moment later, like listening through an interpreter.' },
    ],
    capabilities: [
      { icon: 'globe', title: `${LANG_COUNT} languages`, body: `${LANG_LIST_SENTENCE}. Each participant chooses their own — captions always, spoken audio as an extra toggle; one meeting runs up to ${LANGS_PER_SESSION} different languages at the same time.` },
      { icon: 'mic', title: 'Spoken translated audio', body: 'A natural voice reads the translation in each participant’s language, so they can watch the speaker and the shared screen instead of reading subtitles.' },
      { icon: 'doc', title: 'Live translated captions', body: 'Translated captions in the participant’s own script, or same-language captions of the original for accessibility.' },
      { icon: 'network', title: 'Technical terms stay in English', body: 'Common protocol, tool and product names from networking, software, cloud and AI are kept in English inside the translation — the way real teams speak.' },
      { icon: 'zap', title: 'Numbers the way people say them', body: 'Ports, addresses, versions and figures are spoken in English inside the translated voice for Indian languages, the way Indian teams hear them.' },
      { icon: 'video', title: 'Built in, not bolted on', body: 'No translation bot joins the call and nobody installs a desktop app: translation is part of the meeting in the browser, for hosts and guests alike.' },
    ],
    sections: [
      { eyebrow: 'Compared with add-ons', title: 'Translation inside the meeting — no per-listener licence.',
        body: 'In the big meeting suites, live voice translation is usually a paid add-on or a per-listener licence, and third-party translators join your call as a bot or run as a separate desktop app. In Ollasync the speaker’s voice is translated inside the meeting itself, for every participant, on per-seat plans that start free.',
        bullets: ['Guests choose their language without an account or an install', 'Captions and spoken audio are separate, per-person choices', 'One meeting link for every region — no parallel sessions per language'] },
      { eyebrow: 'For India-first teams', title: 'Speak in English. Be heard in Kannada, Tamil or Hindi.',
        body: 'A lot of technical work in India happens in English with colleagues and customers who think in their mother tongue. Ten Indian languages are shipped — Hindi, Kannada, Tamil, Telugu, Marathi, Bengali, Gujarati, Malayalam, Punjabi and Urdu — with voices chosen for a natural Indian-English accent, so a technical walkthrough or customer call lands the way it is spoken in a real room.',
        bullets: ['Participants switch language mid-meeting without interrupting the speaker', 'One meeting, one delivery, every region follows', 'Captions to read, spoken audio on top for listening — each person decides'] },
      { eyebrow: 'Good to know', title: 'Machine translation of live speech — great for meetings, not certified interpretation.',
        body: 'Translation follows a beat behind the speaker. Recognition quality follows microphone quality: a headset in a quiet room translates far better than a laptop mic in a café. For legal or medical settings where a certified interpreter is required, use one.',
        bullets: [`Up to ${LANGS_PER_SESSION} distinct languages per meeting`, 'Works in end-to-end encrypted meetings too', 'Translated voice: 4 hours a month on Free, 20 on Pro, unlimited on Business — see pricing'] },
    ],
    related: ['live-captions', 'video-meetings', 'ai', '/languages'],
    securityNote: 'Translation runs on the meeting’s live audio on our hosted service and is not stored as audio; captions are delivered live to the participants who asked for them. Live translation also works in end-to-end encrypted meetings; recording and AI notes are not available in them.',
    faq: [
      { q: 'Which languages are supported?', a: `${LANG_COUNT}: ${LANG_LIST_SENTENCE}. Every one of them is available as captions and as spoken audio.` },
      { q: 'How many languages can one meeting run at once?', a: `Up to ${LANGS_PER_SESSION} different languages in one meeting, each participant choosing their own.` },
      { q: 'Is it real-time?', a: 'It runs live, a beat behind the speaker. Captions appear as people speak and refine as the sentence completes; spoken audio follows a moment later.' },
      { q: 'Does a translation bot join the meeting?', a: 'No. Translation is part of the Ollasync meeting itself — nothing extra joins the call, and guests need no app or account.' },
      { q: 'Does it replace a human interpreter?', a: 'It is machine translation of live speech: excellent for following a meeting, not a substitute for a certified interpreter in legal or medical settings.' },
      { q: 'What about technical vocabulary?', a: 'Common technical terms — protocol, tool and product names from networking, software, cloud and AI — are kept in English inside the translation instead of being turned into textbook words.' },
    ],
  },
  {
    slug: 'live-captions',
    icon: 'doc',
    label: 'Live captions',
    metaTitle: 'Live Captions for Video Meetings, Translated',
    metaDescription: 'Real-time captions for every meeting participant: read the speaker’s own language, or translated captions in yours. Per-person choice, in the browser, no download.',
    eyebrow: 'Live captions',
    title: 'Live captions for every word,',
    titleAccent: 'in the language each person reads',
    lead: `Live captions run continuously while people talk. Each participant can read the original language for accessibility or switch to translated captions in any of ${LANG_COUNT} languages — independently, from the same menu, in the browser, with nothing to install.`,
    steps: [
      { title: 'Turn captions on', body: 'One click in the Captions menu. Captions render as people speak and refine as each sentence completes.' },
      { title: 'Pick the language you read', body: 'Same-language captions of the original, or translated captions in any shipped language.' },
      { title: 'Keep the speaker in view', body: 'Captions sit over the stage with the speaker’s name, so a meeting with several speakers stays easy to follow.' },
    ],
    capabilities: [
      { icon: 'doc', title: 'Same-language captions', body: 'Read exactly what is being said — the accessibility baseline for every participant, in every meeting.' },
      { icon: 'globe', title: 'Translated captions', body: `Captions in any of the ${LANG_COUNT} shipped languages, with common technical terms kept in English.` },
      { icon: 'users', title: 'Speaker attribution', body: 'Each caption line carries the name of the person speaking, so multi-speaker meetings read like a transcript.' },
      { icon: 'zap', title: 'Captions as people speak', body: 'Lines appear immediately and settle as the sentence completes — the way live captioning should feel.' },
      { icon: 'toggle', title: 'Per-person choice', body: 'Captions are a personal meeting setting: each participant turns them on and chooses their own language.' },
      { icon: 'shield', title: 'Works with encryption', body: 'Captions and live translation keep working when a meeting is end-to-end encrypted.' },
    ],
    audiences: {
      title: 'Who live captions help',
      items: [
        { icon: 'headphones', title: 'People who are deaf or hard of hearing', body: 'Same-language captions give a written version of everything said, so following the meeting does not depend on catching every word by ear.' },
        { icon: 'globe', title: 'Second-language listeners', body: 'Reading along in the speaker’s language — or switching to translated captions in your own — makes fast or accented speech far easier to follow.' },
        { icon: 'mic', title: 'Noisy rooms and shared spaces', body: 'In an open office, on a train or with the sound turned down, captions let you keep up without raising the volume or asking people to repeat themselves.' },
      ],
    },
    sections: [
      { eyebrow: 'Accessibility first', title: 'Captions are the baseline, translation is the upgrade.',
        body: 'Same-language captions help colleagues with hearing loss, people in noisy rooms, second-language listeners and anyone who retains more by reading. Translated captions build on the same stream, so turning on translation never removes the accessibility baseline for everyone else.' },
      { eyebrow: 'Three ways to follow', title: 'Captions, translated captions and spoken translation.',
        body: `Ollasync gives each participant three ways to follow a speaker, and they combine. Same-language captions show what is being said, in the language it is said in. Translated captions show the same speech in the language you read, in any of the ${LANG_COUNT} shipped languages. Spoken translation reads the translation aloud, so you can watch the speaker and the shared screen instead of reading. Captions and spoken translation are independent choices, made per person — you can listen in one language and read in another.`,
        bullets: ['Same-language captions: the accessibility baseline', 'Translated captions: read the meeting in your own language', 'Spoken translation: hear it in your language, a beat behind the speaker', `Up to ${LANGS_PER_SESSION} different languages in one meeting, each person choosing their own`] },
      { eyebrow: 'Speaker names', title: 'Every caption line says who is talking.',
        body: 'Each caption line carries the name of the person speaking. In a meeting with several voices — a project review, a client call with people on both sides, a team planning session — that is the difference between a stream of words and something you can actually follow. When someone jumps in with a question, you can see who asked it without looking away from the captions.' },
      { eyebrow: 'Encrypted meetings', title: 'Captions keep working in end-to-end encrypted meetings.',
        body: 'End-to-end encryption is an optional, per-meeting setting. Turning it on does not take captions away: live captions and translation keep working for every participant. What an encrypted meeting gives up is recording, transcripts and AI notes — a deliberate trade for the conversations that need the strongest privacy.' },
      { eyebrow: 'Better captions', title: 'Tips for clearer live captions.',
        body: 'Caption quality follows audio quality. The same sentence comes out far cleaner from a headset in a quiet room than from a laptop microphone in a café — and translated captions and spoken translation, which start from the same speech, improve with it.',
        bullets: ['Use a headset or a decent external microphone rather than the laptop’s built-in one', 'Pick a quiet room, and mute when you are not speaking', 'Let people finish before replying — overlapping voices are harder to caption', 'Say names, acronyms and figures clearly; common technical terms stay in English in translated captions', 'Captions are machine-generated: where a certified interpreter is required, as in some legal or medical settings, use one'] },
    ],
    related: ['live-translation', 'video-meetings', 'ai', '/languages'],
    securityNote: 'Captions are generated from the live audio and delivered to the participants who asked for them; they are not stored as audio. Captions and live translation also work in end-to-end encrypted meetings.',
    faq: [
      { q: 'How do I turn on live captions?', a: 'Open the Captions menu in the meeting, turn captions on and choose the language you want to read. Captions run in the browser, so there is nothing to install.' },
      { q: 'Are captions on for everyone once the host enables them?', a: 'Captions are a per-person choice: each participant turns them on and picks the language they read.' },
      { q: 'Do guests get captions too?', a: 'Yes. Invited guests join from a link in a modern browser, with no account, and choose captions and their language the same way as everyone else.' },
      { q: 'Which languages can captions be in?', a: `${LANG_COUNT}: ${LANG_LIST_SENTENCE}. One meeting can run up to ${LANGS_PER_SESSION} different languages at once.` },
      { q: 'Can captions and spoken translation be different languages?', a: 'Yes. They are independent choices, so someone can listen to spoken Hindi while reading English captions.' },
      { q: 'Do live captions work in end-to-end encrypted meetings?', a: 'Yes. Captions and live translation keep working when a meeting is end-to-end encrypted. Recording, transcripts and AI notes are the parts an encrypted meeting gives up.' },
      { q: 'Can I get a transcript afterwards?', a: 'Live captions are for the live meeting. For a written record, record the meeting: a recorded meeting can be transcribed and summarised into AI notes, if your workspace has switched them on.' },
    ],
  },
  {
    slug: 'local-recording',
    icon: 'play',
    label: 'Local recording',
    metaTitle: 'Record a Meeting on Your Device, in Your Language',
    metaDescription: 'Any participant can record the meeting locally in the browser, in the audio language they chose. The file stays on their device; nothing is uploaded.',
    eyebrow: 'Local recording',
    title: 'Record on your own device,',
    titleAccent: 'in the language you chose',
    lead: 'Someone following a meeting in Hindi can keep a recording in Hindi. Local recording captures the presenter or shared screen you are watching plus the audio you selected — original or your translation — encodes it in your browser and saves it to your downloads. Nothing leaves your device, and it is available on every plan, Free included.',
    steps: [
      { title: 'Choose what you hear', body: 'Original audio, or spoken translation in your language. The recording follows that choice and keeps it fixed while recording.' },
      { title: 'Start from Settings', body: '“Record locally (this device)” starts the recorder; a LOCAL REC indicator stays visible the whole time.' },
      { title: 'Stop and keep the file', body: 'Stop, or leave the meeting, and the browser saves a standard video file to your downloads.' },
    ],
    capabilities: [
      { icon: 'play', title: 'On-device encoding', body: 'Your browser does the encoding with your own CPU and memory; the platform runs nothing for it.' },
      { icon: 'globe', title: 'Your audio language', body: 'Records exactly the audio you selected — original, or the single translated voice you chose — never every language in the meeting.' },
      { icon: 'video', title: 'The presenter you are watching', body: 'The main tile on your screen — another participant’s camera or shared screen at the moment you press record (your own tile is not recorded).' },
      { icon: 'lock', title: 'Nothing uploaded', body: 'No upload, no cloud copy, no server recording job. The host’s cloud recording, if any, is completely separate.' },
      { icon: 'eye-off', title: 'AI voices excluded', body: 'Assistant voices and other languages never enter the file, only the audio you chose to hear.' },
      { icon: 'toggle', title: 'Clear state, clean stop', body: 'A visible LOCAL REC indicator, one file per recording, and language switching paused while it runs.' },
    ],
    audiences: {
      title: 'Who records locally',
      items: [
        { icon: 'globe', title: 'Participants following in another language', body: 'Keep the meeting in the language you actually followed it in, so replaying it later is as easy as attending was — not a second pass through the original.' },
        { icon: 'users', title: 'Learners and new team members', body: 'Save a walkthrough, a demo or a training session to watch again at your own pace, pausing on the parts you need to repeat.' },
        { icon: 'clock', title: 'Teams on the Free plan', body: 'Local recording is included on every plan, so you can keep a copy of a meeting without a paid plan for cloud recording.' },
      ],
    },
    sections: [
      { eyebrow: 'Why local', title: 'Twenty participants, each with their own file, zero server load.',
        body: 'Cloud recording produces one file for the meeting in the meeting’s audio. Local recording gives each participant a personal file in the language they chose — across the up-to-five languages a meeting runs at once — without the platform encoding a stream per person. The compute is theirs, the file is theirs.',
        bullets: ['Standard WebM (Chromium, Firefox) or MP4 (Safari) files', 'Files play in any modern player; a long recording lives in the browser’s memory until saved', 'A closed tab loses an unsaved recording — stop first'] },
      { eyebrow: 'Before you press record', title: 'A short checklist for a clean recording.',
        body: 'Local recording keeps exactly what you chose at the moment you pressed record, so a few seconds of preparation make the file far more useful afterwards. Settle your language and the view you want first, then start, and stop before you close the tab.',
        bullets: ['Pick your audio language first — language switching is paused while the recorder runs', 'Put the presenter or shared screen you want on your main tile before you start', 'Keep the tab open until the file has saved to your downloads', 'Recording other people may need their consent where you are — ask before you start'] },
      { eyebrow: 'Plans and limits', title: 'On every plan, as long as the meeting runs.',
        body: `Local recording is included on Free, Pro and Business. A recording can only be as long as the meeting it captures: Free meetings run up to 30 minutes, and Pro and Business meetings up to 8 hours each, with unlimited meetings a month. Cloud recording — the host’s single recording in the workspace — comes with ${REGION.cloudPlan}; the pricing page lists what each plan includes.`,
        bullets: ['Local recording: every plan, Free included', 'Free: meetings up to 30 minutes, up to 50 people', 'Pro and Business: unlimited meetings a month, up to 8 hours each; up to 100 people on Pro, 300 on Business'] },
    ],
    comparison: {
      eyebrow: 'Local vs cloud recording',
      title: 'Your personal copy, or the meeting’s record',
      intro: 'The two kinds of recording do different jobs and run independently of each other: a participant recording locally never changes whether the host records to the cloud.',
      columns: ['', 'Local recording', 'Cloud recording'],
      rows: [
        ['Who starts it', 'Any participant, for themselves', 'The host'],
        ['Audio', 'The language you chose to hear — original or your translation', 'The meeting’s audio'],
        ['Where the file lives', 'On your own device; nothing uploaded', 'In the workspace, under access control'],
        ['Transcript and AI notes', 'No — the file stays on your device', 'Yes, when the workspace has AI notes switched on'],
        ['Plans', 'Every plan, Free included', `${REGION.cloudPlan} — see pricing`],
      ],
    },
    related: ['recordings', 'live-translation', 'video-meetings'],
    securityNote: 'Local recording only captures media your browser already receives as a participant. It never contacts our servers, and it does not change whether a host records the meeting to the cloud.',
    faq: [
      { q: 'Does local recording upload anything?', a: 'No. The recording is encoded in your browser and saved to your device. There is no upload and no server-side recording job.' },
      { q: 'Which audio is in the file?', a: 'Exactly what you selected to hear when you pressed record: the original speakers, or the one translated voice you chose. Other languages and assistant voices are never included.' },
      { q: 'Can I record a meeting in a translated language?', a: 'Yes. Choose spoken translation in your language before you start, and the recording keeps that language for its whole length.' },
      { q: 'What format do I get?', a: 'A standard browser recording: WebM in Chromium and Firefox, MP4 in Safari. It plays in any modern player.' },
      { q: 'Is local recording on the Free plan?', a: 'Yes. Local recording is included on every plan. Free meetings run up to 30 minutes, so a Free recording is up to 30 minutes long.' },
      { q: 'Does the host get a copy of my local recording?', a: 'No. The file is saved to your device and nothing is uploaded, so nobody else receives it unless you share it yourself.' },
      { q: 'Can I get AI notes from a local recording?', a: 'AI notes are made from the host’s cloud recording in the workspace. A local recording stays on your device and is never uploaded, so it is not used for notes.' },
    ],
  },
  {
    slug: 'video-meetings',
    icon: 'video',
    label: 'Video meetings',
    metaTitle: 'Video Conferencing App in Your Browser, Up to 4K',
    metaDescription:
      'Browser video meetings in up to 4K with screen sharing, whiteboard, breakout rooms, background blur and full host controls. Guests join from a link; encryption optional.',
    eyebrow: 'Video meetings',
    steps: [
      { title: 'Create or schedule', body: 'A personal room, an instant meeting or a scheduled meeting with an invite link and calendar file.' },
      { title: 'Everyone joins from a link', body: 'Guests join in the browser with no account; the waiting room, passcode and lock stay in your hands.' },
      { title: 'Run it with the tools in the room', body: 'Screen share, whiteboard, breakouts — and live translation for every participant.' },
    ],
    related: ['live-translation', 'live-captions', 'recordings', 'ai'],
    title: 'A 4K video conferencing app,',
    titleAccent: 'straight from the browser',
    lead: 'One-click, no-download meetings with video up to 4K, studio-grade audio and everything a real meeting needs — screen share, whiteboard, breakouts and full host controls. Everyone speaks and follows in their own language. Encrypted in transit, with end-to-end encryption available per meeting.',
    capabilities: [
      { icon: 'video', title: 'Video up to 4K', body: 'Crisp, adaptive video up to 4K with resolution presets and a low-data mode — sharp faces on a good camera and connection, steady video on a weak one.' },
      { icon: 'mic', title: 'Studio audio + AI noise removal', body: 'Full-band 48 kHz audio with AI noise suppression that keeps keyboards, traffic and background chatter out of the meeting.' },
      { icon: 'layers', title: 'Screen share & annotate', body: 'Share a screen, window or tab with system audio, and draw on top of it with the shared whiteboard.' },
      { icon: 'users', title: 'Breakout rooms', body: 'Split into up to ten breakout rooms with per-person or round-robin assignment, then pull everyone back.' },
      { icon: 'globe', title: 'Translation both ways', body: 'Everyone speaks their own language; the host and every other participant follow in theirs as captions or spoken audio.' },
      { icon: 'image', title: 'Background blur & backgrounds', body: 'Blur your background or drop in a virtual scene — including your own uploaded image.' },
      { icon: 'shield', title: 'Full host controls', body: 'Waiting room, lock, password, mute-all, mute-on-entry, co-hosts, remove and ban — you run the meeting.' },
      { icon: 'route', title: 'Personal room & short links', body: 'A stable personal meeting room plus clean, Zoom-style short join links — guests join from a browser, no account.' },
      { icon: 'record', title: 'Recording and AI notes', body: 'Record to the cloud or locally on your own device, and turn recorded meetings into a summary and action items.' },
    ],
    audiences: {
      title: 'What teams use it for',
      items: [
        { icon: 'users', title: 'Team meetings', body: 'Daily stand-ups, planning sessions and reviews from one reusable link, with screen sharing and a whiteboard for working through the detail together.' },
        { icon: 'chat', title: 'Client and customer calls', body: 'Send a link, and the client joins in their browser with no account and no download — and follows you in their own language if they prefer.' },
        { icon: 'doc', title: 'Training and classes', body: 'Teach from the browser, split the group into breakout rooms, see who attended each session and send AI notes from the recording afterwards.' },
      ],
    },
    sections: [
      { eyebrow: 'No download', title: 'A video conferencing app that is just a link.',
        body: 'Ollasync runs in a modern browser on desktop or mobile. Hosts run meetings from the browser and invited guests join from a link, with nothing to install and no account to create. A meeting link is reusable across sessions and can carry a passcode, which travels with the invitation and its calendar file — so a weekly meeting keeps the same link every week. The invitation email can also carry a short message from the host.',
        bullets: ['Desktop or mobile, in a modern browser', 'Guests need no account and no seat', 'Reusable links with an optional passcode', 'Invitations with a calendar file and an optional note from the host'] },
      { eyebrow: 'Every language in the room', title: 'Speak your own language. Everyone follows in theirs.',
        body: `Live translation is built into the meeting. Each participant picks a language and follows the speaker as live captions or as spoken audio — and it works both ways, so the host follows guests in their own language too. ${LANG_COUNT} languages are available, and one meeting can run up to ${LANGS_PER_SESSION} different languages at the same time.`,
        bullets: ['Captions and spoken translation are independent choices per person', 'Translation runs a beat behind the speaker, like an interpreter', 'No translation bot joins the call'] },
      { eyebrow: 'After the meeting', title: 'Attendance, a wrap-up email and AI notes.',
        body: 'Every past session keeps its attendance — who joined — in the meeting’s session history in the dashboard. A wrap-up email can reach the host when a meeting ends. Record a meeting and it can be transcribed and summarised into notes with a summary, the key topics and the action items, which the host can send to everyone invited in one step. Attendance, the wrap-up email and automatic notes are each switches in the workspace settings.',
        bullets: ['Attendance kept for every past session', 'Optional wrap-up email to the host', 'AI notes from recorded meetings — opt-in per workspace'] },
      { eyebrow: 'Plans and limits', title: 'Free to start, per seat when you grow.',
        body: `The Free plan runs 30-minute meetings for up to 50 people. Pro and Business run unlimited meetings a month, up to 8 hours each, for up to 100 people on Pro and 300 on Business. Seats are for hosts — guests never need one. Business adds single sign-on (OIDC, Entra ID). Annual billing saves ${REGION.annualSaving}; the pricing page has every plan side by side.`,
        bullets: [`Free: ${PRICE.free}, 30-minute meetings, up to 50 people, 4 h translated voice a month`, `Pro: ${PRICE.pro} per seat a month (${PRICE.proYear} billed annually), 20 h translated voice a month${REGION.cloudPlan === 'Pro' ? ', cloud recording' : ''}`, `Business: ${PRICE.business} per seat a month (${PRICE.businessYear} billed annually), unlimited translated voice, ${REGION.cloudPlan === 'Business' ? 'cloud recording, ' : ''}SSO`] },
      { eyebrow: 'Security and deployment', title: 'Encrypted in transit, end-to-end when you need it.',
        body: 'Meeting media is encrypted in transit on every call. For sensitive conversations, turn on end-to-end encryption for that meeting: live translation still works, but the meeting cannot be recorded, transcribed or summarised — a deliberate trade. Ollasync runs in the browser as a cloud service and is also offered self-hosted for regulated industries such as healthcare, legal, finance and government. Controls and a data-processing agreement are set out on the security and DPA pages.' },
    ],
    securityNote:
      'Meeting media is encrypted in transit on every call, with end-to-end encryption available per meeting for video, audio and screen share — encrypted in the browser under a key held by the participants. The security page sets out each layer.',
    faq: [
      { q: 'Do participants need to install anything?', a: 'No. Meetings run in any modern browser on desktop or mobile, with no download. Invited guests can join from a link without an account, gated by your waiting room.' },
      { q: 'Is there a free plan?', a: `Yes. The Free plan is ${PRICE.free} with 30-minute meetings for up to 50 people. Pro and Business add unlimited meetings a month, up to 8 hours each, for up to 100 people on Pro and 300 on Business.` },
      { q: 'How many people can join?', a: 'Up to 300 people on Business, 100 on Pro and 50 on Free. See the pricing page for each plan’s limits.' },
      { q: 'How long can a meeting last?', a: 'Up to 30 minutes on Free, and up to 8 hours on Pro and Business, with unlimited meetings a month on both.' },
      { q: 'Do I need a 4K camera?', a: 'To send 4K you need a camera that captures it and a connection that can carry it. Video adapts down automatically when either is missing, and a low-data mode is there for weak networks.' },
      { q: 'Are meetings end-to-end encrypted?', a: 'Meeting media is always encrypted in transit. End-to-end encryption is optional per meeting and covers video, audio and screen share; live translation still works, but an end-to-end encrypted meeting cannot be recorded or summarised. See the security page for each layer.' },
      { q: 'Do guests need a paid seat?', a: 'No. Seats are for the people who host meetings; guests join from a link at no cost.' },
      { q: 'Can Ollasync be self-hosted?', a: 'Ollasync runs as a cloud service in the browser, and is also offered self-hosted for regulated industries such as healthcare, legal, finance and government. Contact us to discuss it.' },
    ],
  },
  {
    slug: 'ai',
    icon: 'sparkles',
    label: 'AI note taker',
    metaTitle: 'AI Note Taker for Meetings: Notes & Action Items',
    metaDescription:
      'Ollasync’s AI note taker turns each recorded meeting into a transcript, summary, key topics and action items, shared in one step. No bot joins the call.',
    eyebrow: 'AI note taker',
    title: 'An AI note taker',
    titleAccent: 'with no bot in your meeting',
    lead: 'Record a meeting and Ollasync turns it into AI meeting notes: a transcript, a meeting summary, the key topics and a list of action items. Send the notes to everyone invited in one step, or ask an assistant about what was said. Nothing extra joins your call — the AI works after the meeting, on its recording, and only when your workspace switches it on.',
    stepsTitle: 'From recorded meeting to shared notes',
    steps: [
      { title: 'Switch notes on', body: 'AI is opt-in. Automatic notes is a switch in the workspace settings; until it is on, nothing is transcribed or summarised.' },
      { title: 'Record the meeting', body: 'The host records the meeting as usual. Everyone in the meeting can see it is being recorded — there is no silent capture.' },
      { title: 'Notes after the meeting', body: 'When the meeting ends, its recording is transcribed and summarised: a summary, the key topics and the action items, with the transcript behind them.' },
      { title: 'Send them or ask them', body: 'From the recording, send the notes to everyone on the invite list or to addresses you type, in one step — or ask the assistant a question about the meeting.' },
    ],
    related: ['recordings', 'live-captions', 'live-translation', 'video-meetings'],
    capabilities: [
      { icon: 'doc', title: 'Full transcript', body: 'A recorded meeting is transcribed, so you can read back through what was actually said instead of relying on memory or someone’s shorthand.' },
      { icon: 'sparkles', title: 'Meeting summary', body: 'A concise summary written from the meeting’s own transcript, so someone who missed the call can catch up before the next one.' },
      { icon: 'layers', title: 'Key topics', body: 'The main subjects the meeting covered, listed so you can see at a glance what was discussed and find the part you need.' },
      { icon: 'check-circle', title: 'Action items', body: 'The to-dos raised in the conversation, pulled into a list so follow-up does not depend on who happened to be writing things down.' },
      { icon: 'chat', title: 'Ask the assistant', body: 'Ask questions about a recorded meeting — the summary, the action items, what was said about a topic — and get answers drawn from its transcript.' },
      { icon: 'users', title: 'Send notes in one step', body: 'From the recording, send the AI notes to everyone on the invite list, or to addresses you type in — no copying and pasting into an email.' },
    ],
    audiences: {
      title: 'Who uses the AI note taker',
      items: [
        { icon: 'doc', title: 'Trainers and educators', body: 'Record a session and send everyone on the invite list the summary, the key topics and the action items afterwards — the same notes for every learner, without writing them up yourself.' },
        { icon: 'chat', title: 'Client and customer calls', body: 'Keep your attention on the client instead of your notepad. Afterwards, the summary and action items give you a clear record of what was asked for and what happens next.' },
        { icon: 'users', title: 'Team meetings and stand-ups', body: 'Send the action items to the whole team straight after the meeting, and let colleagues who could not attend catch up from the summary or by asking the assistant.' },
      ],
    },
    sections: [
      { eyebrow: 'What the notes contain', title: 'A summary, the key topics and the action items — with the transcript behind them.',
        body: 'AI meeting notes in Ollasync are built from the meeting’s recording. The transcript is the full record of what was said. The meeting summary condenses it into something a colleague can read before the next call. The key topics show what the conversation covered, and the action items pull out the follow-ups that were raised — so the work that comes out of a meeting is written down without anyone being assigned to take minutes.',
        bullets: ['Transcript — what was said, from the recording', 'Summary — the meeting condensed for people who missed it', 'Key topics — what was covered, at a glance', 'Action items — the follow-ups raised in the conversation'] },
      { eyebrow: 'Better notes', title: 'Tips for clearer AI meeting notes.',
        body: 'Notes are only as good as the recording they come from. A few meeting habits make the transcript cleaner and the action items easier to pick out — and they make the meeting itself easier to follow.',
        bullets: ['Use a headset or a decent microphone, in a quiet room', 'Let people finish before replying — overlapping voices are harder to transcribe', 'Say decisions and to-dos out loud, with who owns each one and when it is due', 'Recap the next steps in the last few minutes of the meeting', 'Remember to record: a meeting that was not recorded has no notes'] },
      { eyebrow: 'Privacy and control', title: 'Opt-in, visible, and kept under your access control.',
        body: 'An AI note taker should never be a surprise. In Ollasync the AI is off until your workspace switches it on, and it only works from recordings — and recording is visible to everyone in the meeting. Recordings and transcripts stay in your workspace, available only to the people the host allows and never through a public link. How long they are kept is the host’s choice.',
        bullets: ['Opt-in per workspace — automatic notes and sending notes are separate switches in workspace settings', 'Recording is shown to everyone in the meeting; there is no silent capture', 'Recordings and transcripts under access control, never a public link', 'Retention is the host’s choice', 'Never runs on end-to-end encrypted meetings'] },
      { eyebrow: 'Encrypted meetings', title: 'No notes for end-to-end encrypted meetings — by design.',
        body: 'End-to-end encryption is an optional, per-meeting choice. An encrypted meeting cannot be recorded, transcribed or summarised, so it produces no AI notes. That is a deliberate trade: for the conversations that need the strongest privacy, you give up the recording and the notes. Live translation still works inside an encrypted meeting, so everyone can follow it in their own language.' },
      { eyebrow: 'Meetings in more than one language', title: 'Follow live in your language; read the notes afterwards.',
        body: `During the meeting, each participant can follow the speaker in their own language — as live captions or spoken audio, in any of the ${LANG_COUNT} languages Ollasync supports. The AI notes are a separate step that comes afterwards, from the meeting’s recording. Use live translation to keep everyone in the conversation, and the notes to keep a record of it.` },
    ],
    comparison: {
      eyebrow: 'AI note taker vs bot note takers',
      title: 'Notes built into the meeting, not a bot that joins it',
      intro: 'A common way to get AI meeting notes is to invite a separate note-taking bot, which joins the call as an extra participant so it can capture what is said. Ollasync’s AI note taker is part of the meeting platform itself. Here is how the two approaches differ in practice.',
      columns: ['', 'Built-in AI note taker (Ollasync)', 'Separate note-taking bot'],
      rows: [
        ['In the meeting', 'Nothing extra joins the call', 'Usually appears as an additional attendee'],
        ['When notes are made', 'After the meeting, from its recording', 'Depends on the tool'],
        ['Who decides it runs', 'Your workspace switches AI on or off', 'Often whoever invited the bot'],
        ['Where notes are kept', 'With the recording, in your workspace, under access control', 'In the note-taking service’s own account'],
        ['What participants see', 'Recording is visible to everyone in the meeting', 'Depends on how the bot announces itself'],
        ['Extra accounts', 'None beyond your Ollasync workspace', 'A separate service with its own settings'],
      ],
    },
    securityNote:
      'The AI note taker works from the meeting’s own recording and transcript, after the meeting, and only in workspaces that have switched it on. Recordings and transcripts stay in your workspace under access control, never behind a public link, and the host decides how long they are kept. End-to-end encrypted meetings are never recorded, transcribed or summarised.',
    faq: [
      { q: 'What is an AI note taker?', a: 'Software that turns a meeting into written notes for you. In Ollasync it is built into the meeting platform: a recorded meeting becomes a transcript, a summary, the key topics and the action items, without anyone taking minutes by hand.' },
      { q: 'Does a bot join my meeting?', a: 'No. Nothing extra joins the live call. The AI runs after the meeting on its recording, and only when your workspace has switched it on.' },
      { q: 'Does it take notes live, during the meeting?', a: 'No — notes are produced from the recording after the meeting ends, so a meeting needs to be recorded to get notes. During the meeting, live captions show what is being said.' },
      { q: 'How do I share the meeting notes?', a: 'From the recording, the host can send the notes to everyone on the invite list, or to addresses they type, in one step.' },
      { q: 'Can I ask questions about a meeting?', a: 'Yes. An assistant answers questions about a recorded meeting — the summary, the action items, what was said — from that meeting’s transcript.' },
      { q: 'Is the AI on by default?', a: 'No. AI is opt-in per workspace. Automatic notes and sending notes are switches in the workspace settings, so your workspace decides whether they are used.' },
      { q: 'Which meetings never get notes?', a: 'Meetings that were not recorded, and end-to-end encrypted meetings — an encrypted meeting cannot be recorded, transcribed or summarised. Live translation still works in it.' },
      { q: 'Who can see the notes and transcripts?', a: 'Recordings and transcripts stay in your workspace under access control — only the people the host allows, never a public link — and the host chooses how long they are kept.' },
    ],
  },

  {
    slug: 'recordings',
    icon: 'play',
    label: 'Meeting recordings',
    metaTitle: 'Meeting Recordings — Private & Access-Controlled',
    metaDescription:
      'Record meetings to your workspace, restricted to authorised viewers, with transcripts and AI notes. Audio-only option and retention on your terms.',
    eyebrow: 'Recordings',
    stepsTitle: 'Record, keep, follow up',
    steps: [
      { title: 'Record to the cloud', body: 'The host starts and stops recording; everyone in the meeting can see that it is being recorded.' },
      { title: 'Stored in your workspace', body: 'Access-controlled: only the people the host allows can watch it, never through a public link.' },
      { title: 'Transcribe, summarise, share', body: 'Turn a recording into a transcript and AI notes, or let participants keep their own local copy in their language.' },
    ],
    related: ['local-recording', 'ai', 'video-meetings'],
    title: 'Recordings that stay',
    titleAccent: 'under your control',
    lead: 'Capture meetings for replay and records — stored in your workspace, restricted to the people you authorise, kept for as long as you decide, and ready to transcribe and summarise with AI. Recording is always visible to everyone in the meeting.',
    capabilities: [
      { icon: 'play', title: 'One-click capture', body: 'Start and stop recording during a meeting, with a clear on-screen indicator for everyone in it.' },
      { icon: 'file-lock', title: 'Access-restricted', body: 'Playback is limited to the people the host allows — not a public URL that leaks.' },
      { icon: 'mic', title: 'Audio-only option', body: 'Capture audio only when that’s all you need — smaller files, faster to review and transcribe.' },
      { icon: 'sparkles', title: 'Transcripts & AI notes', body: 'Turn a recording into a transcript with a summary, the key topics and action items, when your workspace has AI switched on.' },
      { icon: 'eye-off', title: 'No silent capture', body: 'Recording is explicit and shown to everyone in the meeting, so nobody is recorded without knowing it.' },
      { icon: 'clock', title: 'Retention & deletion', body: 'Keep, download or delete recordings under your own policy, with recording activity in the audit trail.' },
    ],
    audiences: {
      title: 'What teams record',
      items: [
        { icon: 'doc', title: 'Training sessions', body: 'Record a session for people who missed it or want to go over it again, then send the AI notes to everyone on the invite list.' },
        { icon: 'chat', title: 'Client and project meetings', body: 'Keep a record of what was discussed, with a transcript and action items you can come back to when a detail is disputed or forgotten.' },
        { icon: 'users', title: 'Team updates', body: 'Let colleagues who could not attend catch up from the recording or its summary instead of holding the meeting a second time.' },
      ],
    },
    sections: [
      { eyebrow: 'Cloud or local', title: 'Two kinds of recording, for two different jobs.',
        body: 'Cloud recording is the host’s record of the meeting: one recording, kept in the workspace under access control, and the source for transcripts and AI notes. Local recording is a participant’s personal copy: recorded on their own device, in the language they are listening to, with nothing uploaded. The two are independent — a participant’s local copy never changes whether the host records to the cloud.',
        bullets: [`Cloud recording: the host’s recording in the workspace — comes with ${REGION.cloudPlan}`, 'Local recording: each participant’s own copy — included on every plan', 'Transcripts and AI notes come from the cloud recording'] },
      { eyebrow: 'Access and retention', title: 'Only the people you allow, for as long as you decide.',
        body: 'Recordings and their transcripts live in your workspace under access control. Only the people the host allows can watch them, and they are never published behind a public link. Retention is the host’s choice: keep a recording as long as it is useful, download it, or delete it. Access control and audit logging are described on the security page, and a data-processing agreement is available.',
        bullets: ['Access limited to the people the host allows', 'Never a public link', 'Keep, download or delete on your own schedule', 'A data-processing agreement is available'] },
      { eyebrow: 'From recording to notes', title: 'Turn an hour of video into a page of notes.',
        body: 'With AI notes switched on for the workspace, a recorded meeting is transcribed and summarised after it ends: a summary, the key topics and the action items. From the recording, the host can send those notes to everyone on the invite list, or to addresses they type, in one step — and anyone with access can ask an assistant questions about the meeting.' },
      { eyebrow: 'Plans and privacy', title: 'Everyone knows when a meeting is recorded.',
        body: 'Recording is always visible to the people in the meeting. For the most sensitive conversations, choose end-to-end encryption instead, which keeps a meeting unrecorded. A recording runs as long as the meeting it captures.',
        bullets: ['No recording, transcript or notes in end-to-end encrypted meetings — a deliberate trade', 'No silent capture: everyone in the meeting can see it is being recorded', 'Free meetings run up to 30 minutes; Pro and Business meetings up to 8 hours each', 'Meetings hold up to 300 people on Business, 100 on Pro and 50 on Free'] },
    ],
    securityNote:
      'Recordings are access-controlled and stored privately in your workspace, never behind a public link, and kept for as long as the host decides. End-to-end encrypted meetings cannot be recorded, transcribed or summarised — they are deliberately kept un-recordable.',
    faq: [
      { q: 'Where are recordings stored?', a: 'Privately in your workspace, under access control — never behind a public link.' },
      { q: 'Who can watch a recording?', a: 'Only the people the host allows. Recordings are access-restricted, not shared via public links.' },
      { q: 'Can participants tell a meeting is being recorded?', a: 'Yes. Recording is explicit and visible to everyone in the meeting; there is no silent capture.' },
      { q: 'Which plans include cloud recording?', a: `Cloud recording comes with ${REGION.cloudPlan}. Local recording — each participant’s own copy on their device — is included on every plan, Free too. The pricing page lists what each plan includes.` },
      { q: 'Can participants keep their own copy?', a: 'Yes, with local recording: any participant can record the meeting on their own device, in the language they are listening to, with nothing uploaded. It is separate from the host’s cloud recording.' },
      { q: 'How long are recordings kept?', a: 'As long as the host chooses. Keep, download or delete recordings under your own retention policy.' },
      { q: 'Can a recording be transcribed and summarised?', a: 'Yes, when your workspace has AI notes switched on. A recorded meeting becomes a transcript, a summary, the key topics and the action items, which the host can send to everyone invited in one step.' },
      { q: 'Can I record an encrypted meeting?', a: 'No. An end-to-end encrypted meeting cannot be recorded, transcribed or summarised — a deliberate trade for privacy — so recording is hidden in those meetings. Live translation still works in them.' },
    ],
  },

];
