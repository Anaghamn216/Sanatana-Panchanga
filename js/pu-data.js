/* Sanatana Panchanga — Purushartha text data (English, Kannada). v16.0
   Pure data: no calculations. Every [en,kn] pair is shown only when the chart rule that owns it fires,
   except the practical-guidance packs, which are standard good practice for the topic.
   Wording rule: inform and suggest precautions only. No fear, guarantees, percentages, disease,
   death or lifespan predictions, and no investment advice. */
"use strict";

/* what each planet tends to bring, in plain words */
var PU_NAT={
 Su:["authority, confidence and a wish for recognition","ಅಧಿಕಾರ, ಆತ್ಮವಿಶ್ವಾಸ ಮತ್ತು ಮಾನ್ಯತೆಯ ಬಯಕೆ"],
 Mo:["sensitivity, adaptability and changing moods","ಸಂವೇದನೆ, ಹೊಂದಿಕೊಳ್ಳುವಿಕೆ ಮತ್ತು ಬದಲಾಗುವ ಮನಸ್ಥಿತಿ"],
 Ma:["energy, drive and impatience","ಶಕ್ತಿ, ಉತ್ಸಾಹ ಮತ್ತು ಅಸಹನೆ"],
 Me:["analysis, communication and quick thinking","ವಿಶ್ಲೇಷಣೆ, ಸಂವಹನ ಮತ್ತು ವೇಗದ ಚಿಂತನೆ"],
 Ju:["wisdom, guidance and growth","ಜ್ಞಾನ, ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಬೆಳವಣಿಗೆ"],
 Ve:["harmony, pleasure and refinement","ಸಾಮರಸ್ಯ, ಸುಖ ಮತ್ತು ಸುಸಂಸ್ಕೃತಿ"],
 Sa:["discipline, patience and slow but lasting results","ಶಿಸ್ತು, ತಾಳ್ಮೆ ಮತ್ತು ನಿಧಾನವಾದರೂ ಶಾಶ್ವತ ಫಲ"],
 Ra:["unconventional paths, foreign links and restlessness","ಸಾಂಪ್ರದಾಯಿಕವಲ್ಲದ ದಾರಿ, ವಿದೇಶ ಸಂಪರ್ಕ ಮತ್ತು ಚಂಚಲತೆ"],
 Ke:["detachment, introspection and sudden turns","ವೈರಾಗ್ಯ, ಆತ್ಮಾವಲೋಕನ ಮತ್ತು ಹಠಾತ್ ತಿರುವು"]
};

/* optional, free or low-cost traditional remedies (no gemstones, no paid rituals) */
var PU_REM={
 Su:["Offer water to the morning Sun and keep an early routine; respect your father and elders; read Āditya Hṛdayam.","ಬೆಳಗಿನ ಸೂರ್ಯನಿಗೆ ನೀರು ಅರ್ಪಿಸಿ, ಬೇಗ ಏಳುವ ದಿನಚರಿ ಇಟ್ಟುಕೊಳ್ಳಿ; ತಂದೆ ಮತ್ತು ಹಿರಿಯರನ್ನು ಗೌರವಿಸಿ; ಆದಿತ್ಯ ಹೃದಯಂ ಓದಿ."],
 Mo:["Spend quiet time with your mother or elders, keep regular sleep, and offer water or a lamp to Śiva on Mondays.","ತಾಯಿ ಅಥವಾ ಹಿರಿಯರೊಂದಿಗೆ ಶಾಂತ ಸಮಯ ಕಳೆಯಿರಿ, ನಿಯಮಿತ ನಿದ್ರೆ ಇರಲಿ, ಸೋಮವಾರ ಶಿವನಿಗೆ ನೀರು ಅಥವಾ ದೀಪ ಅರ್ಪಿಸಿ."],
 Ma:["Recite the Hanumān Cālīsā on Tuesdays, do regular exercise or voluntary service, and pause before reacting.","ಮಂಗಳವಾರ ಹನುಮಾನ್ ಚಾಲೀಸಾ ಪಠಿಸಿ, ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಅಥವಾ ಸ್ವಯಂಸೇವೆ ಮಾಡಿ, ಪ್ರತಿಕ್ರಿಯಿಸುವ ಮೊದಲು ಒಂದು ಕ್ಷಣ ನಿಲ್ಲಿ."],
 Me:["Recite Viṣṇu Sahasranāma or a Gaṇeśa prayer on Wednesdays, keep notes and accounts tidy, and read aloud for ten minutes daily.","ಬುಧವಾರ ವಿಷ್ಣು ಸಹಸ್ರನಾಮ ಅಥವಾ ಗಣೇಶ ಪ್ರಾರ್ಥನೆ ಮಾಡಿ, ಟಿಪ್ಪಣಿ ಮತ್ತು ಲೆಕ್ಕ ಕ್ರಮವಾಗಿಡಿ, ದಿನಕ್ಕೆ ಹತ್ತು ನಿಮಿಷ ಗಟ್ಟಿಯಾಗಿ ಓದಿ."],
 Ju:["Respect your teachers, teach someone for free, share or donate books, and recite the Guru mantra on Thursdays.","ಗುರುಗಳನ್ನು ಗೌರವಿಸಿ, ಒಬ್ಬರಿಗೆ ಉಚಿತವಾಗಿ ಕಲಿಸಿ, ಪುಸ್ತಕ ಹಂಚಿ ಅಥವಾ ದಾನ ಮಾಡಿ, ಗುರುವಾರ ಗುರು ಮಂತ್ರ ಪಠಿಸಿ."],
 Ve:["Keep the home clean, speak kindly, respect the women of the family, pray to Lakṣmī on Fridays, and support an art or a person in need as you can.","ಮನೆಯನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ, ಮೃದುವಾಗಿ ಮಾತನಾಡಿ, ಮನೆಯ ಹೆಣ್ಣುಮಕ್ಕಳನ್ನು ಗೌರವಿಸಿ, ಶುಕ್ರವಾರ ಲಕ್ಷ್ಮೀ ಪ್ರಾರ್ಥನೆ ಮಾಡಿ, ಸಾಧ್ಯವಾದಷ್ಟು ಕಲೆಗೆ ಅಥವಾ ಅಗತ್ಯವಿರುವವರಿಗೆ ನೆರವಾಗಿ."],
 Sa:["Serve elderly people or workers with respect and fair thanks, be punctual, keep one fixed daily discipline, and recite a Hanumān or Śani mantra on Saturdays.","ವೃದ್ಧರು ಅಥವಾ ಕೆಲಸಗಾರರಿಗೆ ಗೌರವದಿಂದ ಸೇವೆ ಮತ್ತು ನ್ಯಾಯಯುತ ಕೃತಜ್ಞತೆ ತೋರಿಸಿ, ಸಮಯಪಾಲನೆ ಮಾಡಿ, ದಿನಕ್ಕೊಂದು ನಿಶ್ಚಿತ ಶಿಸ್ತು ಇಟ್ಟುಕೊಳ್ಳಿ, ಶನಿವಾರ ಹನುಮಾನ್ ಅಥವಾ ಶನಿ ಮಂತ್ರ ಪಠಿಸಿ."],
 Ra:["Reduce clutter and shortcuts, keep promises, recite a Durgā stotra on Fridays, and feed street animals if you can.","ಗೊಂದಲ ಮತ್ತು ಅಡ್ಡದಾರಿಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಮಾತು ಉಳಿಸಿಕೊಳ್ಳಿ, ಶುಕ್ರವಾರ ದುರ್ಗಾ ಸ್ತೋತ್ರ ಪಠಿಸಿ, ಸಾಧ್ಯವಾದರೆ ಬೀದಿ ಪ್ರಾಣಿಗಳಿಗೆ ಆಹಾರ ನೀಡಿ."],
 Ke:["Keep ten minutes of silence daily, pray to Gaṇeśa on Tuesdays, and serve quietly at a temple or community kitchen.","ದಿನಕ್ಕೆ ಹತ್ತು ನಿಮಿಷ ಮೌನ ಇಟ್ಟುಕೊಳ್ಳಿ, ಮಂಗಳವಾರ ಗಣೇಶನ ಪ್ರಾರ್ಥನೆ ಮಾಡಿ, ದೇವಸ್ಥಾನ ಅಥವಾ ಸಮುದಾಯ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಮೌನವಾಗಿ ಸೇವೆ ಮಾಡಿ."]
};
var PU_REM_NOTE=["Optional and traditional. None of these needs money, and they do not replace effort, planning or professional advice.","ಐಚ್ಛಿಕ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ. ಇವುಗಳಿಗೆ ಹಣ ಬೇಕಿಲ್ಲ; ಇವು ಪ್ರಯತ್ನ, ಯೋಜನೆ ಅಥವಾ ವೃತ್ತಿಪರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ."];

/* commonly associated deities (traditions differ; offered as a starting point only) */
var PU_DEITY={
 Su:["Śiva or Sūrya","ಶಿವ ಅಥವಾ ಸೂರ್ಯ"],Mo:["Pārvatī (Gaurī) or Kṛṣṇa","ಪಾರ್ವತಿ (ಗೌರಿ) ಅಥವಾ ಕೃಷ್ಣ"],
 Ma:["Subrahmaṇya or Hanumān","ಸುಬ್ರಹ್ಮಣ್ಯ ಅಥವಾ ಹನುಮಾನ್"],Me:["Viṣṇu","ವಿಷ್ಣು"],
 Ju:["Dakṣiṇāmūrti (Guru) or Viṣṇu","ದಕ್ಷಿಣಾಮೂರ್ತಿ (ಗುರು) ಅಥವಾ ವಿಷ್ಣು"],Ve:["Lakṣmī","ಲಕ್ಷ್ಮೀ"],
 Sa:["Hanumān or Śani","ಹನುಮಾನ್ ಅಥವಾ ಶನಿ"],Ra:["Durgā","ದುರ್ಗಾ"],Ke:["Gaṇeśa","ಗಣೇಶ"]
};
var PU_MANTRA={
 Su:["Om Sūryāya Namaḥ","ಓಂ ಸೂರ್ಯಾಯ ನಮಃ"],Mo:["Om Candrāya Namaḥ","ಓಂ ಚಂದ್ರಾಯ ನಮಃ"],Ma:["Om Aṅgārakāya Namaḥ","ಓಂ ಅಂಗಾರಕಾಯ ನಮಃ"],
 Me:["Om Budhāya Namaḥ","ಓಂ ಬುಧಾಯ ನಮಃ"],Ju:["Om Gurave Namaḥ","ಓಂ ಗುರವೇ ನಮಃ"],Ve:["Om Śukrāya Namaḥ","ಓಂ ಶುಕ್ರಾಯ ನಮಃ"],
 Sa:["Om Śanaiścarāya Namaḥ","ಓಂ ಶನೈಶ್ಚರಾಯ ನಮಃ"],Ra:["Om Rāṃ Rāhave Namaḥ","ಓಂ ರಾಂ ರಾಹವೇ ನಮಃ"],Ke:["Om Ketave Namaḥ","ಓಂ ಕೇತವೇ ನಮಃ"]
};

/* the four goals + health and finance */
var PU_PILLARS=[
 {id:"dharma",ico:"dharma",n:["Dharma","ಧರ್ಮ"],d:["Learning, duty and guidance","ವಿದ್ಯೆ, ಕರ್ತವ್ಯ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ"],
  subs:[["edu","edu",["Education","ವಿದ್ಯೆ"]],["exam","exam",["Exams & Skills","ಪರೀಕ್ಷೆ ಮತ್ತು ಕೌಶಲ"]],["mentor","mentor",["Mentors & Duties","ಗುರು ಮತ್ತು ಕರ್ತವ್ಯ"]],["time","timeline",["Timeline","ಕಾಲರೇಖೆ"]]]},
 {id:"artha",ico:"artha",n:["Artha","ಅರ್ಥ"],d:["Work, income and security","ಕೆಲಸ, ಆದಾಯ ಮತ್ತು ಭದ್ರತೆ"],
  subs:[["career","career",["Career","ವೃತ್ತಿ"]],["jobs","jobs",["Jobs & Business","ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ"]],["income","income",["Income & Wealth","ಆದಾಯ ಮತ್ತು ಸಂಪತ್ತು"]],["time","timeline",["Timeline","ಕಾಲರೇಖೆ"]]]},
 {id:"kama",ico:"kama",n:["Kama","ಕಾಮ"],d:["Relationships, marriage and family","ಸಂಬಂಧ, ವಿವಾಹ ಮತ್ತು ಕುಟುಂಬ"],
  subs:[["rel","people",["Relationship","ಸಂಬಂಧ"]],["marriage","marriage",["Marriage","ವಿವಾಹ"]],["family","family",["Family","ಕುಟುಂಬ"]],["time","timeline",["Timeline","ಕಾಲರೇಖೆ"]]]},
 {id:"moksha",ico:"moksha",n:["Moksha","ಮೋಕ್ಷ"],d:["Inner life and spiritual practice","ಅಂತರಂಗ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸಾಧನೆ"],
  subs:[["incl","compass",["Inclination","ಒಲವು"]],["sadhana","sadhana",["Sadhana","ಸಾಧನೆ"]],["pilgrim","pilgrim",["Pilgrimage","ತೀರ್ಥಯಾತ್ರೆ"]],["time","timeline",["Timeline","ಕಾಲರೇಖೆ"]]]},
 {id:"hf",ico:"health",n:["Health & Finance","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು"],d:["Wellbeing and money outlook","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ನೋಟ"],subs:[]}
];

/* which reading cards sit in which sub-tab */
var PU_LAYOUT={
 dharma:{edu:["edu","abroad"],exam:["exam","skills"],mentor:["mentor","duty"]},
 artha:{career:["career","govt"],jobs:["jobs","biz","foreign"],income:["income","assets"]},
 kama:{rel:["rel","social"],marriage:["marrtime","spouse"],family:["family","children"]},
 moksha:{incl:["incl"],sadhana:["meditation","bhakti","mantra"],pilgrim:["pilgrim"]}
};

/* planets and houses that drive each pillar's timeline: houses whose lords count, plus fixed planets */
var PU_TL={
 dharma:{houses:[4,5,9],planets:["Ju","Me"],theme:["learning, duty and guidance","ವಿದ್ಯೆ, ಕರ್ತವ್ಯ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ"]},
 artha:{houses:[2,6,10,11],planets:["Su","Sa","Me"],theme:["work, income and security","ಕೆಲಸ, ಆದಾಯ ಮತ್ತು ಭದ್ರತೆ"]},
 kama:{houses:[2,5,7],planets:["Ve","Ju"],theme:["relationships, marriage and family","ಸಂಬಂಧ, ವಿವಾಹ ಮತ್ತು ಕುಟುಂಬ"]},
 moksha:{houses:[9,12],planets:["Ju","Ke","Sa"],theme:["inner life and spiritual practice","ಅಂತರಂಗ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸಾಧನೆ"]}
};

/* practical guidance packs: guide = what to do, prec = precautions */
var PU_PACK={
 study:{g:[["Fix a regular study time and review your notes every week.","ನಿಯಮಿತ ಅಧ್ಯಯನ ಸಮಯ ಇಟ್ಟು ವಾರಕ್ಕೊಮ್ಮೆ ಟಿಪ್ಪಣಿ ಪುನರಾವಲೋಕಿಸಿ."],["Choose the field by your interest and strengths first; use the chart only to reflect.","ಮೊದಲು ನಿಮ್ಮ ಆಸಕ್ತಿ ಮತ್ತು ಸಾಮರ್ಥ್ಯ ನೋಡಿ ಕ್ಷೇತ್ರ ಆರಿಸಿ; ಜಾತಕವನ್ನು ಕೇವಲ ಆಲೋಚನೆಗೆ ಬಳಸಿ."],["Ask teachers or seniors for feedback each term.","ಪ್ರತಿ ಅವಧಿಯಲ್ಲಿ ಶಿಕ್ಷಕರು ಅಥವಾ ಹಿರಿಯರಿಂದ ಅಭಿಪ್ರಾಯ ಕೇಳಿ."]],
  p:[["Avoid last-minute cramming; spread revision over weeks.","ಕೊನೆಯ ಕ್ಷಣದ ಓದು ಬೇಡ; ಪುನರಾವರ್ತನೆಯನ್ನು ವಾರಗಳ ಕಾಲ ಹಂಚಿ."],["Take breaks and sleep well, especially before exams.","ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳಿ, ವಿಶೇಷವಾಗಿ ಪರೀಕ್ಷೆಯ ಮೊದಲು ಚೆನ್ನಾಗಿ ನಿದ್ರಿಸಿ."]]},
 abroad:{g:[["Check the university, course, total cost and visa rules on official websites.","ವಿಶ್ವವಿದ್ಯಾಲಯ, ಕೋರ್ಸ್, ಒಟ್ಟು ವೆಚ್ಚ ಮತ್ತು ವೀಸಾ ನಿಯಮಗಳನ್ನು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."],["Apply early and keep copies of every document.","ಬೇಗ ಅರ್ಜಿ ಹಾಕಿ ಮತ್ತು ಪ್ರತಿ ದಾಖಲೆಯ ಪ್ರತಿ ಇಟ್ಟುಕೊಳ್ಳಿ."],["Compare at least two options, including studying at home.","ಕನಿಷ್ಠ ಎರಡು ಆಯ್ಕೆಗಳನ್ನು ಹೋಲಿಸಿ, ಸ್ವದೇಶದ ಅಧ್ಯಯನವೂ ಸೇರಿ."]],
  p:[["Plan costs and health insurance in advance, and confirm details with the admissions office.","ವೆಚ್ಚ ಮತ್ತು ಆರೋಗ್ಯ ವಿಮೆಯನ್ನು ಮೊದಲೇ ಯೋಜಿಸಿ, ಪ್ರವೇಶ ಕಚೇರಿಯಲ್ಲಿ ವಿವರ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."],["Do not rely on an agent's claims without getting them in writing.","ಏಜೆಂಟ್‌ನ ಮಾತನ್ನು ಬರವಣಿಗೆಯಲ್ಲಿ ಪಡೆಯದೆ ನಂಬಬೇಡಿ."]]},
 exam:{g:[["Make a realistic timetable with regular mock tests and study your mistakes.","ವಾಸ್ತವಿಕ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ನಿಯಮಿತ ಮಾದರಿ ಪರೀಕ್ಷೆ ಮಾಡಿ, ನಿಮ್ಮ ತಪ್ಪುಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ."],["Keep a calm backup plan or a second attempt in mind.","ಶಾಂತವಾದ ಪರ್ಯಾಯ ಯೋಜನೆ ಅಥವಾ ಎರಡನೇ ಪ್ರಯತ್ನದ ಬಗ್ಗೆ ಯೋಚಿಸಿ."],["Keep the last weeks for light revision.","ಕೊನೆಯ ವಾರಗಳನ್ನು ಹಗುರ ಪುನರಾವರ್ತನೆಗೆ ಇಡಿ."]],
  p:[["Check dates, hall ticket and travel a day before.","ದಿನಾಂಕ, ಹಾಲ್ ಟಿಕೆಟ್ ಮತ್ತು ಪ್ರಯಾಣವನ್ನು ಒಂದು ದಿನ ಮೊದಲು ಪರಿಶೀಲಿಸಿ."],["Avoid late-night study the night before the exam.","ಪರೀಕ್ಷೆಯ ಹಿಂದಿನ ರಾತ್ರಿ ತಡರಾತ್ರಿ ಓದಬೇಡಿ."]]},
 skills:{g:[["Pick one skill and practise it 20 to 30 minutes daily.","ಒಂದು ಕೌಶಲ ಆರಿಸಿ ದಿನಕ್ಕೆ 20–30 ನಿಮಿಷ ಅಭ್ಯಾಸ ಮಾಡಿ."],["Keep a small portfolio or log of what you have learned.","ಕಲಿತದ್ದರ ಸಣ್ಣ ಸಂಗ್ರಹ ಅಥವಾ ದಾಖಲೆ ಇಟ್ಟುಕೊಳ್ಳಿ."],["Join a class or group to practise with others.","ಇತರರೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಲು ತರಗತಿ ಅಥವಾ ಗುಂಪು ಸೇರಿ."]],
  p:[["Do not start many courses at once.","ಒಂದೇ ಬಾರಿಗೆ ಹಲವು ಕೋರ್ಸ್ ಆರಂಭಿಸಬೇಡಿ."],["Check the course provider before paying any fee.","ಶುಲ್ಕ ಪಾವತಿಸುವ ಮೊದಲು ಕೋರ್ಸ್ ನೀಡುವವರನ್ನು ಪರಿಶೀಲಿಸಿ."]]},
 mentor:{g:[["Ask a mentor clearly: what you want to learn and how often you can meet.","ಮಾರ್ಗದರ್ಶಕರನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿ: ಏನು ಕಲಿಯಬೇಕು ಮತ್ತು ಎಷ್ಟು ಬಾರಿ ಭೇಟಿಯಾಗಬಹುದು."],["Thank and stay in touch with your past teachers.","ಹಿಂದಿನ ಗುರುಗಳಿಗೆ ಕೃತಜ್ಞತೆ ಹೇಳಿ, ಸಂಪರ್ಕದಲ್ಲಿರಿ."],["Offer help in return.","ಪ್ರತಿಯಾಗಿ ನೆರವು ನೀಡಿ."]],
  p:[["Take advice, but check that it fits your situation.","ಸಲಹೆ ಪಡೆಯಿರಿ, ಆದರೆ ಅದು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ಹೊಂದುತ್ತದೆಯೇ ಎಂದು ನೋಡಿ."],["Do not depend on one person for every decision.","ಪ್ರತಿ ನಿರ್ಧಾರಕ್ಕೂ ಒಬ್ಬರನ್ನೇ ಅವಲಂಬಿಸಬೇಡಿ."]]},
 duty:{g:[["List your duties to family, work and community and give each some time every week.","ಕುಟುಂಬ, ಕೆಲಸ ಮತ್ತು ಸಮುದಾಯದ ಕರ್ತವ್ಯಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ವಾರದಲ್ಲಿ ಸಮಯ ನೀಡಿ."],["Do the smallest duty first each day to build momentum.","ಪ್ರತಿದಿನ ಮೊದಲು ಚಿಕ್ಕ ಕರ್ತವ್ಯ ಮಾಡಿ, ಲಯ ಬೆಳೆಸಿ."],["Share or hand over tasks when you are overloaded.","ಹೊರೆಯಾದಾಗ ಕೆಲಸಗಳನ್ನು ಹಂಚಿ ಅಥವಾ ಒಪ್ಪಿಸಿ."]],
  p:[["Do not take on more than you can do well.","ಚೆನ್ನಾಗಿ ಮಾಡಲಾಗದಷ್ಟು ಜವಾಬ್ದಾರಿ ಹೊರಬೇಡಿ."],["Rest is also a duty to yourself.","ವಿಶ್ರಾಂತಿಯೂ ನಿಮ್ಮ ಕಡೆಗಿನ ಕರ್ತವ್ಯ."]]},
 career:{g:[["Write a three-year skill and role plan and review it every six months.","ಮೂರು ವರ್ಷದ ಕೌಶಲ ಮತ್ತು ಪಾತ್ರದ ಯೋಜನೆ ಬರೆದು ಆರು ತಿಂಗಳಿಗೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ."],["Ask for feedback and take on one stretch task.","ಅಭಿಪ್ರಾಯ ಕೇಳಿ ಮತ್ತು ಒಂದು ಸವಾಲಿನ ಕೆಲಸ ವಹಿಸಿಕೊಳ್ಳಿ."],["Keep a record of your achievements.","ನಿಮ್ಮ ಸಾಧನೆಗಳ ದಾಖಲೆ ಇಟ್ಟುಕೊಳ್ಳಿ."]],
  p:[["Compare options in writing before changing jobs because of one hard period.","ಒಂದು ಕಠಿಣ ಅವಧಿಯ ಕಾರಣಕ್ಕೆ ಕೆಲಸ ಬದಲಿಸುವ ಮೊದಲು ಆಯ್ಕೆಗಳನ್ನು ಬರೆದು ಹೋಲಿಸಿ."],["Keep some savings in hand before a big career change.","ದೊಡ್ಡ ವೃತ್ತಿ ಬದಲಾವಣೆಯ ಮೊದಲು ಸ್ವಲ್ಪ ಉಳಿತಾಯ ಇರಲಿ."]]},
 job:{g:[["Keep your résumé updated and ready.","ನಿಮ್ಮ ರೆಸ್ಯೂಮೆ ನವೀಕರಿಸಿ ಸಿದ್ಧವಾಗಿಡಿ."],["Practise interviews with a friend.","ಸ್ನೇಹಿತರೊಂದಿಗೆ ಸಂದರ್ಶನ ಅಭ್ಯಾಸ ಮಾಡಿ."],["Build good working relations with colleagues.","ಸಹೋದ್ಯೋಗಿಗಳೊಂದಿಗೆ ಉತ್ತಮ ಸಂಬಂಧ ಬೆಳೆಸಿ."]],
  p:[["Read an offer letter fully before accepting.","ಒಪ್ಪುವ ಮೊದಲು ಆಫರ್ ಪತ್ರವನ್ನು ಪೂರ್ತಿ ಓದಿ."],["Avoid venting about work on social media.","ಕೆಲಸದ ಬಗ್ಗೆ ಸಾಮಾಜಿಕ ಜಾಲತಾಣದಲ್ಲಿ ಅಸಮಾಧಾನ ಹೊರಹಾಕಬೇಡಿ."]]},
 govt:{g:[["Check notifications, eligibility and age limits on the department's own website.","ಅಧಿಸೂಚನೆ, ಅರ್ಹತೆ ಮತ್ತು ವಯೋಮಿತಿಯನ್ನು ಇಲಾಖೆಯ ಸ್ವಂತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."],["Prepare steadily for the syllabus and the interview.","ಪಠ್ಯಕ್ರಮ ಮತ್ತು ಸಂದರ್ಶನಕ್ಕೆ ಸ್ಥಿರವಾಗಿ ಸಿದ್ಧರಾಗಿ."],["Keep certified documents ready.","ದೃಢೀಕೃತ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ."]],
  p:[["Anyone who promises a post for money is a fraud; apply only through official portals.","ಹಣಕ್ಕೆ ಹುದ್ದೆ ಕೊಡಿಸುವುದಾಗಿ ಹೇಳುವವರು ವಂಚಕರು; ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕವೇ ಅರ್ಜಿ ಹಾಕಿ."]]},
 biz:{g:[["Test an idea on a small scale first.","ಮೊದಲು ಒಂದು ಕಲ್ಪನೆಯನ್ನು ಸಣ್ಣ ಮಟ್ಟದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ."],["Keep written agreements and separate personal and business accounts.","ಲಿಖಿತ ಒಪ್ಪಂದ ಇರಲಿ; ವೈಯಕ್ತಿಕ ಮತ್ತು ವ್ಯಾಪಾರದ ಖಾತೆಗಳನ್ನು ಬೇರೆ ಇಡಿ."],["Learn basic accounts and registration rules.","ಮೂಲ ಲೆಕ್ಕಪತ್ರ ಮತ್ತು ನೋಂದಣಿ ನಿಯಮಗಳನ್ನು ತಿಳಿಯಿರಿ."]],
  p:[["For money decisions, speak to a qualified accountant or adviser; this app gives no financial advice.","ಹಣದ ನಿರ್ಧಾರಗಳಿಗೆ ಅರ್ಹ ಲೆಕ್ಕಪರಿಶೋಧಕ ಅಥವಾ ಸಲಹೆಗಾರರೊಂದಿಗೆ ಮಾತನಾಡಿ; ಈ ಆಪ್ ಹಣಕಾಸು ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ."],["Agree partnership terms in writing.","ಪಾಲುದಾರಿಕೆ ನಿಯಮಗಳನ್ನು ಲಿಖಿತವಾಗಿ ಒಪ್ಪಿಕೊಳ್ಳಿ."]]},
 foreign:{g:[["Check visa and work rules on official government websites.","ವೀಸಾ ಮತ್ತು ಕೆಲಸದ ನಿಯಮಗಳನ್ನು ಸರ್ಕಾರದ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."],["Build the skills and language needed, and talk to people who live there.","ಬೇಕಾದ ಕೌಶಲ ಮತ್ತು ಭಾಷೆ ಬೆಳೆಸಿ, ಅಲ್ಲಿ ವಾಸಿಸುವವರೊಂದಿಗೆ ಮಾತನಾಡಿ."],["Plan family, health cover and housing before moving.","ಹೋಗುವ ಮೊದಲು ಕುಟುಂಬ, ಆರೋಗ್ಯ ವಿಮೆ ಮತ್ತು ವಸತಿ ಯೋಜಿಸಿ."]],
  p:[["Avoid unlicensed agents.","ಪರವಾನಗಿ ಇಲ್ಲದ ಏಜೆಂಟ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ."],["Keep copies of documents and a plan for returning.","ದಾಖಲೆಗಳ ಪ್ರತಿ ಮತ್ತು ಹಿಂತಿರುಗುವ ಯೋಜನೆ ಇಟ್ಟುಕೊಳ್ಳಿ."]]},
 income:{g:[["Track income and spending each month.","ಪ್ರತಿ ತಿಂಗಳ ಆದಾಯ ಮತ್ತು ಖರ್ಚು ದಾಖಲಿಸಿ."],["Keep a small emergency fund.","ಸಣ್ಣ ತುರ್ತು ನಿಧಿ ಇಟ್ಟುಕೊಳ್ಳಿ."],["Learn one more skill that could add to your income.","ಆದಾಯ ಹೆಚ್ಚಿಸಬಲ್ಲ ಇನ್ನೊಂದು ಕೌಶಲ ಕಲಿಯಿರಿ."]],
  p:[["Avoid taking loans in a hurry or for show.","ಆತುರದಲ್ಲಿ ಅಥವಾ ತೋರಿಕೆಗಾಗಿ ಸಾಲ ಮಾಡಬೇಡಿ."],["For investment or loan decisions, consult a licensed adviser; this app gives no investment advice.","ಹೂಡಿಕೆ ಅಥವಾ ಸಾಲದ ನಿರ್ಧಾರಗಳಿಗೆ ಪರವಾನಗಿ ಪಡೆದ ಸಲಹೆಗಾರರನ್ನು ಕೇಳಿ; ಈ ಆಪ್ ಹೂಡಿಕೆ ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ."]]},
 social:{g:[["Make regular time for friends.","ಸ್ನೇಹಿತರಿಗಾಗಿ ನಿಯಮಿತ ಸಮಯ ಮಾಡಿ."],["Join a community, club or volunteer group.","ಸಮುದಾಯ, ಕ್ಲಬ್ ಅಥವಾ ಸ್ವಯಂಸೇವಕ ಗುಂಪು ಸೇರಿ."],["In new groups, listen more than you speak.","ಹೊಸ ಗುಂಪುಗಳಲ್ಲಿ ಮಾತಿಗಿಂತ ಹೆಚ್ಚು ಕೇಳಿ."]],
  p:[["Avoid gossip and online arguments.","ಗಾಸಿಪ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ವಾದಗಳನ್ನು ತಪ್ಪಿಸಿ."],["Know people well before sharing private matters.","ಖಾಸಗಿ ವಿಷಯ ಹಂಚುವ ಮೊದಲು ವ್ಯಕ್ತಿಯನ್ನು ಚೆನ್ನಾಗಿ ತಿಳಿಯಿರಿ."]]},
 rel:{g:[["Talk openly and listen without interrupting.","ಮುಕ್ತವಾಗಿ ಮಾತನಾಡಿ, ಅಡ್ಡಿಪಡಿಸದೆ ಕೇಳಿ."],["Spend regular quality time together.","ನಿಯಮಿತವಾಗಿ ಒಟ್ಟಿಗೆ ಗುಣಮಟ್ಟದ ಸಮಯ ಕಳೆಯಿರಿ."],["Agree on expectations early.","ನಿರೀಕ್ಷೆಗಳ ಬಗ್ಗೆ ಬೇಗ ಒಪ್ಪಿಗೆಗೆ ಬನ್ನಿ."]],
  p:[["Do not decide in anger; take a break first.","ಕೋಪದಲ್ಲಿ ನಿರ್ಧರಿಸಬೇಡಿ; ಮೊದಲು ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳಿ."],["If the same quarrel keeps returning, consider counselling.","ಅದೇ ಜಗಳ ಮರುಕಳಿಸುತ್ತಿದ್ದರೆ ಸಮಾಲೋಚನೆ ಪರಿಗಣಿಸಿ."]]},
 marriage:{g:[["Take time to know the person and the family; talk about values, work, money and children.","ವ್ಯಕ್ತಿ ಮತ್ತು ಕುಟುಂಬವನ್ನು ತಿಳಿಯಲು ಸಮಯ ನೀಡಿ; ಮೌಲ್ಯ, ಕೆಲಸ, ಹಣ ಮತ್ತು ಮಕ್ಕಳ ಬಗ್ಗೆ ಮಾತನಾಡಿ."],["Use Kundali matching (Matching tab) as one input, not the only one.","ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆಯನ್ನು (ಹೊಂದಾಣಿಕೆ ಟ್ಯಾಬ್) ಒಂದು ಆಧಾರವಾಗಿ ಬಳಸಿ, ಏಕೈಕವಾಗಿ ಅಲ್ಲ."],["Involve trusted elders.","ನಂಬಿಕಸ್ಥ ಹಿರಿಯರನ್ನು ಒಳಗೊಳ್ಳಿ."]],
  p:[["Do not hurry because of a date, and do not delay only because of a date.","ದಿನಾಂಕದ ಕಾರಣಕ್ಕೆ ಆತುರ ಬೇಡ; ದಿನಾಂಕದ ಕಾರಣಕ್ಕೇ ವಿಳಂಬವೂ ಬೇಡ."],["Verify facts about a match yourself.","ವರ ಅಥವಾ ವಧುವಿನ ಬಗ್ಗೆ ಮಾಹಿತಿಯನ್ನು ನೀವೇ ಪರಿಶೀಲಿಸಿ."]]},
 spouse:{g:[["Treat these as qualities to reflect on, not a checklist.","ಇವನ್ನು ಪಟ್ಟಿಯಲ್ಲ, ಯೋಚಿಸಬೇಕಾದ ಗುಣಗಳೆಂದು ಪರಿಗಣಿಸಿ."],["Look at character, respect and shared values.","ಗುಣ, ಗೌರವ ಮತ್ತು ಹಂಚಿಕೊಂಡ ಮೌಲ್ಯಗಳನ್ನು ನೋಡಿ."]],
  p:[["A chart cannot describe a person; meet and observe.","ಜಾತಕ ಒಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ವಿವರಿಸಲಾರದು; ಭೇಟಿಯಾಗಿ ಗಮನಿಸಿ."]]},
 family:{g:[["Plan regular family time and share responsibilities.","ನಿಯಮಿತ ಕುಟುಂಬ ಸಮಯ ಯೋಜಿಸಿ, ಜವಾಬ್ದಾರಿಗಳನ್ನು ಹಂಚಿ."],["Ask elders about their needs.","ಹಿರಿಯರ ಅಗತ್ಯಗಳ ಬಗ್ಗೆ ಕೇಳಿ."],["Keep family papers and property records organised.","ಕುಟುಂಬದ ದಾಖಲೆ ಮತ್ತು ಆಸ್ತಿ ಪತ್ರಗಳನ್ನು ಕ್ರಮವಾಗಿಡಿ."]],
  p:[["Avoid taking sides in family disputes; talk privately and calmly.","ಕುಟುಂಬ ವಿವಾದದಲ್ಲಿ ಪಕ್ಷ ವಹಿಸಬೇಡಿ; ಖಾಸಗಿಯಾಗಿ ಶಾಂತವಾಗಿ ಮಾತನಾಡಿ."],["Keep regular health check-ups for elders, as advised by their doctor.","ಹಿರಿಯರಿಗೆ ಅವರ ವೈದ್ಯರು ಹೇಳಿದಂತೆ ನಿಯಮಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮಾಡಿಸಿ."]]},
 children:{g:[["Talk about family planning with your partner, and with a doctor if you have questions.","ಕುಟುಂಬ ಯೋಜನೆಯ ಬಗ್ಗೆ ಸಂಗಾತಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ, ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ವೈದ್ಯರೊಂದಿಗೂ ಮಾತನಾಡಿ."],["For parents: give daily time and listen to the child.","ಪೋಷಕರಿಗೆ: ಪ್ರತಿದಿನ ಸಮಯ ನೀಡಿ ಮತ್ತು ಮಗುವಿನ ಮಾತು ಕೇಳಿ."],["Plan education gradually.","ಶಿಕ್ಷಣವನ್ನು ಹಂತ ಹಂತವಾಗಿ ಯೋಜಿಸಿ."]],
  p:[["Timing of children is a personal and medical matter; this reading is for reflection only. Consult a doctor for any health or fertility question.","ಮಕ್ಕಳ ಸಮಯ ವೈಯಕ್ತಿಕ ಮತ್ತು ವೈದ್ಯಕೀಯ ವಿಷಯ; ಈ ಓದು ಕೇವಲ ಚಿಂತನೆಗೆ. ಆರೋಗ್ಯ ಅಥವಾ ಫಲವತ್ತತೆಯ ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."]]},
 incl:{g:[["Notice what gives you calm and meaning, and write it in a journal.","ನಿಮಗೆ ಶಾಂತಿ ಮತ್ತು ಅರ್ಥ ನೀಡುವುದನ್ನು ಗಮನಿಸಿ, ದಿನಚರಿಯಲ್ಲಿ ಬರೆಯಿರಿ."],["Study one text slowly, for example the Bhagavad Gītā.","ಒಂದು ಗ್ರಂಥವನ್ನು ನಿಧಾನವಾಗಿ ಓದಿ, ಉದಾಹರಣೆಗೆ ಭಗವದ್ಗೀತೆ."],["Set aside regular quiet time.","ನಿಯಮಿತ ಶಾಂತ ಸಮಯ ಮೀಸಲಿಡಿ."]],
  p:[["Keep a balance with duties; avoid extreme austerity.","ಕರ್ತವ್ಯಗಳೊಂದಿಗೆ ಸಮತೋಲನ ಇರಲಿ; ಅತಿಯಾದ ತಪಸ್ಸು ಬೇಡ."],["Choose teachers and groups with care.","ಗುರು ಮತ್ತು ಗುಂಪುಗಳನ್ನು ಜಾಗರೂಕತೆಯಿಂದ ಆರಿಸಿ."]]},
 meditation:{g:[["Sit for 5 to 10 minutes at the same time each day and increase slowly.","ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯದಲ್ಲಿ 5–10 ನಿಮಿಷ ಕುಳಿತುಕೊಳ್ಳಿ, ನಿಧಾನವಾಗಿ ಹೆಚ್ಚಿಸಿ."],["Follow the natural breath; do not force it.","ಸಹಜ ಉಸಿರನ್ನು ಗಮನಿಸಿ; ಬಲವಂತ ಬೇಡ."],["Choose a quiet, clean place.","ಶಾಂತ, ಸ್ವಚ್ಛ ಸ್ಥಳ ಆರಿಸಿ."]],
  p:[["If you feel unwell or distressed during practice, stop and talk to a doctor or a qualified teacher.","ಅಭ್ಯಾಸದ ವೇಳೆ ಅಸ್ವಸ್ಥತೆ ಅಥವಾ ಕಳವಳ ಅನಿಸಿದರೆ ನಿಲ್ಲಿಸಿ, ವೈದ್ಯರು ಅಥವಾ ಅರ್ಹ ಗುರುವಿನೊಂದಿಗೆ ಮಾತನಾಡಿ."],["Avoid strong breathing practices without a teacher.","ಗುರುವಿಲ್ಲದೆ ತೀವ್ರ ಉಸಿರಾಟದ ಅಭ್ಯಾಸ ಬೇಡ."]]},
 bhakti:{g:[["Choose a form of the divine you feel close to and offer a lamp or flowers with a few minutes of prayer.","ನಿಮಗೆ ಹತ್ತಿರವೆನಿಸುವ ದೈವ ರೂಪವನ್ನು ಆರಿಸಿ; ದೀಪ ಅಥವಾ ಹೂವು ಅರ್ಪಿಸಿ ಕೆಲ ನಿಮಿಷ ಪ್ರಾರ್ಥಿಸಿ."],["Sing or listen to bhajans.","ಭಜನೆ ಹಾಡಿ ಅಥವಾ ಕೇಳಿ."],["Offer service to others as worship.","ಇತರರ ಸೇವೆಯನ್ನು ಪೂಜೆಯಾಗಿ ಮಾಡಿ."]],
  p:[["Keep the practice personal; do not compare it with others.","ಅಭ್ಯಾಸ ವೈಯಕ್ತಿಕವಾಗಿರಲಿ; ಇತರರೊಂದಿಗೆ ಹೋಲಿಸಬೇಡಿ."],["Avoid costly rituals that strain your budget.","ಬಜೆಟ್‌ಗೆ ಹೊರೆಯಾಗುವ ದುಬಾರಿ ವಿಧಿಗಳನ್ನು ತಪ್ಪಿಸಿ."]]},
 mantra:{g:[["Choose one mantra and chant it a fixed number of times daily, for example 11 or 108.","ಒಂದು ಮಂತ್ರ ಆರಿಸಿ ಪ್ರತಿದಿನ ನಿಗದಿತ ಸಂಖ್ಯೆಯಲ್ಲಿ ಜಪಿಸಿ, ಉದಾಹರಣೆಗೆ 11 ಅಥವಾ 108."],["Learn the pronunciation from a teacher or a reliable recording.","ಉಚ್ಚಾರವನ್ನು ಗುರು ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ ಧ್ವನಿಮುದ್ರಣದಿಂದ ಕಲಿಯಿರಿ."],["Chant with attention rather than speed.","ವೇಗಕ್ಕಿಂತ ಗಮನದಿಂದ ಜಪಿಸಿ."]],
  p:[["Do not change mantras often.","ಮಂತ್ರಗಳನ್ನು ಪದೇ ಪದೇ ಬದಲಿಸಬೇಡಿ."],["Keep it voluntary and joyful, without worry about mistakes.","ಸ್ವಯಂಪ್ರೇರಿತ ಮತ್ತು ಆನಂದದಾಯಕವಾಗಿರಲಿ; ತಪ್ಪುಗಳ ಚಿಂತೆ ಬೇಡ."]]},
 pilgrim:{g:[["Begin with nearby temples or sacred places and plan with family.","ಹತ್ತಿರದ ದೇವಸ್ಥಾನ ಅಥವಾ ಪವಿತ್ರ ಸ್ಥಳಗಳಿಂದ ಆರಂಭಿಸಿ, ಕುಟುಂಬದೊಂದಿಗೆ ಯೋಜಿಸಿ."],["Check the season, transport and booking rules in advance.","ಋತು, ಸಾರಿಗೆ ಮತ್ತು ಕಾಯ್ದಿರಿಸುವ ನಿಯಮಗಳನ್ನು ಮೊದಲೇ ನೋಡಿ."],["Travel light and respect local customs.","ಹಗುರವಾಗಿ ಪ್ರಯಾಣಿಸಿ, ಸ್ಥಳೀಯ ಪದ್ಧತಿಗಳನ್ನು ಗೌರವಿಸಿ."]],
  p:[["Before a long journey check your health and carry your usual medicines; consult a doctor if unsure.","ದೀರ್ಘ ಪ್ರಯಾಣದ ಮೊದಲು ಆರೋಗ್ಯ ಪರಿಶೀಲಿಸಿ, ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಔಷಧಿ ಜೊತೆಗಿರಲಿ; ಸಂದೇಹವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ."],["Avoid crowded days and keep valuables safe.","ಜನದಟ್ಟಣೆಯ ದಿನಗಳನ್ನು ತಪ್ಪಿಸಿ, ಬೆಲೆಬಾಳುವ ವಸ್ತುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ."]]}
};

/* reading cards.  h: [house, role], pl: [planet, role], th: theme phrase after "supports", pk: practical pack, x: extra rule id */
var PU_SPECS={
 edu:{t:["Education and learning","ವಿದ್ಯೆ ಮತ್ತು ಕಲಿಕೆ"],
  i:["Looks at the houses of schooling, intellect and higher learning, with Mercury and Jupiter as the natural teachers of the mind.","ಶಾಲಾ ವಿದ್ಯೆ, ಬುದ್ಧಿ ಮತ್ತು ಉನ್ನತ ವಿದ್ಯೆಯ ಭಾವಗಳನ್ನು, ಮನಸ್ಸಿನ ಸಹಜ ಗುರುಗಳಾದ ಬುಧ ಮತ್ತು ಗುರುವಿನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[4,["schooling and the base of learning","ಶಾಲಾ ವಿದ್ಯೆ ಮತ್ತು ಕಲಿಕೆಯ ಅಡಿಪಾಯ"]],[5,["intellect, study and merit","ಬುದ್ಧಿ, ಅಧ್ಯಯನ ಮತ್ತು ಪುಣ್ಯ"]],[9,["higher education and teachers","ಉನ್ನತ ವಿದ್ಯೆ ಮತ್ತು ಗುರುಗಳು"]],[2,["early learning and speech","ಆರಂಭಿಕ ಕಲಿಕೆ ಮತ್ತು ಮಾತು"]]],
  pl:[["Me",["analysis and memory","ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ನೆನಪು"]],["Ju",["wisdom and guidance","ಜ್ಞಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ"]]],
  th:["learning and study","ವಿದ್ಯೆ ಮತ್ತು ಅಧ್ಯಯನ"],pk:"study"},
 abroad:{t:["Education abroad","ವಿದೇಶದಲ್ಲಿ ವಿದ್ಯೆ"],
  i:["Looks at the 9th (higher study, long journeys) and 12th (distant lands) houses and how they connect, with Rahu and Jupiter.","9ನೇ (ಉನ್ನತ ಅಧ್ಯಯನ, ದೂರ ಪ್ರಯಾಣ) ಮತ್ತು 12ನೇ (ದೂರ ದೇಶ) ಭಾವಗಳು ಹಾಗೂ ಅವುಗಳ ಸಂಬಂಧವನ್ನು, ರಾಹು ಮತ್ತು ಗುರುವಿನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[9,["higher study and long journeys","ಉನ್ನತ ಅಧ್ಯಯನ ಮತ್ತು ದೂರ ಪ್ರಯಾಣ"]],[12,["distant lands and living away","ದೂರ ದೇಶ ಮತ್ತು ದೂರದಲ್ಲಿ ವಾಸ"]],[4,["home and the pull to stay","ಮನೆ ಮತ್ತು ಉಳಿಯುವ ಸೆಳೆತ"]],[5,["the course and its merit","ಕೋರ್ಸ್ ಮತ್ತು ಅದರ ಪುಣ್ಯ"]]],
  pl:[["Ra",["foreign links","ವಿದೇಶ ಸಂಪರ್ಕ"]],["Ju",["higher learning","ಉನ್ನತ ವಿದ್ಯೆ"]]],
  th:["studying away from home","ಮನೆಯಿಂದ ದೂರ ಅಧ್ಯಯನ"],pk:"abroad",x:"abroad"},
 exam:{t:["Competitive exams","ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆ"],
  i:["Looks at the 6th house of competition, the 3rd of effort, the 5th of intellect and the 10th of results, with Mars, Mercury and the Sun.","ಸ್ಪರ್ಧೆಯ 6ನೇ, ಪ್ರಯತ್ನದ 3ನೇ, ಬುದ್ಧಿಯ 5ನೇ ಮತ್ತು ಫಲಿತಾಂಶದ 10ನೇ ಭಾವಗಳನ್ನು, ಮಂಗಳ, ಬುಧ ಮತ್ತು ಸೂರ್ಯನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[6,["competition","ಸ್ಪರ್ಧೆ"]],[3,["effort and stamina","ಪ್ರಯತ್ನ ಮತ್ತು ತ್ರಾಣ"]],[5,["intellect and recall","ಬುದ್ಧಿ ಮತ್ತು ನೆನಪು"]],[10,["results and status","ಫಲಿತಾಂಶ ಮತ್ತು ಸ್ಥಾನ"]]],
  pl:[["Ma",["drive and competitiveness","ಉತ್ಸಾಹ ಮತ್ತು ಸ್ಪರ್ಧಾ ಮನೋಭಾವ"]],["Me",["analysis and recall","ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ನೆನಪು"]],["Su",["focus and authority","ಗಮನ ಮತ್ತು ಅಧಿಕಾರ"]]],
  th:["competitive exams and focused effort","ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆ ಮತ್ತು ಕೇಂದ್ರೀಕೃತ ಪ್ರಯತ್ನ"],pk:"exam"},
 skills:{t:["Skills and practice","ಕೌಶಲ ಮತ್ತು ಅಭ್ಯಾಸ"],
  i:["Looks at the 3rd house of skill and practice, the 5th of creativity, the 10th of craft and the 11th of gains from skill.","ಕೌಶಲ ಮತ್ತು ಅಭ್ಯಾಸದ 3ನೇ, ಸೃಜನಶೀಲತೆಯ 5ನೇ, ಕುಶಲತೆಯ 10ನೇ ಮತ್ತು ಕೌಶಲದಿಂದ ಲಾಭದ 11ನೇ ಭಾವಗಳನ್ನು ನೋಡುತ್ತದೆ."],
  h:[[3,["skill, practice and courage","ಕೌಶಲ, ಅಭ್ಯಾಸ ಮತ್ತು ಧೈರ್ಯ"]],[5,["creativity","ಸೃಜನಶೀಲತೆ"]],[10,["craft and output","ಕುಶಲತೆ ಮತ್ತು ಕೆಲಸದ ಫಲ"]],[11,["gains from skill","ಕೌಶಲದಿಂದ ಲಾಭ"]]],
  pl:[["Me",["learning quickly","ಬೇಗ ಕಲಿಯುವಿಕೆ"]],["Ve",["arts and finesse","ಕಲೆ ಮತ್ತು ನಾಜೂಕು"]],["Ma",["hands-on energy","ಪ್ರಾಯೋಗಿಕ ಶಕ್ತಿ"]]],
  th:["building skills through practice","ಅಭ್ಯಾಸದಿಂದ ಕೌಶಲ ಬೆಳೆಸುವುದು"],pk:"skills"},
 mentor:{t:["Mentors and teachers","ಗುರು ಮತ್ತು ಮಾರ್ಗದರ್ಶಕರು"],
  i:["Looks at the 9th house of teachers and guidance, the 5th of learning and the 10th of professional guidance, with Jupiter and the Sun.","ಗುರು ಮತ್ತು ಮಾರ್ಗದರ್ಶನದ 9ನೇ, ಕಲಿಕೆಯ 5ನೇ ಮತ್ತು ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನದ 10ನೇ ಭಾವಗಳನ್ನು, ಗುರು ಮತ್ತು ಸೂರ್ಯನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[9,["teachers, guidance and blessings","ಗುರು, ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಆಶೀರ್ವಾದ"]],[5,["learning from others","ಇತರರಿಂದ ಕಲಿಕೆ"]],[10,["professional guidance","ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ"]]],
  pl:[["Ju",["the guru principle","ಗುರು ತತ್ತ್ವ"]],["Su",["father figures and authority","ತಂದೆ ಸ್ವರೂಪ ಮತ್ತು ಅಧಿಕಾರ"]]],
  th:["guidance from mentors","ಮಾರ್ಗದರ್ಶಕರಿಂದ ಮಾರ್ಗದರ್ಶನ"],pk:"mentor"},
 duty:{t:["Duties and responsibilities","ಕರ್ತವ್ಯ ಮತ್ತು ಜವಾಬ್ದಾರಿ"],
  i:["Looks at the 10th house of duty, the 6th of service, the 9th of dharma and the 4th of home responsibilities, with Saturn and the Sun.","ಕರ್ತವ್ಯದ 10ನೇ, ಸೇವೆಯ 6ನೇ, ಧರ್ಮದ 9ನೇ ಮತ್ತು ಮನೆಯ ಜವಾಬ್ದಾರಿಯ 4ನೇ ಭಾವಗಳನ್ನು, ಶನಿ ಮತ್ತು ಸೂರ್ಯನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[10,["duty and public role","ಕರ್ತವ್ಯ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಪಾತ್ರ"]],[6,["service and daily work","ಸೇವೆ ಮತ್ತು ದೈನಂದಿನ ಕೆಲಸ"]],[9,["dharma and principles","ಧರ್ಮ ಮತ್ತು ತತ್ತ್ವಗಳು"]],[4,["home responsibilities","ಮನೆಯ ಜವಾಬ್ದಾರಿ"]]],
  pl:[["Sa",["duty and discipline","ಕರ್ತವ್ಯ ಮತ್ತು ಶಿಸ್ತು"]],["Su",["responsibility and leadership","ಜವಾಬ್ದಾರಿ ಮತ್ತು ನಾಯಕತ್ವ"]]],
  th:["carrying duties steadily","ಕರ್ತವ್ಯಗಳನ್ನು ಸ್ಥಿರವಾಗಿ ನಿರ್ವಹಿಸುವುದು"],pk:"duty"},
 career:{t:["Career growth","ವೃತ್ತಿ ಬೆಳವಣಿಗೆ"],
  i:["Looks at the 10th house of career, the 6th of work, the 11th of gains and the 2nd of earnings, with the Sun, Saturn and Mercury, and the Amātyakāraka (the planet of career in the Jaimini method).","ವೃತ್ತಿಯ 10ನೇ, ಕೆಲಸದ 6ನೇ, ಲಾಭದ 11ನೇ ಮತ್ತು ಗಳಿಕೆಯ 2ನೇ ಭಾವಗಳನ್ನು, ಸೂರ್ಯ, ಶನಿ, ಬುಧ ಮತ್ತು ಅಮಾತ್ಯಕಾರಕನೊಂದಿಗೆ (ಜೈಮಿನಿ ಪದ್ಧತಿಯಲ್ಲಿ ವೃತ್ತಿಯ ಗ್ರಹ) ನೋಡುತ್ತದೆ."],
  h:[[10,["career and status","ವೃತ್ತಿ ಮತ್ತು ಸ್ಥಾನಮಾನ"]],[6,["daily work and service","ದೈನಂದಿನ ಕೆಲಸ ಮತ್ತು ಸೇವೆ"]],[11,["gains and networks","ಲಾಭ ಮತ್ತು ಸಂಪರ್ಕ ಜಾಲ"]],[2,["earnings","ಗಳಿಕೆ"]]],
  pl:[["Su",["authority and recognition","ಅಧಿಕಾರ ಮತ್ತು ಮಾನ್ಯತೆ"]],["Sa",["work and persistence","ಕೆಲಸ ಮತ್ತು ಪರಿಶ್ರಮ"]],["Me",["skills and communication","ಕೌಶಲ ಮತ್ತು ಸಂವಹನ"]]],
  th:["career growth","ವೃತ್ತಿ ಬೆಳವಣಿಗೆ"],pk:"career",x:"career"},
 govt:{t:["Government and institutional jobs","ಸರ್ಕಾರಿ ಮತ್ತು ಸಂಸ್ಥೆಯ ಉದ್ಯೋಗ"],
  i:["Looks at the 10th house of career, the 6th of service, the 1st of standing and the 9th of fortune, with the Sun (state authority), Saturn and Mars.","ವೃತ್ತಿಯ 10ನೇ, ಸೇವೆಯ 6ನೇ, ವ್ಯಕ್ತಿತ್ವದ 1ನೇ ಮತ್ತು ಭಾಗ್ಯದ 9ನೇ ಭಾವಗಳನ್ನು, ಸೂರ್ಯ (ಸರ್ಕಾರಿ ಅಧಿಕಾರ), ಶನಿ ಮತ್ತು ಮಂಗಳನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[10,["career and status","ವೃತ್ತಿ ಮತ್ತು ಸ್ಥಾನಮಾನ"]],[6,["service and a secure post","ಸೇವೆ ಮತ್ತು ಸುರಕ್ಷಿತ ಹುದ್ದೆ"]],[1,["standing and self","ವ್ಯಕ್ತಿತ್ವ ಮತ್ತು ಸ್ಥಾನ"]],[9,["fortune and support","ಭಾಗ್ಯ ಮತ್ತು ಬೆಂಬಲ"]]],
  pl:[["Su",["state authority","ಸರ್ಕಾರಿ ಅಧಿಕಾರ"]],["Sa",["service and rules","ಸೇವೆ ಮತ್ತು ನಿಯಮ"]],["Ma",["administrative drive","ಆಡಳಿತಾತ್ಮಕ ಉತ್ಸಾಹ"]]],
  th:["steady work in an institution","ಸಂಸ್ಥೆಯಲ್ಲಿ ಸ್ಥಿರ ಕೆಲಸ"],pk:"govt",x:"govt"},
 jobs:{t:["Employment","ಉದ್ಯೋಗ"],
  i:["Looks at the 6th house of service, the 10th of career and the 7th of partnerships, with Saturn and Mercury, to see whether salaried work or independent work suits the chart.","ಸೇವೆಯ 6ನೇ, ವೃತ್ತಿಯ 10ನೇ ಮತ್ತು ಪಾಲುದಾರಿಕೆಯ 7ನೇ ಭಾವಗಳನ್ನು, ಶನಿ ಮತ್ತು ಬುಧನೊಂದಿಗೆ, ವೇತನದ ಕೆಲಸ ಅಥವಾ ಸ್ವತಂತ್ರ ಕೆಲಸ ಜಾತಕಕ್ಕೆ ಹೊಂದುತ್ತದೆಯೇ ಎಂದು ನೋಡುತ್ತದೆ."],
  h:[[6,["service and employment","ಸೇವೆ ಮತ್ತು ಉದ್ಯೋಗ"]],[10,["career","ವೃತ್ತಿ"]],[7,["partnerships and public dealing","ಪಾಲುದಾರಿಕೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ವ್ಯವಹಾರ"]]],
  pl:[["Sa",["employment and routine","ಉದ್ಯೋಗ ಮತ್ತು ದಿನಚರಿ"]],["Me",["work skills","ಕೆಲಸದ ಕೌಶಲ"]]],
  th:["employment","ಉದ್ಯೋಗ"],pk:"job",x:"jobs"},
 biz:{t:["Business and independent work","ವ್ಯಾಪಾರ ಮತ್ತು ಸ್ವತಂತ್ರ ಕೆಲಸ"],
  i:["Looks at the 7th house of partnerships and trade, the 3rd of initiative, the 10th of career and the 11th of gains, with Mercury and Venus.","ಪಾಲುದಾರಿಕೆ ಮತ್ತು ವ್ಯಾಪಾರದ 7ನೇ, ಉಪಕ್ರಮದ 3ನೇ, ವೃತ್ತಿಯ 10ನೇ ಮತ್ತು ಲಾಭದ 11ನೇ ಭಾವಗಳನ್ನು, ಬುಧ ಮತ್ತು ಶುಕ್ರನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[7,["partnerships and trade","ಪಾಲುದಾರಿಕೆ ಮತ್ತು ವ್ಯಾಪಾರ"]],[3,["initiative and enterprise","ಉಪಕ್ರಮ ಮತ್ತು ಉದ್ಯಮ"]],[10,["career","ವೃತ್ತಿ"]],[11,["gains","ಲಾಭ"]]],
  pl:[["Me",["trade and communication","ವ್ಯಾಪಾರ ಮತ್ತು ಸಂವಹನ"]],["Ve",["customers and relations","ಗ್ರಾಹಕರು ಮತ್ತು ಸಂಬಂಧ"]]],
  th:["independent work and trade","ಸ್ವತಂತ್ರ ಕೆಲಸ ಮತ್ತು ವ್ಯಾಪಾರ"],pk:"biz"},
 foreign:{t:["Career abroad","ವಿದೇಶದಲ್ಲಿ ವೃತ್ತಿ"],
  i:["Looks at the 12th house of distant lands, the 9th of long journeys, the 7th of dealings with others and the 3rd of short moves, with Rahu and Saturn.","ದೂರ ದೇಶದ 12ನೇ, ದೂರ ಪ್ರಯಾಣದ 9ನೇ, ಇತರರೊಂದಿಗೆ ವ್ಯವಹಾರದ 7ನೇ ಮತ್ತು ಸಣ್ಣ ಸ್ಥಳಾಂತರದ 3ನೇ ಭಾವಗಳನ್ನು, ರಾಹು ಮತ್ತು ಶನಿಯೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[12,["distant lands and living away","ದೂರ ದೇಶ ಮತ್ತು ದೂರದಲ್ಲಿ ವಾಸ"]],[9,["long journeys and fortune abroad","ದೂರ ಪ್ರಯಾಣ ಮತ್ತು ವಿದೇಶದ ಭಾಗ್ಯ"]],[7,["dealings with other people and places","ಇತರ ಜನ ಮತ್ತು ಸ್ಥಳಗಳೊಂದಿಗೆ ವ್ಯವಹಾರ"]],[3,["short moves and travel","ಸಣ್ಣ ಸ್ಥಳಾಂತರ ಮತ್ತು ಪ್ರಯಾಣ"]]],
  pl:[["Ra",["foreign links","ವಿದೇಶ ಸಂಪರ್ಕ"]],["Sa",["distance and perseverance","ದೂರ ಮತ್ತು ಪರಿಶ್ರಮ"]]],
  th:["work in another place or country","ಬೇರೆ ಸ್ಥಳ ಅಥವಾ ದೇಶದಲ್ಲಿ ಕೆಲಸ"],pk:"foreign",x:"abroad"},
 income:{t:["Income and savings","ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯ"],
  i:["Looks at the 2nd house of earnings and savings, the 11th of income and gains, the 5th of past merit and the 9th of fortune, with Jupiter and Venus. For wealth yogas and cautions see Health & Finance → Finance.","ಗಳಿಕೆ ಮತ್ತು ಉಳಿತಾಯದ 2ನೇ, ಆದಾಯ ಮತ್ತು ಲಾಭದ 11ನೇ, ಹಿಂದಿನ ಪುಣ್ಯದ 5ನೇ ಮತ್ತು ಭಾಗ್ಯದ 9ನೇ ಭಾವಗಳನ್ನು, ಗುರು ಮತ್ತು ಶುಕ್ರನೊಂದಿಗೆ ನೋಡುತ್ತದೆ. ಸಂಪತ್ತಿನ ಯೋಗ ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳಿಗೆ ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು → ಹಣಕಾಸು ನೋಡಿ."],
  h:[[2,["earnings and savings","ಗಳಿಕೆ ಮತ್ತು ಉಳಿತಾಯ"]],[11,["income and gains","ಆದಾಯ ಮತ್ತು ಲಾಭ"]],[5,["past merit and good luck","ಹಿಂದಿನ ಪುಣ್ಯ ಮತ್ತು ಅದೃಷ್ಟ"]],[9,["fortune","ಭಾಗ್ಯ"]]],
  pl:[["Ju",["growth and abundance","ಬೆಳವಣಿಗೆ ಮತ್ತು ಸಮೃದ್ಧಿ"]],["Ve",["comforts and resources","ಸುಖ ಮತ್ತು ಸಂಪನ್ಮೂಲ"]]],
  th:["steady income and savings","ಸ್ಥಿರ ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯ"],pk:"income"},
 assets:{t:["Home and assets","ಮನೆ ಮತ್ತು ಆಸ್ತಿ"],
  i:["Looks at the 4th house of home and property, the 2nd of family wealth and the 11th of gains, with Mars (land) and Venus (comforts).","ಮನೆ ಮತ್ತು ಆಸ್ತಿಯ 4ನೇ, ಕುಟುಂಬ ಸಂಪತ್ತಿನ 2ನೇ ಮತ್ತು ಲಾಭದ 11ನೇ ಭಾವಗಳನ್ನು, ಮಂಗಳ (ಭೂಮಿ) ಮತ್ತು ಶುಕ್ರನೊಂದಿಗೆ (ಸುಖ) ನೋಡುತ್ತದೆ."],
  h:[[4,["home and property","ಮನೆ ಮತ್ತು ಆಸ್ತಿ"]],[2,["family wealth","ಕುಟುಂಬ ಸಂಪತ್ತು"]],[11,["gains","ಲಾಭ"]]],
  pl:[["Ma",["land and construction","ಭೂಮಿ ಮತ್ತು ನಿರ್ಮಾಣ"]],["Ve",["comforts and vehicles","ಸುಖ ಮತ್ತು ವಾಹನ"]]],
  th:["building a home and lasting assets","ಮನೆ ಮತ್ತು ಶಾಶ್ವತ ಆಸ್ತಿ ನಿರ್ಮಾಣ"],pk:"income"},
 rel:{t:["Partnerships and relationships","ಪಾಲುದಾರಿಕೆ ಮತ್ತು ಸಂಬಂಧಗಳು"],
  i:["Looks at the 7th house of partnership, the 5th of affection, the 11th of friendships and the 2nd of family bonds, with Venus and the Moon.","ಪಾಲುದಾರಿಕೆಯ 7ನೇ, ಪ್ರೀತಿಯ 5ನೇ, ಸ್ನೇಹದ 11ನೇ ಮತ್ತು ಕುಟುಂಬ ಬಂಧದ 2ನೇ ಭಾವಗಳನ್ನು, ಶುಕ್ರ ಮತ್ತು ಚಂದ್ರನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[7,["partnership","ಪಾಲುದಾರಿಕೆ"]],[5,["affection and romance","ಪ್ರೀತಿ ಮತ್ತು ಪ್ರಣಯ"]],[11,["friendships","ಸ್ನೇಹ"]],[2,["family bonds","ಕುಟುಂಬ ಬಂಧ"]]],
  pl:[["Ve",["love and harmony","ಪ್ರೀತಿ ಮತ್ತು ಸಾಮರಸ್ಯ"]],["Mo",["emotional needs","ಭಾವನಾತ್ಮಕ ಅಗತ್ಯ"]]],
  th:["close and lasting relationships","ಹತ್ತಿರದ ಮತ್ತು ದೀರ್ಘಕಾಲದ ಸಂಬಂಧಗಳು"],pk:"rel"},
 social:{t:["Social life","ಸಾಮಾಜಿಕ ಜೀವನ"],
  i:["Looks at the 11th house of friends and networks, the 3rd of neighbours and communication and the 7th of dealings with the public, with Mercury and the Moon.","ಸ್ನೇಹ ಮತ್ತು ಸಂಪರ್ಕ ಜಾಲದ 11ನೇ, ನೆರೆಹೊರೆ ಮತ್ತು ಸಂವಹನದ 3ನೇ ಮತ್ತು ಜನರೊಂದಿಗೆ ವ್ಯವಹಾರದ 7ನೇ ಭಾವಗಳನ್ನು, ಬುಧ ಮತ್ತು ಚಂದ್ರನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[11,["friends and networks","ಸ್ನೇಹಿತರು ಮತ್ತು ಸಂಪರ್ಕ ಜಾಲ"]],[3,["neighbours and communication","ನೆರೆಹೊರೆ ಮತ್ತು ಸಂವಹನ"]],[7,["dealings with the public","ಜನರೊಂದಿಗೆ ವ್ಯವಹಾರ"]]],
  pl:[["Me",["conversation","ಸಂಭಾಷಣೆ"]],["Mo",["ease with people","ಜನರೊಂದಿಗೆ ಸಹಜತೆ"]]],
  th:["friendships and a healthy social life","ಸ್ನೇಹ ಮತ್ತು ಆರೋಗ್ಯಕರ ಸಾಮಾಜಿಕ ಜೀವನ"],pk:"social"},
 marrtime:{t:["Marriage: supportive periods","ವಿವಾಹ: ಅನುಕೂಲಕರ ಅವಧಿಗಳು"],
  i:["Marks the dasha and Jupiter-transit periods when the 7th house, its lord, the 2nd house, Venus and Jupiter are active together. These are periods to look at, not a date.","7ನೇ ಭಾವ, ಅದರ ಅಧಿಪತಿ, 2ನೇ ಭಾವ, ಶುಕ್ರ ಮತ್ತು ಗುರು ಒಟ್ಟಿಗೆ ಸಕ್ರಿಯವಾಗಿರುವ ದಶಾ ಮತ್ತು ಗುರು ಸಂಚಾರದ ಅವಧಿಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಇವು ಗಮನಿಸಬೇಕಾದ ಅವಧಿಗಳು, ದಿನಾಂಕವಲ್ಲ."],
  h:[[7,["marriage and partnership","ವಿವಾಹ ಮತ್ತು ಪಾಲುದಾರಿಕೆ"]],[2,["family life after marriage","ವಿವಾಹದ ನಂತರದ ಕುಟುಂಬ ಜೀವನ"]],[5,["affection and commitment","ಪ್ರೀತಿ ಮತ್ತು ಬದ್ಧತೆ"]],[11,["fulfilment of wishes","ಇಚ್ಛಾಪೂರ್ತಿ"]]],
  pl:[["Ve",["the marriage karaka","ವಿವಾಹ ಕಾರಕ"]],["Ju",["blessings and timing","ಆಶೀರ್ವಾದ ಮತ್ತು ಸಮಯ"]]],
  th:["marriage and commitment","ವಿವಾಹ ಮತ್ತು ಬದ್ಧತೆ"],pk:"marriage",x:"marriage"},
 spouse:{t:["Spouse: qualities to reflect on","ಸಂಗಾತಿ: ಯೋಚಿಸಬೇಕಾದ ಗುಣಗಳು"],
  i:["Describes temperament, not looks or destiny: from the 7th house sign and lord, Venus, the Upapada Lagna and the Dārakāraka (the planet of spouse in the Jaimini method).","ರೂಪ ಅಥವಾ ವಿಧಿಯಲ್ಲ, ಸ್ವಭಾವವನ್ನು ವಿವರಿಸುತ್ತದೆ: 7ನೇ ಭಾವದ ರಾಶಿ ಮತ್ತು ಅಧಿಪತಿ, ಶುಕ್ರ, ಉಪಪದ ಲಗ್ನ ಮತ್ತು ದಾರಕಾರಕ (ಜೈಮಿನಿ ಪದ್ಧತಿಯಲ್ಲಿ ಸಂಗಾತಿಯ ಗ್ರಹ) ಇವುಗಳಿಂದ."],
  h:[[7,["the partner","ಸಂಗಾತಿ"]],[2,["the family that joins you","ನಿಮ್ಮೊಂದಿಗೆ ಸೇರುವ ಕುಟುಂಬ"]]],
  pl:[["Ve",["love and attraction","ಪ್ರೀತಿ ಮತ್ತು ಆಕರ್ಷಣೆ"]]],
  th:["a harmonious partnership","ಸಾಮರಸ್ಯದ ಸಂಗಾತಿ ಸಂಬಂಧ"],pk:"spouse",x:"spouse"},
 family:{t:["Family and home","ಕುಟುಂಬ ಮತ್ತು ಮನೆ"],
  i:["Looks at the 2nd house of family, the 4th of home and mother, the 3rd of siblings and the 12th of rest at home, with the Moon and Jupiter.","ಕುಟುಂಬದ 2ನೇ, ಮನೆ ಮತ್ತು ತಾಯಿಯ 4ನೇ, ಒಡಹುಟ್ಟಿದವರ 3ನೇ ಮತ್ತು ಮನೆಯ ವಿಶ್ರಾಂತಿಯ 12ನೇ ಭಾವಗಳನ್ನು, ಚಂದ್ರ ಮತ್ತು ಗುರುವಿನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[2,["family and speech","ಕುಟುಂಬ ಮತ್ತು ಮಾತು"]],[4,["home and mother","ಮನೆ ಮತ್ತು ತಾಯಿ"]],[3,["siblings","ಒಡಹುಟ್ಟಿದವರು"]],[12,["rest and privacy at home","ಮನೆಯ ವಿಶ್ರಾಂತಿ ಮತ್ತು ಏಕಾಂತ"]]],
  pl:[["Mo",["the mother and emotional home","ತಾಯಿ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಮನೆ"]],["Ju",["family blessings","ಕುಟುಂಬದ ಆಶೀರ್ವಾದ"]]],
  th:["a peaceful family life","ಶಾಂತ ಕುಟುಂಬ ಜೀವನ"],pk:"family"},
 children:{t:["Children","ಮಕ್ಕಳು"],
  i:["Looks at the 5th house of children, the 9th (5th from the 5th), the 2nd of family growth, with Jupiter and the Pūtrakāraka (the planet of children in the Jaimini method). For reflection only, not a medical view.","ಮಕ್ಕಳ 5ನೇ, 9ನೇ (5ರಿಂದ 5ನೇ) ಮತ್ತು ಕುಟುಂಬ ಬೆಳವಣಿಗೆಯ 2ನೇ ಭಾವಗಳನ್ನು, ಗುರು ಮತ್ತು ಪುತ್ರಕಾರಕನೊಂದಿಗೆ (ಜೈಮಿನಿ ಪದ್ಧತಿಯಲ್ಲಿ ಮಕ್ಕಳ ಗ್ರಹ) ನೋಡುತ್ತದೆ. ಇದು ಚಿಂತನೆಗೆ ಮಾತ್ರ, ವೈದ್ಯಕೀಯ ಅಭಿಪ್ರಾಯವಲ್ಲ."],
  h:[[5,["children and creativity","ಮಕ್ಕಳು ಮತ್ತು ಸೃಜನಶೀಲತೆ"]],[9,["the family line and blessings","ವಂಶ ಮತ್ತು ಆಶೀರ್ವಾದ"]],[2,["family growth","ಕುಟುಂಬದ ಬೆಳವಣಿಗೆ"]]],
  pl:[["Ju",["the karaka of children","ಮಕ್ಕಳ ಕಾರಕ"]]],
  th:["family growth and a warm bond with children","ಕುಟುಂಬ ಬೆಳವಣಿಗೆ ಮತ್ತು ಮಕ್ಕಳೊಂದಿಗೆ ಆತ್ಮೀಯ ಬಂಧ"],pk:"children",x:"children"},
 incl:{t:["Spiritual inclination","ಆಧ್ಯಾತ್ಮಿಕ ಒಲವು"],
  i:["Looks at the 9th house of dharma, the 12th of letting go, the 5th of devotion and the 8th of inner depth, with Jupiter, Ketu and Saturn, and the Ātmakāraka.","ಧರ್ಮದ 9ನೇ, ತ್ಯಾಗದ 12ನೇ, ಭಕ್ತಿಯ 5ನೇ ಮತ್ತು ಅಂತರಂಗದ ಆಳದ 8ನೇ ಭಾವಗಳನ್ನು, ಗುರು, ಕೇತು, ಶನಿ ಮತ್ತು ಆತ್ಮಕಾರಕನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[9,["dharma and faith","ಧರ್ಮ ಮತ್ತು ಶ್ರದ್ಧೆ"]],[12,["letting go and solitude","ತ್ಯಾಗ ಮತ್ತು ಏಕಾಂತ"]],[5,["devotion and mantra","ಭಕ್ತಿ ಮತ್ತು ಮಂತ್ರ"]],[8,["inner depth and research","ಅಂತರಂಗದ ಆಳ ಮತ್ತು ಸಂಶೋಧನೆ"]]],
  pl:[["Ju",["faith and wisdom","ಶ್ರದ್ಧೆ ಮತ್ತು ಜ್ಞಾನ"]],["Ke",["detachment","ವೈರಾಗ್ಯ"]],["Sa",["discipline and renunciation","ಶಿಸ್ತು ಮತ್ತು ತ್ಯಾಗ"]]],
  th:["a deepening inner life","ಆಳವಾಗುತ್ತಿರುವ ಅಂತರಂಗ"],pk:"incl",x:"incl"},
 meditation:{t:["Meditation","ಧ್ಯಾನ"],
  i:["Looks at the 12th house of solitude, the 4th of inner peace and the 8th of depth, with Ketu, Saturn and the Moon (the mind).","ಏಕಾಂತದ 12ನೇ, ಮನಃಶಾಂತಿಯ 4ನೇ ಮತ್ತು ಆಳದ 8ನೇ ಭಾವಗಳನ್ನು, ಕೇತು, ಶನಿ ಮತ್ತು ಚಂದ್ರನೊಂದಿಗೆ (ಮನಸ್ಸು) ನೋಡುತ್ತದೆ."],
  h:[[12,["solitude and letting go","ಏಕಾಂತ ಮತ್ತು ತ್ಯಾಗ"]],[4,["inner peace","ಮನಃಶಾಂತಿ"]],[8,["depth and introspection","ಆಳ ಮತ್ತು ಆತ್ಮಾವಲೋಕನ"]]],
  pl:[["Ke",["detachment","ವೈರಾಗ್ಯ"]],["Sa",["steady practice","ಸ್ಥಿರ ಅಭ್ಯಾಸ"]],["Mo",["the mind","ಮನಸ್ಸು"]]],
  th:["a steady meditation practice","ಸ್ಥಿರ ಧ್ಯಾನ ಅಭ್ಯಾಸ"],pk:"meditation"},
 bhakti:{t:["Bhakti (devotion)","ಭಕ್ತಿ"],
  i:["Looks at the 5th house of devotion, the 9th of faith and the 4th of the heart, with the Moon, Jupiter and Venus.","ಭಕ್ತಿಯ 5ನೇ, ಶ್ರದ್ಧೆಯ 9ನೇ ಮತ್ತು ಹೃದಯದ 4ನೇ ಭಾವಗಳನ್ನು, ಚಂದ್ರ, ಗುರು ಮತ್ತು ಶುಕ್ರನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[5,["devotion and mantra","ಭಕ್ತಿ ಮತ್ತು ಮಂತ್ರ"]],[9,["faith and grace","ಶ್ರದ್ಧೆ ಮತ್ತು ಕೃಪೆ"]],[4,["the heart and inner peace","ಹೃದಯ ಮತ್ತು ಮನಃಶಾಂತಿ"]]],
  pl:[["Mo",["feeling and devotion","ಭಾವನೆ ಮತ್ತು ಭಕ್ತಿ"]],["Ju",["faith","ಶ್ರದ್ಧೆ"]],["Ve",["love of the divine","ದೈವ ಪ್ರೇಮ"]]],
  th:["devotion and a loving prayer life","ಭಕ್ತಿ ಮತ್ತು ಪ್ರೇಮಮಯ ಪ್ರಾರ್ಥನಾ ಜೀವನ"],pk:"bhakti"},
 mantra:{t:["Mantra","ಮಂತ್ರ"],
  i:["Looks at the 5th house of mantra and the 9th of dharma, with Jupiter and the Sun, and one traditional pointer to an Ishta Devata from the Karakāṁśa.","ಮಂತ್ರದ 5ನೇ ಮತ್ತು ಧರ್ಮದ 9ನೇ ಭಾವಗಳನ್ನು, ಗುರು ಮತ್ತು ಸೂರ್ಯನೊಂದಿಗೆ, ಮತ್ತು ಕಾರಕಾಂಶದಿಂದ ಇಷ್ಟ ದೇವತೆಯ ಒಂದು ಸಾಂಪ್ರದಾಯಿಕ ಸೂಚನೆಯನ್ನು ನೋಡುತ್ತದೆ."],
  h:[[5,["mantra and devotion","ಮಂತ್ರ ಮತ್ತು ಭಕ್ತಿ"]],[9,["dharma and blessings","ಧರ್ಮ ಮತ್ತು ಆಶೀರ್ವಾದ"]],[1,["the self who practises","ಸಾಧಕ"]]],
  pl:[["Ju",["the guru principle","ಗುರು ತತ್ತ್ವ"]],["Su",["the inner light","ಅಂತರ್ಜ್ಯೋತಿ"]]],
  th:["steady mantra practice","ಸ್ಥಿರ ಮಂತ್ರ ಸಾಧನೆ"],pk:"mantra",x:"mantra"},
 pilgrim:{t:["Pilgrimage","ತೀರ್ಥಯಾತ್ರೆ"],
  i:["Looks at the 9th house of sacred journeys, the 12th of distant places, the 3rd of short trips and the 4th of home, with Jupiter, the Moon and Ketu.","ಪವಿತ್ರ ಯಾತ್ರೆಯ 9ನೇ, ದೂರ ಸ್ಥಳದ 12ನೇ, ಸಣ್ಣ ಪ್ರಯಾಣದ 3ನೇ ಮತ್ತು ಮನೆಯ 4ನೇ ಭಾವಗಳನ್ನು, ಗುರು, ಚಂದ್ರ ಮತ್ತು ಕೇತುವಿನೊಂದಿಗೆ ನೋಡುತ್ತದೆ."],
  h:[[9,["sacred journeys","ಪವಿತ್ರ ಯಾತ್ರೆ"]],[12,["distant places","ದೂರದ ಸ್ಥಳಗಳು"]],[3,["short trips","ಸಣ್ಣ ಪ್ರಯಾಣ"]],[4,["home and comfort while travelling","ಮನೆ ಮತ್ತು ಪ್ರಯಾಣದ ಸೌಕರ್ಯ"]]],
  pl:[["Ju",["dharma travel","ಧರ್ಮ ಪ್ರಯಾಣ"]],["Mo",["travel and water","ಪ್ರಯಾಣ ಮತ್ತು ಜಲ"]],["Ke",["pilgrimage and detachment","ತೀರ್ಥ ಮತ್ತು ವೈರಾಗ್ಯ"]]],
  th:["pilgrimage and sacred travel","ತೀರ್ಥಯಾತ್ರೆ ಮತ್ತು ಪವಿತ್ರ ಪ್ರಯಾಣ"],pk:"pilgrim"}
};

/* sign temperament, used only in the spouse reading (element of the 7th sign) */
var PU_ELEM=[["fire","ಅಗ್ನಿ"],["earth","ಪೃಥ್ವಿ"],["air","ವಾಯು"],["water","ಜಲ"]];
var PU_ELEM_TXT={
 fire:["energetic, direct and enthusiastic; values honesty and initiative","ಉತ್ಸಾಹಭರಿತ, ನೇರ ಮತ್ತು ಚೈತನ್ಯಶೀಲ; ಪ್ರಾಮಾಣಿಕತೆ ಮತ್ತು ಉಪಕ್ರಮಕ್ಕೆ ಬೆಲೆ ಕೊಡುವ"],
 earth:["practical, steady and dependable; values security and routine","ಪ್ರಾಯೋಗಿಕ, ಸ್ಥಿರ ಮತ್ತು ನಂಬಿಕಸ್ಥ; ಭದ್ರತೆ ಮತ್ತು ದಿನಚರಿಗೆ ಬೆಲೆ ಕೊಡುವ"],
 air:["sociable, curious and communicative; values ideas and freedom","ಸಾಮಾಜಿಕ, ಕುತೂಹಲಿ ಮತ್ತು ಸಂವಹನಶೀಲ; ವಿಚಾರ ಮತ್ತು ಸ್ವಾತಂತ್ರ್ಯಕ್ಕೆ ಬೆಲೆ ಕೊಡುವ"],
 water:["caring, intuitive and emotionally deep; values closeness and trust","ಕಾಳಜಿಯುಳ್ಳ, ಅಂತಃಪ್ರಜ್ಞೆಯ ಮತ್ತು ಭಾವನಾತ್ಮಕವಾಗಿ ಆಳವಾದ; ಆತ್ಮೀಯತೆ ಮತ್ತು ನಂಬಿಕೆಗೆ ಬೆಲೆ ಕೊಡುವ"]
};
