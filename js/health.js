/* Sanatana Panchanga — Health & Finance tab.
   Traditional Jyotisha reading of the birth chart with Ayurvedic (Dhanvantari) lifestyle care.
   Indicative guidance only: not medical, legal or financial advice. Runs fully offline. */
"use strict";
STR.en.tab_health="Health & Finance";STR.kn.tab_health="ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು";

var HF={sel:"",view:"health"};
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
   hfBox(band[0],K("Vitality index (indicative)","ಜೀವಶಕ್ತಿ ಸೂಚ್ಯಂಕ (ಅಂದಾಜು)"),'<p><b style="font-size:24px">'+score+'</b> / 100 · '+hfS(band[1])+'</p>'+hfMeter(score)+'<p class="muted">'+K("Built from the lagna, its lord, Sun, Moon and the 6th, 8th and 12th houses. It shows tendencies, not a diagnosis.","ಲಗ್ನ, ಲಗ್ನಾಧಿಪತಿ, ಸೂರ್ಯ, ಚಂದ್ರ ಮತ್ತು 6, 8, 12ನೇ ಭಾವಗಳ ಆಧಾರ. ಇದು ಪ್ರವೃತ್ತಿ ತೋರಿಸುತ್ತದೆ, ರೋಗನಿರ್ಣಯ ಅಲ್ಲ.")+'</p>')+
   hfBox("info",K("Lagna and its lord","ಲಗ್ನ ಮತ್ತು ಲಗ್ನಾಧಿಪತಿ"),'<p>'+rn(asS)+' · '+K("body: ","ದೇಹ: ")+hfS(HF_SIGN_BODY[asS])+'</p><p>'+gn(ll)+' '+K("in house ","")+llH+K(""," ನೇ ಭಾವ")+(llD?' · '+hfS(HF_DIGN[llD]):'')+'</p>')+
   hfBox("info",K("Constitution tendency (Ayurveda)","ಪ್ರಕೃತಿ ಪ್ರವೃತ್ತಿ (ಆಯುರ್ವೇದ)"),
     '<div class="hfDosha"><div><b>'+pc.V+'%</b><span>'+K("Vāta","ವಾತ")+'</span></div><div><b>'+pc.P+'%</b><span>'+K("Pitta","ಪಿತ್ತ")+'</span></div><div><b>'+pc.K+'%</b><span>'+K("Kapha","ಕಫ")+'</span></div></div><p>'+K("Leaning ","ಹೆಚ್ಚು ")+'<b>'+hfS(HF_DOSHA[dom].n)+'</b>. '+hfS(HF_DOSHA[dom].tip)+'</p>')+
   '</div></div>';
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
    hfBox(band[0],K("Wealth index (indicative)","ಸಂಪತ್ತು ಸೂಚ್ಯಂಕ (ಅಂದಾಜು)"),'<p><b style="font-size:24px">'+score+'</b> / 100 · '+hfS(band[1])+'</p>'+hfMeter(score)+'<p class="muted">'+K("Based on the 2nd, 11th, 5th, 9th, 10th and 4th houses and their lords.","2, 11, 5, 9, 10, 4ನೇ ಭಾವಗಳು ಮತ್ತು ಅವುಗಳ ಅಧಿಪತಿಗಳ ಆಧಾರ.")+'</p>')+
    hfBox(yogas.length?"good":"info",K("Wealth yogas found","ಕಂಡುಬಂದ ಧನಯೋಗಗಳು"),yogas.length?hfList(yogas):'<p class="muted">'+K("No major yoga detected; wealth builds mainly through steady effort.","ಪ್ರಮುಖ ಯೋಗ ಕಂಡುಬಂದಿಲ್ಲ; ಸ್ಥಿರ ಪ್ರಯತ್ನದಿಂದ ಸಂಪತ್ತು ಬೆಳೆಯುತ್ತದೆ.")+'</p>')+
    hfBox(risks.length?"bad":"good",K("Cautions","ಎಚ್ಚರಿಕೆಗಳು"),risks.length?hfList(risks.slice(0,5)):'<p class="muted">'+K("No strong debt or loss indicators.","ಸಾಲ ಅಥವಾ ನಷ್ಟದ ಬಲವಾದ ಸೂಚನೆ ಇಲ್ಲ.")+'</p>')+
    '</div></div>';
  h+='<div class="card"><h2>'+K("Wealth houses","ಸಂಪತ್ತಿನ ಭಾವಗಳು")+'</h2><div class="hfGrid">'+rows+'</div></div>';
  /* period */
  var dn_=hfDashaNow(c),tr=hfTransit(c),per=[];
  if(dn_){[dn_.md,dn_.ad].forEach(function(p,ix){
    if(!p)return;var owns=[2,5,9,10,11].filter(function(x){return hfLordOf(c,x)===p}),ow=[6,8,12].filter(function(x){return hfLordOf(c,x)===p});
    per.push('<b>'+(ix?K("Bhukti ","ಭುಕ್ತಿ "):K("Daśā ","ದಶಾ "))+gn(p)+'</b> — '+(owns.length?K("lord of the money houses ","ಧನ ಭಾವಾಧಿಪತಿ ")+owns.join(", ")+K(": a supportive period for income and growth",": ಆದಾಯ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಅನುಕೂಲ"):(ow.length?K("lord of house ","ಭಾವಾಧಿಪತಿ ")+ow.join(", ")+K(": watch debts and expenses",": ಸಾಲ ಮತ್ತು ಖರ್ಚಿನಲ್ಲಿ ಎಚ್ಚರ"):K("neutral for money; results follow your own effort","ಹಣಕ್ಕೆ ಸಾಮಾನ್ಯ; ಫಲ ನಿಮ್ಮ ಪ್ರಯತ್ನದ ಮೇಲೆ")))+' ('+hfS(DASHA_TXT[p]||["",""])+')');
  })}
  if(tr)per.push('<b>'+K("Jupiter transit","ಗುರು ಸಂಚಾರ")+'</b> — '+K("in the "+hfOe(tr.jupFromMoon)+" from your Moon: ","ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+tr.jupFromMoon+"ನೇ ಸ್ಥಾನದಲ್ಲಿ: ")+([2,5,7,9,11].indexOf(tr.jupFromMoon)>-1?K("traditionally favourable for gains and savings.","ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಲಾಭ ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಅನುಕೂಲ."):K("neutral; avoid big risks, build slowly.","ಸಾಮಾನ್ಯ; ದೊಡ್ಡ ಅಪಾಯ ಬೇಡ, ನಿಧಾನವಾಗಿ ಬೆಳೆಸಿ.")));
  if(tr&&(tr.sade||tr.kantaka))per.push('<b>'+K("Saturn transit","ಶನಿ ಸಂಚಾರ")+'</b> — '+K("a slow phase: avoid new debt and speculation, keep an emergency fund.","ನಿಧಾನ ಹಂತ: ಹೊಸ ಸಾಲ ಮತ್ತು ಊಹಾತ್ಮಕ ಹೂಡಿಕೆ ಬೇಡ, ತುರ್ತು ನಿಧಿ ಇಡಿ."));
  h+='<div class="card"><h2>'+K("Money outlook for the running period","ಈಗಿನ ಅವಧಿಯ ಹಣಕಾಸು ನೋಟ")+'</h2>'+hfList(per)+'</div>';
  /* do / avoid / remedies */
  var doL=[K("Pay yourself first: move savings on the day income arrives.","ಮೊದಲು ಉಳಿತಾಯ: ಆದಾಯ ಬಂದ ದಿನವೇ ಉಳಿತಾಯಕ್ಕೆ ಹಣ ತೆಗೆದಿಡಿ."),K("Keep 3–6 months of expenses as an emergency fund.","3–6 ತಿಂಗಳ ಖರ್ಚಿನಷ್ಟು ತುರ್ತು ನಿಧಿ ಇಡಿ."),K("Do money work in Jupiter, Venus or Mercury hora (see the hourly timings in the Panchanga tab).","ಹಣದ ಕೆಲಸಗಳನ್ನು ಗುರು, ಶುಕ್ರ ಅಥವಾ ಬುಧ ಹೋರಾದಲ್ಲಿ ಮಾಡಿ (ಪಂಚಾಂಗ ಟ್ಯಾಬ್‌ನ ಗಂಟೆಯ ಸಮಯ ನೋಡಿ)."),K("Sign, invest or start a business outside Rāhu kāla.","ಸಹಿ, ಹೂಡಿಕೆ, ವ್ಯಾಪಾರ ಆರಂಭ ರಾಹು ಕಾಲದ ಹೊರಗೆ ಮಾಡಿ.")];
  var avL=[K("Guaranteeing others' loans or lending without writing it down.","ಇತರರ ಸಾಲಕ್ಕೆ ಜಾಮೀನು ಅಥವಾ ಬರೆಯದೆ ಸಾಲ ಕೊಡುವುದು."),K("Chasing quick returns or tips; do not invest money you cannot afford to lose.","ತ್ವರಿತ ಲಾಭ ಮತ್ತು ಸಲಹೆಗಳ ಹಿಂದೆ ಓಡಬೇಡಿ; ಕಳೆದುಕೊಳ್ಳಲಾಗದ ಹಣ ಹೂಡಬೇಡಿ."),K("Big purchases in anger, in Rāhu kāla or in a hurry.","ಕೋಪದಲ್ಲಿ, ರಾಹು ಕಾಲದಲ್ಲಿ ಅಥವಾ ಆತುರದಲ್ಲಿ ದೊಡ್ಡ ಖರೀದಿ.")];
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
  var head='<div class="card"><h2>'+K("Health & Finance","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು")+'</h2><div class="hfBar"><div><label for="hfProf">'+K("Profile","ಪ್ರೊಫೈಲ್")+'</label><select id="hfProf"'+(opts?'':' disabled')+'>'+(opts||'<option>'+K("No profile yet","ಪ್ರೊಫೈಲ್ ಇಲ್ಲ")+'</option>')+'</select></div>'+
    '<div class="hfSeg" role="tablist"><button type="button" data-v="health" class="'+(HF.view==="health"?"on":"")+'">'+K("Health","ಆರೋಗ್ಯ")+'</button><button type="button" data-v="finance" class="'+(HF.view==="finance"?"on":"")+'">'+K("Finance","ಹಣಕಾಸು")+'</button></div></div>'+
    '<p class="hfDisc">'+K("Traditional Jyotisha and Āyurvedic lifestyle guidance for reflection. It is not medical, legal or financial advice. For any health concern please consult a qualified doctor or vaidya, and a licensed adviser for money decisions.","ಇದು ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಯೋತಿಷ್ಯ ಮತ್ತು ಆಯುರ್ವೇದ ಜೀವನಶೈಲಿ ಮಾರ್ಗದರ್ಶನ, ಚಿಂತನೆಗಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ಸಲಹೆ ಅಲ್ಲ. ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗೆ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಅಥವಾ ವೈದ್ಯರನ್ನು, ಹಣದ ನಿರ್ಧಾರಕ್ಕೆ ಪರವಾನಗಿ ಪಡೆದ ಸಲಹೆಗಾರರನ್ನು ಕಾಣಿ.")+'</p></div>';
  var c=null,body="";
  try{c=hfChart()}catch(e){c=null}
  if(!c){
    body='<div class="card"><p>'+K("Calculate a horoscope in the Jyotisha tab or save a profile, then come back here.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಜಾತಕ ಲೆಕ್ಕಿಸಿ ಅಥವಾ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ, ನಂತರ ಇಲ್ಲಿಗೆ ಬನ್ನಿ.")+'</p></div>';
  }else{
    try{body=HF.view==="finance"?hfFinance(c):hfHealth(c)}catch(e){body='<div class="card"><p>'+esc(K("Could not read this chart.","ಈ ಜಾತಕವನ್ನು ಓದಲಾಗಲಿಲ್ಲ."))+'</p></div>'}
  }
  box.innerHTML=head+body;
  var sel=$("#hfProf");if(sel)sel.onchange=function(){HF.sel=this.value;renderHealth()};
  $$("#hfRoot .hfSeg button").forEach(function(b){b.onclick=function(){HF.view=b.getAttribute("data-v");renderHealth()}});
}
