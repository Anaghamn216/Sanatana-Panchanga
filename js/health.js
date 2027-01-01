/* Sanatana Panchanga — Health & Finance tab.
   Traditional Jyotisha reading of the birth chart with Ayurvedic (Dhanvantari) lifestyle care.
   Indicative guidance only: not medical, legal or financial advice. Runs fully offline. */
"use strict";
STR.en.tab_health="Health & Finance";STR.kn.tab_health="ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು";

var HF={sel:"",view:"health",cond:"",last:null};
var HF_KEYS=["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra","Ke"];
var HF_DASHA_KEYS=["Ke","Ve","Su","Mo","Ma","Ra","Ju","Sa","Me"];
var HF_MAL={Su:1,Ma:1,Sa:1,Ra:1,Ke:1};

/* what each planet governs in the body, its dosha, and Ayurvedic care (en,kn) */
var HF_PL={
 Su:{b:["heart, spine, bones, right eye, vitality, immunity","ಹೃದಯ, ಬೆನ್ನುಹುರಿ, ಮೂಳೆ, ಬಲಗಣ್ಣು, ಜೀವಶಕ್ತಿ, ರೋಗನಿರೋಧಕ ಶಕ್ತಿ"],d:"P",
  care:["Morning sunlight and gentle Sūrya Namaskār; amla and a little ghee; keep meals on time. Go easy on very spicy, sour or fried food.","ಬೆಳಗಿನ ಬಿಸಿಲು ಮತ್ತು ಮೃದುವಾದ ಸೂರ್ಯನಮಸ್ಕಾರ; ನೆಲ್ಲಿಕಾಯಿ ಮತ್ತು ಸ್ವಲ್ಪ ತುಪ್ಪ; ಊಟ ಸಮಯಕ್ಕೆ. ಹೆಚ್ಚು ಖಾರ, ಹುಳಿ, ಕರಿದ ಆಹಾರ ಕಡಿಮೆ."],
  herb:["Amla, Arjuna (heart tonic in tradition), Pushkarmool","ನೆಲ್ಲಿಕಾಯಿ, ಅರ್ಜುನ (ಹೃದಯಕ್ಕೆ ಪಾರಂಪರಿಕ), ಪುಷ್ಕರಮೂಲ"],
  m:"ॐ ಸೂರ್ಯಾಯ ನಮಃ / Om Sūryāya Namaḥ",day:["Sunday","ಭಾನುವಾರ"]},
 Mo:{b:["mind, sleep, fluids, lungs, stomach, left eye, women's cycles","ಮನಸ್ಸು, ನಿದ್ರೆ, ದ್ರವಗಳು, ಶ್ವಾಸಕೋಶ, ಹೊಟ್ಟೆ, ಎಡಗಣ್ಣು, ಸ್ತ್ರೀ ಋತುಚಕ್ರ"],d:"K",
  care:["Fixed sleep time, warm milk or coconut water, rice and cooked moong; avoid late nights and stale or very cold food. Short daily quiet time or pranayama.","ನಿಶ್ಚಿತ ನಿದ್ರೆ ಸಮಯ, ಬೆಚ್ಚಗಿನ ಹಾಲು ಅಥವಾ ಎಳನೀರು, ಅನ್ನ ಮತ್ತು ಬೇಯಿಸಿದ ಹೆಸರುಕಾಳು; ತಡರಾತ್ರಿ ಎಚ್ಚರ, ಹಳಸಿದ ಅಥವಾ ತುಂಬಾ ತಣ್ಣನೆಯ ಆಹಾರ ಬೇಡ. ದಿನವೂ ಸ್ವಲ್ಪ ಮೌನ ಅಥವಾ ಪ್ರಾಣಾಯಾಮ."],
  herb:["Shatavari, Brahmi, Jatamansi","ಶತಾವರಿ, ಬ್ರಾಹ್ಮಿ, ಜಟಾಮಾಂಸಿ"],
  m:"ॐ ಚಂದ್ರಾಯ ನಮಃ / Om Candrāya Namaḥ",day:["Monday","ಸೋಮವಾರ"]},
 Ma:{b:["blood, muscles, bone marrow, injuries, fevers, surgery","ರಕ್ತ, ಸ್ನಾಯು, ಮಜ್ಜೆ, ಗಾಯ, ಜ್ವರ, ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"],d:"P",
  care:["Cooling foods (pomegranate, coconut, gourds), plenty of water, regular moderate exercise. Drive carefully and be careful with sharp tools and fire; keep tempers low.","ತಂಪು ಆಹಾರ (ದಾಳಿಂಬೆ, ತೆಂಗಿನಕಾಯಿ, ಸೋರೆಕಾಯಿ), ಸಾಕಷ್ಟು ನೀರು, ನಿಯಮಿತ ಮಿತ ವ್ಯಾಯಾಮ. ವಾಹನ, ಹರಿತ ಸಾಧನ, ಬೆಂಕಿಯಲ್ಲಿ ಎಚ್ಚರ; ಕೋಪ ಕಡಿಮೆ."],
  herb:["Manjistha, Neem, Sariva (blood-cleansing in tradition)","ಮಂಜಿಷ್ಠ, ಬೇವು, ಸಾರಿವ (ಪಾರಂಪರಿಕವಾಗಿ ರಕ್ತ ಶುದ್ಧಿ)"],
  m:"ॐ ಅಂಗಾರಕಾಯ ನಮಃ / Om Aṅgārakāya Namaḥ",day:["Tuesday","ಮಂಗಳವಾರ"]},
 Me:{b:["nerves, skin, speech, intestines, anxiety, allergies","ನರಗಳು, ಚರ್ಮ, ಮಾತು, ಕರುಳು, ಆತಂಕ, ಅಲರ್ಜಿ"],d:"V",
  care:["Limit screen time, keep a calm routine, Nāḍī Śodhana pranayama, green moong and leafy vegetables, enough water. Avoid too much tea or coffee.","ಸ್ಕ್ರೀನ್ ಸಮಯ ಮಿತಿ, ಶಾಂತ ದಿನಚರಿ, ನಾಡೀಶೋಧನ ಪ್ರಾಣಾಯಾಮ, ಹೆಸರುಕಾಳು ಮತ್ತು ಸೊಪ್ಪು, ಸಾಕಷ್ಟು ನೀರು. ಹೆಚ್ಚು ಚಹಾ, ಕಾಫಿ ಬೇಡ."],
  herb:["Brahmi, Shankhapushpi, Tulsi","ಬ್ರಾಹ್ಮಿ, ಶಂಖಪುಷ್ಪಿ, ತುಳಸಿ"],
  m:"ॐ ಬುಧಾಯ ನಮಃ / Om Budhāya Namaḥ",day:["Wednesday","ಬುಧವಾರ"]},
 Ju:{b:["liver, pancreas, fat metabolism, thighs, ears, sugar balance","ಯಕೃತ್ತು, ಮೇದೋಜೀರಕ, ಕೊಬ್ಬಿನ ಚಯಾಪಚಯ, ತೊಡೆ, ಕಿವಿ, ಸಕ್ಕರೆ ಸಮತೋಲನ"],d:"K",
  care:["Keep sweets, fried food and heavy dairy in check; walk daily; turmeric in food; light dinner. Weight and sugar deserve a periodic check.","ಸಿಹಿ, ಕರಿದ ತಿಂಡಿ, ಹೆಚ್ಚಿನ ಹಾಲಿನ ಪದಾರ್ಥ ಮಿತವಾಗಿ; ದಿನವೂ ನಡಿಗೆ; ಆಹಾರದಲ್ಲಿ ಅರಿಶಿನ; ರಾತ್ರಿ ಹಗುರ ಊಟ. ತೂಕ ಮತ್ತು ಸಕ್ಕರೆ ಮಟ್ಟವನ್ನು ಆಗಾಗ ಪರೀಕ್ಷಿಸಿ."],
  herb:["Turmeric, Guduchi, Triphala","ಅರಿಶಿನ, ಗುಡೂಚಿ, ತ್ರಿಫಲ"],
  m:"ॐ ಗುರವೇ ನಮಃ / Om Gurave Namaḥ",day:["Thursday","ಗುರುವಾರ"]},
 Ve:{b:["kidneys, urinary and reproductive system, throat, hormones, skin glow","ಮೂತ್ರಪಿಂಡ, ಮೂತ್ರ ಮತ್ತು ಪ್ರಜನನ ವ್ಯವಸ್ಥೆ, ಗಂಟಲು, ಹಾರ್ಮೋನ್, ಚರ್ಮದ ಕಾಂತಿ"],d:"K",
  care:["Drink enough water, balance sweets and rich food, keep hygiene. Fennel or coriander water is a traditional cooling drink.","ಸಾಕಷ್ಟು ನೀರು, ಸಿಹಿ ಮತ್ತು ಭಾರೀ ಆಹಾರದಲ್ಲಿ ಸಮತೋಲನ, ಶುಚಿತ್ವ. ಸೋಂಪು ಅಥವಾ ಕೊತ್ತಂಬರಿ ನೀರು ಪಾರಂಪರಿಕ ತಂಪು ಪಾನೀಯ."],
  herb:["Shatavari, Gokshura, Fennel","ಶತಾವರಿ, ಗೋಕ್ಷುರ, ಸೋಂಪು"],
  m:"ॐ ಶುಕ್ರಾಯ ನಮಃ / Om Śukrāya Namaḥ",day:["Friday","ಶುಕ್ರವಾರ"]},
 Sa:{b:["joints, knees, bones, teeth, nerves, chronic and slow-building ailments","ಕೀಲು, ಮೊಣಕಾಲು, ಮೂಳೆ, ಹಲ್ಲು, ನರ, ದೀರ್ಘಕಾಲದ ಹಾಗೂ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುವ ತೊಂದರೆಗಳು"],d:"V",
  care:["Warm cooked food, sesame-oil massage (abhyanga) before bath, steady sleep and meal times, gentle stretching. Avoid cold, dry, raw and leftover food and long sitting.","ಬೆಚ್ಚಗಿನ ಬೇಯಿಸಿದ ಆಹಾರ, ಸ್ನಾನದ ಮೊದಲು ಎಳ್ಳೆಣ್ಣೆ ಮಸಾಜ್ (ಅಭ್ಯಂಗ), ನಿಯಮಿತ ನಿದ್ರೆ ಮತ್ತು ಊಟ, ಮೃದು ಸ್ಟ್ರೆಚಿಂಗ್. ತಣ್ಣನೆಯ, ಒಣ, ಹಸಿ, ಹಳಸಿದ ಆಹಾರ ಮತ್ತು ದೀರ್ಘಕಾಲ ಕುಳಿತಿರುವುದು ಬೇಡ."],
  herb:["Ashwagandha, Dashamoola, Nirgundi (traditional for joints)","ಅಶ್ವಗಂಧ, ದಶಮೂಲ, ನಿರ್ಗುಂಡಿ (ಕೀಲುಗಳಿಗೆ ಪಾರಂಪರಿಕ)"],
  m:"ॐ ಶನೈಶ್ಚರಾಯ ನಮಃ / Om Śanaiścarāya Namaḥ",day:["Saturday","ಶನಿವಾರ"]},
 Ra:{b:["allergies, toxins, skin, hard-to-diagnose or recurring complaints, anxiety","ಅಲರ್ಜಿ, ವಿಷವಸ್ತು, ಚರ್ಮ, ಪತ್ತೆ ಹಚ್ಚಲು ಕಷ್ಟವಾದ ಅಥವಾ ಮರುಕಳಿಸುವ ತೊಂದರೆ, ಆತಂಕ"],d:"V",
  care:["Fresh home-cooked food, less packaged and processed food, check for allergens, tulsi and neem leaves in the routine. See a doctor early for any complaint that keeps returning.","ತಾಜಾ ಮನೆ ಅಡುಗೆ, ಪ್ಯಾಕೇಜ್ ಮತ್ತು ಸಂಸ್ಕರಿತ ಆಹಾರ ಕಡಿಮೆ, ಅಲರ್ಜಿ ಕಾರಕಗಳ ಪರಿಶೀಲನೆ, ದಿನಚರಿಯಲ್ಲಿ ತುಳಸಿ ಮತ್ತು ಬೇವು. ಮರುಕಳಿಸುವ ತೊಂದರೆಗೆ ಬೇಗ ವೈದ್ಯರನ್ನು ಕಾಣಿ."],
  herb:["Tulsi, Neem, Haridra","ತುಳಸಿ, ಬೇವು, ಹರಿದ್ರಾ"],
  m:"ॐ ರಾಂ ರಾಹವೇ ನಮಃ / Om Rāṃ Rāhave Namaḥ",day:["Saturday","ಶನಿವಾರ"]},
 Ke:{b:["infections, wounds, immunity, sudden or unexplained complaints","ಸೋಂಕು, ಗಾಯ, ರೋಗನಿರೋಧಕ ಶಕ್ತಿ, ಹಠಾತ್ ಅಥವಾ ಕಾರಣ ತಿಳಿಯದ ತೊಂದರೆ"],d:"P",
  care:["Hygiene and wound care, turmeric and tulsi for immunity, rest when unwell, simple food. Do not ignore small infections.","ಶುಚಿತ್ವ ಮತ್ತು ಗಾಯದ ಆರೈಕೆ, ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗೆ ಅರಿಶಿನ ಮತ್ತು ತುಳಸಿ, ಅಸ್ವಸ್ಥರಾದಾಗ ವಿಶ್ರಾಂತಿ, ಸರಳ ಆಹಾರ. ಸಣ್ಣ ಸೋಂಕನ್ನು ಅಲಕ್ಷಿಸಬೇಡಿ."],
  herb:["Turmeric, Tulsi, Guduchi","ಅರಿಶಿನ, ತುಳಸಿ, ಗುಡೂಚಿ"],
  m:"ॐ ಕೇತವೇ ನಮಃ / Om Ketave Namaḥ",day:["Tuesday","ಮಂಗಳವಾರ"]}
};
/* Kālapuruṣa: body part ruled by each sign */
var HF_SIGN_BODY=[["head, brain, face","ತಲೆ, ಮೆದುಳು, ಮುಖ"],["throat, neck, thyroid","ಗಂಟಲು, ಕುತ್ತಿಗೆ, ಥೈರಾಯ್ಡ್"],["shoulders, arms, lungs, nerves","ಭುಜ, ಕೈ, ಶ್ವಾಸಕೋಶ, ನರ"],["chest, stomach, breasts","ಎದೆ, ಹೊಟ್ಟೆ, ಸ್ತನ"],["heart, upper back, spine","ಹೃದಯ, ಮೇಲ್ಬೆನ್ನು, ಬೆನ್ನುಹುರಿ"],["intestines, digestion","ಕರುಳು, ಜೀರ್ಣಕ್ರಿಯೆ"],["kidneys, lower back, skin","ಮೂತ್ರಪಿಂಡ, ಕೆಳಬೆನ್ನು, ಚರ್ಮ"],["reproductive and excretory organs","ಪ್ರಜನನ ಮತ್ತು ವಿಸರ್ಜನಾಂಗಗಳು"],["hips, thighs, liver","ಸೊಂಟ, ತೊಡೆ, ಯಕೃತ್ತು"],["knees, joints, bones","ಮೊಣಕಾಲು, ಕೀಲು, ಮೂಳೆ"],["calves, ankles, circulation","ಮೀನಖಂಡ, ಪಾದದ ಗಂಟು, ರಕ್ತಸಂಚಾರ"],["feet, lymph, sleep","ಪಾದ, ದುಗ್ಧರಸ, ನಿದ್ರೆ"]];
var HF_SIGN_D=["P","K","V","K","P","V","V","P","P","V","V","K"];
var HF_DOSHA={
 V:{n:["Vāta (air)","ವಾತ (ವಾಯು)"],tip:["Keep a fixed routine, warm oily cooked food, sesame-oil massage, early sleep. Avoid cold, dry, raw food, fasting and too much travel.","ನಿಯಮಿತ ದಿನಚರಿ, ಬೆಚ್ಚಗಿನ ಸ್ನಿಗ್ಧ ಬೇಯಿಸಿದ ಆಹಾರ, ಎಳ್ಳೆಣ್ಣೆ ಮಸಾಜ್, ಬೇಗ ನಿದ್ರೆ. ತಣ್ಣನೆಯ, ಒಣ, ಹಸಿ ಆಹಾರ, ಉಪವಾಸ ಮತ್ತು ಅತಿಯಾದ ಪ್ರಯಾಣ ಬೇಡ."]},
 P:{n:["Pitta (fire)","ಪಿತ್ತ (ಅಗ್ನಿ)"],tip:["Prefer cooling, mildly sweet and bitter foods, coconut water, shade at midday. Reduce chilli, sour, fermented and fried food; avoid skipping meals.","ತಂಪು, ಸ್ವಲ್ಪ ಸಿಹಿ ಮತ್ತು ಕಹಿ ಆಹಾರ, ಎಳನೀರು, ಮಧ್ಯಾಹ್ನ ನೆರಳು ಆರಿಸಿ. ಮೆಣಸು, ಹುಳಿ, ಹುದುಗಿದ, ಕರಿದ ಆಹಾರ ಕಡಿಮೆ; ಊಟ ತಪ್ಪಿಸಬೇಡಿ."]},
 K:{n:["Kapha (earth, water)","ಕಫ (ಪೃಥ್ವಿ, ಜಲ)"],tip:["Light, warm, lightly spiced food; daily exercise; wake early; limit sweets, cold dairy and day-sleep.","ಹಗುರ, ಬಿಸಿ, ಸ್ವಲ್ಪ ಮಸಾಲೆಯ ಆಹಾರ; ದಿನವೂ ವ್ಯಾಯಾಮ; ಬೇಗ ಏಳಿ; ಸಿಹಿ, ತಣ್ಣನೆಯ ಹಾಲಿನ ಪದಾರ್ಥ, ಹಗಲು ನಿದ್ರೆ ಕಡಿಮೆ."]}
};
var HF_MANTRA_DEV="ॐ नमो भगवते वासुदेवाय धन्वन्तरये अमृतकलशहस्ताय सर्वामयविनाशनाय त्रैलोक्यनाथाय श्रीमहाविष्णवे नमः";
var HF_MANTRA_KN="ಓಂ ನಮೋ ಭಗವತೇ ವಾಸುದೇವಾಯ ಧನ್ವಂತರಯೇ ಅಮೃತಕಲಶಹಸ್ತಾಯ ಸರ್ವಾಮಯವಿನಾಶನಾಯ ತ್ರೈಲೋಕ್ಯನಾಥಾಯ ಶ್ರೀಮಹಾವಿಷ್ಣವೇ ನಮಃ";
var HF_MANTRA_EN="Oṃ namo bhagavate vāsudevāya dhanvantaraye amṛta-kalaśa-hastāya sarvāmaya-vināśanāya trailokya-nāthāya śrī-mahāviṣṇave namaḥ";

/* ---------- helpers ---------- */
function hfOe(n){var v=n%100;return n+((v>=11&&v<=13)?"th":["th","st","nd","rd"][n%10<4?n%10:0])}
function hfO(n){return K(hfOe(n),n+"ನೇ")}
function hfS(a){return K(a[0],a[1])}
function hfDig(k,sg){
  if(PR_EXA[k]===sg)return "exa";if(PR_DEB[k]===sg)return "deb";
  if(PR_OWN[k]&&PR_OWN[k].indexOf(sg)>-1)return "own";return "";
}
var HF_DIGN={exa:["exalted","ಉಚ್ಚ"],own:["own sign","ಸ್ವಕ್ಷೇತ್ರ"],deb:["debilitated","ನೀಚ"]};
function hfLordOf(c,h){var asS=signOf(c.asc);return SIGN_LORD[(asS+h-1)%12]}
function hfOccupants(c,h){return HF_KEYS.filter(function(k){return prHouse(c,k)===h})}
function hfNames(a){return a.map(function(k){return gn(k)}).join(", ")}
function hfCombust(c,k){
  if(k==="Su"||k==="Mo"||k==="Ra"||k==="Ke")return false;
  var lim={Ma:17,Me:12,Ju:11,Ve:10,Sa:15}[k];
  var d=Math.abs(norm180(c.g[k].lon-c.g.Su.lon));return d<lim*0.55;
}
function hfClamp(n){return Math.max(20,Math.min(96,Math.round(n)))}
function hfBand(n){return n>=72?["good",["Strong","ಬಲವಾಗಿದೆ"]]:(n>=52?["warn",["Moderate – steady care","ಮಧ್ಯಮ – ನಿಯಮಿತ ಕಾಳಜಿ"]]:["bad",["Needs extra care","ಹೆಚ್ಚಿನ ಕಾಳಜಿ ಬೇಕು"]])}
function hfMeter(n){return '<div class="hfMeter"><i style="width:'+n+'%"></i></div>'}
function hfBox(cls,title,body){return '<div class="hfBox '+cls+'"><h3>'+title+'</h3>'+body+'</div>'}
function hfList(a){return a.length?'<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>':""}

/* the running Vimshottari period */
function hfDashaNow(c){
  var now=Date.now()/86400000+2440587.5,i,j;
  for(i=0;i<c.dasha.length;i++){var m=c.dasha[i];
    if(now>=m.start&&now<m.end){
      var al=antarList(m),a=null;for(j=0;j<al.length;j++)if(now>=al[j].start&&now<al[j].end){a=al[j];break}
      return {md:HF_DASHA_KEYS[m.idx],ad:a?HF_DASHA_KEYS[a.idx]:null,m:m,a:a};
    }}
  return null;
}
function hfTransit(c){
  var now=Date.now()/86400000+2440587.5,i=c.inp,t;
  try{t=computeChart(now,i.lat,i.lon,i.ayan||"lahiri")}catch(e){return null}
  var moS=signOf(c.g.Mo.lon),h=((signOf(t.g.Sa.lon)-moS+12)%12)+1;
  return {saFromMoon:h,sade:(h===12||h===1||h===2),kantaka:(h===4||h===8),jupFromMoon:((signOf(t.g.Ju.lon)-moS+12)%12)+1};
}

/* ---------- Health ---------- */
function hfHealth(c){
  var asS=signOf(c.asc),moS=signOf(c.g.Mo.lon),ll=SIGN_LORD[asS],llH=prHouse(c,ll),llS=signOf(c.g[ll].lon),llD=hfDig(ll,llS);
  var score=68,watch={},reasons=[],i,k;
  function add(k,why){if(!watch[k])watch[k]=[];watch[k].push(why)}
  /* lagna lord */
  if([1,4,5,7,9,10].indexOf(llH)>-1)score+=8;
  if([6,8,12].indexOf(llH)>-1){score-=12;add(ll,K("lagna lord in house "+llH,"ಲಗ್ನಾಧಿಪತಿ "+llH+"ನೇ ಭಾವದಲ್ಲಿ"))}
  if(llD==="exa"||llD==="own")score+=6;
  if(llD==="deb"){score-=8;add(ll,K("lagna lord is debilitated","ಲಗ್ನಾಧಿಪತಿ ನೀಚ"))}
  /* Sun and Moon */
  var sH=prHouse(c,"Su"),sD=hfDig("Su",signOf(c.g.Su.lon));
  if(sD==="exa"||sD==="own"||[1,10,11,3,6].indexOf(sH)>-1)score+=4;
  if(sD==="deb"||[8,12].indexOf(sH)>-1){score-=6;add("Su",sD==="deb"?K("Sun is debilitated","ಸೂರ್ಯ ನೀಚ"):K("Sun in house "+sH,"ಸೂರ್ಯ "+sH+"ನೇ ಭಾವದಲ್ಲಿ"))}
  var el=Math.abs(norm180(c.g.Mo.lon-c.g.Su.lon)),mH=prHouse(c,"Mo"),mD=hfDig("Mo",moS);
  if(el>60)score+=4;else{score-=4;add("Mo",K("Moon is close to the Sun (weak)","ಚಂದ್ರ ಸೂರ್ಯನ ಬಳಿ (ದುರ್ಬಲ)"))}
  if(mD==="deb"){score-=8;add("Mo",K("Moon is debilitated","ಚಂದ್ರ ನೀಚ"))}
  if([6,8,12].indexOf(mH)>-1){score-=5;add("Mo",K("Moon in house "+mH,"ಚಂದ್ರ "+mH+"ನೇ ಭಾವದಲ್ಲಿ"))}
  /* occupants of lagna and dusthanas */
  hfOccupants(c,1).forEach(function(p){if(HF_MAL[p]){score-=4;add(p,K("in the lagna","ಲಗ್ನದಲ್ಲಿ"))}else score+=5});
  [6,8,12].forEach(function(h){
    var lord=hfLordOf(c,h);
    hfOccupants(c,h).forEach(function(p){
      if(h===6&&HF_MAL[p]&&p!=="Ke")return; /* malefics in 6 fight disease */
      score-=(h===8?3:2);add(p,K("in house "+h,h+"ನೇ ಭಾವದಲ್ಲಿ"));
    });
    if([1,8].indexOf(prHouse(c,lord))>-1){score-=3;add(lord,K("lord of house "+h+" sits in house "+prHouse(c,lord),h+"ನೇ ಭಾವಾಧಿಪತಿ "+prHouse(c,lord)+"ನೇ ಭಾವದಲ್ಲಿ"))}
  });
  /* afflictions of single planets */
  HF_KEYS.forEach(function(k){
    var s=signOf(c.g[k].lon),d=hfDig(k,s);
    if(d==="deb"&&k!==ll&&k!=="Su"&&k!=="Mo"){score-=3;add(k,K("debilitated","ನೀಚ"))}
    if(hfCombust(c,k)){score-=2;add(k,K("combust (too close to the Sun)","ಅಸ್ತ (ಸೂರ್ಯನಿಗೆ ಬಹಳ ಹತ್ತಿರ)"))}
  });
  score=hfClamp(score);
  var band=hfBand(score);
  /* dosha */
  var w={V:0,P:0,K:0};
  w[HF_SIGN_D[asS]]+=3;w[HF_SIGN_D[moS]]+=2;w[HF_PL[ll].d]+=1;
  hfOccupants(c,1).forEach(function(p){w[HF_PL[p].d]+=1});
  Object.keys(watch).forEach(function(p){w[HF_PL[p].d]+=0.5});
  var tot=w.V+w.P+w.K,pc={},dom="V";
  ["V","P","K"].forEach(function(x){pc[x]=Math.round(w[x]/tot*100);if(w[x]>w[dom])dom=x});
  var h='';
  /* summary */
  h+='<div class="card"><h2>'+K("Health overview","ಆರೋಗ್ಯ ಸಾರಾಂಶ")+'</h2>'+
   '<div class="hfGrid">'+
   hfBox(band[0],K("Constitution and routine overview","ಆರೋಗ್ಯ: ಬೆಂಬಲ ಮತ್ತು ಎಚ್ಚರಿಕೆಯ ಕ್ಷೇತ್ರಗಳು"),'<p><b style="font-size:24px">'+score+'</b> / 100 · '+hfS(band[1])+'</p>'+hfMeter(score)+'<p>'+K("Areas of your chart that support health (positives) and areas that deserve regular care (precautions).","ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ ಆರೋಗ್ಯಕ್ಕೆ ಬೆಂಬಲ ನೀಡುವ ಕ್ಷೇತ್ರಗಳು ಮತ್ತು ನಿಯಮಿತ ಕಾಳಜಿ ಬೇಕಾದ ಕ್ಷೇತ್ರಗಳು.")+'</p><p class="muted">'+K("Based on the lagna, its lord, Sun, Moon and the 6th, 8th and 12th houses. This is traditional guidance for lifestyle reflection. It is not a diagnosis or medical advice. For any health concern, consult a qualified doctor.","ಲಗ್ನ, ಲಗ್ನಾಧಿಪತಿ, ಸೂರ್ಯ, ಚಂದ್ರ ಮತ್ತು 6, 8, 12ನೇ ಭಾವಗಳ ಆಧಾರ. ಇದು ಜೀವನಶೈಲಿ ಚಿಂತನೆಗಾಗಿ ಸಾಂಪ್ರದಾಯಿಕ ಮಾರ್ಗದರ್ಶನ. ರೋಗನಿರ್ಣಯ ಅಥವಾ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ. ಯಾವುದೇ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.")+'</p>')+
   hfBox("info",K("Lagna and its lord","ಲಗ್ನ ಮತ್ತು ಲಗ್ನಾಧಿಪತಿ"),'<p>'+rn(asS)+' · '+K("body: ","ದೇಹ: ")+hfS(HF_SIGN_BODY[asS])+'</p><p>'+gn(ll)+' '+K("in house ","")+llH+K(""," ನೇ ಭಾವ")+(llD?' · '+hfS(HF_DIGN[llD]):'')+'</p>')+
   hfBox("info",K("Constitution (Ayurveda)","ಪ್ರಕೃತಿ (ಆಯುರ್ವೇದ)"),
     '<div class="hfDosha"><div><b>'+pc.V+'%</b><span>'+K("Vāta","ವಾತ")+'</span></div><div><b>'+pc.P+'%</b><span>'+K("Pitta","ಪಿತ್ತ")+'</span></div><div><b>'+pc.K+'%</b><span>'+K("Kapha","ಕಫ")+'</span></div></div><p><b>'+hfS(HF_DOSHA[dom].n)+'</b>-'+K("leaning constitution; ","ಪ್ರಧಾನ ಪ್ರಕೃತಿ; ")+["V","P","K"].filter(function(x){return x!==dom}).map(function(x){return hfS(HF_DOSHA[x].n)}).join(K(" and "," ಮತ್ತು "))+K(" are secondary."," ಗೌಣ.")+'</p><p>'+hfS(HF_DOSHA[dom].tip)+'</p>')+
   '</div></div>';
  HF.last={c:c,watch:watch,dom:dom,ll:ll};
  h+=hfTendCard(c,watch)+hfFinderCard()+hfRoutineCard(dom)+hfSeasonCard();
  /* planet by planet */
  var cards="";
  HF_KEYS.forEach(function(k){
    var s=signOf(c.g[k].lon),hh=prHouse(c,k),d=hfDig(k,s),isW=!!watch[k];
    var cls=isW?(d==="deb"?"bad":"warn"):((d==="exa"||d==="own"||PR_BEN[k])?"good":"info");
    cards+=hfBox(cls,gn(k)+' · '+rn(s)+' · '+hfO(hh)+K(" house"," ಭಾವ")+(d?' · '+hfS(HF_DIGN[d]):''),
      '<p>'+K("Governs: ","ಸೂಚಿಸುವುದು: ")+hfS(HF_PL[k].b)+'</p>'+
      (isW?'<p><b>'+K("Watch: ","ಗಮನಿಸಿ: ")+'</b>'+watch[k].join("; ")+'</p>':'<p class="muted">'+K("No special strain seen.","ವಿಶೇಷ ಒತ್ತಡ ಕಾಣುವುದಿಲ್ಲ.")+'</p>'));
  });
  h+='<div class="card"><h2>'+K("Planetary effects on health","ಗ್ರಹಗಳ ಆರೋಗ್ಯ ಪ್ರಭಾವ")+'</h2><div class="hfGrid">'+cards+'</div></div>';
  /* body areas */
  var areas=[],seen={};
  function addArea(txt,why){if(!seen[txt]){seen[txt]=1;areas.push('<b>'+txt+'</b> — '+why)}}
  Object.keys(watch).forEach(function(p){addArea(hfS(HF_PL[p].b),gn(p)+": "+watch[p][0])});
  [6,8].forEach(function(hh){addArea(hfS(HF_SIGN_BODY[(asS+hh-1)%12]),K(hfOe(hh)+" house sign "+rn((asS+hh-1)%12)+" (health strain point)",hh+"ನೇ ಭಾವ "+rn((asS+hh-1)%12)+" (ಆರೋಗ್ಯ ದುರ್ಬಲ ಬಿಂದು)"))});
  h+='<div class="card"><h2>'+K("Body areas to look after","ಕಾಳಜಿ ವಹಿಸಬೇಕಾದ ಅಂಗಗಳು")+'</h2>'+hfList(areas.slice(0,7))+'</div>';
  /* running period */
  var dn_=hfDashaNow(c),tr=hfTransit(c),per=[];
  if(dn_){
    var hs=[],lbl="";
    [dn_.md,dn_.ad].forEach(function(p,ix){
      if(!p)return;var hh=prHouse(c,p),owns=[6,8,12].filter(function(x){return hfLordOf(c,x)===p});
      lbl=ix?K("Bhukti","ಭುಕ್ತಿ"):K("Daśā","ದಶಾ");
      per.push('<b>'+lbl+' '+gn(p)+'</b> — '+K("in house ","")+hh+K(""," ನೇ ಭಾವದಲ್ಲಿ")+(owns.length?' · '+K("lord of house ","ಭಾವಾಧಿಪತಿ ")+owns.join(", "):'')+' · '+(owns.length||[6,8,12].indexOf(hh)>-1||watch[p]?K("health needs a little extra attention in this period","ಈ ಅವಧಿಯಲ್ಲಿ ಆರೋಗ್ಯಕ್ಕೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಗಮನ ಕೊಡಿ"):K("no special health strain from this period","ಈ ಅವಧಿಯಿಂದ ವಿಶೇಷ ಆರೋಗ್ಯ ಒತ್ತಡ ಇಲ್ಲ")));
    });
  }
  if(tr){
    if(tr.sade)per.push('<b>'+K("Sāḍe Sāti","ಸಾಡೇಸಾತಿ")+'</b> — '+K("Saturn is in the "+hfOe(tr.saFromMoon)+" from your Moon: protect sleep, joints and routine; avoid over-work.","ಶನಿ ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+tr.saFromMoon+"ನೇ ಸ್ಥಾನದಲ್ಲಿ: ನಿದ್ರೆ, ಕೀಲು, ದಿನಚರಿಯನ್ನು ಕಾಪಾಡಿ; ಅತಿಯಾದ ದುಡಿಮೆ ಬೇಡ."));
    else if(tr.kantaka)per.push('<b>'+K("Saturn transit","ಶನಿ ಸಂಚಾರ")+'</b> — '+K("Saturn is in the "+hfOe(tr.saFromMoon)+" from your Moon (a slow, testing phase): steady habits matter.","ಶನಿ ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+tr.saFromMoon+"ನೇ ಸ್ಥಾನದಲ್ಲಿ (ನಿಧಾನ, ಪರೀಕ್ಷೆಯ ಹಂತ): ನಿಯಮಿತ ಅಭ್ಯಾಸ ಮುಖ್ಯ."));
    else per.push('<b>'+K("Saturn transit","ಶನಿ ಸಂಚಾರ")+'</b> — '+K("no Sāḍe Sāti at present.","ಈಗ ಸಾಡೇಸಾತಿ ಇಲ್ಲ."));
  }
  h+='<div class="card"><h2>'+K("Current period and transit","ಈಗಿನ ದಶಾ ಮತ್ತು ಗೋಚಾರ")+'</h2>'+hfList(per)+'</div>';
  /* precautions + remedies */
  var wl=Object.keys(watch).sort(function(a,b){return (HF_MAL[b]?1:0)-(HF_MAL[a]?1:0)||watch[b].length-watch[a].length});
  if(!wl.length)wl=[ll];
  var top=wl.slice(0,4),doL=[],avL=[],rem="";
  doL.push(K("Wake and sleep at fixed times; eat the main meal at midday.","ನಿಶ್ಚಿತ ಸಮಯಕ್ಕೆ ಏಳಿ, ಮಲಗಿ; ಮುಖ್ಯ ಊಟ ಮಧ್ಯಾಹ್ನ."));
  doL.push(K("Warm water in the morning, a daily walk or yoga, and a yearly health check.","ಬೆಳಿಗ್ಗೆ ಬೆಚ್ಚಗಿನ ನೀರು, ದಿನವೂ ನಡಿಗೆ ಅಥವಾ ಯೋಗ, ವರ್ಷಕ್ಕೊಮ್ಮೆ ಆರೋಗ್ಯ ತಪಾಸಣೆ."));
  top.forEach(function(p){doL.push(gn(p)+": "+hfS(HF_PL[p].care));
    rem+=hfBox(HF_MAL[p]?"warn":"info",gn(p)+' · '+hfS(HF_PL[p].day),'<p><b>'+K("Herbs in the tradition: ","ಪಾರಂಪರಿಕ ಔಷಧಿ ಸಸ್ಯಗಳು: ")+'</b>'+hfS(HF_PL[p].herb)+'</p><p><b>'+K("Mantra: ","ಮಂತ್ರ: ")+'</b>'+HF_PL[p].m+'</p><p class="muted">'+K("Chant 11 times on "+HF_PL[p].day[0]+" morning; donate or help someone in need that day.",HF_PL[p].day[1]+" ಬೆಳಿಗ್ಗೆ 11 ಬಾರಿ ಜಪಿಸಿ; ಆ ದಿನ ಅಗತ್ಯವಿರುವವರಿಗೆ ದಾನ ಅಥವಾ ಸಹಾಯ ಮಾಡಿ.")+'</p>')});
  avL.push(K("Skipping meals, eating very late, or heavy food at night.","ಊಟ ತಪ್ಪಿಸುವುದು, ತುಂಬಾ ತಡವಾಗಿ ಊಟ, ರಾತ್ರಿ ಭಾರೀ ಆಹಾರ."));
  avL.push(K("Self-medicating with herbs or stopping prescribed medicine on astrological grounds.","ಜ್ಯೋತಿಷ್ಯದ ಕಾರಣಕ್ಕೆ ಸ್ವಯಂ ಔಷಧಿ ಅಥವಾ ವೈದ್ಯರ ಔಷಧಿ ನಿಲ್ಲಿಸುವುದು."));
  avL.push(K("Ignoring a symptom that lasts more than a week or keeps returning.","ಒಂದು ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಾಲ ಇರುವ ಅಥವಾ ಮರುಕಳಿಸುವ ಲಕ್ಷಣವನ್ನು ಅಲಕ್ಷಿಸುವುದು."));
  if(HF_DOSHA[dom])avL.push(hfS(HF_DOSHA[dom].n)+": "+hfS(HF_DOSHA[dom].tip));
  h+='<div class="card"><h2>'+K("Precautions","ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು")+'</h2><div class="hfGrid">'+hfBox("good",K("Do","ಮಾಡಿ"),hfList(doL))+hfBox("bad",K("Avoid","ಬೇಡ"),hfList(avL))+'</div></div>';
  h+='<div class="card"><h2>'+K("Remedies (Dhanvantari · Āyurveda)","ಪರಿಹಾರ (ಧನ್ವಂತರಿ · ಆಯುರ್ವೇದ)")+'</h2><p class="muted" style="margin-top:0">'+K("Planets that need the most care in your chart are listed first. These are traditional, gentle lifestyle measures.","ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ ಹೆಚ್ಚು ಕಾಳಜಿ ಬೇಕಾದ ಗ್ರಹಗಳು ಮೊದಲು. ಇವು ಪಾರಂಪರಿಕ, ಮೃದುವಾದ ಜೀವನಶೈಲಿ ಕ್ರಮಗಳು.")+'</p><div class="hfGrid">'+rem+'</div>'+
    '<h3 style="margin:16px 0 6px">'+K("Dhanvantari mantra (Lord of Āyurveda)","ಧನ್ವಂತರಿ ಮಂತ್ರ (ಆಯುರ್ವೇದ ದೇವತೆ)")+'</h3><div class="hfMantra">'+HF_MANTRA_DEV+'<br><small>'+K(HF_MANTRA_EN,HF_MANTRA_KN)+'</small><br><small>'+K("Short form: Oṃ Dhaṃ Dhanvantaraye Namaḥ","ಸಂಕ್ಷಿಪ್ತ: ಓಂ ಧಂ ಧನ್ವಂತರಯೇ ನಮಃ")+'</small></div>'+
    '<p class="muted">'+K("Chant on Thursday or Trayodashi (Dhanteras is Dhanvantari Jayanti), with a lamp lit, 11 or 108 times.","ಗುರುವಾರ ಅಥವಾ ತ್ರಯೋದಶಿಯಂದು (ಧನತೇರಸ್ ಧನ್ವಂತರಿ ಜಯಂತಿ) ದೀಪ ಹಚ್ಚಿ 11 ಅಥವಾ 108 ಬಾರಿ ಜಪಿಸಿ.")+'</p></div>';
  return h;
}

/* ---------- Finance ---------- */
var HF_FH={2:["savings and family wealth","ಉಳಿತಾಯ ಮತ್ತು ಕುಟುಂಬದ ಸಂಪತ್ತು"],11:["income and gains","ಆದಾಯ ಮತ್ತು ಲಾಭ"],5:["investments and creativity","ಹೂಡಿಕೆ ಮತ್ತು ಸೃಜನಶೀಲತೆ"],9:["fortune and support","ಅದೃಷ್ಟ ಮತ್ತು ಬೆಂಬಲ"],10:["career and profession","ವೃತ್ತಿ ಮತ್ತು ಉದ್ಯೋಗ"],4:["property and security","ಆಸ್ತಿ ಮತ್ತು ಭದ್ರತೆ"]};
function hfFinance(c){
  var asS=signOf(c.asc),score=60,yogas=[],risks=[],rows="",h="";
  [2,11,5,9,10,4].forEach(function(hh){
    var lord=hfLordOf(c,hh),lh=prHouse(c,lord),ls=signOf(c.g[lord].lon),d=hfDig(lord,ls),occ=hfOccupants(c,hh);
    var good=[1,2,4,5,7,9,10,11].indexOf(lh)>-1,bad=[6,8,12].indexOf(lh)>-1,w=(hh===2||hh===11)?1.4:1;
    if(good)score+=4*w;if(bad){score-=6*w;risks.push(K("Lord of house "+hh+" ("+gn(lord)+") sits in house "+lh,hh+"ನೇ ಭಾವಾಧಿಪತಿ ("+gn(lord)+") "+lh+"ನೇ ಭಾವದಲ್ಲಿ")+" — "+hfS(HF_FH[hh]))}
    if(d==="exa"||d==="own")score+=3;if(d==="deb"){score-=4;risks.push(gn(lord)+K(" is debilitated – "," ನೀಚ – ")+hfS(HF_FH[hh]))}
    occ.forEach(function(p){if(PR_BEN[p]&&(hh===2||hh===11))score+=3;if(HF_MAL[p]&&hh===2&&p!=="Su"){score-=3;risks.push(gn(p)+K(" in the 2nd house: watch spending and speech about money",": 2ನೇ ಭಾವದಲ್ಲಿ – ಖರ್ಚು ಮತ್ತು ಹಣದ ಮಾತಿನಲ್ಲಿ ಎಚ್ಚರ"))}});
    rows+=hfBox(bad?"bad":(good?"good":"warn"),hfO(hh)+K(" house · "," ಭಾವ · ")+hfS(HF_FH[hh]),
      '<p>'+K("Lord ","ಅಧಿಪತಿ ")+gn(lord)+' · '+rn(ls)+' · '+hfO(lh)+K(" house"," ಭಾವ")+(d?' · '+hfS(HF_DIGN[d]):'')+'</p>'+(occ.length?'<p>'+K("Planets here: ","ಇಲ್ಲಿರುವ ಗ್ರಹಗಳು: ")+hfNames(occ)+'</p>':'')+
      '<p class="muted">'+(bad?K("This area may need patience or extra planning.","ಈ ವಿಷಯದಲ್ಲಿ ತಾಳ್ಮೆ ಅಥವಾ ಹೆಚ್ಚಿನ ಯೋಜನೆ ಬೇಕಾಗಬಹುದು."):(good?K("Supported placement.","ಅನುಕೂಲಕರ ಸ್ಥಾನ."):K("Average support.","ಸಾಧಾರಣ ಬೆಂಬಲ.")))+'</p>');
  });
  /* yogas */
  var l2=hfLordOf(c,2),l11=hfLordOf(c,11),l5=hfLordOf(c,5),l9=hfLordOf(c,9),l1=hfLordOf(c,1);
  function conn(a,b){if(a===b)return true;var sa=signOf(c.g[a].lon),sb=signOf(c.g[b].lon);return sa===sb||(prHouse(c,a)===prHouse(c,b))||(SIGN_LORD[sa]===b&&SIGN_LORD[sb]===a)}
  if(conn(l2,l11)){yogas.push(K("Dhana yoga: the lords of the 2nd and 11th are connected – savings and income support each other.","ಧನಯೋಗ: 2 ಮತ್ತು 11ನೇ ಭಾವಾಧಿಪತಿಗಳ ಸಂಬಂಧ – ಉಳಿತಾಯ ಮತ್ತು ಆದಾಯ ಪರಸ್ಪರ ಬೆಂಬಲಿಸುತ್ತವೆ."));score+=8}
  if(conn(l5,l9)||conn(l5,l11)||conn(l9,l11)||conn(l9,l2)){yogas.push(K("Wealth link between the trine and gain/savings houses (5/9 with 2/11).","ತ್ರಿಕೋಣ ಮತ್ತು ಲಾಭ/ಉಳಿತಾಯ ಭಾವಗಳ ಧನ ಸಂಬಂಧ (5/9 ಜೊತೆ 2/11)."));score+=5}
  var l9h=prHouse(c,l9),l9d=hfDig(l9,signOf(c.g[l9].lon));
  if([1,4,5,7,9,10].indexOf(l9h)>-1&&(l9d==="own"||l9d==="exa")&&["exa","own"].indexOf(hfDig(l1,signOf(c.g[l1].lon)))>-1){yogas.push(K("Lakshmi yoga: a strong 9th lord with a strong lagna lord – steady fortune.","ಲಕ್ಷ್ಮೀಯೋಗ: ಬಲವಾದ 9ನೇ ಭಾವಾಧಿಪತಿ ಮತ್ತು ಲಗ್ನಾಧಿಪತಿ – ಸ್ಥಿರ ಅದೃಷ್ಟ."));score+=8}
  var jm=((signOf(c.g.Ju.lon)-signOf(c.g.Mo.lon)+12)%12)+1;
  if([1,4,7,10].indexOf(jm)>-1){yogas.push(K("Gajakesari yoga: Jupiter in a kendra from the Moon – good name, support and recovery from setbacks.","ಗಜಕೇಸರಿ ಯೋಗ: ಚಂದ್ರನಿಂದ ಗುರು ಕೇಂದ್ರದಲ್ಲಿ – ಒಳ್ಳೆಯ ಹೆಸರು, ಬೆಂಬಲ, ಹಿನ್ನಡೆಯಿಂದ ಚೇತರಿಕೆ."));score+=6}
  if(PR_BEN.Ju&&[2,11].indexOf(prHouse(c,"Ju"))>-1){yogas.push(K("Jupiter in the 2nd or 11th: a natural support for wealth.","ಗುರು 2 ಅಥವಾ 11ನೇ ಭಾವದಲ್ಲಿ: ಸಂಪತ್ತಿಗೆ ಸಹಜ ಬೆಂಬಲ."));score+=4}
  if([6,8,12].indexOf(prHouse(c,l11))>-1)score-=2;
  if(prHouse(c,hfLordOf(c,6))===2||prHouse(c,hfLordOf(c,6))===11){risks.push(K("6th lord in the 2nd/11th: loans or recurring obligations can eat into income.","6ನೇ ಭಾವಾಧಿಪತಿ 2/11ನೇ ಭಾವದಲ್ಲಿ: ಸಾಲ ಅಥವಾ ನಿರಂತರ ಬಾಧ್ಯತೆಗಳು ಆದಾಯವನ್ನು ಕಡಿಮೆ ಮಾಡಬಹುದು."));score-=5}
  if(prHouse(c,hfLordOf(c,12))===2||prHouse(c,hfLordOf(c,12))===11){risks.push(K("12th lord in the 2nd/11th: expenses rise with income; plan savings first.","12ನೇ ಭಾವಾಧಿಪತಿ 2/11ನೇ ಭಾವದಲ್ಲಿ: ಆದಾಯದೊಂದಿಗೆ ಖರ್ಚೂ ಹೆಚ್ಚಾಗುತ್ತದೆ; ಮೊದಲು ಉಳಿತಾಯ ಯೋಜಿಸಿ."));score-=4}
  hfOccupants(c,12).forEach(function(p){if(p==="Ra"||p==="Sa"||p==="Ma")score-=2});
  score=hfClamp(score);var band=hfBand(score);
  h+='<div class="card"><h2>'+K("Finance overview","ಹಣಕಾಸು ಸಾರಾಂಶ")+'</h2><div class="hfGrid">'+
    hfBox(band[0],K("Money habits overview","ಹಣಕಾಸು ಅಭ್ಯಾಸಗಳ ಸಾರಾಂಶ"),'<p><b style="font-size:24px">'+score+'</b> / 100 · '+hfS(band[1])+'</p>'+hfMeter(score)+'<p>'+K("Houses and planets linked to income and savings in your chart.","ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಭಾವ ಮತ್ತು ಗ್ರಹಗಳು.")+'</p><p class="muted">'+K("Based on the 2nd, 11th, 5th, 9th, 10th and 4th houses and their lords.","2, 11, 5, 9, 10, 4ನೇ ಭಾವಗಳು ಮತ್ತು ಅವುಗಳ ಅಧಿಪತಿಗಳ ಆಧಾರ.")+'</p>')+
    hfBox(yogas.length?"good":"info",K("Wealth yogas found","ಕಂಡುಬಂದ ಧನಯೋಗಗಳು"),yogas.length?hfList(yogas):'<p class="muted">'+K("No major yoga detected; wealth builds mainly through steady effort.","ಪ್ರಮುಖ ಯೋಗ ಕಂಡುಬಂದಿಲ್ಲ; ಸ್ಥಿರ ಪ್ರಯತ್ನದಿಂದ ಸಂಪತ್ತು ಬೆಳೆಯುತ್ತದೆ.")+'</p>')+
    hfBox(risks.length?"bad":"good",K("Cautions","ಎಚ್ಚರಿಕೆಗಳು"),risks.length?hfList(risks.slice(0,5)):'<p class="muted">'+K("No special caution stands out. Keep a written budget.","ವಿಶೇಷ ಎಚ್ಚರಿಕೆ ಕಾಣುತ್ತಿಲ್ಲ. ಬರೆದ ಬಜೆಟ್ ಇಡಿ.")+'</p>')+
    '</div></div>';
  h+='<div class="card"><h2>'+K("Wealth houses","ಸಂಪತ್ತಿನ ಭಾವಗಳು")+'</h2><div class="hfGrid">'+rows+'</div></div>';
  /* period */
  var dn_=hfDashaNow(c),tr=hfTransit(c),per=[];
  if(dn_){[dn_.md,dn_.ad].forEach(function(p,ix){
    if(!p)return;var owns=[2,5,9,10,11].filter(function(x){return hfLordOf(c,x)===p}),ow=[6,8,12].filter(function(x){return hfLordOf(c,x)===p});
    per.push('<b>'+(ix?K("Bhukti ","ಭುಕ್ತಿ "):K("Daśā ","ದಶಾ "))+gn(p)+'</b> — '+(owns.length?K("lord of the money houses ","ಧನ ಭಾವಾಧಿಪತಿ ")+owns.join(", ")+K(": a supportive period for income and growth",": ಆದಾಯ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಅನುಕೂಲ"):(ow.length?K("lord of house ","ಭಾವಾಧಿಪತಿ ")+ow.join(", ")+K(": watch debts and expenses",": ಸಾಲ ಮತ್ತು ಖರ್ಚಿನಲ್ಲಿ ಎಚ್ಚರ"):K("neutral for money; results follow your own effort","ಹಣಕ್ಕೆ ಸಾಮಾನ್ಯ; ಫಲ ನಿಮ್ಮ ಪ್ರಯತ್ನದ ಮೇಲೆ")))+' ('+hfS(DASHA_TXT[p]||["",""])+')');
  })}
  if(tr)per.push('<b>'+K("Jupiter transit","ಗುರು ಸಂಚಾರ")+'</b> — '+K("in the "+hfOe(tr.jupFromMoon)+" from your Moon: ","ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+tr.jupFromMoon+"ನೇ ಸ್ಥಾನದಲ್ಲಿ: ")+([2,5,7,9,11].indexOf(tr.jupFromMoon)>-1?K("traditionally a supportive time for steady saving and planning.","ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಸ್ಥಿರ ಉಳಿತಾಯ ಮತ್ತು ಯೋಜನೆಗೆ ಅನುಕೂಲ."):K("neutral; avoid big risks, build slowly.","ಸಾಮಾನ್ಯ; ದೊಡ್ಡ ಅಪಾಯ ಬೇಡ, ನಿಧಾನವಾಗಿ ಬೆಳೆಸಿ.")));
  if(tr&&(tr.sade||tr.kantaka))per.push('<b>'+K("Saturn transit","ಶನಿ ಸಂಚಾರ")+'</b> — '+K("a period for patience: plan spending carefully, avoid new debt, and keep an emergency fund.","ತಾಳ್ಮೆಯ ಅವಧಿ: ಖರ್ಚನ್ನು ಯೋಜಿಸಿ, ಹೊಸ ಸಾಲ ಬೇಡ, ತುರ್ತು ನಿಧಿ ಇಡಿ."));
  h+='<div class="card"><h2>'+K("Money outlook for the running period","ಈಗಿನ ಅವಧಿಯ ಹಣಕಾಸು ನೋಟ")+'</h2>'+hfList(per)+'</div>';
  h+=hfMoneyPeriods(c);
  /* do / avoid / remedies */
  var doL=[K("Pay yourself first: move savings on the day income arrives.","ಮೊದಲು ಉಳಿತಾಯ: ಆದಾಯ ಬಂದ ದಿನವೇ ಉಳಿತಾಯಕ್ಕೆ ಹಣ ತೆಗೆದಿಡಿ."),K("Keep 3–6 months of expenses as an emergency fund.","3–6 ತಿಂಗಳ ಖರ್ಚಿನಷ್ಟು ತುರ್ತು ನಿಧಿ ಇಡಿ."),K("Do money work in Jupiter, Venus or Mercury hora (see the hourly timings in the Panchanga tab).","ಹಣದ ಕೆಲಸಗಳನ್ನು ಗುರು, ಶುಕ್ರ ಅಥವಾ ಬುಧ ಹೋರಾದಲ್ಲಿ ಮಾಡಿ (ಪಂಚಾಂಗ ಟ್ಯಾಬ್‌ನ ಗಂಟೆಯ ಸಮಯ ನೋಡಿ)."),K("Sign papers or start new work outside Rāhu kāla.","ಸಹಿ ಅಥವಾ ಹೊಸ ಕೆಲಸ ರಾಹು ಕಾಲದ ಹೊರಗೆ ಮಾಡಿ.")];
  var avL=[K("Guaranteeing others' loans or lending without writing it down.","ಇತರರ ಸಾಲಕ್ಕೆ ಜಾಮೀನು ಅಥವಾ ಬರೆಯದೆ ಸಾಲ ಕೊಡುವುದು."),K("Acting on quick-return tips. For savings or investment decisions, speak to a licensed financial adviser.","ತ್ವರಿತ ಲಾಭದ ಸಲಹೆಗಳ ಮೇಲೆ ಕ್ರಮ. ಉಳಿತಾಯ ಅಥವಾ ಹೂಡಿಕೆ ನಿರ್ಧಾರಕ್ಕೆ ಪರವಾನಗಿ ಪಡೆದ ಹಣಕಾಸು ಸಲಹೆಗಾರರನ್ನು ಕೇಳಿ."),K("Big purchases in anger, in Rāhu kāla or in a hurry.","ಕೋಪದಲ್ಲಿ, ರಾಹು ಕಾಲದಲ್ಲಿ ಅಥವಾ ಆತುರದಲ್ಲಿ ದೊಡ್ಡ ಖರೀದಿ.")];
  if(risks.length)avL.push(K("Take on new loans only after a written budget.","ಬರೆದ ಬಜೆಟ್ ಇಲ್ಲದೆ ಹೊಸ ಸಾಲ ಬೇಡ."));
  h+='<div class="card"><h2>'+K("Guidance","ಮಾರ್ಗದರ್ಶನ")+'</h2><div class="hfGrid">'+hfBox("good",K("Do","ಮಾಡಿ"),hfList(doL))+hfBox("bad",K("Avoid","ಬೇಡ"),hfList(avL))+'</div></div>';
  h+='<div class="card"><h2>'+K("Remedies","ಪರಿಹಾರಗಳು")+'</h2><div class="hfGrid">'+
    hfBox("info",K("Lakṣmī · Kubera","ಲಕ್ಷ್ಮೀ · ಕುಬೇರ"),'<p>'+K("Friday: light a lamp and chant ","ಶುಕ್ರವಾರ: ದೀಪ ಹಚ್ಚಿ ಜಪಿಸಿ ")+'<b>ॐ ಶ್ರೀಂ ಮಹಾಲಕ್ಷ್ಮ್ಯೈ ನಮಃ / Om Śrīṃ Mahālakṣmyai Namaḥ</b> ×11.</p><p>'+K("Thursday: ","ಗುರುವಾರ: ")+'<b>ॐ ಗುರವೇ ನಮಃ / Om Gurave Namaḥ</b>.</p>')+
    hfBox("info",K("Charity and ethics","ದಾನ ಮತ್ತು ನೀತಿ"),'<p>'+K("Give a small, regular share of income (food, books, a temple or a school). Pay dues on time and keep honest accounts.","ಆದಾಯದ ಸಣ್ಣ ನಿಯಮಿತ ಭಾಗ ದಾನ ಮಾಡಿ (ಆಹಾರ, ಪುಸ್ತಕ, ದೇವಸ್ಥಾನ, ಶಾಲೆ). ಬಾಕಿ ಸಮಯಕ್ಕೆ ಪಾವತಿಸಿ, ಪ್ರಾಮಾಣಿಕ ಲೆಕ್ಕ ಇಡಿ.")+'</p>')+
    hfBox("info",K("Weak money planet","ದುರ್ಬಲ ಧನ ಗ್ರಹ"),'<p>'+(function(){var w=[hfLordOf(c,2),hfLordOf(c,11)].filter(function(p){return hfDig(p,signOf(c.g[p].lon))==="deb"||[6,8,12].indexOf(prHouse(c,p))>-1});return w.length?K("Strengthen ","ಬಲಪಡಿಸಿ: ")+w.map(function(p){return gn(p)+" ("+HF_PL[p].m+")"}).join("; "):K("None – keep up good habits.","ಇಲ್ಲ – ಒಳ್ಳೆಯ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ.")})()+'</p>')+
    '</div></div>';
  return h;
}

/* ---------- screen ---------- */
function hfChart(){
  var l=profiles();
  if(HF.sel!==""&&l[+HF.sel])return compute(l[+HF.sel]);
  var N=todayNatal();return N||null;
}
function renderHealth(){
  var box=$("#hfRoot");if(!box)return;
  var l=profiles(),N=todayNatal(),k0=N?pKey(N.inp):"",opts="",ai=-1;
  if(HF.sel===""){l.forEach(function(p,i){if(pKey(p)===k0)ai=i})}else ai=+HF.sel;
  if(HF.sel===""&&ai<0&&N)opts+='<option value="" selected>'+esc(N.inp.name||t("horoscope"))+' · '+K("current chart","ಪ್ರಸ್ತುತ ಜಾತಕ")+'</option>';
  l.forEach(function(p,i){opts+='<option value="'+i+'"'+(i===ai?' selected':'')+'>'+esc(p.name||t("unnamed"))+' ('+p.d+'-'+p.mo+'-'+p.y+')</option>'});
  var head='<div class="card"><h2>'+K("Health & Finance","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು")+'</h2><div class="hfBar">'+(HF.hosted?'':'<div><label for="hfProf">'+K("Profile","ಪ್ರೊಫೈಲ್")+'</label><select id="hfProf"'+(opts?'':' disabled')+'>'+(opts||'<option>'+K("No profile yet","ಪ್ರೊಫೈಲ್ ಇಲ್ಲ")+'</option>')+'</select></div>')+
    '<div class="hfSeg" role="tablist"><button type="button" data-v="health" class="'+(HF.view==="health"?"on":"")+'">'+ico("health")+'<span class="lb">'+K("Health","ಆರೋಗ್ಯ")+'</span></button><button type="button" data-v="finance" class="'+(HF.view==="finance"?"on":"")+'">'+ico("finance")+'<span class="lb">'+K("Finance","ಹಣಕಾಸು")+'</span></button></div></div>'+
    '<p class="hfDisc">'+K("Traditional Jyotisha and Āyurvedic lifestyle guidance for reflection. It is not medical, legal or financial advice. For any health concern please consult a qualified doctor or vaidya, and a licensed adviser for money decisions.","ಇದು ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಯೋತಿಷ್ಯ ಮತ್ತು ಆಯುರ್ವೇದ ಜೀವನಶೈಲಿ ಮಾರ್ಗದರ್ಶನ, ಚಿಂತನೆಗಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ಸಲಹೆ ಅಲ್ಲ. ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗೆ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಅಥವಾ ವೈದ್ಯರನ್ನು, ಹಣದ ನಿರ್ಧಾರಕ್ಕೆ ಪರವಾನಗಿ ಪಡೆದ ಸಲಹೆಗಾರರನ್ನು ಕಾಣಿ.")+'</p></div>';
  var c=null,body="";
  try{c=hfChart()}catch(e){c=null}
  if(c&&tuOf(c)){body=tuWarnHtml(c.inp)}
  else if(!c){
    body='<div class="card"><p>'+K("Calculate a horoscope in the Jyotisha tab or save a profile, then come back here.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಜಾತಕ ಲೆಕ್ಕಿಸಿ ಅಥವಾ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ, ನಂತರ ಇಲ್ಲಿಗೆ ಬನ್ನಿ.")+'</p></div>';
  }else{
    try{body=HF.view==="finance"?hfFinance(c):hfHealth(c)}catch(e){body='<div class="card"><p>'+esc(K("Could not read this chart.","ಈ ಜಾತಕವನ್ನು ಓದಲಾಗಲಿಲ್ಲ."))+'</p></div>'}
  }
  box.innerHTML=head+body;
  var cs=$("#hfCond");if(cs)cs.onchange=function(){HF.cond=this.value;$("#hfCondOut").innerHTML=hfCondHtml(HF.cond)};
  $$("#hfRoot .hfOpen").forEach(function(a){a.onclick=function(e){e.preventDefault();HF.cond=a.getAttribute("data-cond");renderHealth();var f=$("#hfFinder");if(f)f.scrollIntoView({behavior:"smooth",block:"start"})}});
  var sel=$("#hfProf");if(sel)sel.onchange=function(){HF.sel=this.value;renderHealth()};
  $$("#hfRoot .hfSeg button").forEach(function(b){b.onclick=function(){HF.view=b.getAttribute("data-v");renderHealth()}});
}

/* =====================================================================
   v15.5 — condition guide, possible tendencies, daily routine, season care,
   upcoming money periods. All indicative; not a diagnosis.
   ===================================================================== */
var HF_CONDS=[
 {id:"dia",n:["Blood-sugar care","ರಕ್ತದ ಸಕ್ಕರೆ ಕಾಳಜಿ"],pl:["Ju","Ve","Mo"],hs:[6,2],
  do:["Millets, whole grains, bitter gourd, fenugreek (methi), leafy vegetables, early light dinner.","ರಾಗಿ, ಸಿರಿಧಾನ್ಯ, ಹಾಗಲಕಾಯಿ, ಮೆಂತ್ಯ, ಸೊಪ್ಪು, ಬೇಗ ಹಗುರ ರಾತ್ರಿ ಊಟ."],
  av:["Sugar, sweets, sweet drinks, refined flour, day sleep, long sitting.","ಸಕ್ಕರೆ, ಸಿಹಿ, ಸಿಹಿ ಪಾನೀಯ, ಮೈದಾ, ಹಗಲು ನಿದ್ರೆ, ಹೆಚ್ಚು ಕುಳಿತಿರುವುದು."],
  herb:["Fenugreek seeds, Jamun seed, Guduchi, Gudmar (traditional; check with your doctor if on medicine)","ಮೆಂತ್ಯ, ನೇರಳೆ ಬೀಜ, ಗುಡೂಚಿ, ಗುಡ್ಮಾರ್ (ಪಾರಂಪರಿಕ; ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ)"],
  yoga:["Brisk 30-minute walk after meals, Surya Namaskar, Mandukasana, Ardha Matsyendrasana.","ಊಟದ ನಂತರ 30 ನಿಮಿಷ ವೇಗದ ನಡಿಗೆ, ಸೂರ್ಯನಮಸ್ಕಾರ, ಮಂಡೂಕಾಸನ, ಅರ್ಧಮತ್ಸ್ಯೇಂದ್ರಾಸನ."],
  flag:["Very high thirst, frequent urination, blurred vision, unexplained weight loss, wounds that do not heal.","ಅತಿಯಾದ ಬಾಯಾರಿಕೆ, ಪದೇ ಪದೇ ಮೂತ್ರ, ಮಸುಕಾದ ದೃಷ್ಟಿ, ಕಾರಣವಿಲ್ಲದ ತೂಕ ಇಳಿಕೆ, ಗುಣವಾಗದ ಗಾಯ."]},
 {id:"bp",n:["Heart and blood-pressure care","ಹೃದಯ ಮತ್ತು ರಕ್ತದೊತ್ತಡ ಕಾಳಜಿ"],pl:["Su","Mo","Ma","Sa"],hs:[4,5],
  do:["Less salt, fruits, garlic, flaxseed, regular sleep, daily walk, calm evenings.","ಉಪ್ಪು ಕಡಿಮೆ, ಹಣ್ಣು, ಬೆಳ್ಳುಳ್ಳಿ, ಅಗಸೆ ಬೀಜ, ನಿಯಮಿತ ನಿದ್ರೆ, ದಿನವೂ ನಡಿಗೆ, ಶಾಂತ ಸಂಜೆ."],
  av:["Pickles, papad, packaged food, fried food, smoking, anger, heavy late dinner.","ಉಪ್ಪಿನಕಾಯಿ, ಹಪ್ಪಳ, ಪ್ಯಾಕೇಜ್ ಆಹಾರ, ಕರಿದ ತಿಂಡಿ, ಧೂಮಪಾನ, ಕೋಪ, ತಡ ರಾತ್ರಿ ಭಾರೀ ಊಟ."],
  herb:["Arjuna bark, Amla, Brahmi for stress (traditional; do not stop prescribed medicine)","ಅರ್ಜುನ ತೊಗಟೆ, ನೆಲ್ಲಿಕಾಯಿ, ಒತ್ತಡಕ್ಕೆ ಬ್ರಾಹ್ಮಿ (ಪಾರಂಪರಿಕ; ವೈದ್ಯರ ಔಷಧಿ ನಿಲ್ಲಿಸಬೇಡಿ)"],
  yoga:["Shavasana, Nadi Shodhana, Sheetali, easy walking. Avoid breath-holding and head-down poses.","ಶವಾಸನ, ನಾಡೀಶೋಧನ, ಶೀತಲಿ, ಸುಲಭ ನಡಿಗೆ. ಉಸಿರು ಹಿಡಿಯುವುದು ಮತ್ತು ತಲೆ ಕೆಳಗಿನ ಆಸನ ಬೇಡ."],
  flag:["Chest pain or pressure, breathlessness, fainting, sudden severe headache: seek emergency care at once.","ಎದೆ ನೋವು ಅಥವಾ ಒತ್ತಡ, ಉಸಿರಾಟದ ತೊಂದರೆ, ಮೂರ್ಛೆ, ಹಠಾತ್ ತೀವ್ರ ತಲೆನೋವು: ತಕ್ಷಣ ತುರ್ತು ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ."]},
 {id:"thy",n:["Thyroid and hormone care","ಥೈರಾಯ್ಡ್ ಮತ್ತು ಹಾರ್ಮೋನ್ ಕಾಳಜಿ"],pl:["Me","Ve","Mo"],hs:[2,3],
  do:["Regular meal times, fresh home food, enough sleep, sunlight, stress control.","ನಿಯಮಿತ ಊಟದ ಸಮಯ, ಮನೆ ಆಹಾರ, ಸಾಕಷ್ಟು ನಿದ್ರೆ, ಬಿಸಿಲು, ಒತ್ತಡ ನಿಯಂತ್ರಣ."],
  av:["Crash diets, processed food, irregular sleep, taking thyroid pills with tea or coffee.","ಕಠಿಣ ಡಯಟ್, ಸಂಸ್ಕರಿತ ಆಹಾರ, ಅನಿಯಮಿತ ನಿದ್ರೆ, ಥೈರಾಯ್ಡ್ ಮಾತ್ರೆಯನ್ನು ಚಹಾ ಕಾಫಿಯೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳುವುದು."],
  herb:["Ashwagandha, Kanchanar (traditional; ask your doctor first, especially for an overactive thyroid)","ಅಶ್ವಗಂಧ, ಕಾಂಚನಾರ (ಪಾರಂಪರಿಕ; ಮೊದಲು ವೈದ್ಯರನ್ನು ಕೇಳಿ, ವಿಶೇಷವಾಗಿ ಹೈಪರ್ ಥೈರಾಯ್ಡ್‌ಗೆ)"],
  yoga:["Ujjayi breathing, Matsyasana, Bhujangasana, Surya Namaskar.","ಉಜ್ಜಾಯಿ ಪ್ರಾಣಾಯಾಮ, ಮತ್ಸ್ಯಾಸನ, ಭುಜಂಗಾಸನ, ಸೂರ್ಯನಮಸ್ಕಾರ."],
  flag:["Neck swelling, racing heart, sudden weight change, extreme tiredness or cold intolerance.","ಕುತ್ತಿಗೆ ಊತ, ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚಳ, ಹಠಾತ್ ತೂಕ ಬದಲಾವಣೆ, ಅತಿಯಾದ ಆಯಾಸ."]},
 {id:"joint",n:["Joint and back care","ಕೀಲು ಮತ್ತು ಬೆನ್ನಿನ ಕಾಳಜಿ"],pl:["Sa","Ma","Su"],hs:[10,6,8],
  do:["Warm cooked food, ginger, turmeric, garlic, sesame; warm sesame-oil massage; gentle daily stretching.","ಬೆಚ್ಚಗಿನ ಬೇಯಿಸಿದ ಆಹಾರ, ಶುಂಠಿ, ಅರಿಶಿನ, ಬೆಳ್ಳುಳ್ಳಿ, ಎಳ್ಳು; ಬೆಚ್ಚಗಿನ ಎಳ್ಳೆಣ್ಣೆ ಮಸಾಜ್; ದಿನವೂ ಮೃದು ಸ್ಟ್ರೆಚಿಂಗ್."],
  av:["Cold and dry food, curd at night, fried food, sitting for hours, sudden heavy lifting.","ತಣ್ಣನೆಯ ಒಣ ಆಹಾರ, ರಾತ್ರಿ ಮೊಸರು, ಕರಿದ ತಿಂಡಿ, ಗಂಟೆಗಟ್ಟಲೆ ಕುಳಿತಿರುವುದು, ಹಠಾತ್ ಭಾರ ಎತ್ತುವುದು."],
  herb:["Dashamoola, Nirgundi, Shallaki, Guggulu, Ashwagandha (traditional)","ದಶಮೂಲ, ನಿರ್ಗುಂಡಿ, ಶಲ್ಲಕಿ, ಗುಗ್ಗುಳ, ಅಶ್ವಗಂಧ (ಪಾರಂಪರಿಕ)"],
  yoga:["Tadasana, Vajrasana, Bhujangasana, Pawanmuktasana; no jerky movements.","ತಾಡಾಸನ, ವಜ್ರಾಸನ, ಭುಜಂಗಾಸನ, ಪವನಮುಕ್ತಾಸನ; ಜರ್ಕ್ ಚಲನೆ ಬೇಡ."],
  flag:["Hot, red, swollen joint with fever, numbness, leg weakness, or pain after a fall.","ಜ್ವರದೊಂದಿಗೆ ಬಿಸಿ, ಕೆಂಪು, ಊದಿದ ಕೀಲು, ಜೋಮು, ಕಾಲಿನ ಬಲಹೀನತೆ, ಬಿದ್ದ ನಂತರದ ನೋವು."]},
 {id:"dig",n:["Digestion care","ಜೀರ್ಣಕ್ರಿಯೆ ಕಾಳಜಿ"],pl:["Mo","Su","Ma","Me"],hs:[4,6],
  do:["Small regular meals, cumin-coriander-fennel water, buttermilk at noon, cooked rice and moong, early dinner.","ಸಣ್ಣ ನಿಯಮಿತ ಊಟ, ಜೀರಿಗೆ ಕೊತ್ತಂಬರಿ ಸೋಂಪು ನೀರು, ಮಧ್ಯಾಹ್ನ ಮಜ್ಜಿಗೆ, ಅನ್ನ ಮತ್ತು ಹೆಸರುಕಾಳು, ಬೇಗ ರಾತ್ರಿ ಊಟ."],
  av:["Chilli, very sour food, tea or coffee on an empty stomach, late meals, lying down right after eating.","ಖಾರ, ಹೆಚ್ಚು ಹುಳಿ, ಖಾಲಿ ಹೊಟ್ಟೆಗೆ ಚಹಾ ಕಾಫಿ, ತಡ ಊಟ, ಊಟದ ತಕ್ಷಣ ಮಲಗುವುದು."],
  herb:["Triphala, Amla, Yashtimadhu (liquorice), Jeera (traditional)","ತ್ರಿಫಲ, ನೆಲ್ಲಿಕಾಯಿ, ಜೇಷ್ಠಮಧು, ಜೀರಿಗೆ (ಪಾರಂಪರಿಕ)"],
  yoga:["Vajrasana after meals, Pavanamuktasana, Sheetali.","ಊಟದ ನಂತರ ವಜ್ರಾಸನ, ಪವನಮುಕ್ತಾಸನ, ಶೀತಲಿ."],
  flag:["Blood in vomit or stool, black stool, severe pain, repeated vomiting, weight loss, trouble swallowing.","ವಾಂತಿ ಅಥವಾ ಮಲದಲ್ಲಿ ರಕ್ತ, ಕಪ್ಪು ಮಲ, ತೀವ್ರ ನೋವು, ಪದೇ ಪದೇ ವಾಂತಿ, ತೂಕ ಇಳಿಕೆ, ನುಂಗಲು ತೊಂದರೆ."]},
 {id:"mig",n:["Headache care","ತಲೆನೋವು ಕಾಳಜಿ"],pl:["Su","Ma","Mo","Sa"],hs:[1],
  do:["Regular meals and sleep, enough water, head oil massage (Brahmi oil), quiet dark room when it starts.","ನಿಯಮಿತ ಊಟ ಮತ್ತು ನಿದ್ರೆ, ಸಾಕಷ್ಟು ನೀರು, ತಲೆಗೆ ಬ್ರಾಹ್ಮಿ ಎಣ್ಣೆ ಮಸಾಜ್, ಶುರುವಾದಾಗ ಶಾಂತ ಕತ್ತಲೆ ಕೋಣೆ."],
  av:["Skipping meals, strong sun, late nights, too much caffeine, long screen time.","ಊಟ ತಪ್ಪಿಸುವುದು, ತೀವ್ರ ಬಿಸಿಲು, ತಡರಾತ್ರಿ ಎಚ್ಚರ, ಹೆಚ್ಚು ಕಾಫಿ, ಹೆಚ್ಚು ಸ್ಕ್ರೀನ್ ಸಮಯ."],
  herb:["Brahmi, Shankhapushpi, Jatamansi (traditional)","ಬ್ರಾಹ್ಮಿ, ಶಂಖಪುಷ್ಪಿ, ಜಟಾಮಾಂಸಿ (ಪಾರಂಪರಿಕ)"],
  yoga:["Nadi Shodhana, Sheetali, Balasana, Shavasana.","ನಾಡೀಶೋಧನ, ಶೀತಲಿ, ಬಾಲಾಸನ, ಶವಾಸನ."],
  flag:["Sudden worst headache, with vomiting, vision change, weakness or confusion, or after a head injury.","ಹಠಾತ್ ತೀವ್ರ ತಲೆನೋವು, ವಾಂತಿ, ದೃಷ್ಟಿ ಬದಲಾವಣೆ, ಬಲಹೀನತೆ ಅಥವಾ ಗೊಂದಲ; ತಲೆಗೆ ಏಟಾದ ನಂತರ."]},
 {id:"mind",n:["Stress and sleep care","ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ ಕಾಳಜಿ"],pl:["Mo","Me","Sa","Ra"],hs:[4,12],
  do:["Fixed bedtime, warm milk at night, evening walk, 10 minutes of quiet breathing or prayer, talk to someone you trust.","ನಿಶ್ಚಿತ ಮಲಗುವ ಸಮಯ, ರಾತ್ರಿ ಬೆಚ್ಚಗಿನ ಹಾಲು, ಸಂಜೆ ನಡಿಗೆ, 10 ನಿಮಿಷ ಶಾಂತ ಉಸಿರಾಟ ಅಥವಾ ಪ್ರಾರ್ಥನೆ, ನಂಬಿದವರೊಂದಿಗೆ ಮಾತನಾಡಿ."],
  av:["Caffeine after noon, phone in bed, heavy night meals, doom-scrolling, isolation.","ಮಧ್ಯಾಹ್ನದ ನಂತರ ಕಾಫಿ, ಮಲಗುವಾಗ ಫೋನ್, ರಾತ್ರಿ ಭಾರೀ ಊಟ, ಅತಿಯಾದ ಸುದ್ದಿ ಓದು, ಏಕಾಂತ."],
  herb:["Ashwagandha, Brahmi, Jatamansi, Tagara (traditional)","ಅಶ್ವಗಂಧ, ಬ್ರಾಹ್ಮಿ, ಜಟಾಮಾಂಸಿ, ತಗರ (ಪಾರಂಪರಿಕ)"],
  yoga:["Bhramari, Nadi Shodhana, Yoga Nidra, meditation.","ಭ್ರಾಮರಿ, ನಾಡೀಶೋಧನ, ಯೋಗ ನಿದ್ರೆ, ಧ್ಯಾನ."],
  flag:["Low mood or panic that lasts more than two weeks, cannot function, or any thought of harming yourself: talk to a doctor or counsellor now, or call a local crisis helpline.","ಎರಡು ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಾಲದ ಖಿನ್ನತೆ ಅಥವಾ ಭಯ, ದೈನಂದಿನ ಕೆಲಸ ಸಾಧ್ಯವಿಲ್ಲ, ಅಥವಾ ತನ್ನನ್ನು ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಯೋಚನೆ: ಈಗಲೇ ವೈದ್ಯರು ಅಥವಾ ಸಲಹೆಗಾರರೊಂದಿಗೆ ಮಾತನಾಡಿ, ಅಥವಾ ಸ್ಥಳೀಯ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ."]},
 {id:"resp",n:["Breathing and seasonal-cold care","ಉಸಿರಾಟ ಮತ್ತು ಶೀತ ಕಾಳಜಿ"],pl:["Mo","Me","Sa","Ra"],hs:[3,4],
  do:["Warm fluids, ginger-tulsi tea, turmeric milk, steam inhalation, keep the home dust-free.","ಬೆಚ್ಚಗಿನ ಪಾನೀಯ, ಶುಂಠಿ ತುಳಸಿ ಚಹಾ, ಅರಿಶಿನ ಹಾಲು, ಹಬೆ, ಮನೆ ಧೂಳು ಮುಕ್ತ."],
  av:["Cold drinks, ice cream, curd at night, smoke, dust, sudden temperature change.","ತಣ್ಣನೆಯ ಪಾನೀಯ, ಐಸ್ ಕ್ರೀಂ, ರಾತ್ರಿ ಮೊಸರು, ಹೊಗೆ, ಧೂಳು, ಹಠಾತ್ ಉಷ್ಣಾಂಶ ಬದಲಾವಣೆ."],
  herb:["Tulsi, Vasaka, Pippali, Sitopaladi (traditional)","ತುಳಸಿ, ಆಡುಸೋಗೆ, ಹಿಪ್ಪಲಿ, ಸಿತೋಪಲಾದಿ (ಪಾರಂಪರಿಕ)"],
  yoga:["Anulom Vilom, Bhujangasana, Ardha Matsyendrasana; Kapalabhati only if your doctor agrees.","ಅನುಲೋಮ ವಿಲೋಮ, ಭುಜಂಗಾಸನ, ಅರ್ಧಮತ್ಸ್ಯೇಂದ್ರಾಸನ; ಕಪಾಲಭಾತಿ ವೈದ್ಯರು ಒಪ್ಪಿದರೆ ಮಾತ್ರ."],
  flag:["Breathlessness at rest, wheeze, blue lips, chest pain, high fever, or cough for more than 3 weeks.","ವಿಶ್ರಾಂತಿಯಲ್ಲೂ ಉಸಿರಾಟದ ತೊಂದರೆ, ಸೀಟಿ ಶಬ್ದ, ನೀಲಿ ತುಟಿ, ಎದೆ ನೋವು, ತೀವ್ರ ಜ್ವರ, ಅಥವಾ 3 ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೆಮ್ಮು."]},
 {id:"skin",n:["Skin care","ಚರ್ಮದ ಕಾಳಜಿ"],pl:["Me","Ra","Ve","Su"],hs:[7,6],
  do:["Fresh simple food, plenty of water, neem leaves in the routine, cotton clothes, keep skin clean and dry.","ತಾಜಾ ಸರಳ ಆಹಾರ, ಸಾಕಷ್ಟು ನೀರು, ದಿನಚರಿಯಲ್ಲಿ ಬೇವಿನ ಎಲೆ, ಹತ್ತಿ ಬಟ್ಟೆ, ಚರ್ಮ ಸ್ವಚ್ಛ ಮತ್ತು ಒಣ."],
  av:["Incompatible combinations (fish with milk), packaged food, excess sour or spicy food, known allergens.","ವಿರುದ್ಧ ಆಹಾರ ಸಂಯೋಜನೆ (ಮೀನು ಮತ್ತು ಹಾಲು), ಪ್ಯಾಕೇಜ್ ಆಹಾರ, ಹೆಚ್ಚು ಹುಳಿ ಖಾರ, ತಿಳಿದಿರುವ ಅಲರ್ಜಿ ಕಾರಕಗಳು."],
  herb:["Neem, Manjistha, Haridra, Khadira (traditional)","ಬೇವು, ಮಂಜಿಷ್ಠ, ಹರಿದ್ರಾ, ಖದಿರ (ಪಾರಂಪರಿಕ)"],
  yoga:["Sheetali, Shitkari, Chandra Bhedana, Shavasana.","ಶೀತಲಿ, ಶೀತ್ಕಾರಿ, ಚಂದ್ರಭೇದನ, ಶವಾಸನ."],
  flag:["Spreading rash, swelling of lips or face, breathing trouble, fever or pus.","ಹರಡುತ್ತಿರುವ ದದ್ದು, ತುಟಿ ಅಥವಾ ಮುಖದ ಊತ, ಉಸಿರಾಟದ ತೊಂದರೆ, ಜ್ವರ ಅಥವಾ ಕೀವು."]},
 {id:"wt",n:["Weight and cholesterol care","ತೂಕ ಮತ್ತು ಕೊಲೆಸ್ಟ್ರಾಲ್ ಕಾಳಜಿ"],pl:["Ju","Sa","Mo","Ve"],hs:[2,6],
  do:["Millets, vegetables, pulses, warm water, a 30–45 minute daily walk, dinner before sunset or 3 hours before sleep.","ಸಿರಿಧಾನ್ಯ, ತರಕಾರಿ, ಬೇಳೆಕಾಳು, ಬೆಚ್ಚಗಿನ ನೀರು, ದಿನವೂ 30–45 ನಿಮಿಷ ನಡಿಗೆ, ಸೂರ್ಯಾಸ್ತದ ಮೊದಲು ಅಥವಾ ಮಲಗುವ 3 ಗಂಟೆ ಮೊದಲು ಊಟ."],
  av:["Sweets, fried snacks, late dinner, day sleep, sweet drinks, sitting for long hours.","ಸಿಹಿ, ಕರಿದ ತಿಂಡಿ, ತಡ ರಾತ್ರಿ ಊಟ, ಹಗಲು ನಿದ್ರೆ, ಸಿಹಿ ಪಾನೀಯ, ಗಂಟೆಗಟ್ಟಲೆ ಕುಳಿತಿರುವುದು."],
  herb:["Triphala, Guggulu, Punarnava, Vidanga (traditional)","ತ್ರಿಫಲ, ಗುಗ್ಗುಳ, ಪುನರ್ನವ, ವಾಯುವಿಡಂಗ (ಪಾರಂಪರಿಕ)"],
  yoga:["Surya Namaskar, brisk walking, Trikonasana, Naukasana.","ಸೂರ್ಯನಮಸ್ಕಾರ, ವೇಗದ ನಡಿಗೆ, ತ್ರಿಕೋಣಾಸನ, ನೌಕಾಸನ."],
  flag:["Swelling with breathlessness, sudden big weight change, chest tightness.","ಉಸಿರಾಟದ ತೊಂದರೆಯೊಂದಿಗೆ ಊತ, ಹಠಾತ್ ದೊಡ್ಡ ತೂಕ ಬದಲಾವಣೆ, ಎದೆ ಬಿಗಿತ."]},
 {id:"eye",n:["Eye care","ಕಣ್ಣಿನ ಕಾಳಜಿ"],pl:["Su","Mo","Ve"],hs:[2,12],
  do:["Carrots, leafy greens, amla, ghee, enough water, the 20-20-20 rule for screens, palming.","ಕ್ಯಾರೆಟ್, ಸೊಪ್ಪು, ನೆಲ್ಲಿಕಾಯಿ, ತುಪ್ಪ, ಸಾಕಷ್ಟು ನೀರು, ಸ್ಕ್ರೀನ್‌ಗೆ 20-20-20 ನಿಯಮ, ಅಂಗೈ ಕಣ್ಣಿಗೆ ಇಡುವುದು."],
  av:["Long screen time in the dark, rubbing eyes, smoke, very spicy food, late nights.","ಕತ್ತಲಲ್ಲಿ ಹೆಚ್ಚು ಸ್ಕ್ರೀನ್, ಕಣ್ಣು ಉಜ್ಜುವುದು, ಹೊಗೆ, ಹೆಚ್ಚು ಖಾರ, ತಡರಾತ್ರಿ ಎಚ್ಚರ."],
  herb:["Triphala water for eye wash (cooled, strained), Amla, Saptamrita (traditional)","ಕಣ್ಣು ತೊಳೆಯಲು ತ್ರಿಫಲ ನೀರು (ತಣ್ಣಗಾದ, ಸೋಸಿದ), ನೆಲ್ಲಿಕಾಯಿ (ಪಾರಂಪರಿಕ)"],
  yoga:["Palming, gentle Trataka, slow blinking, Sarvangasana if suitable.","ಅಂಗೈ ಕಣ್ಣಿಗೆ ಇಡುವುದು, ಮೃದು ತ್ರಾಟಕ, ನಿಧಾನ ಕಣ್ಣು ಮಿಟುಕಿಸುವುದು."],
  flag:["Sudden loss of vision, flashes or floaters, severe eye pain, redness with pain.","ಹಠಾತ್ ದೃಷ್ಟಿ ನಷ್ಟ, ಬೆಳಕಿನ ಹೊಳಪು, ತೀವ್ರ ಕಣ್ಣು ನೋವು, ನೋವಿನೊಂದಿಗೆ ಕೆಂಪು."]},
 {id:"kid",n:["Kidney and urinary care","ಮೂತ್ರಪಿಂಡ ಮತ್ತು ಮೂತ್ರದ ಕಾಳಜಿ"],pl:["Ve","Sa","Mo"],hs:[7,8],
  do:["Plenty of water, coconut water, barley water, ash gourd, do not hold urine.","ಸಾಕಷ್ಟು ನೀರು, ಎಳನೀರು, ಬಾರ್ಲಿ ನೀರು, ಬೂದುಗುಂಬಳ, ಮೂತ್ರ ತಡೆಹಿಡಿಯಬೇಡಿ."],
  av:["Too much salt, painkillers without advice, dehydration, excess meat and protein powders.","ಹೆಚ್ಚು ಉಪ್ಪು, ಸಲಹೆ ಇಲ್ಲದೆ ನೋವು ಮಾತ್ರೆ, ನಿರ್ಜಲೀಕರಣ, ಹೆಚ್ಚು ಮಾಂಸ ಮತ್ತು ಪ್ರೋಟೀನ್ ಪುಡಿ."],
  herb:["Gokshura, Punarnava, Varuna (traditional)","ಗೋಕ್ಷುರ, ಪುನರ್ನವ, ವರುಣ (ಪಾರಂಪರಿಕ)"],
  yoga:["Pawanmuktasana, Bhujangasana, Vajrasana, Baddha Konasana.","ಪವನಮುಕ್ತಾಸನ, ಭುಜಂಗಾಸನ, ವಜ್ರಾಸನ, ಬದ್ಧಕೋನಾಸನ."],
  flag:["Blood in urine, flank pain, burning with fever, swelling of face or feet.","ಮೂತ್ರದಲ್ಲಿ ರಕ್ತ, ಪಕ್ಕೆ ನೋವು, ಜ್ವರದೊಂದಿಗೆ ಉರಿ, ಮುಖ ಅಥವಾ ಪಾದದ ಊತ."]},
 {id:"wom",n:["Women's cycle care","ಮಹಿಳೆಯರ ಋತುಚಕ್ರ ಕಾಳಜಿ"],pl:["Ve","Mo","Ma","Ju"],hs:[5,7,8],
  do:["Iron-rich greens, sesame, dates, regular sleep, gentle exercise, warm food during periods.","ಕಬ್ಬಿಣಾಂಶ ಇರುವ ಸೊಪ್ಪು, ಎಳ್ಳು, ಖರ್ಜೂರ, ನಿಯಮಿತ ನಿದ್ರೆ, ಮೃದು ವ್ಯಾಯಾಮ, ಋತುಕಾಲದಲ್ಲಿ ಬೆಚ್ಚಗಿನ ಆಹಾರ."],
  av:["Crash diets, cold food during periods, high stress, late nights.","ಕಠಿಣ ಡಯಟ್, ಋತುಕಾಲದಲ್ಲಿ ತಣ್ಣನೆಯ ಆಹಾರ, ಹೆಚ್ಚು ಒತ್ತಡ, ತಡರಾತ್ರಿ ಎಚ್ಚರ."],
  herb:["Shatavari, Ashoka, Lodhra (traditional; consult a doctor, mainly if pregnant or trying to conceive)","ಶತಾವರಿ, ಅಶೋಕ, ಲೋಧ್ರ (ಪಾರಂಪರಿಕ; ಗರ್ಭಿಣಿ ಅಥವಾ ಗರ್ಭ ಧರಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ)"],
  yoga:["Baddha Konasana, Supta Baddha Konasana, Nadi Shodhana.","ಬದ್ಧಕೋನಾಸನ, ಸುಪ್ತ ಬದ್ಧಕೋನಾಸನ, ನಾಡೀಶೋಧನ."],
  flag:["Very heavy bleeding, severe pain, missed periods with pain, any bleeding in pregnancy.","ಅತಿಯಾದ ರಕ್ತಸ್ರಾವ, ತೀವ್ರ ನೋವು, ನೋವಿನೊಂದಿಗೆ ಋತುಚಕ್ರ ತಪ್ಪುವುದು, ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಯಾವುದೇ ರಕ್ತಸ್ರಾವ."]},
 {id:"imm",n:["Immunity and energy care","ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ಮತ್ತು ಚೈತನ್ಯ ಕಾಳಜಿ"],pl:["Su","Mo","Ke","Ma"],hs:[1,6],
  do:["Fresh sattvic food, turmeric, tulsi, amla, enough sleep, morning sunlight, light exercise.","ತಾಜಾ ಸಾತ್ವಿಕ ಆಹಾರ, ಅರಿಶಿನ, ತುಳಸಿ, ನೆಲ್ಲಿಕಾಯಿ, ಸಾಕಷ್ಟು ನಿದ್ರೆ, ಬೆಳಗಿನ ಬಿಸಿಲು, ಹಗುರ ವ್ಯಾಯಾಮ."],
  av:["Stale or packaged food, skipping sleep, over-work, too many fasts.","ಹಳಸಿದ ಅಥವಾ ಪ್ಯಾಕೇಜ್ ಆಹಾರ, ನಿದ್ರೆ ತಪ್ಪಿಸುವುದು, ಅತಿಯಾದ ದುಡಿಮೆ, ಹೆಚ್ಚು ಉಪವಾಸ."],
  herb:["Guduchi, Amla, Tulsi, Ashwagandha (traditional)","ಗುಡೂಚಿ, ನೆಲ್ಲಿಕಾಯಿ, ತುಳಸಿ, ಅಶ್ವಗಂಧ (ಪಾರಂಪರಿಕ)"],
  yoga:["Surya Namaskar, Nadi Shodhana, Shavasana.","ಸೂರ್ಯನಮಸ್ಕಾರ, ನಾಡೀಶೋಧನ, ಶವಾಸನ."],
  flag:["Fever for more than 3 days, night sweats, unexplained weight loss, repeated infections.","3 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಜ್ವರ, ರಾತ್ರಿ ಬೆವರು, ಕಾರಣವಿಲ್ಲದ ತೂಕ ಇಳಿಕೆ, ಪದೇ ಪದೇ ಸೋಂಕು."]}
];

/* how strongly the chart points at a condition */
function hfCondScore(c,cd,watch){
  var sc=0,why=[],i;
  cd.pl.forEach(function(p){
    if(watch[p]){sc+=2;why.push(gn(p)+": "+watch[p][0])}
    else{var h=prHouse(c,p);if([6,8,12].indexOf(h)>-1){sc+=1;why.push(gn(p)+K(" in house "," "+h+"ನೇ ಭಾವದಲ್ಲಿ")+(lang==="kn"?"":h))}}
  });
  cd.hs.forEach(function(h){
    var lord=hfLordOf(c,h),lh=prHouse(c,lord);
    if([6,8,12].indexOf(lh)>-1){sc+=1;why.push(K("Lord of house "+h+" ("+gn(lord)+") in house "+lh,h+"ನೇ ಭಾವಾಧಿಪತಿ ("+gn(lord)+") "+lh+"ನೇ ಭಾವದಲ್ಲಿ"))}
    hfOccupants(c,h).forEach(function(p){if(HF_MAL[p]&&!(h===6)){sc+=1;why.push(gn(p)+K(" in house "," ")+(lang==="kn"?h+"ನೇ ಭಾವದಲ್ಲಿ":h))}});
  });
  return {s:sc,why:why};
}
function hfTendCard(c,watch){
  var arr=HF_CONDS.map(function(cd){var r=hfCondScore(c,cd,watch);return {cd:cd,s:r.s,why:r.why}}).sort(function(a,b){return b.s-a.s});
  var top=arr.filter(function(x){return x.s>=2}).slice(0,4),h='<div class="card"><h2>'+K("Areas for routine care","ನಿಯಮಿತ ಕಾಳಜಿಯ ಕ್ಷೇತ್ರಗಳು")+'</h2><p class="muted" style="margin-top:0">'+K("Areas where a regular routine and a check-up are most useful. This is not a prediction of illness; if you have a concern, consult a doctor.","ನಿಯಮಿತ ದಿನಚರಿ ಮತ್ತು ತಪಾಸಣೆ ಹೆಚ್ಚು ಉಪಯುಕ್ತವಾದ ಕ್ಷೇತ್ರಗಳು. ಇದು ರೋಗದ ಭವಿಷ್ಯ ಅಲ್ಲ; ಚಿಂತೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.")+'</p>';
  if(!top.length)return h+'<p>'+K("No special area stands out. Keep up good routines and a yearly check-up.","ಯಾವ ವಿಶೇಷ ಕ್ಷೇತ್ರವೂ ಎದ್ದು ಕಾಣುತ್ತಿಲ್ಲ. ಒಳ್ಳೆಯ ದಿನಚರಿ ಮತ್ತು ವರ್ಷಕ್ಕೊಮ್ಮೆ ತಪಾಸಣೆ ಮುಂದುವರಿಸಿ.")+'</p></div>';
  h+='<div class="hfGrid">';
  top.forEach(function(x){h+=hfBox("info",hfS(x.cd.n),hfList(x.why.slice(0,3))+'<p class="muted"><a href="#" data-cond="'+x.cd.id+'" class="hfOpen">'+K("Open remedies and care","ಪರಿಹಾರ ಮತ್ತು ಆರೈಕೆ ನೋಡಿ")+' ›</a></p>')});
  return h+'</div></div>';
}
function hfCondHtml(id){
  var L=HF.last;if(!L)return "";
  var cd=null;HF_CONDS.forEach(function(x){if(x.id===id)cd=x});
  if(!cd)return '<p class="muted">'+K("Choose a condition above to see precautions, diet, remedies and warning signs.","ಮೇಲೆ ಒಂದು ತೊಂದರೆ ಆರಿಸಿದರೆ ಮುನ್ನೆಚ್ಚರಿಕೆ, ಆಹಾರ, ಪರಿಹಾರ ಮತ್ತು ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳು ಕಾಣುತ್ತವೆ.")+'</p>';
  var r=hfCondScore(L.c,cd,L.watch),lvl=["info",K("Planets and houses linked to this area","ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಗ್ರಹ ಮತ್ತು ಭಾವಗಳು")];
  var pk=null;cd.pl.forEach(function(p){if(!pk&&L.watch[p])pk=p});if(!pk)pk=cd.pl[0];
  var dd=HF_DOSHA[L.dom];
  var h='<div class="hfGrid">'+
    hfBox(lvl[0],lvl[1],(r.why.length?hfList(r.why.slice(0,4)):'<p class="muted">'+K("No special point to note for the planets and houses linked to this.","ಇದಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಗ್ರಹ ಮತ್ತು ಭಾವಗಳಲ್ಲಿ ಗಮನಿಸಬೇಕಾದ ವಿಶೇಷ ಅಂಶ ಇಲ್ಲ.")+'</p>')+'<p class="muted">'+K("Planets linked: ","ಸಂಬಂಧಿತ ಗ್ರಹಗಳು: ")+hfNames(cd.pl)+'</p>')+
    hfBox("good",K("Eat and do","ಆಹಾರ ಮತ್ತು ಅಭ್ಯಾಸ"),'<p>'+hfS(cd.do)+'</p>')+
    hfBox("bad",K("Avoid","ಬೇಡ"),'<p>'+hfS(cd.av)+'</p>')+
    hfBox("info",K("Āyurvedic herbs","ಆಯುರ್ವೇದ ಗಿಡಮೂಲಿಕೆ"),'<p>'+hfS(cd.herb)+'</p><p class="muted">'+K("Use only after asking a vaidya or doctor, especially with other medicines, pregnancy, or kidney or liver problems.","ವೈದ್ಯರನ್ನು ಕೇಳಿದ ನಂತರ ಮಾತ್ರ ಬಳಸಿ, ವಿಶೇಷವಾಗಿ ಬೇರೆ ಔಷಧಿ, ಗರ್ಭಾವಸ್ಥೆ, ಮೂತ್ರಪಿಂಡ ಅಥವಾ ಯಕೃತ್ತಿನ ತೊಂದರೆ ಇದ್ದರೆ.")+'</p>')+
    hfBox("info",K("Yoga and breathing","ಯೋಗ ಮತ್ತು ಪ್ರಾಣಾಯಾಮ"),'<p>'+hfS(cd.yoga)+'</p>')+
    hfBox("info",K("Planet remedy","ಗ್ರಹ ಪರಿಹಾರ"),'<p>'+gn(pk)+' · '+hfS(HF_PL[pk].day)+'</p><p>'+HF_PL[pk].m+'</p><p class="muted">'+K("Chant 11 times on "+HF_PL[pk].day[0]+" morning, and also the Dhanvantari mantra below.","ಬೆಳಿಗ್ಗೆ "+HF_PL[pk].day[1]+" 11 ಬಾರಿ ಜಪಿಸಿ, ಜೊತೆಗೆ ಕೆಳಗಿನ ಧನ್ವಂತರಿ ಮಂತ್ರ.")+'</p>')+
    (dd?hfBox("info",K("Your constitution","ನಿಮ್ಮ ಪ್ರಕೃತಿ"),'<p><b>'+hfS(dd.n)+'</b>: '+hfS(dd.tip)+'</p>'):'')+
    hfBox("bad",K("Consult a doctor if you notice","ಈ ಲಕ್ಷಣಗಳು ಕಂಡರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ"),'<p>'+hfS(cd.flag)+'</p>')+
    '</div>';
  return h;
}
function hfFinderCard(){
  var o='<option value="">'+K("— choose a condition —","— ತೊಂದರೆ ಆರಿಸಿ —")+'</option>';
  HF_CONDS.forEach(function(cd){o+='<option value="'+cd.id+'"'+(HF.cond===cd.id?' selected':'')+'>'+esc(hfS(cd.n))+'</option>'});
  return '<div class="card" id="hfFinder"><h2>'+K("Condition guide: precautions and remedies","ತೊಂದರೆ ಮಾರ್ಗದರ್ಶಿ: ಮುನ್ನೆಚ್ಚರಿಕೆ ಮತ್ತು ಪರಿಹಾರ")+'</h2>'+
   '<p class="muted" style="margin-top:0">'+K("If you have, or worry about, a health condition, pick it here. You get how your chart relates to it, diet, Āyurvedic herbs, yoga, a planet remedy and the warning signs.","ನಿಮಗೆ ಯಾವುದೇ ಆರೋಗ್ಯ ತೊಂದರೆ ಇದ್ದರೆ ಅಥವಾ ಚಿಂತೆ ಇದ್ದರೆ ಇಲ್ಲಿ ಆರಿಸಿ. ನಿಮ್ಮ ಜಾತಕದ ಸಂಬಂಧ, ಆಹಾರ, ಆಯುರ್ವೇದ ಗಿಡಮೂಲಿಕೆ, ಯೋಗ, ಗ್ರಹ ಪರಿಹಾರ ಮತ್ತು ಎಚ್ಚರಿಕೆ ಲಕ್ಷಣಗಳು ಸಿಗುತ್ತವೆ.")+'</p>'+
   '<select id="hfCond" aria-label="'+K("Condition","ತೊಂದರೆ")+'">'+o+'</select><div id="hfCondOut" style="margin-top:12px">'+hfCondHtml(HF.cond||"")+'</div></div>';
}

/* daily routine by dominant dosha */
function hfRoutineCard(dom){
  var R={
   V:[["Wake around sunrise, warm water, a little oil massage before bath.","ಸೂರ್ಯೋದಯದ ಸುಮಾರಿಗೆ ಏಳಿ, ಬೆಚ್ಚಗಿನ ನೀರು, ಸ್ನಾನದ ಮೊದಲು ಸ್ವಲ್ಪ ಎಣ್ಣೆ ಮಸಾಜ್."],["Gentle yoga and slow breathing, no fasting.","ಮೃದು ಯೋಗ, ನಿಧಾನ ಪ್ರಾಣಾಯಾಮ, ಉಪವಾಸ ಬೇಡ."],["Three warm meals at fixed times; main meal at noon.","ನಿಶ್ಚಿತ ಸಮಯಕ್ಕೆ ಮೂರು ಬಿಸಿ ಊಟ; ಮುಖ್ಯ ಊಟ ಮಧ್ಯಾಹ್ನ."],["Evening: a calm walk, warm milk, in bed by 10.","ಸಂಜೆ: ಶಾಂತ ನಡಿಗೆ, ಬೆಚ್ಚಗಿನ ಹಾಲು, 10ರ ಒಳಗೆ ಮಲಗಿ."]],
   P:[["Wake before sunrise, cool water, coconut oil massage.","ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲು ಏಳಿ, ತಣ್ಣೀರು, ತೆಂಗಿನೆಣ್ಣೆ ಮಸಾಜ್."],["Exercise in the morning, never in midday heat; Sheetali breathing.","ವ್ಯಾಯಾಮ ಬೆಳಿಗ್ಗೆ, ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಲ್ಲಿ ಬೇಡ; ಶೀತಲಿ ಪ್ರಾಣಾಯಾಮ."],["Do not skip lunch; cooling foods like cucumber, coconut, gourds.","ಮಧ್ಯಾಹ್ನದ ಊಟ ತಪ್ಪಿಸಬೇಡಿ; ಸೌತೆಕಾಯಿ, ತೆಂಗಿನಕಾಯಿ, ಸೋರೆಕಾಯಿ ತಂಪು ಆಹಾರ."],["Evening: moonlight walk, no heated arguments, in bed by 10:30.","ಸಂಜೆ: ಚಂದ್ರನ ಬೆಳಕಿನಲ್ಲಿ ನಡಿಗೆ, ಬಿಸಿ ವಾದ ಬೇಡ, 10:30ರ ಒಳಗೆ ಮಲಗಿ."]],
   K:[["Wake before sunrise, warm water with a little honey or ginger.","ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲು ಏಳಿ, ಸ್ವಲ್ಪ ಜೇನು ಅಥವಾ ಶುಂಠಿಯೊಂದಿಗೆ ಬೆಚ್ಚಗಿನ ನೀರು."],["Vigorous exercise or Surya Namaskar every morning.","ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಚುರುಕಾದ ವ್ಯಾಯಾಮ ಅಥವಾ ಸೂರ್ಯನಮಸ್ಕಾರ."],["Light, warm, lightly spiced lunch; skip heavy breakfast and sweets.","ಹಗುರ, ಬಿಸಿ, ಸ್ವಲ್ಪ ಮಸಾಲೆಯ ಮಧ್ಯಾಹ್ನ ಊಟ; ಭಾರೀ ಬೆಳಗಿನ ತಿಂಡಿ, ಸಿಹಿ ಬೇಡ."],["Evening: light dinner before 7:30, no day sleep.","ಸಂಜೆ: 7:30ರ ಮೊದಲು ಹಗುರ ಊಟ, ಹಗಲು ನಿದ್ರೆ ಬೇಡ."]]
  }[dom]||[];
  return '<div class="card"><h2>'+K("Your daily routine (Dinacharya)","ನಿಮ್ಮ ದಿನಚರಿ")+'</h2><p class="muted" style="margin-top:0">'+K("Shaped for a ","ಇದು ")+hfS(HF_DOSHA[dom].n)+K(" leaning.","ಪ್ರವೃತ್ತಿಗೆ ಹೊಂದಿಸಿದ್ದು.")+'</p>'+hfList(R.map(function(x){return hfS(x)}))+'</div>';
}
/* season care (Ritucharya), by calendar date in India */
function hfSeasonCard(){
  var d=new Date(),m=d.getMonth()+1,dd=d.getDate(),k=m*100+dd,s;
  if(k>=215&&k<415)s=0;else if(k>=415&&k<615)s=1;else if(k>=615&&k<815)s=2;else if(k>=815&&k<1015)s=3;else if(k>=1015&&k<1215)s=4;else s=5;
  var S=[["Vasanta (spring)","ವಸಂತ ಋತು","Kapha melts: eat light, bitter and pungent foods, exercise well, avoid heavy sweets and curd.","ಕಫ ಕರಗುವ ಕಾಲ: ಹಗುರ, ಕಹಿ, ಖಾರ ಆಹಾರ, ಚೆನ್ನಾಗಿ ವ್ಯಾಯಾಮ, ಭಾರೀ ಸಿಹಿ ಮತ್ತು ಮೊಸರು ಬೇಡ."],
   ["Grīṣma (summer)","ಗ್ರೀಷ್ಮ ಋತು","Pitta and dehydration: cooling drinks, buttermilk, fruit, light food, avoid the midday sun and very spicy food.","ಪಿತ್ತ ಮತ್ತು ನಿರ್ಜಲೀಕರಣ: ತಂಪು ಪಾನೀಯ, ಮಜ್ಜಿಗೆ, ಹಣ್ಣು, ಹಗುರ ಆಹಾರ, ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲು ಮತ್ತು ಹೆಚ್ಚು ಖಾರ ಬೇಡ."],
   ["Varṣā (monsoon)","ವರ್ಷಾ ಋತು","Digestion is weak and Vata rises: warm fresh food, ginger, boiled water, avoid raw salads, street food and sleeping in damp clothes.","ಜೀರ್ಣಶಕ್ತಿ ಕಡಿಮೆ, ವಾತ ಹೆಚ್ಚು: ಬೆಚ್ಚಗಿನ ತಾಜಾ ಆಹಾರ, ಶುಂಠಿ, ಕುದಿಸಿದ ನೀರು, ಹಸಿ ಸಲಾಡ್, ರಸ್ತೆ ಆಹಾರ, ಒದ್ದೆ ಬಟ್ಟೆ ಬೇಡ."],
   ["Śarad (autumn)","ಶರದ್ ಋತು","Pitta peaks: sweet, bitter and astringent foods, ghee, rice and moong, avoid sour, fried food and heat.","ಪಿತ್ತ ಹೆಚ್ಚು: ಸಿಹಿ, ಕಹಿ, �double ಒಗರು ಆಹಾರ, ತುಪ್ಪ, ಅನ್ನ ಹೆಸರುಕಾಳು; ಹುಳಿ, ಕರಿದ ತಿಂಡಿ, ಶಾಖ ಬೇಡ."],
   ["Hemanta (early winter)","ಹೇಮಂತ ಋತು","Strong digestion: nourishing food, ghee, sesame, jaggery, oil massage, regular exercise.","ಜೀರ್ಣಶಕ್ತಿ ಬಲ: ಪೌಷ್ಟಿಕ ಆಹಾರ, ತುಪ್ಪ, ಎಳ್ಳು, ಬೆಲ್ಲ, ಎಣ್ಣೆ ಮಸಾಜ್, ನಿಯಮಿತ ವ್ಯಾಯಾಮ."],
   ["Śiśira (late winter)","ಶಿಶಿರ ಋತು","Cold and dry: warm, oily, sweet and sour foods, sesame, soups; keep joints and chest warm, avoid cold drinks.","ಚಳಿ ಮತ್ತು ಒಣತನ: ಬೆಚ್ಚಗಿನ, ಸ್ನಿಗ್ಧ, ಸಿಹಿ, ಹುಳಿ ಆಹಾರ, ಎಳ್ಳು, ಸೂಪ್; ಕೀಲು ಮತ್ತು ಎದೆ ಬೆಚ್ಚಗಿಡಿ, ತಣ್ಣನೆಯ ಪಾನೀಯ ಬೇಡ."]][s];
  S[3]=S[3];
  return '<div class="card"><h2>'+K("This season: ","ಈ ಋತು: ")+hfS([S[0],S[1]])+'</h2><p>'+hfS([S[2],S[3]])+'</p></div>';
}

/* upcoming money periods */
function hfMoneyPeriods(c){
  var now=Date.now()/86400000+2440587.5,list=[],i,j;
  for(i=0;i<c.dasha.length&&list.length<5;i++){
    var m=c.dasha[i];if(m.end<now)continue;
    antarList(m).forEach(function(a){if(a.end>now&&list.length<5)list.push({md:HF_DASHA_KEYS[m.idx],ad:HF_DASHA_KEYS[a.idx],s:Math.max(a.start,now),e:a.end})});
  }
  function val(p){var o=[2,5,9,10,11].filter(function(x){return hfLordOf(c,x)===p}).length,b=[6,8,12].filter(function(x){return hfLordOf(c,x)===p}).length,h=prHouse(c,p);return o*2-b*2+([1,2,4,5,7,9,10,11].indexOf(h)>-1?1:-1)+(PR_BEN[p]?1:0)}
  var tz=c.inp.tz||0,rows=list.map(function(x){
    var v=val(x.md)+val(x.ad),cls=v>=4?"good":(v>=1?"warn":"bad"),tx=v>=4?K("Supportive: good for income, saving and growth.","ಅನುಕೂಲ: ಆದಾಯ, ಉಳಿತಾಯ, ಬೆಳವಣಿಗೆಗೆ ಒಳ್ಳೆಯದು."):(v>=1?K("Mixed: steady effort; avoid big risks.","ಮಿಶ್ರ: ಸ್ಥಿರ ಪ್ರಯತ್ನ; ದೊಡ್ಡ ಅಪಾಯ ಬೇಡ."):K("Cautious: control spending and debt.","ಎಚ್ಚರಿಕೆ: ಖರ್ಚು ಮತ್ತು ಸಾಲ ನಿಯಂತ್ರಿಸಿ."));
    return hfBox(cls,gn(x.md)+' – '+gn(x.ad),'<p class="muted">'+fdate(x.s,tz)+' → '+fdate(x.e,tz)+'</p><p>'+tx+'</p>');
  }).join("");
  return '<div class="card"><h2>'+K("Money outlook: next periods","ಹಣಕಾಸು ನೋಟ: ಮುಂದಿನ ಅವಧಿಗಳು")+'</h2><div class="hfGrid">'+rows+'</div></div>';
}
