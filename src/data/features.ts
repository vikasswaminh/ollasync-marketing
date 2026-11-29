import { LANG_COUNT, LANGS_PER_SESSION, LANG_LIST_SENTENCE } from './languages';
// Product feature pages. Claims are whitepaper-accurate (cloud SaaS; a self-hosted option exists for regulated industries):
//  - meeting media = encrypted in transit (DTLS-SRTP); OPT-IN per-meeting end-to-end encryption (NOT default)
//  - in-meeting chat/DMs = server-blind ONLY inside an E2EE meeting; otherwise transit-encrypted + server-side
//  - recordings = access-controlled, in your workspace; AI = opt-in, post-meeting, never on E2EE meetings
//  - do NOT claim standalone MLS "team messaging" (not shipped), SOC2/ISO, or self-host specifics (install steps, infrastructure).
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
  /** Deeper, alternating sections under the capability grid (the "truly detailed" part of a feature page). */
  sections?: { eyebrow: string; title: string; body: string; bullets?: string[] }[];
  /** Cross-links rendered as "Works with" (feature slugs, 'use-cases/<slug>', or '/languages'). */
  related?: string[];
}

export const FEATURES: Feature[] = [
  {
    slug: 'live-translation',
    icon: 'globe',
    label: 'Live translation',
    metaTitle: 'Real-Time Meeting Translation: Voice & Captions',
    metaDescription: `Live AI translation built into the video meeting: each participant hears the speaker in their own language or reads translated captions. ${LANG_COUNT} languages, no bot, no add-on.`,
    eyebrow: 'Real-time translation',
    title: 'Speak once.',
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
        body: 'In the big meeting suites, live voice translation is usually a paid add-on or a per-listener licence, and third-party translators join your call as a bot or run as a separate desktop app. In OllaSync the speaker’s voice is translated inside the meeting itself, for every participant, on per-seat plans that start free.',
        bullets: ['Guests choose their language without an account or an install', 'Captions and spoken audio are separate, per-person choices', 'One meeting link for every region — no parallel sessions per language'] },
      { eyebrow: 'For India-first teams', title: 'Speak in English. Be heard in Kannada, Tamil or Hindi.',
        body: 'A lot of technical work in India happens in English with colleagues and customers who think in their mother tongue. Ten Indian languages are shipped — Hindi, Kannada, Tamil, Telugu, Marathi, Bengali, Gujarati, Malayalam, Punjabi and Urdu — with voices chosen for a natural Indian-English accent, so a technical walkthrough or customer call lands the way it is spoken in a real room.',
        bullets: ['Participants switch language mid-meeting without interrupting the speaker', 'One meeting, one delivery, every region follows', 'Captions to read, spoken audio on top for listening — each person decides'] },
      { eyebrow: 'Honest about the edges', title: 'Machine translation of live speech — great for meetings, not certified interpretation.',
        body: 'Translation follows a beat behind the speaker. Recognition quality follows microphone quality: a headset in a quiet room translates far better than a laptop mic in a café. For legal or medical settings where a certified interpreter is required, use one — we say that plainly rather than let you discover it in the wrong meeting.',
        bullets: [`Up to ${LANGS_PER_SESSION} distinct languages per meeting`, 'End-to-end encrypted meetings have no server-readable audio, so translation is not available in them', 'Translated voice: 2 hours a month on Free, 20 on Pro, unlimited on Business — see pricing'] },
    ],
    related: ['live-captions', 'video-meetings', 'ai', '/languages'],
    securityNote: 'Translation runs on the meeting’s live audio on our hosted service and is not stored as audio; captions are delivered live to the participants who asked for them. An end-to-end encrypted meeting has no server-readable audio, so translation is not available inside it — hosts choose per meeting.',
    faq: [
      { q: 'Which languages are supported?', a: `${LANG_COUNT}: ${LANG_LIST_SENTENCE}. Every one of them is available as captions and as spoken audio.` },
      { q: 'How many languages can one meeting run at once?', a: `Up to ${LANGS_PER_SESSION} different languages in one meeting, each participant choosing their own.` },
      { q: 'Is it real-time?', a: 'It runs live, a beat behind the speaker. Captions appear as people speak and refine as the sentence completes; spoken audio follows a moment later.' },
      { q: 'Does a translation bot join the meeting?', a: 'No. Translation is part of the OllaSync meeting itself — nothing extra joins the call, and guests need no app or account.' },
      { q: 'Does it replace a human interpreter?', a: 'It is machine translation of live speech: excellent for following a meeting, not a substitute for a certified interpreter in legal or medical settings.' },
      { q: 'What about technical vocabulary?', a: 'Common technical terms — protocol, tool and product names from networking, software, cloud and AI — are kept in English inside the translation instead of being turned into textbook words.' },
    ],
  },
  {
    slug: 'live-captions',
    icon: 'doc',
    label: 'Live captions',
    metaTitle: 'Live Translated Captions for Video Meetings',
    metaDescription: 'Real-time captions for every meeting participant: read the speaker’s own language, or translated captions in yours. Per-person choice, in the browser, no download.',
    eyebrow: 'Live captions',
    title: 'Every word on screen,',
    titleAccent: 'in the language each person reads',
    lead: 'Live captions run continuously while people talk. Each participant can read the original language for accessibility or switch to translated captions — independently, from the same menu.',
    steps: [
      { title: 'Turn captions on', body: 'One click in the Captions menu. Captions render as people speak and refine as each sentence completes.' },
      { title: 'Pick the language you read', body: 'Same-language captions of the original, or translated captions in any shipped language.' },
      { title: 'Keep the speaker in view', body: 'Captions sit over the stage with the speaker’s name, so a meeting with several speakers stays easy to follow.' },
    ],
    capabilities: [
      { icon: 'doc', title: 'Same-language captions', body: 'Read exactly what is being said — the accessibility baseline for every participant, in every meeting.' },
      { icon: 'globe', title: 'Translated captions', body: `Captions in any of the ${LANG_COUNT} shipped languages, with common technical terms kept in English.` },
      { icon: 'users', title: 'Speaker attribution', body: 'Each caption line carries the name of the person speaking, so multi-speaker meetings read like a transcript.' },
      { icon: 'zap', title: 'Low-latency lines', body: 'Interim captions appear immediately and settle as the sentence completes — the way live captioning should feel.' },
      { icon: 'toggle', title: 'Per-person choice', body: 'Captions are a personal meeting setting: each participant turns them on and chooses their own language.' },
      { icon: 'shield', title: 'Respects encryption', body: 'End-to-end encrypted meetings have no server-readable audio, so captions are not available inside them — by design.' },
    ],
    sections: [
      { eyebrow: 'Accessibility first', title: 'Captions are the baseline, translation is the upgrade.',
        body: 'Same-language captions help colleagues with hearing loss, people in noisy rooms, second-language listeners and anyone who retains more by reading. Translated captions build on the same stream, so turning on translation never removes the accessibility baseline for everyone else.' },
    ],
    related: ['live-translation', 'video-meetings', '/languages'],
    securityNote: 'Captions are generated from the live audio on our hosted service and delivered to the participants who asked for them; they are not stored as audio. End-to-end encrypted meetings exclude captions because the server cannot read their audio.',
    faq: [
      { q: 'Are captions on for everyone once the host enables them?', a: 'Captions are a per-person choice: each participant turns them on and picks the language they read.' },
      { q: 'Can captions and spoken translation be different languages?', a: 'Yes. They are independent choices, so someone can listen to spoken Hindi while reading English captions.' },
      { q: 'Can I get a transcript afterwards?', a: 'Recorded meetings can be transcribed and summarised from the recording; live captions themselves are for the live meeting.' },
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
    lead: 'Someone following a meeting in Hindi can keep a recording in Hindi. Local recording captures the presenter or shared screen you are watching plus the audio you selected — original or your translation — encodes it in your browser and saves it to your downloads. Nothing leaves your device.',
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
    sections: [
      { eyebrow: 'Why local', title: 'Twenty participants, each with their own file, zero server load.',
        body: 'Cloud recording produces one file for the meeting in the meeting’s audio. Local recording gives each participant a personal file in the language they chose — across the up-to-five languages a meeting runs at once — without the platform encoding a stream per person. The compute is theirs, the file is theirs.',
        bullets: ['Standard WebM (Chromium, Firefox) or MP4 (Safari) files', 'Files play in any modern player; a long recording lives in the browser’s memory until saved', 'A closed tab loses an unsaved recording — stop first'] },
    ],
    related: ['recordings', 'live-translation', 'video-meetings'],
    securityNote: 'Local recording only captures media your browser already receives as a participant. It never contacts our servers, and it does not change whether a host records the meeting to the cloud.',
    faq: [
      { q: 'Does local recording upload anything?', a: 'No. The recording is encoded in your browser and saved to your device. There is no upload and no server-side recording job.' },
      { q: 'Which audio is in the file?', a: 'Exactly what you selected to hear when you pressed record: the original speakers, or the one translated voice you chose. Other languages and assistant voices are never included.' },
      { q: 'What format do I get?', a: 'A standard browser recording: WebM in Chromium and Firefox, MP4 in Safari. It plays in any modern player.' },
    ],
  },
  {
    slug: 'video-meetings',
    icon: 'video',
    label: 'Video meetings',
    metaTitle: '4K Video Meetings in Your Browser, No Download',
    metaDescription:
      'Browser video meetings in up to 4K with screen sharing, whiteboard, breakout rooms, background blur and full host controls. Guests join from a link; encryption optional.',
    eyebrow: 'Video meetings',
    steps: [
      { title: 'Create or schedule', body: 'A personal room, an instant meeting or a scheduled meeting with an invite link and calendar file.' },
      { title: 'Everyone joins from a link', body: 'Guests join in the browser with no account; the waiting room, passcode and lock stay in your hands.' },
      { title: 'Run it with the tools in the room', body: 'Screen share, whiteboard, breakouts, polls, chat, reactions — and live translation for every participant.' },
    ],
    related: ['live-translation', 'live-captions', 'recordings', 'ai'],
    title: '4K video meetings,',
    titleAccent: 'straight from the browser',
    lead: 'One-click, no-download meetings with video up to 4K, studio-grade audio and everything a real meeting needs — screen share, whiteboard, breakouts, chat and full host controls. Encrypted in transit, with end-to-end encryption available per meeting.',
    capabilities: [
      { icon: 'video', title: 'Video up to 4K', body: 'Crisp, adaptive video up to 4K with resolution presets and a low-data mode — sharp faces on a good camera and connection, steady video on a weak one.' },
      { icon: 'mic', title: 'Studio audio + AI noise removal', body: 'Full-band 48 kHz audio with AI noise suppression that keeps keyboards, traffic and background chatter out of the meeting.' },
      { icon: 'layers', title: 'Screen share & annotate', body: 'Share a screen, window or tab with system audio, and draw on top of it with the shared whiteboard.' },
      { icon: 'users', title: 'Breakout rooms', body: 'Split into up to ten breakout rooms with per-person or round-robin assignment, then pull everyone back.' },
      { icon: 'chat', title: 'Chat, DMs, polls & reactions', body: 'In-meeting chat, 1:1 private messages, live polls, emoji reactions, raise-hand and spotlight.' },
      { icon: 'image', title: 'Background blur & backgrounds', body: 'Blur your background or drop in a virtual scene — including your own uploaded image.' },
      { icon: 'shield', title: 'Full host controls', body: 'Waiting room, lock, password, mute-all, mute-on-entry, co-hosts, remove and ban — you run the meeting.' },
      { icon: 'route', title: 'Personal room & short links', body: 'A stable personal meeting room plus clean, Zoom-style short join links — guests join from a browser, no account.' },
    ],
    securityNote:
      'Meeting media is encrypted in transit on every call, with end-to-end encryption available per meeting for video, chat and screen share — encrypted in the browser under a key held by the participants. The security page sets out each layer.',
    faq: [
      { q: 'Do participants need to install anything?', a: 'No. Meetings run in any modern browser with no download. Invited guests can join from a link without an account, gated by your waiting room.' },
      { q: 'Do I need a 4K camera?', a: 'To send 4K you need a camera that captures it and a connection that can carry it. Video adapts down automatically when either is missing, and a low-data mode is there for weak networks.' },
      { q: 'Are meetings end-to-end encrypted?', a: 'Meeting media is always encrypted in transit. End-to-end encryption is optional per meeting and covers video, chat and screen share; an end-to-end encrypted meeting cannot be recorded, transcribed or translated. See the security page for each layer.' },
      { q: 'How many people can join?', a: 'Up to 100 people on Pro and Business, and 20 on Free. See the pricing page for each plan’s limits.' },
    ],
  },
  {
    slug: 'ai',
    icon: 'sparkles',
    label: 'AI meeting notes',
    metaTitle: 'AI Meeting Notes — Summaries & Action Items',
    metaDescription:
      'AI meeting notes built into OllaSync: transcripts, summaries and action items from your recorded meetings, plus an assistant you can ask. No note-taking bot joins the call.',
    eyebrow: 'AI meeting notes',
    steps: [
      { title: 'Record the meeting', body: 'Cloud-record a meeting; the recording becomes the source for everything below.' },
      { title: 'Transcribe and summarise', body: 'One click turns the recording into a transcript, a clean summary and action items.' },
      { title: 'Share it or ask it', body: 'Send the notes to everyone invited, or ask questions about what was said and get answers grounded in the transcript.' },
    ],
    related: ['recordings', 'live-captions', 'live-translation'],
    title: 'Meet now, get the',
    titleAccent: 'notes and context after',
    lead: 'Record a meeting and OllaSync turns it into a transcript, a clean summary and a list of action items — then lets you ask questions about what was said. No note-taking bot joins your call: the AI works after the meeting, on the recordings your workspace chooses.',
    capabilities: [
      { icon: 'doc', title: 'Automatic transcripts', body: 'Recorded meetings are transcribed into timestamped text you can scan or share.' },
      { icon: 'sparkles', title: 'AI summaries', body: 'A concise summary and the key topics, generated from the meeting’s own transcript — no manual note-taking.' },
      { icon: 'check-circle', title: 'Action items', body: 'The decisions and to-dos pulled out of the conversation, so nothing gets lost after the call.' },
      { icon: 'chat', title: 'Ask about the meeting', body: 'Ask questions about a recorded meeting and get answers grounded in its transcript — the context is the meeting itself.' },
      { icon: 'users', title: 'Share in one step', body: 'Send the AI notes to everyone on the invite list, or to typed addresses, straight from the recording.' },
      { icon: 'toggle', title: 'Under your control', body: 'AI is opt-in per workspace. It runs after the meeting, on the recordings you choose, and never on end-to-end encrypted meetings.' },
    ],
    securityNote:
      'AI works from the meeting’s own transcript, on the recordings you choose. End-to-end encrypted meetings are excluded — an encrypted meeting has no server-readable transcript to work from.',
    faq: [
      { q: 'Does a bot join my meeting?', a: 'No. Nothing joins the live call. The AI runs after the meeting on its recording, and only when your workspace has switched it on.' },
      { q: 'Does it take notes live, during the meeting?', a: 'No — notes are produced from the recording after the meeting ends. During the meeting, live captions show what is being said.' },
      { q: 'Which meetings stay out of it?', a: 'End-to-end encrypted meetings. They carry no server-readable transcript, so there is nothing for AI to work from.' },
      { q: 'What does “context” mean?', a: 'The assistant answers from the meeting’s own transcript, so every answer is grounded in what was actually said in that meeting.' },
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
    steps: [
      { title: 'Record to the cloud', body: 'The host starts and stops recording; everyone in the meeting sees the indicator.' },
      { title: 'Stored in your workspace', body: 'Access-controlled, served through short-lived signed links, never a public bucket.' },
      { title: 'Transcribe, summarise, share', body: 'Turn a recording into a transcript and AI notes, or let participants keep their own local copy in their language.' },
    ],
    related: ['local-recording', 'ai'],
    title: 'Recordings that stay',
    titleAccent: 'under your control',
    lead: 'Capture meetings for replay and records — stored in your workspace, restricted to the people you authorise, and ready to transcribe and summarise with AI.',
    capabilities: [
      { icon: 'play', title: 'One-click capture', body: 'Start and stop recording during a meeting, with a clear on-screen indicator for everyone in it.' },
      { icon: 'file-lock', title: 'Access-restricted', body: 'Playback is limited to authorised viewers through short-lived signed links — not a public URL that leaks.' },
      { icon: 'mic', title: 'Audio-only option', body: 'Capture audio only when that’s all you need — smaller files, faster to review and transcribe.' },
      { icon: 'sparkles', title: 'Transcripts & AI notes', body: 'Turn any recording into a transcript with an AI summary and action items.' },
      { icon: 'globe', title: 'Private storage', body: 'Recordings are stored privately on our hosted service — short-lived signed links, never a public bucket.' },
      { icon: 'clock', title: 'Retention & deletion', body: 'Keep, download or delete recordings under your own policy, with recording activity in the audit trail.' },
    ],
    securityNote:
      'Recordings are access-controlled and stored privately in your workspace; playback uses short-lived signed links. Recording is server-side, so it is not available for end-to-end-encrypted meetings — those are correctly kept un-recordable.',
    faq: [
      { q: 'Where are recordings stored?', a: 'Privately in your workspace on our hosted service, reachable only through short-lived signed links — never a public bucket.' },
      { q: 'Who can watch a recording?', a: 'Only authorised viewers in your workspace. Recordings are access-restricted, not shared via public links.' },
      { q: 'Can I record an encrypted meeting?', a: 'No. Recording decodes media server-side, which an end-to-end-encrypted meeting deliberately prevents — so recording is hidden for E2EE meetings.' },
    ],
  },

];
