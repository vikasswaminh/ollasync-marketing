// Page copy for /languages/<code>/ that is specific to each language, so the 18 pages are not one template with a
// name swapped in. Facts about the product stay in data/languages.ts and the page template; this file only holds
// who meets in the language and three example meeting lines. No speaker counts or market statistics — scenarios only.
// The example lines are our own translations of the English lines in EXAMPLE_LINES, written for this page; the page
// labels them as examples, not product output.

export const EXAMPLE_LINES = [
  'Can everyone see my screen?',
  'Let’s review the launch plan for next week.',
  'I’ll send the meeting notes after the call.',
] as const;

export interface LanguagePage {
  /** Who ends up in a meeting where this language matters — two concrete situations. */
  who: string;
  /** EXAMPLE_LINES, translated, in the same order. */
  lines: [string, string, string];
}

export const LANGUAGE_PAGES: Record<string, LanguagePage> = {
  es: {
    who: 'Spanish is the language of the other end of many calls: the sales team in Mexico City joining a quarterly review run from New York, the engineers in Madrid on a product sync led from London, the support team in Bogotá being trained on a new release. With Ollasync the presenter keeps speaking English and the Spanish speakers follow in Spanish, without anyone waiting for a recap.',
    lines: ['¿Todos pueden ver mi pantalla?', 'Revisemos el plan de lanzamiento de la próxima semana.', 'Enviaré las notas de la reunión después de la llamada.'],
  },
  fr: {
    who: 'French comes up in meetings with teams in France, Belgium, Switzerland and Quebec, and across West and North Africa — a partner briefing for distributors in Dakar and Abidjan, a project call with an engineering office in Lyon, onboarding for new hires in Montreal. Each French speaker reads captions or listens in French while the meeting runs in English.',
    lines: ['Tout le monde voit mon écran ?', 'Passons en revue le plan de lancement de la semaine prochaine.', 'J’enverrai les notes de réunion après l’appel.'],
  },
  hi: {
    who: 'Hindi matters in the meetings where English is the official language but not the comfortable one: a sales review with regional teams across North India, a training session for a support centre, a town hall where the leadership speaks English and much of the room thinks in Hindi. Learners and colleagues follow in Hindi, with technical terms kept in English the way they are used at work.',
    lines: ['क्या सभी को मेरी स्क्रीन दिख रही है?', 'चलिए, अगले हफ़्ते के लॉन्च प्लान की समीक्षा करते हैं।', 'कॉल के बाद मैं मीटिंग के नोट्स भेज दूँगा।'],
  },
  de: {
    who: 'German turns up in supplier calls with manufacturers in Germany, Austria and Switzerland, in works-council briefings where people expect to follow in German, and in training for teams in the DACH region joining a global programme run in English. Each German speaker chooses captions or spoken German for themselves.',
    lines: ['Können alle meinen Bildschirm sehen?', 'Gehen wir den Launch-Plan für nächste Woche durch.', 'Ich schicke die Meeting-Notizen nach dem Call.'],
  },
  zh: {
    who: 'Chinese is the language of many supplier and factory calls, of partner meetings with teams in mainland China, Taiwan and Singapore, and of classes taught in English to learners who read Chinese more comfortably than they listen to English. Each participant reads Chinese captions or hears the meeting in spoken Chinese.',
    lines: ['大家能看到我的屏幕吗？', '我们来看一下下周的发布计划。', '通话结束后我会发送会议纪要。'],
  },
  ja: {
    who: 'Japanese comes up in meetings with partners and subsidiaries in Japan, where a call in English often means a quieter room — a joint product review with a team in Tokyo, a technical walkthrough for a distributor in Osaka, onboarding for Japanese staff joining a global team. Following in Japanese makes it easier for everyone to take part.',
    lines: ['皆さん、私の画面は見えていますか？', '来週のローンチ計画を確認しましょう。', '通話のあとで議事録をお送りします。'],
  },
  pt: {
    who: 'Portuguese brings in teams in Brazil, Portugal and Lusophone Africa — a regional sales kickoff for São Paulo run from Miami, a customer training for clinics in Lisbon, a partner call with a distributor in Luanda. The meeting stays in English; Portuguese speakers read or hear it in Portuguese.',
    lines: ['Todos conseguem ver minha tela?', 'Vamos revisar o plano de lançamento da próxima semana.', 'Vou enviar as notas da reunião depois da chamada.'],
  },
  ar: {
    who: 'Arabic matters for teams across the Gulf, the Levant and North Africa — a project review with a client in Riyadh, onboarding for a new office in Cairo, training for field staff in Dubai who work in Arabic day to day. Arabic captions read right to left, and listeners can hear the meeting in spoken Arabic instead.',
    lines: ['هل يرى الجميع شاشتي؟', 'لنراجع خطة الإطلاق للأسبوع القادم.', 'سأرسل ملاحظات الاجتماع بعد المكالمة.'],
  },
  ru: {
    who: 'Russian is still a working language for many engineering and operations teams across Eastern Europe and Central Asia — a release planning call with developers in Almaty, a supplier meeting in Tashkent, training for a support team that works in Russian. Each of them follows the English meeting in Russian.',
    lines: ['Всем видно мой экран?', 'Давайте обсудим план запуска на следующую неделю.', 'Я отправлю заметки со встречи после звонка.'],
  },
  kn: {
    who: 'Kannada is the language of many teams in and around Bengaluru and across Karnataka — field sales and service staff, plant and warehouse teams, learners in training programmes taught in English. Leaders keep speaking English; the people who think in Kannada follow in Kannada, with technical terms kept in English.',
    lines: ['ಎಲ್ಲರಿಗೂ ನನ್ನ ಸ್ಕ್ರೀನ್ ಕಾಣಿಸುತ್ತಿದೆಯೇ?', 'ಮುಂದಿನ ವಾರದ ಲಾಂಚ್ ಯೋಜನೆಯನ್ನು ಪರಿಶೀಲಿಸೋಣ.', 'ಕರೆ ಮುಗಿದ ನಂತರ ನಾನು ಮೀಟಿಂಗ್ ನೋಟ್ಸ್ ಕಳುಹಿಸುತ್ತೇನೆ.'],
  },
  ta: {
    who: 'Tamil comes up with teams across Tamil Nadu, in Sri Lanka and in Singapore — a review with a Chennai service centre, a training session for technicians in Coimbatore, a town hall for a plant where most of the floor speaks Tamil. Each person follows the English meeting in Tamil.',
    lines: ['எல்லோருக்கும் என் திரை தெரிகிறதா?', 'அடுத்த வார வெளியீட்டுத் திட்டத்தை மதிப்பாய்வு செய்வோம்.', 'அழைப்பு முடிந்ததும் கூட்டக் குறிப்புகளை அனுப்புகிறேன்.'],
  },
  te: {
    who: 'Telugu is the everyday language of many teams in Hyderabad, Andhra Pradesh and Telangana — operations staff in a Hyderabad delivery centre, a regional sales team in Vijayawada, learners in a technical course taught in English. Telugu speakers follow in Telugu, with technical terms kept in English.',
    lines: ['అందరికీ నా స్క్రీన్ కనిపిస్తోందా?', 'వచ్చే వారం లాంచ్ ప్లాన్‌ను సమీక్షిద్దాం.', 'కాల్ అయ్యాక మీటింగ్ నోట్స్ పంపిస్తాను.'],
  },
  mr: {
    who: 'Marathi matters across Maharashtra — the manufacturing teams around Pune, the field staff and branch teams outside Mumbai, learners in vocational and technical training. A plant head can run the review in English while the people on the floor follow in Marathi.',
    lines: ['सगळ्यांना माझी स्क्रीन दिसतेय का?', 'पुढच्या आठवड्याच्या लॉन्च प्लॅनचा आढावा घेऊया.', 'कॉल झाल्यावर मी मीटिंगच्या नोट्स पाठवतो.'],
  },
  bn: {
    who: 'Bengali brings in teams in West Bengal and Bangladesh — garment and supply-chain partners in Dhaka, a support centre in Kolkata, learners in a course taught in English. The meeting runs in English and Bengali speakers read or hear it in Bengali.',
    lines: ['সবাই কি আমার স্ক্রিন দেখতে পাচ্ছেন?', 'চলুন, আগামী সপ্তাহের লঞ্চ পরিকল্পনাটা দেখে নিই।', 'কলের পরে আমি মিটিংয়ের নোট পাঠিয়ে দেব।'],
  },
  gu: {
    who: 'Gujarati is the working language of many family businesses, traders and manufacturers across Gujarat — a dealer meeting in Ahmedabad, a supplier call with a Surat textile unit, product training for distributors in Rajkot. Each person follows the English meeting in Gujarati.',
    lines: ['શું બધાને મારી સ્ક્રીન દેખાય છે?', 'ચાલો, આવતા અઠવાડિયાના લૉન્ચ પ્લાનની સમીક્ષા કરીએ.', 'કૉલ પછી હું મીટિંગની નોંધ મોકલીશ.'],
  },
  ml: {
    who: 'Malayalam comes up with teams in Kerala and with the many Malayalam speakers working in the Gulf — a hospital training session in Kochi, a service team in Thiruvananthapuram, staff onboarding for a business in Dubai. They follow in Malayalam while the session runs in English.',
    lines: ['എല്ലാവർക്കും എന്റെ സ്ക്രീൻ കാണാമോ?', 'അടുത്ത ആഴ്ചത്തെ ലോഞ്ച് പ്ലാൻ നമുക്ക് പരിശോധിക്കാം.', 'കോൾ കഴിഞ്ഞ് ഞാൻ മീറ്റിംഗ് നോട്ടുകൾ അയയ്ക്കാം.'],
  },
  pa: {
    who: 'Punjabi brings in teams across Punjab and the diaspora in Canada and the UK — a dealer network meeting in Ludhiana, a logistics team in Brampton, onboarding for drivers and warehouse staff who are more at home in Punjabi. The meeting stays in English; they follow in Punjabi.',
    lines: ['ਕੀ ਸਾਰਿਆਂ ਨੂੰ ਮੇਰੀ ਸਕ੍ਰੀਨ ਦਿਖ ਰਹੀ ਹੈ?', 'ਆਓ, ਅਗਲੇ ਹਫ਼ਤੇ ਦੇ ਲਾਂਚ ਪਲਾਨ ਦੀ ਸਮੀਖਿਆ ਕਰੀਏ।', 'ਕਾਲ ਤੋਂ ਬਾਅਦ ਮੈਂ ਮੀਟਿੰਗ ਦੇ ਨੋਟਸ ਭੇਜ ਦਿਆਂਗਾ।'],
  },
  ur: {
    who: 'Urdu matters for teams in Pakistan and for Urdu speakers across India and the Gulf — a client review with an office in Karachi, a training session for staff in Lahore, a support team in Hyderabad. Urdu captions read right to left, and listeners can hear the meeting in spoken Urdu instead.',
    lines: ['کیا سب کو میری اسکرین نظر آ رہی ہے؟', 'آئیے، اگلے ہفتے کے لانچ پلان کا جائزہ لیں۔', 'کال کے بعد میں میٹنگ کے نوٹس بھیج دوں گا۔'],
  },
};
