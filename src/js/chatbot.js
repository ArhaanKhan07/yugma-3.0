/**
 * YUGMA 2027 — Version 3.0
 * Multilingual AI Chatbot trained on complete YUGMA 2027 & JNNCE data.
 * Supports: English, Kannada (ಕನ್ನಡ / Kanglish), Tamil (தமிழ் / Tanglish),
 * Hindi (हिन्दी), Hinglish, Urdu (اردو / Roman Urdu), Telugu, Malayalam, & general multilingual queries.
 */

import { EVENT_CONFIG } from "./config.js";
import {
  ABOUT_CONTENT,
  DOMAINS,
  HACKATHON_FEATURES,
  HACKATHON_PRIZE_SLOTS,
  TEAM_CATEGORIES,
  TIMELINE_PHASES,
  FAQ_ITEMS,
} from "./data.js";

const LANGUAGES = [
  { id: "auto", label: "Auto" },
  { id: "en", label: "English" },
  { id: "kn", label: "ಕನ್ನಡ" },
  { id: "ta", label: "தமிழ்" },
  { id: "hi", label: "हिन्दी" },
  { id: "ur", label: "اردو" },
  { id: "te", label: "తెలుగు" },
];

const QUICK_CHIPS = [
  { label: "About YUGMA", query: "What is YUGMA 2027?" },
  { label: "Dates & Venue", query: "When and where is YUGMA 2027?" },
  { label: "Domains", query: "What are the hackathon domains?" },
  { label: "Team & Contacts", query: "Who are the organizers and team?" },
  { label: "ಕನ್ನಡ ಸಹಾಯ", query: "ಯುಗ್ಮ 2027 ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಿ" },
];

function detectLanguage(text, selectedLang) {
  if (selectedLang && selectedLang !== "auto") return selectedLang;

  // Script-based detection (100% accurate for native scripts)
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn"; // Kannada
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta"; // Tamil
  if (/[\u0600-\u06FF]/.test(text)) return "ur"; // Urdu / Arabic
  if (/[\u0900-\u097F]/.test(text)) return "hi"; // Hindi / Devanagari
  if (/[\u0C00-\u0C7F]/.test(text)) return "te"; // Telugu
  if (/[\u0D00-\u0D7F]/.test(text)) return "ml"; // Malayalam

  const lower = text.toLowerCase();

  // Romanized Kannada (Kanglish)
  if (
    /\b(yavaga|elli|enu|yaru|hegide|eshtu|madodu|hege|beku|gottilla|namaskara|nanna|nimma|banni|mahiti|kodi|yugma bagge)\b/.test(
      lower
    )
  ) {
    return "kn";
  }

  // Romanized Tamil (Tanglish)
  if (
    /\b(eppo|enge|enna|eppadi|yaar|evlo|vanakkam|sollunga|irukku|pannanum|theriyuma|nanri)\b/.test(
      lower
    )
  ) {
    return "ta";
  }

  // Roman Urdu / Hindi
  if (
    /\b(salam|assalam|kya|kab|kahan|kaise|kaun|kitna|hai|hain|mein|bhai|yaar|batao|bataye|chahiye|karna|hoga|maloomat|shukriya|dhanyawad|namaste|kaisa|theek|janakari)\b/.test(
      lower
    )
  ) {
    if (/\b(salam|assalam|maloomat|shukriya|inshallah|janab|waqt|tareekh)\b/.test(lower)) {
      return "ur";
    }
    return "hi";
  }

  return "en";
}

function detectIntent(text) {
  const q = text.toLowerCase();

  if (/\b(hi|hello|hey|hai|namaste|namaskara|vanakkam|salam|assalam|hola|bonjour)\b/.test(q) && q.split(/\s+/).length <= 4) {
    return "greeting";
  }
  if (/\b(thank|thanks|shukriya|dhanyawad|nanri|dhanyavaada)\b/.test(q)) {
    return "thanks";
  }
  if (/\b(date|when|kab|yavaga|eppo|eppudu|schedule|timeline|time|waqt|tareekh|roadmap|day 1|day 2)\b/.test(q)) {
    return "schedule";
  }
  if (/\b(where|venue|location|address|campus|kahan|elli|enge|ekkada|shivamogga|jnnce|map|reach)\b/.test(q)) {
    return "venue";
  }
  if (/\b(register|registration|apply|join|signup|portal|fee|fees|cost|paisa|charge|ticket)\b/.test(q)) {
    return "register";
  }
  if (/\b(domain|track|topic|theme|medical|object|ai|problem statement|category)\b/.test(q)) {
    return "domains";
  }
  if (/\b(prize|pool|reward|money|winner|award|cash|kitna|eshtu|evlo|inam)\b/.test(q)) {
    return "prizes";
  }
  if (/\b(hackathon|format|hour|24|rulebook|brochure|team size|members|sprint)\b/.test(q)) {
    return "hackathon";
  }
  if (/\b(team|organizer|organiser|patron|chair|principal|hod|advisory|web|developer|arhaan|amrutha|deeksha|charan|viresha|yuvaraj|shruthi|vijay|keerthi|kavana|vinay|kaun|yaru|yaar|contact|phone|email|mail|call)\b/.test(q)) {
    return "team_contact";
  }
  if (/\b(memory|memories|photo|gallery|image|picture|archive|2\.0|yugma 2)\b/.test(q)) {
    return "memories";
  }
  if (/\b(about|what|kya|enu|enna|enti|yugma|3\.0|ieee|ise|college)\b/.test(q)) {
    return "about";
  }
  return "general";
}

function getKnowledgeData() {
  const patrons = TEAM_CATEGORIES.find((c) => c.id === "patrons")?.members || [];
  const chairs = TEAM_CATEGORIES.find((c) => c.id === "chairs")?.members || [];
  const organizers = TEAM_CATEGORIES.find((c) => c.id === "organizers")?.members || [];
  const webdev = TEAM_CATEGORIES.find((c) => c.id === "webdev")?.members || [];
  const domainList = DOMAINS.map((d) => `${d.code}: ${d.title} (${d.status})`).join("\n• ");
  const timelineList = TIMELINE_PHASES.map((t) => `${t.phase}. ${t.title} — ${t.time}`).join("\n• ");
  const orgList = organizers.map((o) => `${o.name} (${o.phone})`).join(", ");

  return {
    patrons: patrons.map((p) => `${p.name} (${p.role})`).join(", "),
    chairs: chairs.map((c) => `${c.name} (${c.role})`).join(", "),
    organizers: orgList,
    webdev: webdev.map((w) => w.name).join(", "),
    domainList,
    timelineList,
    email: EVENT_CONFIG.contact.email,
    venue: `${EVENT_CONFIG.brand.institution}, ${EVENT_CONFIG.brand.campusAddress}`,
  };
}

function buildReply(intent, lang, originalText) {
  const k = getKnowledgeData();

  const replies = {
    en: {
      greeting: `Hai iam bot how can i help you!\nAsk me anything about ${EVENT_CONFIG.brand.fullTitle} — dates, venue, domains, hackathon, prizes, team, or contacts.`,
      thanks: `You're welcome! Feel free to ask anything else about YUGMA 2027 — Version 3.0.`,
      about: `${EVENT_CONFIG.brand.fullTitle} is the flagship national-level technology festival & 24-hour AI hackathon hosted by the ${EVENT_CONFIG.brand.organizer} & ${EVENT_CONFIG.brand.association} at ${EVENT_CONFIG.brand.institution}.\n\nIt builds on the YUGMA 2.0 foundation with sharper focus tracks and mentorship.`,
      schedule: `Official dates for YUGMA 2027 are currently TBA (To Be Announced).\n\nProposed Timeline Phases:\n• ${k.timelineList}`,
      venue: `Venue: ${k.venue}\nWebsite: ${EVENT_CONFIG.contact.websiteUrl}\nMaps: ${EVENT_CONFIG.contact.mapsUrl}`,
      register: `Registration is currently "Coming Soon" (Portal & Fees are TBA). Once announced, the Register buttons on this page will link directly to the official portal.\n\nFor inquiries, email: ${k.email}`,
      domains: `YUGMA 2027 Innovation Domains:\n• ${k.domainList}\n\nTracks 01 & 02 are verified from YUGMA 2.0; Tracks 03 & 04 are configurable slots awaiting 2027 announcement.`,
      prizes: `Prize Pool: ${EVENT_CONFIG.hackathon.prizePoolDisplay} (${EVENT_CONFIG.hackathon.prizePoolLabel}).\nTiers: Grand Winner, First Runner-Up, and Second Runner-Up — all prize amounts and award winners are TBA until official announcement.`,
      hackathon: `Hackathon: ${EVENT_CONFIG.hackathon.name}\nFormat: ${HACKATHON_FEATURES[0].value}\nTeam Size: ${EVENT_CONFIG.hackathon.teamSizeDisplay}\nRegistration Fee: ${EVENT_CONFIG.hackathon.registrationFeeDisplay}\nRulebook & Brochure: TBA`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Student Organizers: ${k.organizers}\n• Technical Advisory Committee: 8 open slots (TBA)\n• Web Team: ${k.webdev}\n• Email: ${k.email}`,
      memories: `The Memories section showcases 6 curated highlights from the YUGMA archive. You can also visit the YUGMA 2.0 Archive at ${EVENT_CONFIG.brand.previousEditionUrl}.`,
      general: `Here is a quick overview of YUGMA 2027 — Version 3.0:\n• Host: Dept. of ISE & IEEE CS, JNNCE Shivamogga\n• Status: Dates, Registration & Prize Pool are TBA\n• Domains: AI for Medical Imaging, AI-Based Object Detection (+2 TBA)\n• Contact: ${k.email}\n\nAsk me specifically about dates, venue, domains, team, or registration!`,
    },
    kn: {
      greeting: `ನಮಸ್ಕಾರ! ನಾನು YUGMA 2027 AI ಬಾಟ್. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?\n(ಯುಗ್ಮ 2027 ದಿನಾಂಕ, ಸ್ಥಳ, ಡೊಮೇನ್‌ಗಳು, ಹ್ಯಾಕಥಾನ್ ಅಥವಾ ತಂಡದ ಬಗ್ಗೆ ಕೇಳಿ.)`,
      thanks: `ಧನ್ಯವಾದಗಳು! YUGMA 2027 ಕುರಿತು ಬೇರೆ ಯಾವುದೇ ಮಾಹಿತಿ ಬೇಕಿದ್ದರೆ ಕೇಳಿ.`,
      about: `YUGMA 2027 — Version 3.0 ಇದು JNNCE ಶಿವಮೊಗ್ಗದ ISE ವಿಭಾಗ ಮತ್ತು IEEE Computer Society Student Chapter ಆಯೋಜಿಸುತ್ತಿರುವ ರಾಷ್ಟ್ರೀಯ ಮಟ್ಟದ ತಂತ್ರಜ್ಞಾನ ಉತ್ಸವ ಮತ್ತು 24-ಗಂಟೆಗಳ AI ಹ್ಯಾಕಥಾನ್ ಆಗಿದೆ.`,
      schedule: `YUGMA 2027 ರ ಅಧಿಕೃತ ದಿನಾಂಕಗಳನ್ನು ಇನ್ನೂ ಘೋಷಿಸಲಾಗಿಲ್ಲ (TBA).\n\nಪ್ರಸ್ತಾವಿತ ವೇಳಾಪಟ್ಟಿ:\n• ${k.timelineList}`,
      venue: `ಸ್ಥಳ: ಜವಾಹರಲಾಲ್ ನೆಹರು ನ್ಯೂ ಕಾಲೇಜ್ ಆಫ್ ಎಂಜಿನಿಯರಿಂಗ್ (JNNCE), ನವುಲೆ, ಶಿವಮೊಗ್ಗ – 577204, ಕರ್ನಾಟಕ.`,
      register: `ನೋಂದಣಿ (Registration) ಶೀಘ್ರದಲ್ಲೇ ಪ್ರಾರಂಭವಾಗಲಿದೆ (Coming Soon / TBA). ಶುಲ್ಕ ಮತ್ತು ತಂಡದ ಗಾತ್ರದ ವಿವರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ ಪ್ರಕಟಿಸಲಾಗುವುದು.\nಇಮೇಲ್: ${k.email}`,
      domains: `YUGMA 2027 ಡೊಮೇನ್‌ಗಳು:\n• ${k.domainList}`,
      prizes: `ಒಟ್ಟು ಬಹುಮಾನ ಮೊತ್ತ (Prize Pool): TBA (ಶೀಘ್ರದಲ್ಲೇ ಘೋಷಿಸಲಾಗುವುದು). ವಿಜೇತರು, ಪ್ರಥಮ ಮತ್ತು ದ್ವಿತೀಯ ರನ್ನರ್-ಅಪ್ ಬಹುಮಾನಗಳು ಇರಲಿವೆ.`,
      hackathon: `ಫ್ಲ್ಯಾಗ್‌ಶಿಪ್ AI ಹ್ಯಾಕಥಾನ್: 24-ಗಂಟೆಗಳ ಬಿಲ್ಡ್ ಸ್ಪ್ರಿಂಟ್ ಮಾದರಿ. ತಂಡದ ಗಾತ್ರ, ಶುಲ್ಕ ಮತ್ತು ನಿಯಮಾವಳಿ (Rulebook) TBA ಆಗಿವೆ.`,
      team_contact: `• ಪೋಷಕರು (Patron): ${k.patrons}\n• ಪ್ರೋಗ್ರಾಂ ಚೇರ್ಸ್: ${k.chairs}\n• ಸಂಘಟಕರು: ${k.organizers}\n• ವೆಬ್ ತಂಡ: ${k.webdev}\n• ಇಮೇಲ್: ${k.email}`,
      memories: `Memories ವಿಭಾಗದಲ್ಲಿ 6 ಫೋಟೋ ಸ್ಲಾಟ್‌ಗಳಿವೆ ಮತ್ತು YUGMA 2.0 ಆರ್ಕೈವ್ ಲಿಂಕ್ ಕೂಡ ಲಭ್ಯವಿದೆ.`,
      general: `YUGMA 2027 (Version 3.0) — JNNCE ಶಿವಮೊಗ್ಗದ ರಾಷ್ಟ್ರೀಯ ಟೆಕ್ ಫೆಸ್ಟ್. ದಿನಾಂಕಗಳು ಮತ್ತು ಬಹುಮಾನಗಳು ಸದ್ಯಕ್ಕೆ TBA ಆಗಿವೆ. ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗೆ ${k.email} ಸಂಪರ್ಕಿಸಿ.`,
    },
    ta: {
      greeting: `வணக்கம்! நான் YUGMA 2027 AI பாட். உங்களுக்கு எப்படி உதவ முடியும்?`,
      thanks: `நன்றி! YUGMA 2027 பற்றி வேறு ஏதேனும் தகவல் வேண்டுமா?`,
      about: `YUGMA 2027 — Version 3.0 என்பது JNNCE சிவமொக்கா ISE துறை மற்றும் IEEE Computer Society Student Chapter நடத்தும் தேசிய அளவிலான தொழில்நுட்ப விழா மற்றும் 24 மணி நேர AI ஹேக்கத்தான் ஆகும்.`,
      schedule: `YUGMA 2027 அதிகாரப்பூர்வ தேதிகள் இன்னும் அறிவிக்கப்படவில்லை (TBA).\n• ${k.timelineList}`,
      venue: `இடம்: ${k.venue}`,
      register: `பதிவு (Registration) விரைவில் தொடங்கும் (TBA). தொடர்புக்கு: ${k.email}`,
      domains: `YUGMA 2027 பிரிவுகள் (Domains):\n• ${k.domainList}`,
      prizes: `பரிசுத் தொகை (Prize Pool): TBA — விரைவில் அறிவிக்கப்படும்.`,
      hackathon: `24 மணி நேர AI ஹேக்கத்தான்! விதிமுறைகள் மற்றும் பதிவு விவரங்கள் TBA.`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Organizers: ${k.organizers}\n• Email: ${k.email}`,
      memories: `Memories பகுதியில் 6 புகைப்பட ஸ்லாட்டுகள் உள்ளன மற்றும் YUGMA 2.0 ஆவணப் பக்கமும் உள்ளது.`,
      general: `YUGMA 2027 — Version 3.0 (JNNCE சிவமொக்கா). தேதிகள், பதிவு மற்றும் பரிசுகள் தற்போது TBA நிலையில் உள்ளன. தொடர்புக்கு: ${k.email}`,
    },
    hi: {
      greeting: `नमस्ते! मैं YUGMA 2027 AI बॉट हूँ। बताइए, मैं आपकी क्या मदद कर सकता हूँ?`,
      thanks: `धन्यवाद! YUGMA 2027 के बारे में कुछ और पूछना हो तो बताइए।`,
      about: `YUGMA 2027 — Version 3.0, JNNCE शिवमोग्गा के ISE विभाग और IEEE Computer Society Student Chapter द्वारा आयोजित राष्ट्रीय स्तर का टेक फेस्टिवल और 24-घंटे का AI हैकाथॉन है।`,
      schedule: `YUGMA 2027 की आधिकारिक तारीखें अभी घोषित नहीं हुई हैं (TBA)।\n• ${k.timelineList}`,
      venue: `स्थान: ${k.venue}`,
      register: `रजिस्ट्रेशन जल्द ही शुरू होगा (Coming Soon / TBA)। अधिक जानकारी के लिए ईमेल करें: ${k.email}`,
      domains: `YUGMA 2027 के प्रमुख डोमेन:\n• ${k.domainList}`,
      prizes: `कुल पुरस्कार राशि (Prize Pool): TBA (जल्द घोषित होगी)।`,
      hackathon: `यह 24-घंटे का फ्लैगशिप AI हैकाथॉन है। टीम का आकार, फीस और नियम (Rulebook) अभी TBA हैं।`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Organizers: ${k.organizers}\n• Web Team: ${k.webdev}\n• Email: ${k.email}`,
      memories: `Memories सेक्शन में 6 फोटो स्लॉट हैं और YUGMA 2.0 आर्काइव भी उपलब्ध है।`,
      general: `YUGMA 2027 (Version 3.0) JNNCE शिवमोग्गा का राष्ट्रीय टेक फेस्ट है। तारीखें और पुरस्कार अभी TBA हैं। संपर्क: ${k.email}`,
    },
    ur: {
      greeting: `السلام علیکم! میں YUGMA 2027 AI بوٹ ہوں۔ بتائیے میں آپ کی کیا مدد کر سکتا ہوں؟`,
      thanks: `شکریہ! اگر آپ کو YUGMA 2027 کے بارے میں مزید معلومات چاہئیں تو ضرور پوچھیں۔`,
      about: `YUGMA 2027 — Version 3.0 جے این این سی ای (JNNCE) شیو موگا کے شعبہ ISE اور IEEE Computer Society Student Chapter کے زیر اہتمام ایک قومی سطح کا ٹیک فیسٹیول اور 24 گھنٹے کا AI ہیکاتھون ہے۔`,
      schedule: `YUGMA 2027 کی باضابطہ تاریخوں کا اعلان ابھی ہونا باقی ہے (TBA)۔\n• ${k.timelineList}`,
      venue: `مقام: ${k.venue}`,
      register: `رجسٹریشن جلد شروع ہوگی (Coming Soon / TBA)۔ رابطہ ای میل: ${k.email}`,
      domains: `YUGMA 2027 کے ڈومینز:\n• ${k.domainList}`,
      prizes: `کل انعامی رقم (Prize Pool): TBA — جلد اعلان کیا جائے گا۔`,
      hackathon: `یہ 24 گھنٹے کا فلیگ شپ AI ہیکاتھون ہے، جس کے قوانین اور فیس فی الحال TBA ہیں۔`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Organizers: ${k.organizers}\n• Email: ${k.email}`,
      memories: `Memories سیکشن میں 6 گیلری فوٹو سلاٹس موجود ہیں اور YUGMA 2.0 کا آرکائیو لنک بھی ہے۔`,
      general: `YUGMA 2027 (JNNCE شیو موگا) کی تاریخیں، رجسٹریشن اور انعامات فی الحال TBA ہیں۔ مزید معلومات کے لیے ${k.email} پر رابطہ کریں۔`,
    },
    te: {
      greeting: `నమస్కారం! నేను YUGMA 2027 AI బాట్‌ని. మీకు ఎలా సహాయం చేయగలను?`,
      thanks: `ధన్యవాదాలు! YUGMA 2027 గురించి ఇంకేమైనా అడగాలనుకుంటే అడగండి.`,
      about: `YUGMA 2027 — Version 3.0 అనేది JNNCE శివమొగ్గలోని ISE విభాగం మరియు IEEE కంప్యూటర్ సొసైటీ స్టూడెంట్ చాప్టర్ నిర్వహిస్తున్న జాతీయ స్థాయి టెక్ ఫెస్టివల్ & 24-గంటల AI హ్యాకథాన్.`,
      schedule: `YUGMA 2027 అధికారిక తేదీలు ఇంకా ప్రకటించబడలేదు (TBA).\n• ${k.timelineList}`,
      venue: `వేదిక: ${k.venue}`,
      register: `రిజిస్ట్రేషన్ త్వరలో ప్రారంభమవుతుంది (TBA). సంప్రదించండి: ${k.email}`,
      domains: `YUGMA 2027 డొమైన్లు:\n• ${k.domainList}`,
      prizes: `ప్రైజ్ పూల్: TBA — త్వరలో ప్రకటించబడుతుంది.`,
      hackathon: `24-గంటల AI హ్యాకథాన్! నియమాలు మరియు ఫీజు వివరాలు TBA.`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Organizers: ${k.organizers}\n• Email: ${k.email}`,
      memories: `Memories విభాగంలో 6 ఫోటో స్లాట్‌లు మరియు YUGMA 2.0 ఆర్కైవ్ లింక్ ఉన్నాయి.`,
      general: `YUGMA 2027 — Version 3.0 (JNNCE శివమొగ్గ). తేదీలు మరియు బహుమతులు ప్రస్తుతం TBA గా ఉన్నాయి. సంప్రదించండి: ${k.email}`,
    },
    ml: {
      greeting: `നമസ്കാരം! ഞാൻ YUGMA 2027 AI ബോട്ട് ആണ്. എനിക്ക് എങ്ങനെ സഹായിക്കാനാകും?`,
      thanks: `നന്ദി! YUGMA 2027-നെ കുറിച്ച് മറ്റെന്തെങ്കിലും അറിയാനുണ്ടെങ്കിൽ ചോദിക്കൂ.`,
      about: `YUGMA 2027 — Version 3.0 JNNCE ശിവമോഗയിലെ ISE ഡിപ്പാർട്ട്മെന്റും IEEE Computer Society Student Chapter-ഉം ചേർന്ന് നടത്തുന്ന ദേശീയ ടെക് ഫെസ്റ്റിവലും 24-മണിക്കൂർ AI ഹാക്കത്തോണുമാണ്.`,
      schedule: `ഔദ്യോഗിക തീയതികൾ ഉടൻ പ്രഖ്യാപിക്കും (TBA).\n• ${k.timelineList}`,
      venue: `സ്ഥലം: ${k.venue}`,
      register: `രജിസ്ട്രേഷൻ ഉടൻ ആരംഭിക്കും (TBA). ഇമെയിൽ: ${k.email}`,
      domains: `ഡൊമെയ്നുകൾ:\n• ${k.domainList}`,
      prizes: `പ്രൈസ് പൂൾ: TBA.`,
      hackathon: `24-മണിക്കൂർ AI ഹാക്കത്തോൺ. വിശദാംശങ്ങൾ TBA.`,
      team_contact: `• Patron: ${k.patrons}\n• Program Chairs: ${k.chairs}\n• Organizers: ${k.organizers}\n• Email: ${k.email}`,
      memories: `Memories വിഭാഗത്തിൽ 6 ഗാലറി സ്ലോട്ടുകൾ ഉണ്ട്.`,
      general: `YUGMA 2027 — Version 3.0 (JNNCE ശിവമോഗ). തീയതികളും സമ്മാനങ്ങളും TBA ആണ്. ബന്ധപ്പെടുക: ${k.email}`,
    },
  };

  const pack = replies[lang] || replies.en;
  return pack[intent] || pack.general;
}

function initChatbot() {
  const wrapper = document.createElement("div");
  wrapper.id = "yugmaChatbotRoot";
  wrapper.innerHTML = `
    <button type="button" class="yugma-bot-launcher" id="yugmaBotLauncher" aria-label="Open YUGMA AI Assistant" aria-expanded="false">
      <span class="yugma-bot-launcher__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 8V4H8"></path>
          <rect width="16" height="12" x="4" y="8" rx="2"></rect>
          <path d="M2 14h2"></path><path d="M20 14h2"></path>
          <path d="M15 13v2"></path><path d="M9 13v2"></path>
        </svg>
      </span>
      <span>AI Assistant</span>
      <span class="yugma-bot-launcher__badge">All Langs</span>
    </button>

    <aside class="yugma-bot-panel" id="yugmaBotPanel" role="dialog" aria-label="YUGMA 2027 AI Chatbot" aria-hidden="true">
      <div class="yugma-bot-header">
        <div class="yugma-bot-header__left">
          <div class="yugma-bot-avatar" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 8V4H8"></path>
              <rect width="16" height="12" x="4" y="8" rx="2"></rect>
              <path d="M15 13v2"></path><path d="M9 13v2"></path>
            </svg>
          </div>
          <div>
            <h3 class="yugma-bot-title">YUGMA 2027 AI Bot</h3>
            <span class="yugma-bot-status"><span class="yugma-bot-status-dot"></span>Multilingual • Online</span>
          </div>
        </div>
        <button type="button" class="yugma-bot-close" id="yugmaBotClose" aria-label="Close AI Chatbot">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>
          </svg>
        </button>
      </div>

      <div class="yugma-bot-langs" id="yugmaBotLangs" role="tablist" aria-label="Select chatbot language">
        ${LANGUAGES.map(
          (l, idx) =>
            `<button type="button" class="yugma-bot-lang-btn ${idx === 0 ? "is-active" : ""}" data-lang="${l.id}">${l.label}</button>`
        ).join("")}
      </div>

      <div class="yugma-bot-messages" id="yugmaBotMessages" aria-live="polite"></div>

      <div class="yugma-bot-chips" id="yugmaBotChips">
        ${QUICK_CHIPS.map(
          (c) => `<button type="button" class="yugma-chip" data-query="${c.query}">${c.label}</button>`
        ).join("")}
      </div>

      <form class="yugma-bot-form" id="yugmaBotForm">
        <input
          type="text"
          class="yugma-bot-input"
          id="yugmaBotInput"
          placeholder="Ask in English, ಕನ್ನಡ, தமிழ், हिन्दी, اردو..."
          autocomplete="off"
          required
        />
        <button type="submit" class="yugma-bot-send" aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>
          </svg>
        </button>
      </form>
    </aside>
  `;

  document.body.appendChild(wrapper);

  const launcher = document.getElementById("yugmaBotLauncher");
  const panel = document.getElementById("yugmaBotPanel");
  const closeBtn = document.getElementById("yugmaBotClose");
  const messagesEl = document.getElementById("yugmaBotMessages");
  const form = document.getElementById("yugmaBotForm");
  const input = document.getElementById("yugmaBotInput");
  const langsEl = document.getElementById("yugmaBotLangs");
  const chipsEl = document.getElementById("yugmaBotChips");

  let selectedLang = "auto";
  let hasGreeted = false;

  function appendMessage(text, sender, metaLabel = "") {
    const div = document.createElement("div");
    div.className = `yugma-msg yugma-msg--${sender}`;
    div.textContent = text;
    if (metaLabel) {
      const meta = document.createElement("span");
      meta.className = "yugma-msg__meta";
      meta.textContent = metaLabel;
      div.appendChild(meta);
    }
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function openBot() {
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    launcher.setAttribute("aria-expanded", "true");
    if (!hasGreeted) {
      hasGreeted = true;
      appendMessage(
        "Hai iam bot how can i help you\n\nI'm trained on all YUGMA 2027 details and support English, ಕನ್ನಡ, தமிழ், हिन्दी, اردو, తెలుగు & more!",
        "bot",
        "YUGMA AI • Ready"
      );
    }
    setTimeout(() => input.focus(), 180);
  }

  function closeBot() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    launcher.setAttribute("aria-expanded", "false");
  }

  function handleUserQuery(query) {
    const trimmed = query.trim();
    if (!trimmed) return;
    appendMessage(trimmed, "user");

    const typing = document.createElement("div");
    typing.className = "yugma-msg yugma-msg--bot yugma-typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    const lang = detectLanguage(trimmed, selectedLang);
    const intent = detectIntent(trimmed);
    const reply = buildReply(intent, lang, trimmed);
    const langName = LANGUAGES.find((l) => l.id === lang)?.label || lang.toUpperCase();

    setTimeout(() => {
      typing.remove();
      appendMessage(reply, "bot", `Language: ${langName}`);
    }, 320);
  }

  launcher.addEventListener("click", () => {
    if (panel.classList.contains("is-open")) closeBot();
    else openBot();
  });

  closeBtn.addEventListener("click", closeBot);

  langsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".yugma-bot-lang-btn");
    if (!btn) return;
    selectedLang = btn.dataset.lang;
    langsEl.querySelectorAll(".yugma-bot-lang-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
  });

  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".yugma-chip");
    if (!chip) return;
    handleUserQuery(chip.dataset.query);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleUserQuery(val);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) {
      closeBot();
    }
  });
}

initChatbot();
