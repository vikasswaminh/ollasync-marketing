// Copy for the /translate/english-to-<slug>/ language-pair pages, one entry per non-English language in
// data/languages.ts. Everything here is specific to the pair, so the 18 pages do not read as one template with a
// name swapped in. Product statements stay inside content-engine/product-facts.json (F01–F28) and its `never` list:
// no accuracy or latency figures, no certifications, no integrations, no customer names, no statistics, nothing
// about how the engine works inside. Scenarios are plausible and generic (cities, never companies). Tips are advice
// to the people speaking, never claims about the engine. The first three `lines` are languagePages.ts's lines for
// the same language; the other three are our own translations of NEW_LINES, and the page labels all six as examples.
import { PRICE } from '../region';
import { EXAMPLE_LINES, LANGUAGE_PAGES } from './languagePages';

export interface PairLine { en: string; xx: string }
export interface LanguagePair {
  /** URL slug: the lowercase English name, used as /translate/english-to-<slug>/. */
  slug: string;
  /** 2–3 sentences specific to this pair. */
  intro: string;
  /** Concrete meeting situations where English ↔ this language comes up. */
  scenarios: string[];
  /** Practical advice to the people speaking — never claims about how translation works inside. */
  tips: string[];
  /** Six example lines: EXAMPLE_LINES (from languagePages.ts) then NEW_LINES. */
  lines: PairLine[];
  /** Pair-specific questions; the page adds a few shared ones. */
  faq: { q: string; a: string }[];
}

/** Three more everyday meeting lines, translated per language below. */
export const NEW_LINES = [
  'Let’s start with a quick update from each team.',
  'Does anyone have questions before we move on?',
  'Thanks, everyone — let’s meet again on Thursday.',
] as const;

function lines(code: string, extra: [string, string, string]): PairLine[] {
  const base = LANGUAGE_PAGES[code]?.lines;
  if (!base) throw new Error(`data/languagePages.ts has no lines for ${code}`);
  return [
    ...EXAMPLE_LINES.map((en, i) => ({ en, xx: base[i] })),
    ...NEW_LINES.map((en, i) => ({ en, xx: extra[i] })),
  ];
}

export const LANGUAGE_PAIRS: Record<string, LanguagePair> = {
  es: {
    slug: 'spanish',
    intro: 'English and Spanish meet in calls between the United States, Latin America and Spain every working day. With Ollasync the presenter keeps speaking English while each Spanish speaker reads Spanish captions or hears a Spanish voice, and when a colleague in Monterrey or Madrid answers in Spanish, the English side follows in English.',
    scenarios: [
      'A US operations manager running the weekly production meeting with a plant team in Monterrey, where supervisors explain delays more fully in Spanish.',
      'A quarterly business review in which an account team presents in English to a client’s finance staff in Bogotá.',
      'Training a new support team in Buenos Aires on a product whose documentation and release notes are written in English.',
      'A project kick-off between an engineering office in Madrid and a design partner in Toronto.',
      'A distributor in Lima joining a supplier’s monthly sales update without waiting for a translated recap afterwards.',
    ],
    tips: [
      'Regional vocabulary differs: a team in Mexico says “computadora” where Spain says “ordenador”. Put the handful of key terms on a shared slide so both sides use the same words.',
      'English speakers: drop idioms such as “touch base” or “move the needle”. Plain wording is easier to follow in any language.',
      'Say dates with the month name — “the third of March” — because 3/4 means different days in the US and in most Spanish-speaking countries.',
      'Spanish phrasing often runs longer than English. Pause briefly between points so listeners finish each sentence before the next one starts.',
    ],
    lines: lines('es', ['Empecemos con una breve actualización de cada equipo.', '¿Alguien tiene preguntas antes de continuar?', 'Gracias a todos; volvemos a reunirnos el jueves.']),
    faq: [
      { q: 'Can a Spanish speaker answer in Spanish?', a: 'Yes. Translation works both ways. A colleague in Mexico City can speak Spanish while everyone who chose English reads English captions or hears an English voice, a beat behind the speaker. The host follows Spanish speakers in English the same way, so nobody has to switch languages for anyone else.' },
      { q: 'Does my Spanish-speaking client need an account?', a: 'No. Invited guests join from the link in a modern browser on a laptop or a phone, with nothing to install and no account. Once in the meeting they choose Spanish for themselves. Only the people who host meetings need a seat on a plan.' },
      { q: 'Can Spanish listeners hear a voice instead of reading?', a: 'Yes. Each person picks Spanish captions, a spoken Spanish voice, or both, and the choices are independent. A sales director driving between appointments can listen while a colleague at a desk reads. Spoken translation is included for 4 hours a month on Free, 20 hours on Pro and unlimited on Business.' },
      { q: 'Can we add Portuguese for the Brazil team in the same call?', a: 'Yes. One meeting can run up to five languages at the same time, each participant choosing their own. A Latin America review can have Spanish listeners in Bogotá, Portuguese listeners in São Paulo and English speakers in Miami, as long as no more than five languages are in use.' },
      { q: 'Is it good enough for a contract negotiation in Spanish?', a: 'It helps both sides follow the conversation, but it is machine translation of live speech, not certified interpretation. For terms that will be binding, agree the final wording in writing and have it reviewed by someone fluent in both languages, or bring a qualified interpreter to the meeting.' },
    ],
  },
  fr: {
    slug: 'french',
    intro: 'English to French meetings stretch from Paris, Brussels and Geneva to Montreal and much of West and North Africa. The English speaker keeps presenting in English, French speakers read French captions or listen in spoken French, and when someone replies in French, English listeners follow in English.',
    scenarios: [
      'A partner briefing run from London for distributors in Dakar and Abidjan who work in French every day.',
      'A company all-hands with English speakers in Toronto and French speakers in Montreal and Quebec City.',
      'An engineering review between a team in Lyon and a client’s project office in Manchester.',
      'Onboarding new hires at a Brussels office that is joining a global team whose meetings are in English.',
      'A training session for field staff in Casablanca and Tunis on a process designed by head office.',
    ],
    tips: [
      'French speakers: use “vous” or “tu” as you normally would. English has only “you”, so courtesy comes across through your tone and wording.',
      'English speakers: say acronyms in full the first time. French often uses its own — UE for EU, ONU for UN — so the full name helps everyone.',
      'Leave a short pause after each point; French phrasing tends to be longer than the English original, and captions refine as each sentence completes.',
      'In bilingual teams, let each person choose: some colleagues prefer to listen to the original English and keep French captions on as a backup.',
    ],
    lines: lines('fr', ['Commençons par un point rapide de chaque équipe.', 'Avez-vous des questions avant que nous passions à la suite ?', 'Merci à tous, on se retrouve jeudi.']),
    faq: [
      { q: 'Can French speakers speak French back?', a: 'Yes. Translation runs in both directions. A distributor in Abidjan can raise a point in French and everyone who chose English reads or hears it in English, a beat behind. The host follows French speakers the same way, so the meeting no longer depends on who is most comfortable in English.' },
      { q: 'Does it work for speakers from Quebec, Belgium or West Africa?', a: 'Everyone chooses French from the same list; the list does not separate regional variants. Speakers from Quebec, France, Belgium, Switzerland or West Africa can all speak French and be followed in English. A good headset microphone in a quiet room makes the biggest difference to how well any speaker comes through.' },
      { q: 'Can French listeners choose spoken French instead of captions?', a: 'Yes. Captions and spoken translation are separate choices for each person. One colleague can read French captions with the English audio still playing, another can listen to a French voice, a third can use both. Translated captions are included on every plan; spoken voice is included by the hour.' },
      { q: 'Can I run French and Arabic together for North Africa?', a: 'Yes. A meeting can run up to five languages at once and each participant picks their own. A regional update can have French listeners in Tunis, Arabic listeners in Cairo and English speakers in London in the same call, provided no more than five languages are in use.' },
      { q: 'Can the Montreal team keep a French recording?', a: 'Yes. A participant can record the meeting on their own device in the language they are listening to — French included — and nothing is uploaded to a server. It is a simple way for someone to review a training session later in the language they followed it in.' },
    ],
  },
  hi: {
    slug: 'hindi',
    intro: 'English to Hindi is the pair behind many Indian workplace meetings: leadership presents in English while much of the room is more at home in Hindi. With Ollasync the English speaker keeps talking in English, Hindi speakers read captions in Devanagari or hear spoken Hindi, and when they answer in Hindi, the English side follows in English.',
    scenarios: [
      'An English-speaking manager in Bengaluru running the monthly performance review with a sales team in Lucknow and Kanpur.',
      'Product training for a support centre in Noida, delivered in English by a trainer who does not speak Hindi.',
      'A town hall where leadership speaks English and plant supervisors from Indore and Bhopal follow, and speak up, in Hindi.',
      'A client call between a London account team and a Delhi operations team, where the operations lead explains problems best in Hindi.',
      'Onboarding new field staff across Rajasthan and Bihar while HR presents policies in English.',
    ],
    tips: [
      'Hindi speakers: speak the way you do at work, English words included. Common software, networking and cloud terms normally stay in English in the translation, though not every term is guaranteed.',
      'Say figures in the system your team uses. If the team thinks in lakhs and crores, say “twelve lakh”, not “one point two million” — numbers come through as spoken.',
      'Ask Hindi speakers to answer in Hindi rather than switching to English for your benefit. You will follow them in English, and they will say more.',
    ],
    lines: lines('hi', ['चलिए, हर टीम के एक छोटे अपडेट से शुरू करते हैं।', 'आगे बढ़ने से पहले किसी के कोई सवाल हैं?', 'सभी का धन्यवाद, गुरुवार को फिर मिलते हैं।']),
    faq: [
      { q: 'Can a Hindi speaker reply in Hindi?', a: 'Yes. Translation works both ways. A regional manager can speak Hindi and everyone who chose English reads English captions or hears an English voice a beat later. The host follows Hindi speakers in English the same way, so nobody has to switch languages for someone else.' },
      { q: 'What happens to English words mixed into Hindi?', a: 'Mixing English into Hindi is normal at work, so speak the way you usually do. Common networking, software and cloud terms are normally kept in English in the translation, and product names and Latin-script acronyms usually stay as they are. There is no guarantee for every term, so put anything critical on screen.' },
      { q: 'Can Hindi listeners hear the meeting instead of reading it?', a: 'Yes. Each person chooses Hindi captions, a spoken Hindi voice, or both. A supervisor on a shop floor can listen through earphones while a colleague at a desk reads. Spoken translation is included for 4 hours a month on Free, 20 hours on Pro and unlimited on Business.' },
      { q: 'Can some people follow in Hindi and others in Marathi or Tamil?', a: 'Yes. One meeting can run up to five languages at once, with each person choosing their own. A national review can have Hindi, Marathi and Tamil listeners alongside English speakers, as long as no more than five languages are in use in that meeting.' },
      { q: 'Is it suitable for a formal HR hearing in Hindi?', a: 'It helps everyone follow, but it is machine translation of live speech, not certified interpretation. For a meeting with legal or disciplinary consequences, use a qualified interpreter and treat the live translation as support for understanding, not as the record of what was said.' },
    ],
  },
  de: {
    slug: 'german',
    intro: 'English to German comes up in supplier calls, engineering reviews and works-council briefings across Germany, Austria and Switzerland. The English speaker presents as usual, German speakers follow in German captions or spoken German, and when a colleague in Stuttgart answers in German, English listeners follow in English.',
    scenarios: [
      'A supplier quality review between a buyer in Chicago and a component maker near Stuttgart.',
      'A works-council briefing where management presents a reorganisation in English and employee representatives prefer to follow in German.',
      'Training for a service team in Vienna on a product launched from the United States.',
      'An engineering design review between a team in Munich and a client’s project office in Rotterdam.',
      'A sales kick-off for the DACH region led by an English-speaking regional head in Zurich.',
    ],
    tips: [
      'German speakers: German often puts the verb at the end, so the meaning lands when the sentence finishes. Shorter sentences help the English side keep up.',
      'Long compound nouns are hard to follow in any language. Use the short form, or show the full term on a slide.',
      'Watch large numbers: German “Billion” is an English “trillion”. Say “thousand million” or show the figure on screen when it matters.',
      'Common software and cloud terms normally stay in English in the translation, which matches how many German engineering teams already talk.',
    ],
    lines: lines('de', ['Fangen wir mit einem kurzen Update aus jedem Team an.', 'Gibt es noch Fragen, bevor wir weitermachen?', 'Danke an alle – wir sehen uns am Donnerstag wieder.']),
    faq: [
      { q: 'Can a German colleague answer in German?', a: 'Yes. Translation works in both directions. An engineer in Stuttgart can explain a tolerance problem in German, and everyone who chose English reads English captions or hears an English voice a beat later. The host follows German speakers the same way, so precise technical discussion does not have to happen in a second language.' },
      { q: 'Is it suitable for a works-council consultation?', a: 'It helps everyone follow the discussion, but it is machine translation of live speech, not certified interpretation. Where a consultation has legal weight, use a qualified interpreter and keep the formal documents in German. Live translation is best used to make sure nobody misses the conversation.' },
      { q: 'Can colleagues in Austria and Switzerland use it?', a: 'Yes. Anyone can choose German, wherever they are. The language list has one German option, so a team in Vienna and a team in Zurich follow the same German translation, and can speak German themselves to be followed in English. A good headset microphone in a quiet room helps every speaker.' },
      { q: 'Can one colleague read German while another listens?', a: 'Yes. Captions and spoken translation are independent choices for each person. A plant manager can listen to a German voice while the quality engineer reads German captions alongside the original English audio. Translated captions are on every plan; spoken voice is included by the hour.' },
      { q: 'Does it work in an end-to-end encrypted meeting?', a: 'Yes. A meeting can be end-to-end encrypted when you need it, and live translation still works. That meeting cannot be recorded, transcribed or summarised — a deliberate trade — so choose encryption when privacy matters more than a recording. Security controls are described on the security page.' },
    ],
  },
  zh: {
    slug: 'chinese',
    intro: 'English to Chinese meetings are often supplier and factory calls, partner meetings and training for colleagues who read Chinese more easily than they follow fast spoken English. The English speaker keeps presenting, Chinese speakers read Chinese captions or hear spoken Chinese, and their replies in Chinese reach English listeners in English.',
    scenarios: [
      'A weekly production call between a buyer in the United States and a factory team in Dongguan.',
      'A sample review in which an engineering lead in Shenzhen explains changes in Chinese and the client in Seattle follows in English.',
      'A partner meeting with a distribution team in Singapore where some colleagues prefer to follow in Chinese.',
      'A technical training session for engineers in Shanghai who are joining a global programme taught in English.',
      'A sourcing call where a trading company in Ningbo walks an English-speaking buyer through a quotation.',
    ],
    tips: [
      'English speakers: show quantities, prices and units on screen as well as saying them. Chinese counts large numbers in units of ten thousand (万), so a written figure removes doubt.',
      'Chinese speakers: say model numbers, part codes and SKUs slowly and clearly — letter-and-number codes are easy to mishear in any language.',
      'State decisions plainly: who does what, by which date. Indirect phrasing is easy to misread across languages.',
      'After each decision, ask the Chinese side to confirm it in Chinese. You will hear the confirmation in English, and both sides leave with the same understanding.',
    ],
    lines: lines('zh', ['我们先请每个团队简单汇报一下进展。', '在继续之前，大家还有什么问题吗？', '谢谢大家，我们周四再见。']),
    faq: [
      { q: 'Can a factory manager speak Chinese in the meeting?', a: 'Yes. Translation works both ways. A production manager can explain a delay in Chinese, and everyone who chose English reads English captions or hears an English voice a beat behind. The host follows Chinese speakers in English too, so neither side has to rely on a colleague translating on the fly.' },
      { q: 'Can factory staff join from a phone?', a: 'Yes. Participants join from the link in a modern browser on a phone or a computer, with nothing to install and no account for invited guests. A supervisor walking the production floor can listen in spoken Chinese through earphones while the meeting carries on in English.' },
      { q: 'Can the Singapore team mix Chinese and English listeners?', a: 'Yes. Every participant chooses their own language. In a Singapore partner meeting, some colleagues can follow in Chinese while others stay on English, and one meeting can run up to five languages at the same time if teams from elsewhere join too.' },
      { q: 'Is it accurate enough to agree prices and quantities?', a: 'It is machine translation of live speech — very useful for following the discussion, not a substitute for a certified interpreter or a written agreement. Confirm prices, quantities and delivery dates in writing after the call, and show key figures on screen during it.' },
      { q: 'What does it cost to add Chinese to our meetings?', a: `Translated Chinese captions are included on every plan, including Free. Spoken Chinese is included by the hour: 4 hours a month on Free, 20 on Pro at ${PRICE.pro} per seat a month, and unlimited on Business. Only hosts need a seat — suppliers and partners join as guests.` },
    ],
  },
  ja: {
    slug: 'japanese',
    intro: 'English to Japanese meetings tend to be careful, structured conversations — joint reviews with partners in Tokyo, technical walkthroughs in Osaka, onboarding Japanese staff into a global team. The English speaker presents in English while Japanese colleagues read Japanese captions or listen in spoken Japanese, and comments made in Japanese reach English listeners in English.',
    scenarios: [
      'A quarterly joint product review between a team in California and a partner’s engineers in Tokyo.',
      'A technical walkthrough for a distributor in Osaka that will sell the product in Japan.',
      'Onboarding sessions for Japanese staff in Nagoya who are joining a global team that meets in English.',
      'A design review where a manufacturing partner explains a proposed change in detail, in Japanese.',
      'A regular status call with a subsidiary in Fukuoka, where colleagues who stay quiet in English can speak up in Japanese.',
    ],
    tips: [
      'English speakers: speak in shorter sentences and pause between points. Japanese word order differs from English, so one idea per sentence is easier to follow.',
      'Japanese speakers: finish your sentence before pausing — in Japanese the verb, and whether the answer is yes or no, often comes last.',
      'Invite contributions by name: “Tanaka-san, any concerns?” Japanese colleagues may wait to be asked rather than interrupt.',
      'Give actual dates instead of “end of next week”, and leave a few seconds of silence after asking for comments.',
    ],
    lines: lines('ja', ['まず各チームから簡単に進捗を共有してください。', '次に進む前に、何か質問はありますか？', '皆さん、ありがとうございました。また木曜日にお会いしましょう。']),
    faq: [
      { q: 'Can Japanese colleagues speak Japanese in the meeting?', a: 'Yes. Translation runs both ways. A Japanese engineer can explain a concern in Japanese, and everyone who chose English reads English captions or hears an English voice a beat later. The host follows Japanese speakers in English the same way — often the change that gets a quieter room talking.' },
      { q: 'Will polite forms come through in English?', a: 'English has no direct equivalent of Japanese honorific language, so expect courteous, plain English rather than a mirror of keigo. Japanese listeners hear Japanese, and how formal it sounds can vary. For ceremonial speeches or formal announcements, prepare a written Japanese version as well.' },
      { q: 'Can a colleague read Japanese captions while listening to the English?', a: 'Yes. Captions and spoken translation are separate choices for each person. Many people who understand some English like to keep the original audio and read Japanese captions alongside it; others prefer a Japanese voice. Each participant decides for themselves, and translated captions are included on every plan, Free included.' },
      { q: 'Does a partner in Japan need an account to join?', a: 'No. Invited guests join from the link in a modern browser on a desktop or a phone, with nothing to install and no account. They choose Japanese once they are in the meeting. Only the people who host meetings need a seat on a plan.' },
      { q: 'Can we keep a Japanese copy of a training session?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Japanese included — with nothing uploaded to a server. It is a practical way for new staff to review onboarding at their own pace afterwards.' },
    ],
  },
  pt: {
    slug: 'portuguese',
    intro: 'English to Portuguese brings in Brazil, Portugal and the Portuguese-speaking countries of Africa. A presenter in Miami or London keeps speaking English while Portuguese speakers read captions or hear spoken Portuguese, and when the team in São Paulo answers in Portuguese, English speakers follow in English.',
    scenarios: [
      'A regional sales kick-off for teams in São Paulo and Rio de Janeiro, run by an English-speaking head of Latin America.',
      'Customer training for clinics in Lisbon and Porto on new booking software.',
      'A partner call with a distributor in Luanda or Maputo.',
      'A monthly update for agricultural field teams across Mato Grosso, many of them joining from a phone.',
      'A hiring panel where a candidate in Belo Horizonte answers in Portuguese and the manager in London follows in English.',
    ],
    tips: [
      'Brazilian and European Portuguese differ in vocabulary — “tela” and “ecrã” both mean screen. Show key terms on a slide so both audiences recognise them.',
      'Say currency explicitly: “twenty thousand reais” or “twenty thousand dollars”, not “twenty K”.',
      'Listeners on a phone: use earphones, so the spoken Portuguese does not play back into your own microphone.',
      'Portuguese speakers: speak at your normal pace in complete sentences. Captions appear straight away and refine as each sentence completes.',
    ],
    lines: lines('pt', ['Vamos começar com uma atualização rápida de cada equipe.', 'Alguém tem perguntas antes de seguirmos?', 'Obrigado a todos, nos falamos de novo na quinta-feira.']),
    faq: [
      { q: 'Can the team in Brazil reply in Portuguese?', a: 'Yes. Translation works both ways. A sales lead in São Paulo can speak Portuguese and everyone who chose English reads English captions or hears an English voice a beat behind. The host follows Portuguese speakers in English the same way, so each person speaks the language they think in.' },
      { q: 'Is it Brazilian or European Portuguese?', a: 'There is one Portuguese option in the language list; it does not separate Brazilian and European variants. Speakers from Brazil, Portugal, Angola or Mozambique can all speak Portuguese and be followed in English. Where vocabulary differs between countries, show the key terms on screen.' },
      { q: 'Can field staff listen in Portuguese on their phones?', a: 'Yes. They join from the link in a mobile browser with nothing to install, choose Portuguese, and turn on the spoken voice. Captions and voice are separate choices, so someone in a noisy place can read instead. Spoken translation is included for 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Can we add Spanish for the rest of Latin America?', a: 'Yes. One meeting can run up to five languages at once and each participant picks their own. A Latin America review can have Portuguese listeners in Brazil, Spanish listeners in Mexico and Chile and English speakers in Miami, as long as no more than five languages are in use.' },
      { q: 'Who needs a paid seat?', a: `Only the people who host meetings. Guests — clients, candidates, distributors — join free from the link, with no account. Seats are ${PRICE.free} on Free, ${PRICE.pro} on Pro and ${PRICE.business} on Business per month, or ${PRICE.proYear} and ${PRICE.businessYear} per month billed annually, and translated captions are included on every plan.` },
    ],
  },
  ar: {
    slug: 'arabic',
    intro: 'English to Arabic meetings run across the Gulf, the Levant and North Africa — project reviews in Riyadh, kick-offs in Dubai, onboarding in Cairo. The English speaker carries on in English while Arabic speakers read Arabic captions, right to left, or hear spoken Arabic, and when they reply in Arabic, English speakers follow in English.',
    scenarios: [
      'A Dubai project kick-off where an English-speaking contractor briefs the client’s Arabic-speaking site and procurement teams.',
      'A monthly progress review with a client in Riyadh, where senior stakeholders prefer to comment in Arabic.',
      'Onboarding for a new office in Cairo whose head office runs its meetings in English.',
      'Safety training for field staff in Abu Dhabi and Doha who work in Arabic day to day.',
      'A partner meeting with a distributor in Amman about next season’s product range.',
    ],
    tips: [
      'Arabic captions read right to left. If you share English slides, keep them simple and uncluttered — listeners are reading in two directions at once.',
      'Names often have several English spellings — Mohammed, Muhammad, Mohamed. Show names and places on a slide when spelling matters.',
      'Arabic speakers: whether you speak formal Arabic or your everyday dialect, slow down on the key points and finish each sentence.',
      'Working weeks differ across the region and from yours. When you schedule the next meeting, say the day and the full date.',
    ],
    lines: lines('ar', ['لنبدأ بتحديث سريع من كل فريق.', 'هل لدى أحد أي أسئلة قبل أن ننتقل؟', 'شكرًا للجميع، نلتقي مجددًا يوم الخميس.']),
    faq: [
      { q: 'Can a client speak Arabic during the review?', a: 'Yes. Translation works both ways. A stakeholder in Riyadh can comment in Arabic and everyone who chose English reads English captions or hears an English voice a beat later. The host follows Arabic speakers in English the same way, so senior people can speak in the language they are most precise in.' },
      { q: 'Do Arabic captions read right to left?', a: 'Yes. Arabic is one of the two right-to-left languages in Ollasync, alongside Urdu, and its captions read right to left. Numbers and Latin-script product names inside an Arabic line read left to right, as they do in any printed Arabic text.' },
      { q: 'Can senior stakeholders listen rather than read?', a: 'Yes. Each person chooses Arabic captions, a spoken Arabic voice, or both. An executive can listen to Arabic while a project engineer reads captions and keeps the English audio on. Spoken translation is included for 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Is it suitable for a government or legal meeting?', a: 'It helps everyone follow, but it is machine translation of live speech, not certified interpretation. For legal proceedings or formal government business, use a qualified interpreter. For regulated organisations, Ollasync is offered self-hosted as well as in the cloud; talk to us about what fits.' },
      { q: 'Can we run Arabic and Urdu in the same meeting?', a: 'Yes. One meeting can run up to five languages at once, each person choosing their own. A Gulf site briefing can have Arabic and Urdu listeners alongside English speakers, and Malayalam or Hindi too, provided no more than five languages are in use.' },
    ],
  },
  ru: {
    slug: 'russian',
    intro: 'English to Russian still matters for engineering, logistics and operations teams across Central Asia, the Caucasus and Eastern Europe, where Russian is often the shared working language. The English speaker presents as usual, Russian speakers follow in Russian captions or spoken Russian, and when they reply in Russian, English listeners follow in English.',
    scenarios: [
      'A release-planning call with a development team in Almaty that writes its code in English but discusses it in Russian.',
      'A supplier meeting with a logistics partner in Tashkent about delivery schedules.',
      'Training for a support team in Tbilisi whose shared working language is Russian.',
      'An operations review with an energy project team in Kazakhstan, run by an English-speaking project director.',
      'A technical interview with a developer in Bishkek who explains their thinking more precisely in Russian.',
    ],
    tips: [
      'Russian speakers: terms such as deploy, pull request or cluster are often said in English anyway — keep using them. Common software terms normally stay in English in the translation.',
      'English speakers: address people by name and keep a polite, direct tone; Russian business conversation uses the formal “вы” with colleagues.',
      'Show company and product names on a slide. Cyrillic spellings of English names vary, and a written name avoids confusion.',
      'Teams from Minsk to Almaty span several time zones. Use 24-hour times and name the time zone when you schedule.',
    ],
    lines: lines('ru', ['Начнём с короткого отчёта от каждой команды.', 'Есть ли вопросы, прежде чем мы продолжим?', 'Всем спасибо, встретимся снова в четверг.']),
    faq: [
      { q: 'Can developers answer in Russian?', a: 'Yes. Translation works both ways. A developer in Almaty can explain a design choice in Russian and everyone who chose English reads English captions or hears an English voice a beat behind. The host follows Russian speakers in English the same way, so technical detail is not lost to a second language.' },
      { q: 'Can colleagues across Central Asia use it in Russian?', a: 'Yes. Anyone who prefers Russian can choose it, wherever they are, and speak Russian to be followed in English. Each person sets their own language, so a team in Tashkent and a team in Tbilisi can both follow in Russian while head office stays on English.' },
      { q: 'Can I choose Russian captions without the voice?', a: 'Yes. Captions and spoken translation are independent choices for each person. Developers who read English well often keep the original audio and switch on Russian captions only; others prefer a Russian voice. Translated captions are included on every plan, Free included.' },
      { q: 'How many languages can join one call?', a: 'Up to five at the same time. Each participant picks their own, so a programme review could run English, Russian, German and Chinese together. If a sixth language is needed, split the session or ask some participants to follow in one of the five.' },
      { q: 'Can a team member keep a Russian recording?', a: 'Yes. A participant can record the meeting on their own device in the language they are listening to — Russian included — and nothing is uploaded to a server. It is useful for training and release walkthroughs that people want to replay later, at their own pace, in Russian.' },
    ],
  },
  kn: {
    slug: 'kannada',
    intro: 'English to Kannada is the pair for many teams in and around Bengaluru and across Karnataka — on the shop floor, in the branch and in the field. Leaders keep presenting in English, Kannada speakers read Kannada captions or hear spoken Kannada, and when they answer in Kannada, the English side follows in English.',
    scenarios: [
      'A plant head in Bengaluru reviewing the week’s output with shift supervisors in Tumakuru and Mysuru.',
      'A sales manager from Delhi, who does not speak Kannada, running a review with field sales staff in Hubballi and Belagavi.',
      'Product training for warehouse teams around Bengaluru, delivered in English by a central training team.',
      'A programme update from an English-speaking project team to field coordinators in Mandya and Hassan.',
      'Onboarding new service technicians in Mangaluru on a process written up in English.',
    ],
    tips: [
      'Kannada speakers: speak as you do at work, English words included. Common technical terms normally stay in English in the translation.',
      'Managers who do not speak Kannada: ask Kannada speakers to reply in Kannada. You will follow them in English, and you will hear more detail.',
      'Say figures in the system the team uses — “twelve lakh”, not “one point two million”. Numbers come through as spoken.',
      'Field staff: find a quiet spot before speaking. Traffic and machine noise make any speech harder to follow.',
    ],
    lines: lines('kn', ['ಪ್ರತಿ ತಂಡದಿಂದ ಒಂದು ಸಣ್ಣ ಅಪ್‌ಡೇಟ್‌ನೊಂದಿಗೆ ಆರಂಭಿಸೋಣ.', 'ಮುಂದುವರಿಯುವ ಮೊದಲು ಯಾರಿಗಾದರೂ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?', 'ಎಲ್ಲರಿಗೂ ಧನ್ಯವಾದಗಳು, ಗುರುವಾರ ಮತ್ತೆ ಭೇಟಿಯಾಗೋಣ.']),
    faq: [
      { q: 'Can supervisors speak Kannada to an English-speaking manager?', a: 'Yes. Translation works both ways. A supervisor in Mysuru can report in Kannada and the manager, who chose English, reads English captions or hears an English voice a beat later. The manager keeps speaking English, and the supervisors follow in Kannada. Nobody has to switch.' },
      { q: 'Do technical terms stay in English in Kannada?', a: 'Common networking, software and cloud terms are normally kept in English in the Kannada translation, and product names and Latin-script acronyms usually stay as they are — much as people say them at work. There is no guarantee for every term, so show anything critical on screen.' },
      { q: 'Can warehouse staff listen instead of reading?', a: 'Yes. Each person chooses Kannada captions, a spoken Kannada voice, or both. Someone on the warehouse floor can listen through earphones on a phone while a team lead reads captions at a desk. Spoken translation is included for 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Can a Karnataka team mix Kannada, Tamil and Telugu?', a: 'Yes. One meeting can run up to five languages at once, each person choosing their own. A South India review can have Kannada, Tamil, Telugu and Malayalam listeners alongside English speakers — five languages in all. Each person still picks captions, a spoken voice or both in their own language, and can speak it to be followed by the others.' },
      { q: 'Can technicians record a training session in Kannada?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Kannada included — with nothing uploaded to a server. Technicians can replay the steps later, at their own pace, in the language they first followed them in.' },
    ],
  },
  ta: {
    slug: 'tamil',
    intro: 'English to Tamil connects teams in Chennai, Coimbatore and across Tamil Nadu with Tamil speakers in Sri Lanka and Singapore. The English speaker presents in English, Tamil speakers read Tamil captions or hear spoken Tamil, and their replies in Tamil reach English listeners in English.',
    scenarios: [
      'A Mumbai-based manager reviewing the month with a service centre team in Chennai.',
      'A training session for technicians in Coimbatore on a new machine, led by the manufacturer’s English-speaking engineer.',
      'A town hall for an automotive components plant near Chennai, where most of the floor speaks Tamil.',
      'A partner call with a team in Colombo where some colleagues follow more easily in Tamil.',
      'A regional update for a Singapore team with Tamil-speaking staff on the operations side.',
    ],
    tips: [
      'Tamil speakers: keep the English technical words you normally use. Common software, cloud and networking terms usually stay in English in the translation.',
      'Spoken and written Tamil differ a lot. Speak naturally, but put one point in each sentence.',
      'English speakers: name the owner and the deadline for each action — “Priya will send the report by Friday” — rather than “let’s get that done”.',
      'With colleagues in Sri Lanka and Singapore, name the time zone when you schedule the next meeting.',
    ],
    lines: lines('ta', ['ஒவ்வொரு குழுவிடமிருந்தும் ஒரு சிறிய அப்டேட்டுடன் தொடங்குவோம்.', 'அடுத்ததற்குச் செல்லும் முன் யாருக்காவது கேள்விகள் உள்ளதா?', 'அனைவருக்கும் நன்றி, வியாழக்கிழமை மீண்டும் சந்திப்போம்.']),
    faq: [
      { q: 'Can a manager who speaks only English follow a Tamil speaker?', a: 'Yes. Translation works both ways. A service engineer in Chennai can explain a fault in Tamil, and the manager, who chose English, reads English captions or hears an English voice a beat later. The manager keeps speaking English and the engineer follows in Tamil.' },
      { q: 'Is it useful for technicians on the factory floor?', a: 'Yes, for following training and briefings. Technicians join from a phone browser with nothing to install, choose Tamil, and listen to the spoken voice through earphones. It is machine translation, so confirm safety-critical steps with a demonstration and written instructions as you normally would.' },
      { q: 'Can Tamil speakers in Sri Lanka and Singapore use it?', a: 'Yes. Anyone can choose Tamil wherever they are, and speak Tamil to be followed in English. Each person picks their own language, so a regional call can have Tamil speakers in Colombo and Singapore and English speakers elsewhere in the same meeting.' },
      { q: 'Is Tamil translation included on the Free plan?', a: 'Yes. Translated Tamil captions are included on every plan, Free included. Spoken Tamil is included by the hour: 4 hours a month on Free, 20 hours on Pro and unlimited on Business. Free meetings run up to 30 minutes with up to 50 people.' },
      { q: 'Can a technician keep a recording of the training in Tamil?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Tamil included — and nothing is uploaded to a server. They can replay the procedure later, in Tamil, at their own pace, before working on the machine themselves.' },
    ],
  },
  te: {
    slug: 'telugu',
    intro: 'English to Telugu is the pair for many teams in Hyderabad, Telangana and Andhra Pradesh — delivery centre staff, regional sales teams and learners in technical courses taught in English. The English speaker keeps presenting, Telugu speakers read Telugu captions or hear spoken Telugu, and when they answer in Telugu, English listeners follow in English.',
    scenarios: [
      'An operations review between a delivery centre in Hyderabad and a manager in the United States.',
      'A regional sales meeting for teams in Vijayawada and Visakhapatnam, led by a national sales head in English.',
      'A safety briefing for staff at a pharmaceutical plant near Hyderabad, presented by an English-speaking quality team.',
      'A technical course for learners in Guntur that is taught in English.',
      'A dealer meeting in Warangal about a new product range.',
    ],
    tips: [
      'Show batch numbers, part codes and lot references on screen as well as saying them — codes are easy to mishear in any language.',
      'Telugu speakers: the question reaches you a beat after it is asked. Take a moment before answering, rather than talking over the end of it.',
      'English speakers: avoid references that do not travel, such as sports idioms or “ballpark figures”. Say the actual number.',
      'Learners: choose captions, spoken Telugu or both — many like to keep the English audio and read Telugu captions alongside it.',
    ],
    lines: lines('te', ['ప్రతి టీమ్ నుంచి ఒక చిన్న అప్‌డేట్‌తో మొదలుపెడదాం.', 'ముందుకు వెళ్లే ముందు ఎవరికైనా ప్రశ్నలు ఉన్నాయా?', 'అందరికీ ధన్యవాదాలు, గురువారం మళ్లీ కలుద్దాం.']),
    faq: [
      { q: 'Can a Telugu speaker raise an issue in Telugu?', a: 'Yes. Translation works both ways. A team lead in Hyderabad can raise a problem in Telugu and the manager, who chose English, reads English captions or hears an English voice a beat behind. The manager keeps speaking English; the team follows in Telugu.' },
      { q: 'Is it suitable for a plant safety briefing?', a: 'It helps everyone follow the briefing, but it is machine translation of live speech, not certified interpretation. For safety-critical steps, back the briefing with written instructions and a demonstration, and check understanding by asking people to repeat the key points in Telugu.' },
      { q: 'Do learners need to install anything?', a: 'No. Learners join from the link in a modern browser on a laptop or a phone, with nothing to install and no account for invited guests. They choose Telugu for captions, spoken voice or both, and the trainer keeps teaching in English.' },
      { q: 'Can a sales review include Telugu and Tamil listeners together?', a: 'Yes. Each person chooses their own language, and one meeting can run up to five at the same time. A South India review can have Telugu speakers in Andhra Pradesh and Tamil speakers in Chennai alongside English speakers, and each of them can speak their own language to be followed by the rest.' },
      { q: 'How much spoken Telugu is included?', a: `Translated Telugu captions are included on every plan. Spoken Telugu is included by the hour: 4 hours a month on Free, 20 on Pro at ${PRICE.pro} per seat a month (${PRICE.proYear} billed annually), and unlimited on Business. Only hosts need a seat; learners and guests join free.` },
    ],
  },
  mr: {
    slug: 'marathi',
    intro: 'English to Marathi matters across Maharashtra — the manufacturing belt around Pune and Nashik, branch teams outside Mumbai, and learners in vocational training. A plant head or regional manager can run the meeting in English while Marathi speakers read Marathi captions or hear spoken Marathi, and their replies in Marathi reach English listeners in English.',
    scenarios: [
      'A plant head at an automotive components unit near Pune reviewing the week with floor supervisors.',
      'A Mumbai head office briefing branch managers in Kolhapur and Satara on a new process.',
      'Vocational training in Nashik delivered in English by a visiting trainer.',
      'A board update for a co-operative in western Maharashtra, presented by an English-speaking consultant.',
      'A dealer meeting in Nagpur about the season’s targets.',
    ],
    tips: [
      'Choose Marathi rather than Hindi if Marathi is the language you think in. Both are written in Devanagari, but they are different languages, and each person picks their own.',
      'Name the shift and the date when giving instructions — “second shift, Monday the 14th” — so nothing depends on “tomorrow” or “next shift”.',
      'Say figures in lakhs and crores if that is how the team counts. Numbers come through as spoken.',
      'On the shop floor, a supervisor with a headset microphone in a quieter corner will be followed far more easily than a phone held up to the line.',
    ],
    lines: lines('mr', ['प्रत्येक टीमकडून एका छोट्या अपडेटने सुरुवात करूया.', 'पुढे जाण्यापूर्वी कुणाला काही प्रश्न आहेत का?', 'सगळ्यांचे आभार, गुरुवारी पुन्हा भेटूया.']),
    faq: [
      { q: 'Can supervisors speak Marathi to a manager who doesn’t?', a: 'Yes. Translation works both ways. A supervisor near Pune can report in Marathi and the manager, who chose English, reads English captions or hears an English voice a beat later. The manager keeps speaking English and the supervisors follow in Marathi.' },
      { q: 'Should Marathi speakers just use Hindi?', a: 'No need. Marathi is offered as its own language, and each person picks the one they understand best. In a mixed Maharashtra meeting, some people can follow in Marathi and others in Hindi, with English speakers alongside — up to five languages in one meeting.' },
      { q: 'Can branch staff join from a phone?', a: 'Yes. They join from the link in a modern mobile browser with nothing to install and no account for invited guests. They choose Marathi captions, spoken Marathi or both, and can switch on whichever suits the place they are joining from.' },
      { q: 'Is it suitable for a co-operative’s formal general meeting?', a: 'It helps members follow, but it is machine translation of live speech, not certified interpretation. Keep the formal minutes and resolutions in writing, in Marathi, and treat the live translation as a way to make sure everyone can follow the discussion.' },
      { q: 'How many people can join a Marathi meeting?', a: 'Up to 50 people on Free, where meetings run up to 30 minutes, up to 100 people on Pro and up to 300 on Business, where meetings run up to 8 hours each. Translated captions are included on every plan; spoken Marathi is 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
    ],
  },
  bn: {
    slug: 'bengali',
    intro: 'English to Bengali connects teams in West Bengal and Bangladesh with colleagues and buyers who work in English. The meeting runs in English while Bengali speakers read Bengali captions or hear spoken Bengali, and when a merchandiser in Dhaka or a team lead in Kolkata answers in Bengali, the English side follows in English.',
    scenarios: [
      'A garment buyer in London reviewing an order with a factory team in Gazipur, near Dhaka.',
      'A support centre in Kolkata being trained on a new product by an English-speaking team.',
      'A management update for tea estate staff in North Bengal.',
      'A development programme training field staff in Sylhet on new reporting steps.',
      'A course in Kolkata taught in English to learners who follow more easily in Bengali.',
    ],
    tips: [
      'Everyday words can differ between West Bengal and Bangladesh — “জল” and “পানি” for water, for example. Show key terms on a slide so everyone uses the same one.',
      'Garment and supply-chain calls: show style numbers, colours and quantities on screen as well as saying them.',
      'Bangladesh is 30 minutes ahead of India. Name the time zone when you set the next meeting.',
      'Bengali speakers: speak in complete sentences and pause between points; captions refine as each sentence completes.',
    ],
    lines: lines('bn', ['চলুন, প্রতিটি টিমের একটা ছোট আপডেট দিয়ে শুরু করি।', 'এগোনোর আগে কারও কোনো প্রশ্ন আছে?', 'সবাইকে ধন্যবাদ, বৃহস্পতিবার আবার দেখা হবে।']),
    faq: [
      { q: 'Can a factory team in Dhaka speak Bengali to the buyer?', a: 'Yes. Translation works both ways. A merchandiser can explain a delay in Bengali and the buyer, who chose English, reads English captions or hears an English voice a beat later. The buyer keeps speaking English and the factory team follows in Bengali.' },
      { q: 'Does it work for Bengali speakers in both India and Bangladesh?', a: 'Yes. There is one Bengali option, and anyone can choose it wherever they are. Speakers in Kolkata and Dhaka can both speak Bengali and be followed in English. Where vocabulary differs between the two, show the key terms on screen.' },
      { q: 'Can field staff listen in Bengali on a phone?', a: 'Yes. They join from the link in a modern mobile browser, with nothing to install and no account for invited guests, choose Bengali and turn on the spoken voice. Spoken translation is included for 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Is it good enough to agree an order change?', a: 'It is machine translation of live speech — very useful for following the discussion, not a substitute for a certified interpreter or a written confirmation. Agree changes to quantities, prices and shipment dates in writing after the call, and show the key figures on screen while you discuss them.' },
      { q: 'Can a learner record a class in Bengali?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Bengali included — and nothing is uploaded to a server. Learners can replay the lesson later in Bengali, at their own pace, which helps with long technical sessions taught in English.' },
    ],
  },
  gu: {
    slug: 'gujarati',
    intro: 'English to Gujarati is the pair for many family businesses, traders and manufacturers across Gujarat, and for families split between Gujarat and the UK, East Africa or North America. Whoever leads speaks English; Gujarati speakers read Gujarati captions or hear spoken Gujarati, and their replies in Gujarati reach the English side in English.',
    scenarios: [
      'An English-speaking brand manager running a dealer meeting in Ahmedabad.',
      'A supplier call with a textile unit in Surat about fabric samples and delivery dates.',
      'Product training for distributors in Rajkot on a new range.',
      'A family business meeting where UK-born relatives speak English and senior partners in Vadodara speak Gujarati.',
      'A buyer in Antwerp reviewing a consignment with a diamond-polishing unit in Surat.',
    ],
    tips: [
      'Senior partners and elders can listen in spoken Gujarati instead of reading small captions on a phone.',
      'Say the currency with every price — “rupees” or “dollars” — especially when buyers abroad are on the call.',
      'Gujarati speakers: name products by their brand names as usual; product names normally stay as they are in the translation.',
      'Send the link and passcode ahead of the meeting. Relatives and dealers join from the browser, with no account.',
    ],
    lines: lines('gu', ['ચાલો, દરેક ટીમના ટૂંકા અપડેટથી શરૂઆત કરીએ.', 'આગળ વધતાં પહેલાં કોઈને કોઈ પ્રશ્ન છે?', 'સૌનો આભાર, ગુરુવારે ફરી મળીએ.']),
    faq: [
      { q: 'Can a dealer reply in Gujarati?', a: 'Yes. Translation works both ways. A dealer in Ahmedabad can speak Gujarati and everyone who chose English reads English captions or hears an English voice a beat later. The brand manager keeps speaking English, and the dealers follow in Gujarati.' },
      { q: 'Can family members abroad and in Gujarat meet this way?', a: 'Yes. Relatives in London or Toronto can follow in English while family in Vadodara follows in Gujarati, each choosing their own language. Everyone joins from the same link in a browser, with nothing to install and no account for invited guests.' },
      { q: 'Can older participants listen rather than read?', a: 'Yes. Each person chooses Gujarati captions, a spoken Gujarati voice, or both. Someone who finds captions on a phone screen hard to read can simply listen. Spoken translation is included for 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Can a Surat supplier and a Mumbai buyer use different languages?', a: 'Yes. One meeting can run up to five languages at once. A supplier can follow in Gujarati, a buyer in Mumbai in Marathi or Hindi, and an overseas client in English — all in the same call. Each of them can also speak their own language and be followed by the others.' },
      { q: 'What does it cost a small business?', a: `The Free plan costs nothing and includes translated captions, with meetings up to 30 minutes and 50 people. Pro is ${PRICE.pro} per seat a month (${PRICE.proYear} billed annually) with unlimited meetings up to 8 hours and 20 hours of spoken voice. Only hosts need a seat.` },
    ],
  },
  ml: {
    slug: 'malayalam',
    intro: 'English to Malayalam connects teams in Kerala with colleagues across India and with the many Malayalam speakers working in the Gulf. The English speaker keeps presenting, Malayalam speakers read Malayalam captions or hear spoken Malayalam, and when they answer in Malayalam, English listeners follow in English.',
    scenarios: [
      'A training session in Kochi on new hospital administration software, delivered by an English-speaking vendor team.',
      'A service team review in Thiruvananthapuram led by a manager in Bengaluru.',
      'Onboarding Malayalam-speaking staff for a business in Dubai whose managers speak English.',
      'A spice exporter in Kozhikode walking a European buyer through a shipment.',
      'A team meeting at a technology park in Thiruvananthapuram with an English-speaking client.',
    ],
    tips: [
      'Healthcare teams: use live translation for training and team meetings. For patient-facing or clinical decisions, use a qualified interpreter.',
      'Kerala is an hour and a half ahead of the UAE. Name the time zone when you schedule with Gulf colleagues.',
      'Malayalam words can be long. English speakers who keep their sentences short make the translation easier to follow.',
      'Malayalam speakers: keep technical terms in English if that is how you say them; common software terms normally stay in English in the translation.',
    ],
    lines: lines('ml', ['ഓരോ ടീമിൽ നിന്നുമുള്ള ഒരു ചെറിയ അപ്ഡേറ്റോടെ തുടങ്ങാം.', 'മുന്നോട്ട് പോകുന്നതിന് മുമ്പ് ആർക്കെങ്കിലും ചോദ്യങ്ങളുണ്ടോ?', 'എല്ലാവർക്കും നന്ദി, വ്യാഴാഴ്ച വീണ്ടും കാണാം.']),
    faq: [
      { q: 'Can a Malayalam speaker answer in Malayalam?', a: 'Yes. Translation works both ways. A team member in Kochi can speak Malayalam and everyone who chose English reads English captions or hears an English voice a beat later. The host keeps speaking English and the Malayalam speakers follow in Malayalam.' },
      { q: 'Can a hospital use it with patients?', a: 'It is machine translation of live speech, not certified interpretation, so it is not a substitute for a qualified interpreter where clinical decisions are made. It suits staff training and team meetings. Healthcare organisations can also run Ollasync self-hosted; talk to us about it.' },
      { q: 'Can staff in Dubai follow a Kerala meeting in Malayalam?', a: 'Yes. Anyone can choose Malayalam wherever they are. A business in Dubai can onboard Malayalam-speaking staff in Malayalam while other staff follow in Arabic, Hindi or English — up to five languages in one meeting. New staff can ask about their role in Malayalam, and managers follow them in English.' },
      { q: 'Can someone read Malayalam captions and also hear English?', a: 'Yes. Captions and spoken translation are separate choices for each person. Many people keep the original English audio and read Malayalam captions alongside it; others switch on a Malayalam voice. Translated captions are included on every plan; spoken Malayalam is 4 hours a month on Free, 20 on Pro and unlimited on Business.' },
      { q: 'Can staff keep a Malayalam recording of training?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Malayalam included — and nothing is uploaded to a server. Staff can replay the training later, in Malayalam, at their own pace — useful when new software is introduced across a team.' },
    ],
  },
  pa: {
    slug: 'punjabi',
    intro: 'English to Punjabi brings in teams across Punjab and the Punjabi-speaking communities of Canada and the UK — dealers, drivers, warehouse crews and family businesses. The meeting stays in English while Punjabi speakers read captions in Gurmukhi or hear spoken Punjabi, and when they answer in Punjabi, English listeners follow in English.',
    scenarios: [
      'A dealer network meeting in Ludhiana run by a national sales team in English.',
      'Onboarding new drivers for a logistics company in Brampton, Ontario.',
      'A shift briefing for a warehouse team in west London.',
      'An update for agricultural field staff around Bathinda from an English-speaking programme team.',
      'A family business in Jalandhar meeting relatives who run the Canadian side from Surrey, British Columbia.',
    ],
    tips: [
      'Punjabi captions are written in Gurmukhi. Colleagues who do not read Gurmukhi can turn on spoken Punjabi instead.',
      'Drivers and warehouse staff: listen with one earphone so you can still hear what is going on around you.',
      'Safety instructions: after a key step, ask someone to repeat it back in Punjabi. You will hear it in English and know it landed.',
      'Canada, the UK and India are many hours apart. Name the time zone with every meeting time.',
    ],
    lines: lines('pa', ['ਆਓ, ਹਰ ਟੀਮ ਦੇ ਇੱਕ ਛੋਟੇ ਅਪਡੇਟ ਨਾਲ ਸ਼ੁਰੂ ਕਰੀਏ।', 'ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸੇ ਦਾ ਕੋਈ ਸਵਾਲ ਹੈ?', 'ਸਾਰਿਆਂ ਦਾ ਧੰਨਵਾਦ, ਵੀਰਵਾਰ ਨੂੰ ਫਿਰ ਮਿਲਦੇ ਹਾਂ।']),
    faq: [
      { q: 'Can a driver ask something in Punjabi?', a: 'Yes. Translation works both ways. A new driver can speak Punjabi and the trainer, who chose English, reads English captions or hears an English voice a beat later. The trainer keeps speaking English and the drivers follow in Punjabi — nobody has to translate for a colleague.' },
      { q: 'What script do the Punjabi captions use?', a: 'Gurmukhi, the script shown for Punjabi in the language list. People who speak Punjabi but do not read Gurmukhi can choose the spoken Punjabi voice instead, or as well. Captions and voice are separate choices for each person, so a crew can mix readers and listeners in one briefing.' },
      { q: 'Can teams in Canada, the UK and India join the same meeting?', a: 'Yes. Everyone joins from the same link in a modern browser, on a phone or a computer, with nothing to install and no account for invited guests. Each person chooses English or Punjabi — or another language, up to five in one meeting.' },
      { q: 'Is it suitable for safety training?', a: 'It helps people follow the training, but it is machine translation of live speech, not certified interpretation. Back safety-critical steps with written instructions and a practical demonstration, and check understanding before anyone starts work — for example by asking a driver to explain the step back in Punjabi.' },
      { q: 'How much spoken Punjabi do we get?', a: `Translated Punjabi captions are on every plan. Spoken Punjabi is included for 4 hours a month on Free, 20 hours on Pro and unlimited on Business. Pro is ${PRICE.pro} per seat a month, or ${PRICE.proYear} billed annually, and only hosts need a seat.` },
    ],
  },
  ur: {
    slug: 'urdu',
    intro: 'English to Urdu matters for teams in Pakistan and for Urdu speakers across India and the Gulf. The English speaker carries on in English while Urdu speakers read Urdu captions, right to left, or hear spoken Urdu, and when they reply in Urdu, English listeners follow in English.',
    scenarios: [
      'A client review with an office in Karachi, led by an account director in London.',
      'A training session for new staff in Lahore on a process designed by an English-speaking head office.',
      'A support team in Hyderabad, India, being briefed on a product update.',
      'Onboarding Urdu-speaking staff for a business in Jeddah whose managers speak English.',
      'A textile exporter in Faisalabad walking a European buyer through an order.',
    ],
    tips: [
      'Urdu captions read right to left. Keep shared slides simple so listeners are not reading in two directions across a crowded screen.',
      'Urdu and Hindi sound close in conversation but use different scripts. Each person should pick the one they read; both are offered.',
      'Pakistan is 30 minutes behind India. Name the time zone when you set the next meeting across the two.',
      'English speakers: address senior colleagues by name and title; a courteous tone carries across languages.',
    ],
    lines: lines('ur', ['آئیے، ہر ٹیم کی ایک مختصر اپڈیٹ سے شروع کرتے ہیں۔', 'آگے بڑھنے سے پہلے کسی کا کوئی سوال ہے؟', 'سب کا شکریہ، جمعرات کو پھر ملتے ہیں۔']),
    faq: [
      { q: 'Can a colleague in Karachi reply in Urdu?', a: 'Yes. Translation works both ways. A team lead can speak Urdu and everyone who chose English reads English captions or hears an English voice a beat later. The host keeps speaking English and the Urdu speakers follow in Urdu, so a client review no longer depends on one bilingual colleague.' },
      { q: 'Do Urdu captions read right to left?', a: 'Yes. Urdu is one of the two right-to-left languages in Ollasync, alongside Arabic, and its captions read right to left. Numbers and Latin-script product names inside an Urdu line read left to right, as they do in printed Urdu. Listeners who prefer not to read can hear spoken Urdu instead.' },
      { q: 'Should Urdu speakers choose Urdu or Hindi?', a: 'Whichever they read. Spoken Urdu and Hindi are close, but the scripts are different, so someone who reads Urdu script should choose Urdu and someone who reads Devanagari should choose Hindi. Each person picks for themselves in the same meeting.' },
      { q: 'Can Gulf teams mix Urdu, Arabic and Malayalam?', a: 'Yes. One meeting can run up to five languages at once. A site briefing in Jeddah or Dubai can have Urdu, Arabic and Malayalam listeners alongside English speakers, each person choosing their own. Anyone can speak their language and be followed by the rest, the English-speaking manager included.' },
      { q: 'Can a staff member record training in Urdu?', a: 'Yes. A participant can record the session on their own device in the language they are listening to — Urdu included — and nothing is uploaded to a server. New staff can replay the training later in Urdu, at their own pace, until the process feels familiar.' },
    ],
  },
};
