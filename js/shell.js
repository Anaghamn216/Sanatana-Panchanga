/* Sanatana Panchanga — Learn, language, tab indicator, Settings, demo */
"use strict";
/* ---------- learn ---------- */
function drawLearn(){
  $("#tGraha").innerHTML='<tr><th>'+t("th_abbr")+'</th><th>'+t("th_name")+'</th><th>'+t("th_english")+'</th></tr>'+ORDER.map(function(k){return '<tr><td>'+ab(k)+'</td><td>'+gn(k)+'</td><td>'+GW[k]+'</td></tr>'}).join("");
  $("#tRashi").innerHTML='<tr><th>#</th><th>'+t("th_rashi")+'</th><th>'+t("th_western")+'</th><th>'+t("th_lord")+'</th></tr>'+RA_EN.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+rn(i)+'</td><td>'+RA_W[i]+'</td><td>'+gn(SIGN_LORD[i])+'</td></tr>'}).join("");
  $("#tNak").innerHTML='<tr><th>#</th><th>'+t("nak")+'</th><th>'+t("th_dlord")+'</th></tr>'+NK_EN.map(function(n,i){return '<tr><td>'+(i+1)+'</td><td>'+nn(i)+'</td><td>'+dn(i%9)+'</td></tr>'}).join("");
  $("#tDasha").innerHTML='<tr><th>'+t("th_lord")+'</th><th>'+t("years")+'</th></tr>'+DLK.map(function(k,i){return '<tr><td>'+gn(k)+'</td><td>'+DY[i]+'</td></tr>'}).join("");
  var mx=[1,2,3,4,5,6,7,8];
  $("#tKoota").innerHTML='<tr><th>'+t("th_koota")+'</th><th>'+t("th_max")+'</th><th></th></tr>'+KEYS.map(function(k,i){return '<tr><td>'+t("k_"+k)+'</td><td>'+mx[i]+'</td><td class="muted">'+t("k_"+k+"_m")+'</td></tr>'}).join("")+'<tr><td><b>'+t("total")+'</b></td><td><b>36</b></td><td></td></tr>';
}

/* ---------- language ---------- */
function applyStatic(){
  document.documentElement.lang=lang;
  $$("[data-i]").forEach(function(el){el.innerHTML=t(el.dataset.i)});
  $$("[data-ph]").forEach(function(el){el.placeholder=t(el.dataset.ph)});
  $$("[data-ti]").forEach(function(el){el.title=t(el.dataset.ti)});
  $$("#langsw button").forEach(function(b){b.classList.toggle("on",b.dataset.l===lang)});
  document.title=t("title")+" – "+t("sub");
  net();
  updateProfBadge();
  mvTab();
}
function setLang(l){
  lang=l;store("jd-lang",l);var _pt=document.getElementById("pmUndoToast");if(_pt)_pt.classList.remove("on");document.title=K("Sanatana Panchanga – Our Panchanga · Our Jyotisha","ಸನಾತನ ಪಂಚಾಂಗ – ನಮ್ಮ ಪಂಚಾಂಗ · ನಮ್ಮ ಜ್ಯೋತಿಷ್ಯ");
  ["","t-","g-","b-"].forEach(function(p){fillCities($("#"+p+"city"))});
  fillGotra();applyStatic();v16Static();
  drawProfiles();fillProfileSelects();drawLearn();drawQR();
  if(current)render(current);else showEmpty();
  if(activeTab==="today")renderToday();
  if(activeTab==="health"&&typeof renderPurushartha==="function")renderPurushartha();
  if(lastMatch)renderMatch(lastMatch);
  if(lastPriv)showPrivate(lastPriv.tk,lastPriv.role,false);
  if(demoOn)renderDemoStep(demoStep);
}
$$("#langsw button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});

/* ---------- status / save copy ---------- */
function net(){var on=navigator.onLine;$("#dot").className="dot"+(on?"":" off");$("#net").textContent=t(on?"online":"offline")}
addEventListener("online",net);addEventListener("offline",net);

/* ---------- tab indicator & slide direction ---------- */
var tabInd=null,tabIdx=0;
function mvTab(){
  if(!tabInd)return;var on=$("#tabs button.on");if(!on)return;
  tabInd.style.width=on.offsetWidth+"px";tabInd.style.height=on.offsetHeight+"px";
  tabInd.style.transform="translate("+on.offsetLeft+"px,"+on.offsetTop+"px)";
}
(function(){
  var tabs=$("#tabs"),btns=$$("#tabs button");
  tabInd=document.createElement("span");tabInd.className="tabind";tabs.insertBefore(tabInd,tabs.firstChild);
  btns.forEach(function(b,i){b.addEventListener("click",function(){
    document.documentElement.style.setProperty("--dir",i>=tabIdx?1:-1);tabIdx=i;mvTab();
  })});
  addEventListener("resize",mvTab);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mvTab);
  mvTab();setTimeout(function(){mvTab();tabInd.classList.add("ready")},80);
})();

/* ---------- settings ---------- */
var PALETTES=[
  ["saffron","Saffron","ಕೇಸರಿ","#9a3f20"],
  ["kumkuma","Kumkuma","ಕುಂಕುಮ","#a82424"],
  ["gold","Swarna Gold","ಸ್ವರ್ಣ","#a67214"],
  ["sandal","Chandana","ಚಂದನ","#875a36"],
  ["sunset","Sandhyā","ಸಂಧ್ಯಾ","#c44d27"],
  ["indigo","Indigo","ನೀಲ","#3f4fb5"],
  ["midnight","Midnight","ಮಧ್ಯರಾತ್ರಿ","#284b8c"],
  ["ocean","Ocean","ಸಾಗರ","#137f95"],
  ["emerald","Emerald","ಹಸಿರು","#1f7a52"],
  ["forest","Araṇya","ಅರಣ್ಯ","#3b6e3c"],
  ["rose","Rose","ಗುಲಾಬಿ","#b83a62"],
  ["violet","Violet","ನೇರಳೆ","#7a43b8"]
];
var FONTS=[
  ["sans","Modern Sans","ಆಧುನಿಕ"],
  ["serif","Classical Serif","ಶಾಸ್ತ್ರೀಯ"],
  ["traditional","Traditional","ಸಾಂಪ್ರದಾಯಿಕ"],
  ["rounded","Soft Rounded","ಮೃದು"],
  ["mono","Astronomical","ಗಣಿತೀಯ"]
];
var FS=[["0.92","A−"],["1","A"],["1.12","A+"],["1.25","A++"]];
var UI_STYLES=[
  ["solid","Original Solid","ಮೂಲ ಘನ"],
  ["glass","Glassy & Blurry","ಗಾಜಿನ ಮಸುಕು"]
];
function setPalette(n){root.setAttribute("data-palette",n);store("jd-palette",n)}
function setBlur(px){
  px=Math.max(0,Math.min(36,+px||0));
  root.style.setProperty("--blur",px+"px");
  store("jd-blur",px);
}
function setSolid(pct){
  pct=Math.max(30,Math.min(100,+pct||100));
  root.style.setProperty("--solid",pct+"%");
  store("jd-solid",pct);
}
function setUiStyle(u,keepVals){
  root.setAttribute("data-ui",u);store("jd-ui",u);
  if(!keepVals){
    if(u==="solid"){setBlur(0);setSolid(100)}
    else{
      var b=store("jd-blur"),s=store("jd-solid");
      setBlur((b!==null&&+b>0)?+b:20);
      setSolid((s!==null&&+s<100)?+s:64);
    }
  }
}
function setStretch(s){root.setAttribute("data-stretch",s);store("jd-stretch",s)}
function setFont(f){root.setAttribute("data-font",f);store("jd-font",f);mvTab()}
function setFs(v){root.style.setProperty("--fs",v);store("jd-fs",v);mvTab()}
function themeMode(){return store("jd-mode")||store("jd-theme")||"auto"}
function setMode(m){
  store("jd-mode",m);
  if(m==="auto"){store("jd-theme","");setTheme(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");store("jd-theme","")}
  else{setTheme(m);store("jd-mode",m)}
}
matchMedia("(prefers-color-scheme: dark)").addEventListener&&matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if(themeMode()==="auto"){setTheme(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");store("jd-theme","");store("jd-mode","auto")}});
var sheetEl=document.createElement("div");sheetEl.className="sheet";sheetEl.id="sheet";document.body.appendChild(sheetEl);
var demoOn=false,demoStep=0,demoBarEl=null,_demoPrevEl=null,_demoAutoTimer=null,ugOpen=false;
var DEMO_STEPS=[
  {
    tab:"today",sel:"#p-today .card",
    en:["1. Daily Panchanga & PIN Code Lookup","Search any Indian city, taluk, or 6-digit PIN code (e.g., 560001) to view live Tithi, Nakshatra, Yoga, Karaṇa, Rāhu Kāla, Abhijit Muhūrta, and personalized Gochara transits."],
    kn:["1. ದೈನಂದಿನ ಪಂಚಾಂಗ ಮತ್ತು ಪಿನ್‌ಕೋಡ್ ಹುಡುಕಾಟ","ಯಾವುದೇ ಭಾರತೀಯ ನಗರ, ತಾಲೂಕು ಅಥವಾ 6-ಅಂಕಿಯ ಪಿನ್‌ಕೋಡ್ (ಉದಾ: 560001) ಹುಡುಕಿ ತಿಥಿ, ನಕ್ಷತ್ರ, ಯೋಗ, ಕರಣ, ರಾಹು ಕಾಲ, ಅಭಿಜಿತ್ ಮುಹೂರ್ತ ಮತ್ತು ಗೋಚಾರ ಫಲ ನೋಡಿ."]
  },
  {
    tab:"chart",jsub:"charts",sel:"#chartsBox",
    en:["2. Kuṇḍali Charts, Vargas (D1–D60) & Dṛṣṭi","Switch between North & South Indian styles, inspect Bhāva Chalita or D1–D60 divisional charts, and tap any graha to highlight its whole-sign Dṛṣṭi aspects."],
    kn:["2. ಕುಂಡಲಿ ಚಕ್ರಗಳು, ವರ್ಗ (D1–D60) ಮತ್ತು ದೃಷ್ಟಿ","ಉತ್ತರ/ದಕ್ಷಿಣ ಭಾರತ ಶೈಲಿ ಬದಲಿಸಿ, ಭಾವ ಚಲಿತ ಅಥವಾ D1–D60 ವರ್ಗ ಕುಂಡಲಿಗಳನ್ನು ನೋಡಿ, ಮತ್ತು ಯಾವುದೇ ಗ್ರಹವನ್ನು ಒತ್ತಿ ಅದರ ದೃಷ್ಟಿಯನ್ನು ವೀಕ್ಷಿಸಿ."]
  },
  {
    tab:"chart",jsub:"avakahada",sel:"#jSubTabs",
    en:["3. Jyotisha Feature Sub-Tabs","Use the left-to-right pill bar to jump straight into Avakahada & Ghātaka Chakra, Graha Positions, Śrīpati Bhāva Chalita, Vimshottari Daśā, Aṣṭakavarga (SAV), and 24 Yogas & Doshas."],
    kn:["3. ಜ್ಯೋತಿಷ್ಯ ವೈಶಿಷ್ಟ್ಯ ಟ್ಯಾಬ್‌ಗಳು","ಎಡದಿಂದ ಬಲಕ್ಕೆ ಇರುವ ಪಿಲ್ ಬಾರ್ ಬಳಸಿ ಅವಕಹಡ ಚಕ್ರ, ಗ್ರಹ ಸ್ಥಾನಗಳು, ಶ್ರೀಪತಿ ಭಾವ ಚಲಿತ, ವಿಂಶೋತ್ತರಿ ದಶೆ, ಅಷ್ಟಕವರ್ಗ ಮತ್ತು 24 ಯೋಗ-ದೋಷಗಳನ್ನು ನೇರವಾಗಿ ನೋಡಿ."]
  },
  {
    tab:"chart",jsub:"charts",sel:"#j-prof-sel",
    en:["4. Saved Profiles Dropdown & Settings Hub","Select saved profiles directly in Basic Details, or open Settings (top-right avatar) to search, filter by group, pin (★), edit notes, or Quick Match."],
    kn:["4. ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಡ್ರಾಪ್‌ಡೌನ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್","ಮೂಲ ವಿವರಗಳಲ್ಲಿ ನೇರವಾಗಿ ಪ್ರೊಫೈಲ್ ಆರಿಸಿ, ಅಥವಾ ಮೇಲಿನ ಬಲಭಾಗದ ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆದು ಹುಡುಕಾಟ, ಗುಂಪು, ಪಿನ್ (★), ಸಂಪಾದನೆ ಮತ್ತು ಹೊಂದಾಣಿಕೆ ಬಳಸಿ."]
  },
  {
    tab:"match",sel:"#mform",
    en:["5. Ashtakoota (36-Guṇa) & Dosha Matching","Compare Groom & Bride charts for 36 Guṇas, Kuja (Manglik), Nāḍī, Bhakūṭa, Rajju, Vedha, Gotra, and cross-chart planetary harmony — 100% offline."],
    kn:["5. ಅಷ್ಟಕೂಟ (36 ಗುಣ) ಮತ್ತು ದೋಷ ಹೊಂದಾಣಿಕೆ","ವರ ಮತ್ತು ವಧುವಿನ 36 ಗುಣಗಳು, ಕುಜ, ನಾಡಿ, ಭಕೂಟ, ರಜ್ಜು, ವೇಧ, ಗೋತ್ರ ಮತ್ತು ಗ್ರಹ ಹೊಂದಾಣಿಕೆಯನ್ನು ಸಂಪೂರ್ಣ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."]
  },
  {
    tab:"match",sel:"#qrBox",
    en:["6. Private QR Matching", "Your Default (⌂) profile's full Kundali goes into the QR in scrambled form. The scanner sees only score, yogas, doshas, full-chart verdicts and precautions — never your chart or birth details on screen. Scrambling is not encryption."],
    kn:["6. ಖಾಸಗಿ QR ಹೊಂದಾಣಿಕೆ", "ನಿಮ್ಮ ಮುಖ್ಯ (⌂) ಪ್ರೊಫೈಲ್‌ನ ಪೂರ್ಣ ಕುಂಡಲಿ QR ನಲ್ಲಿ ಮರೆಮಾಡಿ ಇರುತ್ತದೆ. ಸ್ಕ್ಯಾನ್ ಮಾಡುವವರಿಗೆ ಅಂಕ, ಯೋಗ, ದೋಷ, ಪೂರ್ಣ ಕುಂಡಲಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಪರಿಹಾರ ಮಾತ್ರ ಕಾಣುತ್ತದೆ — ಕುಂಡಲಿ ಅಥವಾ ಜನ್ಮ ವಿವರ ತೆರೆಯಲ್ಲಿ ಕಾಣುವುದಿಲ್ಲ. ಮರೆಮಾಡುವುದು ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಅಲ್ಲ."]
  },
  {
    tab:"match",sel:"#qrBox",
    en:["7. Default Profile (⌂)","Tap ⌂ on any saved profile to make it your main one. It opens automatically, fills the Groom/Bride box by gender and powers your QR. Set it from the profile list or in Settings."],
    kn:["7. ಮುಖ್ಯ ಪ್ರೊಫೈಲ್ (⌂)","ಯಾವುದೇ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ⌂ ಒತ್ತಿ ಅದನ್ನು ಮುಖ್ಯ ಮಾಡಿ. ಅದು ತಾನಾಗಿ ತೆರೆಯುತ್ತದೆ, ಲಿಂಗಕ್ಕೆ ತಕ್ಕಂತೆ ವರ/ವಧು ಪೆಟ್ಟಿಗೆ ತುಂಬುತ್ತದೆ ಮತ್ತು QR ಗೆ ಆಧಾರವಾಗುತ್ತದೆ."]
  },
  {
    tab:"chart",jsub:"predict",sel:"#jSubTabs",
    en:["8. Year Predictions","Open Jyotisha → Predictions, pick any year and read a one-page forecast from your kundali: Daśā, career, money, relationships, family, health, cautions, advice and preparation."],
    kn:["8. ವರ್ಷ ಭವಿಷ್ಯ","ಜ್ಯೋತಿಷ್ಯ → ಭವಿಷ್ಯ ತೆರೆಯಿರಿ, ಯಾವುದೇ ವರ್ಷ ಆರಿಸಿ. ನಿಮ್ಮ ಕುಂಡಲಿಯ ಆಧಾರದ ಮೇಲೆ ದಶೆ, ವೃತ್ತಿ, ಹಣ, ಸಂಬಂಧ, ಕುಟುಂಬ, ಆರೋಗ್ಯ, ಎಚ್ಚರ, ಸಲಹೆ ಮತ್ತು ಸಿದ್ಧತೆ ಓದಿ."]
  },
  {
    tab:"today",sel:".moonCard",
    en:["9. Moon of the Day & Your Hours","The Moon card shows the phase, illumination, age, sign, nakshatra and the next full and new Moon. Below it, hour-by-hour timings mark good, neutral and avoid hours for your chart."],
    kn:["9. ದಿನದ ಚಂದ್ರ ಮತ್ತು ನಿಮ್ಮ ಗಂಟೆಗಳು","ಚಂದ್ರ ಕಾರ್ಡ್ ಹಂತ, ಪ್ರಕಾಶ, ವಯಸ್ಸು, ರಾಶಿ, ನಕ್ಷತ್ರ ಮತ್ತು ಮುಂದಿನ ಪೂರ್ಣ ಹಾಗೂ ಅಮಾವಾಸ್ಯೆಯನ್ನು ತೋರಿಸುತ್ತದೆ. ಕೆಳಗೆ ನಿಮ್ಮ ಜಾತಕಕ್ಕೆ ಶುಭ, ಸಾಮಾನ್ಯ ಮತ್ತು ತಪ್ಪಿಸಬೇಕಾದ ಗಂಟೆಗಳ ಸಮಯವಿದೆ."]
  },
  {
    tab:"health",sel:"#puRoot",
    en:["10. Purushartha","Dharma, Artha, Kama and Moksha readings, each with a Timeline, plus Health & Finance. Every reading lists the chart factors, dasha and transit periods, positives, challenges, precautions and practical guidance. Use Print / Save as PDF for the whole tab."],
    kn:["10. ಪುರುಷಾರ್ಥ","ಧರ್ಮ, ಅರ್ಥ, ಕಾಮ ಮತ್ತು ಮೋಕ್ಷ ವಿಶ್ಲೇಷಣೆ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ಕಾಲರೇಖೆ, ಜೊತೆಗೆ ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು. ಪ್ರತಿ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಜಾತಕ ಅಂಶಗಳು, ದಶಾ ಮತ್ತು ಸಂಚಾರ ಅವಧಿಗಳು, ಧನಾತ್ಮಕ, ಸವಾಲು, ಮುನ್ನೆಚ್ಚರಿಕೆ ಮತ್ತು ಸಲಹೆ ಇರುತ್ತವೆ. ಪೂರ್ಣ ಟ್ಯಾಬ್‌ಗೆ ಮುದ್ರಿಸಿ / PDF ಬಳಸಿ."]
  },
  {
    tab:"chart",jsub:"charts",sel:'label[for="timeUnk"]',
    en:["11. Unknown Birth Time","The birth time is no longer pre-filled. Leave it empty or tick “unknown / approximate”; results that need the exact time (Lagna, houses, divisional charts, predictions) stay hidden with a clear note."],
    kn:["11. ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ","ಜನ್ಮ ಸಮಯ ಇನ್ನು ಮೊದಲೇ ತುಂಬಿರುವುದಿಲ್ಲ. ಖಾಲಿ ಬಿಡಿ ಅಥವಾ “ತಿಳಿದಿಲ್ಲ / ಅಂದಾಜು” ಗುರುತಿಸಿ; ನಿಖರ ಸಮಯ ಬೇಕಾದ ಫಲಿತಾಂಶಗಳು (ಲಗ್ನ, ಭಾವ, ವರ್ಗ ಕುಂಡಲಿ, ಭವಿಷ್ಯ) ಸ್ಪಷ್ಟ ಟಿಪ್ಪಣಿಯೊಂದಿಗೆ ಮರೆಯಾಗಿರುತ್ತವೆ."]
  },
  {
    tab:"chart",jsub:"charts",sel:"#chartsBox",
    en:["12. Planet Display in the Kundali","Settings → Planets in the Kundali: show planets as abbreviations, full names or realistic planet images. It applies to every chart, the graha table and the aspect chips."],
    kn:["12. ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹ ಪ್ರದರ್ಶನ","ಸೆಟ್ಟಿಂಗ್ಸ್ → ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹಗಳು: ಗ್ರಹಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತ ರೂಪ, ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ನೈಜ ಗ್ರಹ ಚಿತ್ರಗಳಾಗಿ ತೋರಿಸಿ. ಎಲ್ಲ ಚಕ್ರಗಳು, ಗ್ರಹ ಕೋಷ್ಟಕ ಮತ್ತು ದೃಷ್ಟಿ ಚಿಪ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ."]
  },
  {
    tab:"today",sel:"#profBtn",
    en:["13. Widget On/Off & Add to Home Screen","Open Settings (top-right avatar) → Widgets & home screen. Switch the Today widget on or off, and use Add app or Add widget with steps for iPhone, Android and computers."],
    kn:["13. ವಿಜೆಟ್ ಆನ್/ಆಫ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ","ಸೆಟ್ಟಿಂಗ್ಸ್ (ಮೇಲಿನ ಬಲದ ಅವತಾರ) → ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್ ತೆರೆಯಿರಿ. ಇಂದಿನ ವಿಜೆಟ್ ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡಿ; iPhone, Android ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಹಂತಗಳೊಂದಿಗೆ ಆಪ್ ಅಥವಾ ವಿಜೆಟ್ ಸೇರಿಸಿ."]
  },
  {
    tab:"today",sel:"#pvLink",
    en:["14. Privacy, Install & Offline","Everything stays on your device (DPDP Act 2023). Export, erase or withdraw consent in Settings → Privacy & data, contact the developer there, and install the app to use it fully offline."],
    kn:["14. ಗೌಪ್ಯತೆ, ಇನ್‌ಸ್ಟಾಲ್ ಮತ್ತು ಆಫ್‌ಲೈನ್","ಎಲ್ಲಾ ಮಾಹಿತಿ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ (DPDP ಕಾಯ್ದೆ 2023). ಸೆಟ್ಟಿಂಗ್ಸ್ → ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿಯಲ್ಲಿ ರಫ್ತು, ಅಳಿಸುವಿಕೆ ಅಥವಾ ಸಮ್ಮತಿ ಹಿಂಪಡೆಯಿರಿ; ಅಲ್ಲೇ ಡೆವಲಪರ್ ಸಂಪರ್ಕ; ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಆಫ್‌ಲೈನ್ ಬಳಸಿ."]
  }
];
function clearDemoHl(){
  if(_demoPrevEl){_demoPrevEl.classList.remove("demo-hl");_demoPrevEl=null}
}
function renderDemoStep(idx){
  if(!demoOn)return;
  demoStep=(idx+DEMO_STEPS.length)%DEMO_STEPS.length;
  var st=DEMO_STEPS[demoStep];
  /* Switch main tab */
  var tb=$('#tabs button[data-t="'+st.tab+'"]');
  if(tb&&activeTab!==st.tab)tb.click();
  /* Ensure sample chart is calculated if Jyotisha tab has no active chart yet */
  if((st.tab==="chart"||st.tab==="health")&&!current){
    try{
      var sample={name:K("Demo Chart (Bengaluru)","ಡೆಮೊ ಜಾತಕ (ಬೆಂಗಳೂರು)"),y:1995,mo:5,d:14,hh:8,mm:30,ss:0,lat:12.9716,lon:77.5946,tz:5.5,ayan:$("#ayan").value||"lahiri",gender:"m",cat:"self"};
      fillFields("",sample);render(compute(sample));if(st.tab==="health"&&typeof renderPurushartha==="function")renderPurushartha();
    }catch(e){}
  }
  if(st.tab==="chart"&&st.jsub&&current){
    var jbtn=$('#jSubTabs button[data-jt="'+st.jsub+'"]');
    if(jbtn)jbtn.click();
  }
  clearDemoHl();
  setTimeout(function(){
    if(!demoOn)return;
    var el=$(st.sel);
    if(el){
      el.classList.add("demo-hl");_demoPrevEl=el;
      if(el.scrollIntoView)el.scrollIntoView({behavior:"smooth",block:"center"});
    }
  },120);
  if(!demoBarEl){
    demoBarEl=document.createElement("div");
    demoBarEl.className="demo-bar";
    document.body.appendChild(demoBarEl);
  }
  var dots=DEMO_STEPS.map(function(_,i){return '<i class="'+(i===demoStep?'on':'')+'"></i>'}).join("");
  demoBarEl.innerHTML='<div class="demo-top"><span class="demo-step">✦ '+K("Feature Demo","ವೈಶಿಷ್ಟ್ಯಗಳ ಡೆಮೊ")+' ('+(demoStep+1)+'/'+DEMO_STEPS.length+')</span><button type="button" class="xb" id="demoClose" style="width:28px;height:28px;font-size:13px" aria-label="Stop Demo">✕</button></div>'+
    '<div class="demo-title">'+esc(K(st.en[0],st.kn[0]))+'</div>'+
    '<p class="demo-desc">'+esc(K(st.en[1],st.kn[1]))+'</p>'+
    '<div class="demo-acts"><div class="demo-dots">'+dots+'</div>'+
    '<div style="display:flex;gap:6px">'+
      '<button type="button" class="btn ghost sm" id="demoPrev">‹ '+K("Prev","ಹಿಂದೆ")+'</button>'+
      '<button type="button" class="btn sm" id="demoNext">'+(demoStep===DEMO_STEPS.length-1?K("Finish ✓","ಮುಗಿಸಿ ✓"):K("Next ›","ಮುಂದೆ ›"))+'</button>'+
    '</div></div>';
  $("#demoClose").onclick=function(){setDemoMode(false)};
  $("#demoPrev").onclick=function(){clearInterval(_demoAutoTimer);renderDemoStep(demoStep-1)};
  $("#demoNext").onclick=function(){
    clearInterval(_demoAutoTimer);
    if(demoStep===DEMO_STEPS.length-1)setDemoMode(false);
    else renderDemoStep(demoStep+1);
  };
}
function setDemoMode(on){
  demoOn=!!on;
  clearInterval(_demoAutoTimer);
  if(demoOn){
    closeSettings();
    renderDemoStep(0);
    _demoAutoTimer=setInterval(function(){if(demoOn)renderDemoStep(demoStep+1)},6500);
  }else{
    clearDemoHl();
    if(demoBarEl){demoBarEl.remove();demoBarEl=null}
  }
}
function userGuideHtml(){
  var items=[
    [K("1. Panchanga & PIN Search","1. ಪಂಚಾಂಗ ಮತ್ತು ಪಿನ್‌ಕೋಡ್ ಹುಡುಕಾಟ"),K("Select any Indian city, taluk, or type a 6-digit PIN code (e.g., 560001) to view live Tithi, Nakshatra, Yoga, Karaṇa, Rāhu Kāla, Abhijit Muhūrta, and personalized Gochara.","ಯಾವುದೇ ಭಾರತೀಯ ನಗರ, ತಾಲೂಕು ಅಥವಾ 6-ಅಂಕಿಯ ಪಿನ್‌ಕೋಡ್ (ಉದಾ: 560001) ಟೈಪ್ ಮಾಡಿ ತಿಥಿ, ನಕ್ಷತ್ರ, ಯೋಗ, ಕರಣ, ರಾಹು ಕಾಲ, ಅಭಿಜಿತ್ ಮುಹೂರ್ತ ಮತ್ತು ಗೋಚಾರ ನೋಡಿ.")],
    [K("2. Jyotisha & Sub-Tabs","2. ಜ್ಯೋತಿಷ್ಯ ಮತ್ತು ಉಪ-ಟ್ಯಾಬ್‌ಗಳು"),K("Enter birth details and tap Calculate. Use the horizontal pill bar to switch between Charts (D1, D9, Bhāva Chalita, D2–D60 & Dṛṣṭi), Graha Positions, Avakahada Chakra, Vimshottari Daśā, Aṣṭakavarga, and 24 Yogas & Doshas.","ಜನ್ಮ ವಿವರ ನಮೂದಿಸಿ ಲೆಕ್ಕ ಹಾಕಿ ಒತ್ತಿ. ಅಡ್ಡ ಪಿಲ್ ಬಾರ್ ಮೂಲಕ ಕುಂಡಲಿಗಳು (D1, D9, ಭಾವ ಚಲಿತ, D2–D60, ದೃಷ್ಟಿ), ಗ್ರಹ ಸ್ಥಾನಗಳು, ಅವಕಹಡ ಚಕ್ರ, ವಿಂಶೋತ್ತರಿ ದಶೆ, ಅಷ್ಟಕವರ್ಗ ಮತ್ತು 24 ಯೋಗ-ದೋಷಗಳನ್ನು ನೋಡಿ.")],
    [K("3. Saved Profiles & Quick Switch","3. ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳು ಮತ್ತು ತ್ವರಿತ ಬದಲಾವಣೆ"),K("Save profiles with group tags, pin favorites (★), search by name/Rāśi/Nakshatra, or swipe left/right on the top-right profile avatar to switch active profiles.","ಗುಂಪು ಟ್ಯಾಗ್‌ಗಳೊಂದಿಗೆ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ, ಮೆಚ್ಚಿನವುಗಳನ್ನು ಪಿನ್ ಮಾಡಿ (★), ಹುಡುಕಿ, ಅಥವಾ ಮೇಲಿನ ಬಲಭಾಗದ ಪ್ರೊಫೈಲ್ ಐಕಾನ್ ಮೇಲೆ ಎಡ/ಬಲ ಸ್ವೈಪ್ ಮಾಡಿ ಪ್ರೊಫೈಲ್ ಬದಲಿಸಿ.")],
    [K("4. Kundali Matching (36 Guṇas)","4. ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ (36 ಗುಣ)"),K("Load any two saved profiles or enter Groom & Bride details to check 36-Guṇa Ashtakoota, Kuja, Nāḍī, Bhakūṭa, Rajju, Vedha, Gotra, and cross-chart planetary harmony.","ಎರಡು ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಆರಿಸಿ ಅಥವಾ ವರ-ವಧು ವಿವರ ನಮೂದಿಸಿ 36 ಗುಣ ಅಷ್ಟಕೂಟ, ಕುಜ, ನಾಡಿ, ಭಕೂಟ, ರಜ್ಜು, ವೇಧ, ಗೋತ್ರ ಪರಿಶೀಲಿಸಿ.")],
    [K("5. Private QR Matching & Default Profile","5. ಖಾಸಗಿ QR ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಮುಖ್ಯ ಪ್ರೊಫೈಲ್"),K("Mark one profile ⌂ Default. Its QR carries the full Kundali, scrambled; the scanner sees only the match results.","ಒಂದು ಪ್ರೊಫೈಲ್ ಅನ್ನು ⌂ ಮುಖ್ಯ ಮಾಡಿ. ಅದರ QR ನಲ್ಲಿ ಪೂರ್ಣ ಕುಂಡಲಿ ಮರೆಮಾಡಿ ಇರುತ್ತದೆ; ಸ್ಕ್ಯಾನ್ ಮಾಡುವವರಿಗೆ ಹೊಂದಾಣಿಕೆ ಫಲಿತಾಂಶ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.")],
    [K("6. Year Predictions","6. ವರ್ಷ ಭವಿಷ್ಯ"),K("Jyotisha → Predictions: choose a year for a reading based on your Daśā and transits.","ಜ್ಯೋತಿಷ್ಯ → ಭವಿಷ್ಯ: ವರ್ಷ ಆರಿಸಿ; ನಿಮ್ಮ ದಶೆ ಮತ್ತು ಗೋಚಾರದ ಆಧಾರದ ಭವಿಷ್ಯ ಓದಿ.")],
    [K("7. Privacy & Contact","7. ಗೌಪ್ಯತೆ ಮತ್ತು ಸಂಪರ್ಕ"),K("Bottom of Settings: export, erase or withdraw consent, read the privacy notice, and contact the developer.","ಸೆಟ್ಟಿಂಗ್ಸ್ ಕೆಳಗೆ: ರಫ್ತು, ಅಳಿಸಿ, ಸಮ್ಮತಿ ಹಿಂಪಡೆಯಿರಿ, ಗೌಪ್ಯತಾ ಸೂಚನೆ ಓದಿ ಮತ್ತು ಡೆವಲಪರ್ ಸಂಪರ್ಕಿಸಿ.")],
    [K("9. Purushartha","9. ಪುರುಷಾರ್ಥ"),K("Purushartha tab: pick a saved profile, then Dharma, Artha, Kama, Moksha or Health & Finance. Each reading shows the chart factors, dasha and transit periods, positives, challenges, precautions and guidance. Use Print / Save as PDF for the full tab. Birth time unknown? Leave it empty; time-dependent results stay hidden.","ಪುರುಷಾರ್ಥ ಟ್ಯಾಬ್: ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಆರಿಸಿ, ನಂತರ ಧರ್ಮ, ಅರ್ಥ, ಕಾಮ, ಮೋಕ್ಷ ಅಥವಾ ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು. ಪ್ರತಿ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಜಾತಕ ಅಂಶಗಳು, ದಶಾ ಮತ್ತು ಸಂಚಾರ ಅವಧಿಗಳು, ಧನಾತ್ಮಕ, ಸವಾಲು, ಮುನ್ನೆಚ್ಚರಿಕೆ ಮತ್ತು ಸಲಹೆ ಇರುತ್ತವೆ. ಪೂರ್ಣ ಟ್ಯಾಬ್‌ಗೆ ಮುದ್ರಿಸಿ / PDF ಬಳಸಿ. ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲವೇ? ಖಾಲಿ ಬಿಡಿ; ಸಮಯ ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳು ಮರೆಯಾಗಿರುತ್ತವೆ.")],
    [K("10. Planets, Widget & Home Screen","10. ಗ್ರಹಗಳು, ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್"),K("Settings → Planets in the Kundali: choose abbreviations, full names or planet images. Settings → Widgets & home screen: switch the Today widget on or off, and use Add app or Add widget to place them on your home screen (steps are shown for iPhone, Android and computers).","ಸೆಟ್ಟಿಂಗ್ಸ್ → ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹಗಳು: ಸಂಕ್ಷಿಪ್ತ ರೂಪ, ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ಗ್ರಹ ಚಿತ್ರಗಳನ್ನು ಆರಿಸಿ. ಸೆಟ್ಟಿಂಗ್ಸ್ → ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್: ಇಂದಿನ ವಿಜೆಟ್ ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡಿ; ಆಪ್ ಅಥವಾ ವಿಜೆಟ್ ಅನ್ನು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಲು “ಆಪ್ ಸೇರಿಸಿ” ಅಥವಾ “ವಿಜೆಟ್ ಸೇರಿಸಿ” ಬಳಸಿ (iPhone, Android ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ಗೆ ಹಂತಗಳಿವೆ).")],
    [K("8. Appearance & Offline Backup","8. ವಿನ್ಯಾಸ ಮತ್ತು ಆಫ್‌ಲೈನ್ ಬ್ಯಾಕಪ್"),K("Customize Light/Dark mode, Blur & Solid glass opacity, Elastic Stretch motion, 12 color themes, and export/share profiles offline via JSON or URL link.","ಹಗಲು/ರಾತ್ರಿ ಮೋಡ್, ಮಸುಕು ಮತ್ತು ಘನತೆ (Blur & Solid), ಸ್ಟ್ರೆಚ್ ಪರಿಣಾಮ, 12 ಬಣ್ಣದ ಥೀಮ್‌ಗಳನ್ನು ಬದಲಿಸಿ ಮತ್ತು JSON ಅಥವಾ ಲಿಂಕ್ ಮೂಲಕ ಪ್ರೊಫೈಲ್ ಬ್ಯಾಕಪ್ ಮಾಡಿ.")]
  ];
  return '<div class="ug-box"><ul class="ug-list">'+items.map(function(it){
    return '<li><b>'+esc(it[0])+':</b> '+esc(it[1])+'</li>';
  }).join("")+'</ul></div>';
}
var APP_VERSION="v16.1";
var whatsNewSelVal="";
function whatsNewDetailsHtml(val){
  if(!val)return "";
  if(val==="v161"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Planets in the Kundali","ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹಗಳು")+':</b> '+K("Settings → Planets in the Kundali: show planets as abbreviations (default), full names, or realistic planet images. It applies to every chart (D1–D60, Bhāva Chalita), the graha table and the aspect chips. Tap a planet in any mode to see its Dṛṣṭi.","ಸೆಟ್ಟಿಂಗ್ಸ್ → ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹಗಳು: ಗ್ರಹಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತ ರೂಪ (ಡೀಫಾಲ್ಟ್), ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ನೈಜ ಗ್ರಹ ಚಿತ್ರಗಳಾಗಿ ತೋರಿಸಿ. ಎಲ್ಲ ಚಕ್ರಗಳು (D1–D60, ಭಾವ ಚಲಿತ), ಗ್ರಹ ಕೋಷ್ಟಕ ಮತ್ತು ದೃಷ್ಟಿ ಚಿಪ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಯಾವುದೇ ರೀತಿಯಲ್ಲಿ ಗ್ರಹ ಒತ್ತಿ ಅದರ ದೃಷ್ಟಿ ನೋಡಿ.")+'</li>'+
      '<li><b>'+K("Widget on / off","ವಿಜೆಟ್ ಆನ್ / ಆಫ್")+':</b> '+K("Settings → Widgets & home screen: switch the Today widget on or off. When it is off, the widget page only shows a “turned off” note.","ಸೆಟ್ಟಿಂಗ್ಸ್ → ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್: ಇಂದಿನ ವಿಜೆಟ್ ಅನ್ನು ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡಿ. ಆಫ್ ಇದ್ದಾಗ ವಿಜೆಟ್ ಪುಟ “ಆಫ್ ಆಗಿದೆ” ಎಂಬ ಟಿಪ್ಪಣಿ ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Add to Home Screen","ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ")+':</b> '+K("Settings has “Add app” and “Add widget” buttons, with steps for iPhone, Android and computers. Browsers cannot create the native widgets of the phone widget screen; “Add widget” puts the widget page on your home screen as its own icon.","ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ “ಆಪ್ ಸೇರಿಸಿ” ಮತ್ತು “ವಿಜೆಟ್ ಸೇರಿಸಿ” ಬಟನ್‌ಗಳು, iPhone, Android ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ಗಳ ಹಂತಗಳೊಂದಿಗೆ ಇವೆ. ಫೋನ್ ವಿಜೆಟ್ ಪರದೆಯ ನೇಟಿವ್ ವಿಜೆಟ್‌ಗಳನ್ನು ಬ್ರೌಸರ್ ರಚಿಸಲಾಗದು; “ವಿಜೆಟ್ ಸೇರಿಸಿ” ವಿಜೆಟ್ ಪುಟವನ್ನು ಪ್ರತ್ಯೇಕ ಐಕಾನ್ ಆಗಿ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಹಾಕುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Demo updated","ಡೆಮೊ ನವೀಕರಣ")+':</b> '+K("The feature demo now also covers Purushartha, the unknown-birth-time option, planet display, the widget switch and Add to Home Screen.","ವೈಶಿಷ್ಟ್ಯ ಡೆಮೊ ಈಗ ಪುರುಷಾರ್ಥ, ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ ಆಯ್ಕೆ, ಗ್ರಹ ಪ್ರದರ್ಶನ, ವಿಜೆಟ್ ಸ್ವಿಚ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸುವುದನ್ನೂ ತೋರಿಸುತ್ತದೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v160"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Purushartha tab","ಪುರುಷಾರ್ಥ ಟ್ಯಾಬ್")+':</b> '+K("The Health & Finance tab is now Purushartha with Dharma (education, exams, mentors), Artha (career, jobs, income), Kama (relationship, marriage, family) and Moksha (inclination, sadhana, pilgrimage), each with a Timeline. Health & Finance sits inside it, unchanged. Every reading lists the chart factors used, dasha and transit periods, positives, challenges, precautions, practical guidance, optional free remedies and why it appears. For matching, it links to the Matching tab.","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ಟ್ಯಾಬ್ ಈಗ ಪುರುಷಾರ್ಥ: ಧರ್ಮ (ವಿದ್ಯೆ, ಪರೀಕ್ಷೆ, ಗುರುಗಳು), ಅರ್ಥ (ವೃತ್ತಿ, ಉದ್ಯೋಗ, ಆದಾಯ), ಕಾಮ (ಸಂಬಂಧ, ವಿವಾಹ, ಕುಟುಂಬ) ಮತ್ತು ಮೋಕ್ಷ (ಒಲವು, ಸಾಧನೆ, ತೀರ್ಥಯಾತ್ರೆ), ಪ್ರತಿಯೊಂದಕ್ಕೂ ಕಾಲರೇಖೆ. ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ಇದರೊಳಗೇ ಬದಲಾಗದೆ ಇದೆ. ಪ್ರತಿ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಬಳಸಿದ ಜಾತಕ ಅಂಶಗಳು, ದಶಾ ಮತ್ತು ಸಂಚಾರ ಅವಧಿಗಳು, ಧನಾತ್ಮಕ, ಸವಾಲು, ಮುನ್ನೆಚ್ಚರಿಕೆ, ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ, ಐಚ್ಛಿಕ ಉಚಿತ ಪರಿಹಾರ ಮತ್ತು ಕಾರಣ ಇರುತ್ತವೆ. ಹೊಂದಾಣಿಕೆಗೆ ಹೊಂದಾಣಿಕೆ ಟ್ಯಾಬ್‌ಗೆ ಲಿಂಕ್ ಇದೆ.")+'</li>'+
      '<li><b>'+K("Print / Save as PDF","ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ")+':</b> '+K("The whole Purushartha tab prints on A4 with birth details, ayanamsa, date and disclaimer.","ಪೂರ್ಣ ಪುರುಷಾರ್ಥ ಟ್ಯಾಬ್ ಜನ್ಮ ವಿವರ, ಅಯನಾಂಶ, ದಿನಾಂಕ ಮತ್ತು ಹಕ್ಕುತ್ಯಾಗದೊಂದಿಗೆ A4 ನಲ್ಲಿ ಮುದ್ರಣವಾಗುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Unknown birth time","ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ")+':</b> '+K("The time is no longer pre-filled. Leave it empty or tick “unknown / approximate”; results that need the exact time (Lagna, houses, divisional charts, predictions) are hidden with a clear note.","ಸಮಯ ಇನ್ನು ಮೊದಲೇ ತುಂಬಿರುವುದಿಲ್ಲ. ಖಾಲಿ ಬಿಡಿ ಅಥವಾ “ತಿಳಿದಿಲ್ಲ / ಅಂದಾಜು” ಗುರುತಿಸಿ; ನಿಖರ ಸಮಯ ಬೇಕಾದ ಫಲಿತಾಂಶಗಳು (ಲಗ್ನ, ಭಾವ, ವರ್ಗ ಕುಂಡಲಿ, ಭವಿಷ್ಯ) ಸ್ಪಷ್ಟ ಟಿಪ್ಪಣಿಯೊಂದಿಗೆ ಮರೆಯಾಗುತ್ತವೆ.")+'</li>'+
      '<li><b>'+K("Daylight-saving note","ಹಗಲು ಉಳಿತಾಯ ಟಿಪ್ಪಣಿ")+':</b> '+K("Entering a UTC offset by hand now shows a reminder to use the offset in force at birth, including summer time.","UTC ಆಫ್‌ಸೆಟ್ ಕೈಯಾರೆ ನಮೂದಿಸಿದಾಗ ಜನನ ಸಮಯದಲ್ಲಿ ಜಾರಿಯಲ್ಲಿದ್ದ (ಬೇಸಿಗೆ ಸಮಯ ಸೇರಿ) ಆಫ್‌ಸೆಟ್ ಬಳಸಲು ಜ್ಞಾಪನೆ ಬರುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Printing fix","ಮುದ್ರಣ ತಿದ್ದುಪಡಿ")+':</b> '+K("The privacy notice and pop-ups no longer print on every page.","ಗೌಪ್ಯತಾ ಸೂಚನೆ ಮತ್ತು ಪಾಪ್‌ಅಪ್‌ಗಳು ಇನ್ನು ಪ್ರತಿ ಪುಟದಲ್ಲಿ ಮುದ್ರಣವಾಗುವುದಿಲ್ಲ.")+'</li>'+
      '<li><b>'+K("Round icons","ದುಂಡನೆಯ ಐಕಾನ್‌ಗಳು")+':</b> '+K("One icon set on tabs, sub-tabs and main buttons, with labels kept, a clear active state and 44 px touch targets.","ಟ್ಯಾಬ್, ಉಪ-ಟ್ಯಾಬ್ ಮತ್ತು ಮುಖ್ಯ ಬಟನ್‌ಗಳಲ್ಲಿ ಒಂದೇ ಐಕಾನ್ ಸೆಟ್; ಹೆಸರುಗಳು ಉಳಿದಿವೆ, ಸ್ಪಷ್ಟ ಸಕ್ರಿಯ ಸ್ಥಿತಿ ಮತ್ತು 44 px ಸ್ಪರ್ಶ ಗಾತ್ರ.")+'</li>'+
      '<li><b>'+K("Privacy notice v1.2","ಗೌಪ್ಯತಾ ಸೂಚನೆ v1.2")+':</b> '+K("Now also mentions the unknown-time choice and the widget place; Erase and Withdraw now clear the widget place too.","ಈಗ ತಿಳಿದಿಲ್ಲದ ಸಮಯದ ಆಯ್ಕೆ ಮತ್ತು ವಿಜೆಟ್ ಸ್ಥಳವನ್ನೂ ತಿಳಿಸುತ್ತದೆ; ಅಳಿಸಿ ಮತ್ತು ಹಿಂಪಡೆಯಿರಿ ವಿಜೆಟ್ ಸ್ಥಳವನ್ನೂ ತೆರವುಗೊಳಿಸುತ್ತವೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v155"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Refined design: calm night and light views","ಸುಧಾರಿತ ವಿನ್ಯಾಸ: ಶಾಂತ ರಾತ್ರಿ ಮತ್ತು ಹಗಲು ನೋಟ")+':</b> '+K("New “Royal Indigo & Antique Gold” design system: Sacred Ivory for light view and Royal Midnight for night view, one colour identity, no glow or shine, fine Vedic lattice pattern, solid cards, higher text contrast.","ಹೊಸ “ರಾಯಲ್ ಇಂಡಿಗೋ ಮತ್ತು ಪ್ರಾಚೀನ ಚಿನ್ನ” ವಿನ್ಯಾಸ: ಹಗಲಿಗೆ ಸ್ಯಾಕ್ರೆಡ್ ಐವರಿ, ರಾತ್ರಿಗೆ ರಾಯಲ್ ಮಿಡ್‌ನೈಟ್, ಒಂದೇ ಬಣ್ಣ ಗುರುತು, ಹೊಳಪು ಇಲ್ಲ, ಸೂಕ್ಷ್ಮ ವೈದಿಕ ಜಾಲರಿ, ಘನ ಕಾರ್ಡ್‌ಗಳು, ಹೆಚ್ಚಿನ ಅಕ್ಷರ ಸ್ಪಷ್ಟತೆ.")+'</li>'+
      '<li><b>'+K("Rounded tabs, clear in both views","ದುಂಡನೆಯ ಟ್ಯಾಬ್‌ಗಳು, ಎರಡೂ ನೋಟದಲ್ಲಿ ಸ್ಪಷ್ಟ")+':</b> '+K("Main tabs, sub-tabs and small switches now keep a visible tinted background even when not selected; the selected one is clearly filled. Three levels of navigation look different from each other, in both views.","ಮುಖ್ಯ ಟ್ಯಾಬ್, ಉಪ-ಟ್ಯಾಬ್ ಮತ್ತು ಸಣ್ಣ ಸ್ವಿಚ್‌ಗಳು ಆಯ್ಕೆ ಮಾಡದಿದ್ದರೂ ಕಾಣುವ ಮೃದು ಹಿನ್ನೆಲೆ ಹೊಂದಿವೆ; ಆಯ್ದದ್ದು ಸ್ಪಷ್ಟವಾಗಿ ತುಂಬಿರುತ್ತದೆ. ಮೂರು ಹಂತದ ನ್ಯಾವಿಗೇಶನ್ ಎರಡೂ ನೋಟಗಳಲ್ಲಿ ಬೇರೆ ಬೇರೆಯಾಗಿ ಕಾಣುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("One colour family everywhere","ಎಲ್ಲೆಡೆ ಒಂದೇ ಬಣ್ಣ ಕುಟುಂಬ")+':</b> '+K("Welcome screen, top bar, phone status bar, page bottom and the app icon colour now match. Settings and pop-ups are solid and readable in dark mode.","ಸ್ವಾಗತ ಪರದೆ, ಮೇಲಿನ ಪಟ್ಟಿ, ಫೋನ್ ಸ್ಟೇಟಸ್ ಬಾರ್, ಪುಟದ ಕೆಳಭಾಗ ಮತ್ತು ಆಪ್ ಬಣ್ಣ ಈಗ ಒಂದೇ ರೀತಿ. ಡಾರ್ಕ್ ಮೋಡ್‌ನಲ್ಲಿ ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಪಾಪ್-ಅಪ್‌ಗಳು ಘನವಾಗಿ ಓದಲು ಸುಲಭ.")+'</li>'+
      '<li><b>'+K("Smooth scrolling and tab switching","ಸುಲಭ ಸ್ಕ್ರೋಲ್ ಮತ್ತು ಟ್ಯಾಬ್ ಬದಲಾವಣೆ")+':</b> '+K("Heavy blur and fixed backgrounds were removed, the hour cards swipe sideways so the page always scrolls freely, and tabs change with one short fade.","ಭಾರೀ ಬ್ಲರ್ ಮತ್ತು ಸ್ಥಿರ ಹಿನ್ನೆಲೆ ತೆಗೆಯಲಾಗಿದೆ, ಗಂಟೆಯ ಕಾರ್ಡ್‌ಗಳು ಪಕ್ಕಕ್ಕೆ ಸರಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಪುಟ ಯಾವಾಗಲೂ ಮುಕ್ತವಾಗಿ ಸ್ಕ್ರೋಲ್ ಆಗುತ್ತದೆ; ಟ್ಯಾಬ್‌ಗಳು ಒಂದು ಚಿಕ್ಕ ಮಸುಕು ಪರಿವರ್ತನೆಯೊಂದಿಗೆ ಬದಲಾಗುತ್ತವೆ.")+'</li>'+
      '<li><b>'+K("Fits every phone and foldable","ಎಲ್ಲಾ ಫೋನ್ ಮತ್ತು ಫೋಲ್ಡಬಲ್‌ಗೆ ಹೊಂದುತ್ತದೆ")+':</b> '+K("Tuned for small phones, Galaxy Z Flip, Z Fold cover and inner screens, Apple foldables and landscape. Screen rotation is no longer locked.","ಸಣ್ಣ ಫೋನ್, ಗ್ಯಾಲಕ್ಸಿ Z ಫ್ಲಿಪ್, Z ಫೋಲ್ಡ್ ಹೊರ ಮತ್ತು ಒಳ ಪರದೆ, ಆಪಲ್ ಫೋಲ್ಡಬಲ್ ಮತ್ತು ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್‌ಗೆ ಹೊಂದಿಸಲಾಗಿದೆ. ಪರದೆ ತಿರುಗುವಿಕೆ ಇನ್ನು ಲಾಕ್ ಆಗಿಲ್ಲ.")+'</li>'+
      '<li><b>'+K("Hour-by-hour timings","ಗಂಟೆಯ ಪ್ರಕಾರ ಸಮಯ")+':</b> '+K("The Panchanga tab lists all 24 hours of the chosen day, rated Good (green), Neutral (amber) or Avoid (red), using the hora lord, Rāhu kāla, Yamagaṇḍa, Gulika, Abhijit and Brahma muhūrta.","ಪಂಚಾಂಗ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಆಯ್ದ ದಿನದ 24 ಗಂಟೆಗಳೂ ಹೋರಾ ಅಧಿಪತಿ, ರಾಹು ಕಾಲ, ಯಮಗಂಡ, ಗುಳಿಕ, ಅಭಿಜಿತ್, ಬ್ರಹ್ಮ ಮುಹೂರ್ತದ ಆಧಾರದಲ್ಲಿ ಶುಭ (ಹಸಿರು), ಸಾಮಾನ್ಯ (ಹಳದಿ), ಅಶುಭ (ಕೆಂಪು) ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Your hours by kundali","ಕುಂಡಲಿಯ ಪ್ರಕಾರ ನಿಮ್ಮ ಗಂಟೆಗಳು")+':</b> '+K("Under “Today’s sky on your birth chart”, the hours are rated for the selected profile using the hora lord, your Moon, your lagna and the hour’s rising sign.","“ನಿಮ್ಮ ಜಾತಕದ ಮೇಲೆ ಇಂದಿನ ಆಕಾಶ” ಅಡಿಯಲ್ಲಿ, ಆಯ್ದ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೋರಾ ಅಧಿಪತಿ, ನಿಮ್ಮ ಚಂದ್ರ, ಲಗ್ನ ಮತ್ತು ಆ ಗಂಟೆಯ ಉದಯ ರಾಶಿಯ ಆಧಾರದ ಮೇಲೆ ಗಂಟೆಗಳನ್ನು ಅಳೆಯಲಾಗುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Home-screen widget","ಹೋಮ್ ಸ್ಕ್ರೀನ್ ವಿಜೆಟ್")+':</b> '+K("Open the widget page, then use your browser’s Add to Home Screen. It shows today’s Panchanga, Moon phase and hourly ratings, offline.","ವಿಜೆಟ್ ಪುಟ ತೆರೆದು ಬ್ರೌಸರ್‌ನ “ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ” ಬಳಸಿ. ಇದು ಇಂದಿನ ಪಂಚಾಂಗ, ಚಂದ್ರ ಕಲೆ ಮತ್ತು ಗಂಟೆಯ ರೇಟಿಂಗ್ ಅನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("Health & Finance tab","ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ಟ್ಯಾಬ್")+':</b> '+K("Pick a saved profile for planetary health effects, body areas to care for, current daśā and Saturn transit, precautions, Dhanvantari and Ayurveda remedies, and a wealth and money outlook with yogas, cautions and upcoming periods.","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಆರಿಸಿ: ಗ್ರಹಗಳ ಆರೋಗ್ಯ ಪ್ರಭಾವ, ಕಾಳಜಿ ವಹಿಸಬೇಕಾದ ಅಂಗಗಳು, ಈಗಿನ ದಶಾ ಮತ್ತು ಶನಿ ಸಂಚಾರ, ಮುನ್ನೆಚ್ಚರಿಕೆ, ಧನ್ವಂತರಿ ಮತ್ತು ಆಯುರ್ವೇದ ಪರಿಹಾರ, ಹಾಗೂ ಯೋಗ, ಎಚ್ಚರಿಕೆ ಮತ್ತು ಮುಂದಿನ ಅವಧಿಗಳೊಂದಿಗೆ ಸಂಪತ್ತು ಮತ್ತು ಹಣಕಾಸು ನೋಟ.")+'</li>'+
      '<li><b>'+K("Condition guide","ತೊಂದರೆ ಮಾರ್ಗದರ್ಶಿ")+':</b> '+K("Choose from 14 care topics (blood sugar, heart and blood pressure, thyroid, joints, digestion, headache, stress and sleep, breathing, skin, weight, eyes, kidney, women’s health, immunity) to see the linked planets and houses, diet, herbs, yoga, a planet remedy and when to consult a doctor. Also: areas for routine care, daily routine and season care.","14 ಕಾಳಜಿ ವಿಷಯಗಳಿಂದ ಆರಿಸಿ (ರಕ್ತದ ಸಕ್ಕರೆ, ಹೃದಯ ಮತ್ತು ರಕ್ತದೊತ್ತಡ, ಥೈರಾಯ್ಡ್, ಕೀಲು, ಜೀರ್ಣಕ್ರಿಯೆ, ತಲೆನೋವು, ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ, ಉಸಿರಾಟ, ಚರ್ಮ, ತೂಕ, ಕಣ್ಣು, ಮೂತ್ರಪಿಂಡ, ಮಹಿಳಾ ಆರೋಗ್ಯ, ರೋಗನಿರೋಧಕ ಶಕ್ತಿ): ಸಂಬಂಧಿತ ಗ್ರಹ ಮತ್ತು ಭಾವಗಳು, ಆಹಾರ, ಗಿಡಮೂಲಿಕೆ, ಯೋಗ, ಗ್ರಹ ಪರಿಹಾರ ಮತ್ತು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕಾದ ಸಂದರ್ಭ. ಜೊತೆಗೆ ನಿಯಮಿತ ಕಾಳಜಿಯ ಕ್ಷೇತ್ರಗಳು, ದಿನಚರಿ ಮತ್ತು ಋತು ಆರೈಕೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v15"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Panchanga for any date","ಯಾವುದೇ ದಿನಾಂಕದ ಪಂಚಾಂಗ")+':</b> '+K("Pick any date (1900–2150) and place on the Panchanga tab. Use ‹ › to move one day, add an optional time, or tap Today. Empty time means the current time for today and sunrise for other days.","ಪಂಚಾಂಗ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಯಾವುದೇ ದಿನಾಂಕ (1900–2150) ಮತ್ತು ಸ್ಥಳ ಆರಿಸಿ. ‹ › ಒತ್ತಿ ಒಂದು ದಿನ ಮುಂದೆ/ಹಿಂದೆ ಹೋಗಿ, ಬೇಕಾದರೆ ಸಮಯ ನೀಡಿ, ಅಥವಾ ಇಂದು ಒತ್ತಿ. ಸಮಯ ಖಾಲಿ ಇದ್ದರೆ ಇಂದಿಗೆ ಈಗಿನ ಸಮಯ, ಬೇರೆ ದಿನಕ್ಕೆ ಸೂರ್ಯೋದಯ.")+'</li>'+
      '<li><b>'+K("Moon of the day","ದಿನದ ಚಂದ್ರ")+':</b> '+K("A new card draws the Moon's shadow for the chosen date from the real Sun–Moon angle, with illumination, Moon age, Moon sign, nakshatra, next Full and New Moon, and a 7-day strip of phases. Tap a day to jump to it.","ಆಯ್ದ ದಿನಕ್ಕೆ ಸೂರ್ಯ–ಚಂದ್ರರ ನಿಜವಾದ ಕೋನದಿಂದ ಚಂದ್ರನ ನೆರಳನ್ನು ಬಿಡಿಸುವ ಹೊಸ ಕಾರ್ಡ್: ಪ್ರಕಾಶ, ಚಂದ್ರ ವಯಸ್ಸು, ರಾಶಿ, ನಕ್ಷತ್ರ, ಮುಂದಿನ ಹುಣ್ಣಿಮೆ ಮತ್ತು ಅಮಾವಾಸ್ಯೆ, ಮತ್ತು 7 ದಿನಗಳ ಕಲೆಗಳ ಪಟ್ಟಿ. ಒಂದು ದಿನವನ್ನು ಒತ್ತಿದರೆ ಅಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ.")+'</li>'+
      '<li><b>'+K("New look","ಹೊಸ ವಿನ್ಯಾಸ")+':</b> '+K("A fresh design: night-sky indigo and parchment themes, gold rules, underline tabs, a colour for each Panchanga limb and a redesigned welcome screen. Your palette, font and glass choices in Settings still work.","ಹೊಸ ವಿನ್ಯಾಸ: ರಾತ್ರಿ ಆಕಾಶದ ನೀಲಿ ಮತ್ತು ಪಾರ್ಚ್‌ಮೆಂಟ್ ಥೀಮ್‌ಗಳು, ಚಿನ್ನದ ರೇಖೆಗಳು, ಅಂಡರ್‌ಲೈನ್ ಟ್ಯಾಬ್‌ಗಳು, ಪಂಚಾಂಗದ ಪ್ರತಿ ಅಂಗಕ್ಕೂ ಒಂದು ಬಣ್ಣ ಮತ್ತು ಹೊಸ ಸ್ವಾಗತ ಪರದೆ. ಸೆಟ್ಟಿಂಗ್ಸ್‌ನ ಪ್ಯಾಲೆಟ್, ಫಾಂಟ್ ಮತ್ತು ಗ್ಲಾಸ್ ಆಯ್ಕೆಗಳು ಮೊದಲಿನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.")+'</li>'+
      '<li><b>'+K("Fixes","ತಿದ್ದುಪಡಿಗಳು")+':</b> '+K("Headings no longer say “now” for other dates; weekday, sunrise, Rāhu kāla and the personal sky card follow the chosen date.","ಬೇರೆ ದಿನಾಂಕಕ್ಕೆ ಶೀರ್ಷಿಕೆಗಳಲ್ಲಿ “ಈಗ” ಎಂದು ಬರುವುದಿಲ್ಲ; ವಾರ, ಸೂರ್ಯೋದಯ, ರಾಹು ಕಾಲ ಮತ್ತು ವೈಯಕ್ತಿಕ ಗೋಚಾರ ಕಾರ್ಡ್ ಆಯ್ದ ದಿನಾಂಕವನ್ನು ಅನುಸರಿಸುತ್ತವೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v13"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Enhanced Printed Jyotisha Preview (v13.1)","ಸುಧಾರಿತ ಮುದ್ರಣ / PDF ಜಾತಕ ವಿನ್ಯಾಸ (v13.1)")+
      ':</b> '+K("Added print header banner, ink-friendly paper styling, full sub-tab expansion in print preview, and page-break protection.","ಮುದ್ರಣ ಶೀರ್ಷಿಕೆ ಬ್ಯಾನರ್, ಸ್ಪಷ್ಟ ಮುದ್ರಣ ಬಣ್ಣ, ಎಲ್ಲಾ ವಿಭಾಗಗಳ ಪೂರ್ಣ ಮುದ್ರಣ ಮತ್ತು ಪುಟ ಕತ್ತರಿಸುವಿಕೆಯ ತಡೆಗಟ್ಟುವಿಕೆ ಸೇರಿಸಲಾಗಿದೆ.")+'</li>'+
      '<li><b>'+K("Marriage Life & Daśā Insights","ದಾಂಪತ್ಯ ಜೀವನ ಮತ್ತು ದಶಾ ವಿಶ್ಲೇಷಣೆ")+':</b> '+K("Added 7th House & Lord (Kalatra Bhāva) harmony, Navāṁśa (D9) marital depth, Jaimini Upapada Lagna (UL) alignment, and running Mahādaśā & Daśā Sandhi checks in Matching.","ಹೊಂದಾಣಿಕೆ ಟ್ಯಾಬ್‌ನಲ್ಲಿ 7ನೇ ಭಾವ ಮತ್ತು ಅಧಿಪತಿ (ಕಳತ್ರ ಭಾವ), ನವಾಂಶ (D9) ದಾಂಪತ್ಯ ಆಳ, ಜೈಮಿನಿ ಉಪಪದ ಲಗ್ನ (UL) ಮತ್ತು ನಡೆಯುತ್ತಿರುವ ಮಹಾದಶೆ / ದಶಾ ಸಂಧಿ ಪರಿಶೀಲನೆಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ.")+'</li>'+
      '<li><b>'+K("Comprehensive Marriage Precaution Advisory","ಸಮಗ್ರ ದಾಂಪತ್ಯ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ")+':</b> '+K("Expanded overall assessment with practical guidance on holistic chart reading, health/medical screening, communication, and financial/family alignment.","ಸಮಗ್ರ ಜಾತಕ ವಿಶ್ಲೇಷಣೆ, ಆರೋಗ್ಯ/ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆ, ಮುಕ್ತ ಸಂವಹನ ಮತ್ತು ಕುಟುಂಬ/ಆರ್ಥಿಕ ಸ್ಪಷ್ಟತೆಯ ಬಗ್ಗೆ ವಿವರವಾದ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v12"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Instant Welcome Screen Dismissal & Stability","ತ್ವರಿತ ಸ್ವಾಗತ ಪರದೆ ಮತ್ತು ಸ್ಥಿರತೆ")+':</b> '+K("Fixed touch, click, and keyboard dismissal on the welcome screen, improved Feature Demo step targeting, and added null-safe profile reset/import handlers.","ಸ್ವಾಗತ ಪರದೆಯ ಸ್ಪರ್ಶ/ಕ್ಲಿಕ್ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಲಾಗಿದೆ, ವೈಶಿಷ್ಟ್ಯ ಡೆಮೊ ಹಂತಗಳನ್ನು ಸುಧಾರಿಸಲಾಗಿದೆ ಮತ್ತು ಪ್ರೊಫೈಲ್ ಆಮದು/ಮರುಹೊಂದಿಸುವಿಕೆಯನ್ನು ಸ್ಥಿರಗೊಳಿಸಲಾಗಿದೆ.")+'</li>'+
    '</ul></div>';
  }
  if(val==="v11"){
    return '<div class="ug-box"><ul class="ug-list">'+
      '<li><b>'+K("Profile Dropdown in Basic Details & Hub in Settings","ಮೂಲ ವಿವರಗಳಲ್ಲಿ ಡ್ರಾಪ್‌ಡೌನ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಪ್ರೊಫೈಲ್ ವಿಭಾಗ")+':</b> '+K("Jyotisha form now has a Profile dropdown; full profile search, tags, pin, edit, quick match, and backup live inside Settings.","ಜ್ಯೋತಿಷ್ಯ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಪ್ರೊಫೈಲ್ ಡ್ರಾಪ್‌ಡೌನ್ ಇದೆ; ಹುಡುಕಾಟ, ಗುಂಪು, ಪಿನ್, ಸಂಪಾದನೆ ಮತ್ತು ಬ್ಯಾಕಪ್ ಸೌಲಭ್ಯಗಳು ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿವೆ.")+'</li>'+
      '<li><b>'+K("Previous 6 Months Transits & Today/Tomorrow Only","ಕಳೆದ 6 ತಿಂಗಳ ಬದಲಾವಣೆ ಮತ್ತು ಇಂದು/ನಾಳೆ ಮಾತ್ರ")+':</b> '+K("Panchanga planet transit section includes a dropdown for Upcoming vs Previous (6 months), and the day strip shows Today and Tomorrow only.","ಪಂಚಾಂಗ ಗ್ರಹ ಬದಲಾವಣೆಯಲ್ಲಿ ಮುಂದಿನ/ಹಿಂದಿನ (6 ತಿಂಗಳು) ಡ್ರಾಪ್‌ಡೌನ್ ಇದೆ ಮತ್ತು ದಿನಗಳ ಪಟ್ಟಿ ಇಂದು ಮತ್ತು ನಾಳೆಗೆ ಸೀಮಿತವಾಗಿದೆ.")+'</li>'+
    '</ul></div>';
  }
  return "";
}
function drawSettings(){var _o=sheetEl.querySelector('.sp'),_st=_o?_o.scrollTop:0,_was=sheetEl.classList.contains('open');drawSettings0();var _n=sheetEl.querySelector('.sp');if(_n&&_was){_n.style.transition='none';_n.scrollTop=_st}}
function drawSettings0(){
  var l=profiles(),ai=activeIndex(),pal=root.getAttribute("data-palette")||"saffron",uis=root.getAttribute("data-ui")||"solid",blurVal=+(store("jd-blur")!==null?store("jd-blur"):(uis==="glass"?20:0)),solidVal=+(store("jd-solid")!==null?store("jd-solid"):(uis==="glass"?64:100)),strc=root.getAttribute("data-stretch")||"on",fnt=root.getAttribute("data-font")||"sans",fs=store("jd-fs")||"1",md=themeMode();
  var h='<div class="sp" role="dialog" aria-modal="true"><div class="sh"><h2>'+K("Settings","ಸೆಟ್ಟಿಂಗ್ಸ್")+' <span class="pm-cnt">'+esc(APP_VERSION)+'</span></h2><button class="xb" id="shClose" aria-label="Close">✕</button></div>';
  h+='<p class="hint">'+K("App Version: ","ಆಪ್ ಆವೃತ್ತಿ: ")+'<b>'+esc(APP_VERSION)+'</b> · '+K("Offline Vedic Astrology & Panchanga","ಆಫ್‌ಲೈನ್ ಪಂಚಾಂಗ ಮತ್ತು ಜ್ಯೋತಿಷ್ಯ")+'</p>';
  h+='<h3>'+K("What’s new in the update","ಅಪ್‌ಡೇಟ್‌ನಲ್ಲಿ ಹೊಸದೇನಿದೆ")+'</h3>'+
    '<select id="whatsNewSel" style="border-radius:999px;padding:8px 14px">'+
      '<option value=""'+(whatsNewSelVal===""?' selected':'')+'>'+K("— Select to view what’s new —","— ಹೊಸದೇನಿದೆ ನೋಡಲು ಆರಿಸಿ —")+'</option>'+
      '<option value="v161"'+(whatsNewSelVal==="v161"?' selected':'')+'>'+K("v16.1 (Latest) — Planet Display, Widget Switch, Add to Home Screen","v16.1 (ಹೊಸದು) — ಗ್ರಹ ಪ್ರದರ್ಶನ, ವಿಜೆಟ್ ಸ್ವಿಚ್, ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ")+'</option>'+
      '<option value="v160"'+(whatsNewSelVal==="v160"?' selected':'')+'>'+K("v16.0 — Purushartha, Unknown Birth Time, Round Icons, A4 Print","v16.0 — ಪುರುಷಾರ್ಥ, ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ, ದುಂಡನೆಯ ಐಕಾನ್, A4 ಮುದ್ರಣ")+'</option>'+
    '</select>'+whatsNewDetailsHtml(whatsNewSelVal);

  h+='<h3>'+K("Demo of features & User guide","ವೈಶಿಷ್ಟ್ಯಗಳ ಡೆಮೊ ಮತ್ತು ಬಳಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ")+'</h3><div class="pills">'+
    '<button type="button" data-demo="on" class="demo-pill '+(demoOn?'on':'')+'">▶ '+K("Demo: On","ಡೆಮೊ: ಚಾಲಿತ")+'</button>'+
    '<button type="button" data-demo="off" class="demo-pill '+(!demoOn?'on':'')+'">⏹ '+K("Demo: Off","ಡೆಮೊ: ನಿಲ್ಲಿಸಿ")+'</button>'+
    '<button type="button" id="ugToggle" class="'+(ugOpen?'on':'')+'">📖 '+K("User Guide","ಬಳಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ")+(ugOpen?' ▴':' ▾')+'</button>'+
  '</div>'+(ugOpen?userGuideHtml():'');

  /* Full Saved Profiles Management Hub inside Settings */
  h+='<div class="pm-drawer" style="margin-top:16px">'+
    '<div class="pm-head"><h3 style="margin:0">'+K("Saved profiles & management","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳು ಮತ್ತು ನಿರ್ವಹಣೆ")+'</h3><span class="pm-cnt" id="shProfCount">'+l.length+'</span></div>'+
    (l.length>=2?'<div class="pm-tools"><input type="search" class="pm-search" id="shProfSearch" value="'+esc(profSearchQ)+'" autocomplete="off" placeholder="'+K("Search name, rāśi, nakshatra, place…","ಹೆಸರು, ರಾಶಿ, ನಕ್ಷತ್ರ, ಸ್ಥಳ ಹುಡುಕಿ…")+'"><div class="pm-tags" id="shProfCatBar">'+
      PROF_CATS.map(function(c){return '<button type="button" data-shpcat="'+c[0]+'" class="'+(profFilterCat===c[0]?'on':'')+'">'+K(c[1],c[2])+'</button>'}).join("")+
    '</div></div>':'')+
    '<div id="shProfList"></div>'+
    '<div id="shProfQm"></div>'+
    '<div class="btns" style="margin-top:8px">'+
      '<button type="button" class="btn ghost sm" id="shExpBtn">'+t("export")+'</button>'+
      '<button type="button" class="btn ghost sm" id="shImpBtn">'+t("import")+'</button>'+
      '<button type="button" class="btn ghost sm" id="shIoBtn">⇄ '+K("Backup / Share","ಬ್ಯಾಕಪ್ / ಹಂಚಿಕೆ")+'</button>'+
    '</div>'+
    '<div id="shProfIo" style="display:none"></div>'+
    '<p class="hint" style="margin-top:8px">'+K("Tap a profile to activate it for Jyotisha & Panchanga; star (★) to pin, edit (✎) notes/group, or delete (✕).","ಜ್ಯೋತಿಷ್ಯ ಮತ್ತು ಪಂಚಾಂಗಕ್ಕೆ ಸಕ್ರಿಯಗೊಳಿಸಲು ಪ್ರೊಫೈಲ್ ಒತ್ತಿ; ಪಿನ್ (★), ಸಂಪಾದನೆ (✎) ಅಥವಾ ಅಳಿಸಲು (✕) ಬಳಸಿ.")+'</p>'+
  '</div>';

  h+='<div class="set-sec">'+K("Appearance & display","ವಿನ್ಯಾಸ ಮತ್ತು ಪ್ರದರ್ಶನ")+'</div>';
  h+='<h3>'+K("Mode","ಮೋಡ್")+'</h3><div class="pills">'+[["auto","Auto","ಸ್ವಯಂ"],["light","Light","ಹಗಲು"],["dark","Dark","ರಾತ್ರಿ"]].map(function(m){return '<button data-md="'+m[0]+'" class="'+(md===m[0]?'on':'')+'">'+K(m[1],m[2])+'</button>'}).join("")+'</div>';
  h+='<h3>'+K("UI surface style (Blur & Solid)","ವಿನ್ಯಾಸ ಶೈಲಿ (ಮಸುಕು ಮತ್ತು ಘನತೆ)")+'</h3><div class="pills">'+UI_STYLES.map(function(u){return '<button data-ui="'+u[0]+'" class="'+(uis===u[0]?'on':'')+'">'+K(u[1],u[2])+'</button>'}).join("")+'</div>'+
    '<div class="slrow"><label for="blurRange">'+K("Blur intensity","ಮಸುಕು ಪ್ರಮಾಣ")+'</label><input id="blurRange" type="range" min="0" max="36" step="1" value="'+blurVal+'"><b id="blurOut">'+blurVal+'px</b></div>'+
    '<div class="slrow"><label for="solidRange">'+K("Solid opacity","ಘನತೆ (Opacity)")+'</label><input id="solidRange" type="range" min="30" max="100" step="2" value="'+solidVal+'"><b id="solidOut">'+solidVal+'%</b></div>';
  h+='<h3>'+K("Stretch effect","ಹಿಗ್ಗುವಿಕೆ (ಸ್ಟ್ರೆಚ್) ಪರಿಣಾಮ")+'</h3><div class="pills">'+[["on","On (Elastic)","ಚಾಲಿತ"],["off","Off","ನಿಲ್ಲಿಸಿ"]].map(function(s){return '<button data-str="'+s[0]+'" class="'+(strc===s[0]?'on':'')+'">'+K(s[1],s[2])+'</button>'}).join("")+'</div>';
  h+='<h3>'+K("Colour theme","ಬಣ್ಣದ ಥೀಮ್")+'</h3><div class="pills">'+PALETTES.map(function(p){return '<button class="sw '+(pal===p[0]?'on':'')+'" data-pal="'+p[0]+'"><i style="background:'+p[3]+'"></i>'+K(p[1],p[2])+'</button>'}).join("")+'</div>';
  h+='<h3>'+K("Language","ಭಾಷೆ")+'</h3><div class="pills"><button data-lg="en" class="'+(lang==="en"?'on':'')+'">English</button><button data-lg="kn" class="'+(lang==="kn"?'on':'')+'">ಕನ್ನಡ</button></div>';
  h+='<h3>'+K("Font style","ಅಕ್ಷರ ಶೈಲಿ")+'</h3><div class="pills">'+FONTS.map(function(fn){return '<button data-fn="'+fn[0]+'" class="'+(fnt===fn[0]?'on':'')+'">'+K(fn[1],fn[2])+'</button>'}).join("")+'</div>';
  h+='<h3>'+K("Text size","ಅಕ್ಷರ ಗಾತ್ರ")+'</h3><div class="pills">'+FS.map(function(f){return '<button data-fs="'+f[0]+'" class="'+(fs===f[0]?'on':'')+'">'+f[1]+'</button>'}).join("")+'</div>';
  h+='<h3>'+K("Chart style","ಕುಂಡಲಿ ಶೈಲಿ")+'</h3><div class="pills"><button data-cs="north" class="'+(chartStyle==="north"?'on':'')+'">'+t("north")+'</button><button data-cs="south" class="'+(chartStyle==="south"?'on':'')+'">'+t("south")+'</button></div>';
  h+=planetSettingsHtml();
  h+=homeSettingsHtml();
  h+='<div class="set-sec">'+K("Privacy & contact","ಗೌಪ್ಯತೆ ಮತ್ತು ಸಂಪರ್ಕ")+'</div>';
  h+=privacySettingsHtml();
  h+='<div class="credit">'+K('✦ This app was designed by <b>Anagha M N</b> with the help of <b>Claude</b>.','✦ ಈ ಆ್ಯಪ್ ಅನ್ನು <b>ಅನಘ ಎಂ. ಎನ್.</b> ಅವರು <b>Claude</b> ಸಹಾಯದಿಂದ ವಿನ್ಯಾಸಗೊಳಿಸಿದ್ದಾರೆ.')+'</div></div>';
  sheetEl.innerHTML=h;

  $("#shClose").onclick=closeSettings;
  var wns=$("#whatsNewSel");if(wns)wns.onchange=function(){whatsNewSelVal=this.value;drawSettings()};
  $$("[data-demo]",sheetEl).forEach(function(b){b.onclick=function(){setDemoMode(b.dataset.demo==="on")}});
  var ugt=$("#ugToggle");if(ugt)ugt.onclick=function(){ugOpen=!ugOpen;drawSettings()};

  /* Populate & bind Settings Saved Profiles list */
  var shList=$("#shProfList"),shQm=$("#shProfQm");
  if(shList){
    var q=profSearchQ.trim().toLowerCase();
    var activeK=current?pKey(current.inp):(store("jd-active")||"");
    var filtered=l.map(function(p,idx){return {p:p,idx:idx}}).filter(function(item){
      var p=item.p;
      if(profFilterCat==="pin"&&!p.pin)return false;
      if(profFilterCat!=="all"&&profFilterCat!=="pin"&&(p.cat||"family")!==profFilterCat)return false;
      if(!q)return true;
      var m=p.meta||{};
      return ([p.name||"",p.y,p.note||"",p.placeEn||"",p.placeKn||"",
        m.ms!==undefined?RA_EN[m.ms]+" "+RA_KN[m.ms]:"",
        m.nn!==undefined?NK_EN[m.nn]+" "+NK_KN[m.nn]:""].join(" ").toLowerCase()).indexOf(q)>-1;
    });
    if(!l.length){
      shList.innerHTML='<p class="hint">'+t("none_saved")+'</p>';
    }else if(!filtered.length){
      shList.innerHTML='<p class="hint">'+K("No matching profiles found.","ಹೊಂದುವ ಪ್ರೊಫೈಲ್ ಕಂಡುಬಂದಿಲ್ಲ.")+'</p>';
    }else{
      shList.innerHTML=filtered.map(function(item){
        var p=item.p,i=item.idx,isAct=(pKey(p)===activeK);
        if(!p.meta)enrichProfile(p);
        var m=p.meta,ini=firstGlyph(p.name||"?").toUpperCase();
        var z=function(n){return n<10?"0"+n:n};
        var isDef=!!(p.uid&&p.uid===store("jd-default"));
        var badges=(isDef?'<span class="pbadge dflt">⌂ '+t("is_default")+'</span>':'')+'<span class="pbadge cat">'+esc(catLabel(p.cat||"family"))+'</span>';
        if(m&&m.ms!==undefined)badges+='<span class="pbadge">'+rn(m.ms)+' · '+nn(m.nn)+' '+m.np+'</span>';
        if(p.note)badges+='<span class="pbadge">📝 '+esc(p.note)+'</span>';
        return '<div class="pcard'+(isAct?' act':'')+(isDef?' isdef':'')+'">'+
          '<div class="pav" data-shopen="'+i+'">'+esc(ini)+'</div>'+
          '<div class="pinfo" data-shopen="'+i+'">'+
            '<div class="pname">'+(isAct?'✔ ':'')+(p.pin?'<span style="color:var(--accent)">★ </span>':'')+esc(p.name||t("unnamed"))+'</div>'+
            '<div class="pmeta">'+z(p.d)+"-"+z(p.mo)+"-"+p.y+' · '+(p.tu?K("time unknown","ಸಮಯ ಗೊತ್ತಿಲ್ಲ"):z(p.hh)+":"+z(p.mm)+(p.ta?K(" (approx.)"," (ಅಂದಾಜು)"):""))+'</div>'+
            '<div class="pbadges">'+badges+'</div>'+
          '</div>'+
          '<div class="pacts">'+
            '<button type="button" class="picon def'+(isDef?' on':'')+'" data-shdef="'+(p.uid||"")+'" title="'+esc(t("set_default"))+'">⌂</button>'+
            '<button type="button" class="picon pin'+(p.pin?' on':'')+'" data-shpin="'+i+'" title="Pin">★</button>'+
            '<button type="button" class="picon" data-shedit="'+i+'" title="Edit">✎</button>'+
            '<button type="button" class="picon del" data-shdel="'+i+'" title="Delete">✕</button>'+
          '</div>'+
        '</div>';
      }).join("");
    }
    $$("[data-shopen]",shList).forEach(function(el){
      el.onclick=function(){
        var idx=+el.dataset.shopen;
        activateProfile(idx);
        if(activeTab==="today")renderToday();
        drawSettings();
      };
    });
    $$("[data-shdef]",shList).forEach(function(b){
      b.onclick=function(e){e.stopPropagation();if(b.dataset.shdef)setDefaultProfile(b.dataset.shdef)};
    });
    $$("[data-shpin]",shList).forEach(function(b){
      b.onclick=function(e){
        e.stopPropagation();
        var arr=profiles(),idx=+b.dataset.shpin;if(!arr[idx])return;
        arr[idx].pin=!arr[idx].pin;
        store("jd-profiles",JSON.stringify(arr));
        fillProfileSelects();updateProfBadge();drawSettings();
      };
    });
    $$("[data-shedit]",shList).forEach(function(b){
      b.onclick=function(e){
        e.stopPropagation();
        var arr=profiles(),idx=+b.dataset.shedit,p=arr[idx];if(!p)return;
        var io=$("#shProfIo");io.style.display="block";
        io.innerHTML='<div class="pm-drawer"><h3>'+K("Edit Saved Profile","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ")+'</h3>'+
          '<label>'+t("name")+'</label><input id="shedName" type="text" value="'+esc(p.name||"")+'">'+
          '<label>'+K("Group / Tag","ಗುಂಪು / ಸಂಬಂಧ")+'</label><select id="shedCat">'+
          PROF_CATS.slice(2).map(function(c){return '<option value="'+c[0]+'"'+((p.cat||"family")===c[0]?' selected':'')+'>'+K(c[1],c[2])+'</option>'}).join("")+'</select>'+
          '<label>'+K("Personal Note","ವೈಯಕ್ತಿಕ ಟಿಪ್ಪಣಿ")+'</label><input id="shedNote" type="text" value="'+esc(p.note||"")+'">'+
          '<div class="btns" style="margin-top:8px">'+
            '<button type="button" class="btn sm" id="shedSave">'+K("Save Changes","ಉಳಿಸಿ")+'</button>'+
            '<button type="button" class="btn ghost sm" id="shedDup">'+K("Duplicate","ನಕಲು ಮಾಡಿ")+'</button>'+
            '<button type="button" class="btn ghost sm" id="shedCancel">'+K("Cancel","ರದ್ದು")+'</button>'+
          '</div></div>';
        $("#shedSave").onclick=function(){
          p.name=$("#shedName").value.trim()||t("unnamed");p.cat=$("#shedCat").value;p.note=$("#shedNote").value.trim();
          store("jd-profiles",JSON.stringify(arr));fillProfileSelects();updateProfBadge();drawSettings();
        };
        $("#shedDup").onclick=function(){
          var cp=JSON.parse(JSON.stringify(p));cp.name=(cp.name||t("unnamed"))+" (Copy)";cp.pin=false;
          arr.splice(idx+1,0,cp);store("jd-profiles",JSON.stringify(arr));fillProfileSelects();drawSettings();
        };
        $("#shedCancel").onclick=function(){io.style.display="none"};
      };
    });
    $$("[data-shdel]",shList).forEach(function(b){
      b.onclick=function(e){
        e.stopPropagation();
        var arr=profiles(),idx=+b.dataset.shdel,removed=arr[idx];if(!removed)return;
        _lastDeleted={item:removed,idx:idx};arr.splice(idx,1);
        if(editingProfIdx===idx)editingProfIdx=-1;
        store("jd-profiles",JSON.stringify(arr));fillProfileSelects();updateProfBadge();drawSettings();
        showUndoToast(K("Deleted “"+(removed.name||"Profile")+"”","“"+(removed.name||"ಪ್ರೊಫೈಲ್")+"” ಅಳಿಸಲಾಗಿದೆ"),function(){
          if(!_lastDeleted)return;
          var cur=profiles();cur.splice(Math.min(_lastDeleted.idx,cur.length),0,_lastDeleted.item);
          _lastDeleted=null;store("jd-profiles",JSON.stringify(cur));fillProfileSelects();updateProfBadge();drawSettings();
        });
      };
    });
  }
  if(shQm){
    if(l.length>=2){
      var opts=l.map(function(p,i){return '<option value="'+i+'">'+esc(p.name||t("unnamed"))+'</option>'}).join("");
      shQm.innerHTML='<div style="font-size:12.5px;font-weight:700;color:var(--accent);margin-top:8px">'+K("⚡ Quick Match Saved Profiles","⚡ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳ ತ್ವರಿತ ಹೊಂದಾಣಿಕೆ")+'</div>'+
        '<div class="pm-qmatch"><select id="shQmG">'+opts+'</select><select id="shQmB">'+opts+'</select><button type="button" class="btn sm" id="shQmGo">'+K("Match","ಹೊಂದಿಸಿ")+'</button></div>';
      $("#shQmB").value="1";
      $("#shQmGo").onclick=function(){
        var go=l[+$("#shQmG").value],bo=l[+$("#shQmB").value];if(!go||!bo)return;
        fillFields("g-",go);fillFields("b-",bo);closeSettings();
        var tb=$('.tabs button[data-t="match"]');if(tb)tb.click();
        $("#mform").dispatchEvent(new Event("submit",{cancelable:true}));
      };
    }else shQm.innerHTML="";
  }
  var shps=$("#shProfSearch");if(shps)shps.oninput=function(){profSearchQ=this.value;drawSettings()};
  $$("[data-shpcat]",sheetEl).forEach(function(b){b.onclick=function(){profFilterCat=b.dataset.shpcat;drawSettings()}});
  if($("#shExpBtn"))$("#shExpBtn").onclick=exportProfiles;
  if($("#shImpBtn"))$("#shImpBtn").onclick=triggerImportProfiles;
  if($("#shIoBtn"))$("#shIoBtn").onclick=function(){
    var io=$("#shProfIo");if(io.style.display==="block"){io.style.display="none";return}
    var jsonStr=JSON.stringify(profiles()),shareUrl="";
    try{var curObj=current?current.inp:readFields("","ayan");shareUrl=location.href.split("#")[0]+"#p="+btoa(unescape(encodeURIComponent(JSON.stringify(curObj))))}catch(e){}
    io.style.display="block";
    io.innerHTML='<div class="pm-drawer"><h3>'+K("Clipboard Backup & Offline Share Link","ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಬ್ಯಾಕಪ್ ಮತ್ತು ಹಂಚಿಕೆ ಲಿಂಕ್")+'</h3>'+
      (shareUrl?'<label>'+K("Shareable Link","ಹಂಚಿಕೆ ಲಿಂಕ್")+'</label><input id="shShareUrl" type="text" readonly value="'+esc(shareUrl)+'">':'')+
      '<label>'+K("JSON Backup","JSON ಬ್ಯಾಕಪ್")+'</label><textarea id="shJsonArea">'+esc(jsonStr)+'</textarea>'+
      '<div class="btns" style="margin-top:8px">'+
        (shareUrl?'<button type="button" class="btn sm" id="shCopyLink">'+K("Copy Link","ಲಿಂಕ್ ನಕಲಿಸಿ")+'</button>':'')+
        '<button type="button" class="btn ghost sm" id="shCopyJson">'+K("Copy JSON","JSON ನಕಲಿಸಿ")+'</button>'+
        '<button type="button" class="btn ghost sm" id="shRestoreJson">'+K("Restore","ಮರುಸ್ಥಾಪಿಸಿ")+'</button>'+
      '</div></div>';
    if($("#shCopyLink"))$("#shCopyLink").onclick=function(){var u=$("#shShareUrl");u.select();try{navigator.clipboard.writeText(u.value)}catch(e){document.execCommand("copy")}showUndoToast(K("Chart link copied!","ಜಾತಕ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ!"))};
    $("#shCopyJson").onclick=function(){var a=$("#shJsonArea");a.select();try{navigator.clipboard.writeText(a.value)}catch(e){document.execCommand("copy")}showUndoToast(K("Profiles JSON copied!","ಪ್ರೊಫೈಲ್ JSON ನಕಲಿಸಲಾಗಿದೆ!"))};
    $("#shRestoreJson").onclick=function(){
      try{
        var arr=JSON.parse($("#shJsonArea").value);if(!Array.isArray(arr))throw 0;arr=safeProfileList(arr);
        arr=arr.map(enrichProfile);
        var seen={},merged=[];arr.concat(profiles()).forEach(function(o){var k=pKey(o);if(!seen[k]){seen[k]=1;merged.push(o)}});
        store("jd-profiles",JSON.stringify(merged));fillProfileSelects();updateProfBadge();drawSettings();
        showUndoToast(K("Restored "+arr.length+" profile(s)","ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ: "+arr.length));
      }catch(e){$("#err").textContent=t("err_file")}
    };
  };

  $$("[data-md]",sheetEl).forEach(function(b){b.onclick=function(){setMode(b.dataset.md);drawSettings()}});
  $$("[data-ui]",sheetEl).forEach(function(b){b.onclick=function(){setUiStyle(b.dataset.ui);drawSettings()}});
  var br=$("#blurRange"),sr=$("#solidRange");
  if(br)br.oninput=function(){
    var v=+this.value;$("#blurOut").textContent=v+"px";setBlur(v);
    if(v>0&&root.getAttribute("data-ui")!=="glass"){setUiStyle("glass",true);$$("[data-ui]",sheetEl).forEach(function(x){x.classList.toggle("on",x.dataset.ui==="glass")})}
    else if(v===0&&+(sr?sr.value:100)===100){setUiStyle("solid",true);$$("[data-ui]",sheetEl).forEach(function(x){x.classList.toggle("on",x.dataset.ui==="solid")})}
  };
  if(sr)sr.oninput=function(){
    var v=+this.value;$("#solidOut").textContent=v+"%";setSolid(v);
    if(v<100&&root.getAttribute("data-ui")!=="glass"){setUiStyle("glass",true);$$("[data-ui]",sheetEl).forEach(function(x){x.classList.toggle("on",x.dataset.ui==="glass")})}
    else if(v===100&&+(br?br.value:0)===0){setUiStyle("solid",true);$$("[data-ui]",sheetEl).forEach(function(x){x.classList.toggle("on",x.dataset.ui==="solid")})}
  };
  $$("[data-str]",sheetEl).forEach(function(b){b.onclick=function(){setStretch(b.dataset.str);drawSettings()}});
  $$("[data-pal]",sheetEl).forEach(function(b){b.onclick=function(){setPalette(b.dataset.pal);drawSettings()}});
  $$("[data-lg]",sheetEl).forEach(function(b){b.onclick=function(){setLang(b.dataset.lg);drawSettings()}});
  $$("[data-fn]",sheetEl).forEach(function(b){b.onclick=function(){setFont(b.dataset.fn);drawSettings()}});
  $$("[data-fs]",sheetEl).forEach(function(b){b.onclick=function(){setFs(b.dataset.fs);drawSettings()}});
  $$("[data-cs]",sheetEl).forEach(function(b){b.onclick=function(){chartStyle=b.dataset.cs;store("jd-style",chartStyle);if(current)render(current);if(activeTab==="today")renderToday();drawSettings()}});
  bindHomeSettings();
}
function openSettings(){drawSettings();sheetEl.classList.add("open");document.body.classList.add("noscroll")}
function closeSettings(){sheetEl.classList.remove("open");document.body.classList.remove("noscroll")}
sheetEl.addEventListener("click",function(e){if(e.target===sheetEl)closeSettings()});
addEventListener("keydown",function(e){if(e.key==="Escape")closeSettings()});
$("#profBtn").onclick=openSettings;
setPalette(store("jd-palette")||"saffron");
(function(){
  var u=store("jd-ui")||"solid";
  setUiStyle(u,true);
  var b=store("jd-blur"),s=store("jd-solid");
  setBlur(b!==null?+b:(u==="glass"?20:0));
  setSolid(s!==null?+s:(u==="glass"?64:100));
})();
setStretch(store("jd-stretch")||"on");
setFont(store("jd-font")||"sans");
setFs(store("jd-fs")||"1");

/* ---------- swipe between tabs ---------- */
(function(){
  var sx=0,sy=0,st=0,ok=false;
  function blocked(el){
    while(el&&el!==document.body&&el.nodeType===1){
      if(el.id==="profBtn")return true;
      var tg=el.tagName;if(tg==="INPUT"||tg==="SELECT"||tg==="TEXTAREA")return true;
      if(el.classList&&el.classList.contains("jtabs-wrap"))return true;
      if(el.scrollWidth>el.clientWidth+2){var ox=getComputedStyle(el).overflowX;if(ox==="auto"||ox==="scroll")return true}
      el=el.parentNode;
    }
    return false;
  }
  document.addEventListener("touchstart",function(e){
    if(e.touches.length!==1||sheetEl.classList.contains("open")){ok=false;return}
    var p=e.touches[0];sx=p.clientX;sy=p.clientY;st=Date.now();ok=!blocked(e.target);
  },{passive:true});
  document.addEventListener("touchend",function(e){
    if(!ok)return;ok=false;
    var p=e.changedTouches[0],dx=p.clientX-sx,dy=p.clientY-sy;
    if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.6||Date.now()-st>800)return;
    var btns=$$("#tabs button"),i=0;
    btns.forEach(function(b,k){if(b.classList.contains("on"))i=k});
    var n=i+(dx<0?1:-1);
    if(n>=0&&n<btns.length){btns[n].click();window.scrollTo({top:0,behavior:"smooth"})}
  },{passive:true});
})();

