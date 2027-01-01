/* Sanatana Panchanga — Privacy notice, consent and data rights (DPDP Act 2023) */
"use strict";
/* =====================================================================
   v14 — PRIVACY NOTICE, CONSENT & DATA RIGHTS (DPDP Act, 2023) + PWA hooks
   ===================================================================== */
var PV_VER="1.3",PV_DATE="1 Jan 2027",DEV_MAIL="Anaghamn621@gmail.com";
var PV_KEYS=["jd-profiles","jd-active","jd-default","jd-recent","jd-sharename","jd-today-city","jd-today-custom","jd-wplace"];
function pvRaw(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function pvConsent(){return pvRaw("jd-consent")}
function pvEraseData(){PV_KEYS.forEach(function(k){try{localStorage.removeItem(k)}catch(e){}})}
function pvNoticeHtml(inConsent){
  var li=function(en,kn){return '<li>'+K(en,kn)+'</li>'};
  return '<ol class="pv-list">'+
   li("<b>What data:</b> only what you type — name (optional), gender, date, time and place of birth, notes / group tags, and the profiles you save. You may leave the birth time empty or mark it approximate; that choice is saved with the profile. The Purushartha, Health & Finance and widget pages are calculated on your device from your saved profiles; the widget also remembers the place you pick. Also app preferences (language, theme, chart style, planet display, widget on/off).","<b>ಯಾವ ಮಾಹಿತಿ:</b> ನೀವು ನಮೂದಿಸುವುದು ಮಾತ್ರ — ಹೆಸರು (ಐಚ್ಛಿಕ), ಲಿಂಗ, ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ, ಟಿಪ್ಪಣಿ/ಗುಂಪು ಮತ್ತು ನೀವು ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳು. ಜನ್ಮ ಸಮಯವನ್ನು ಖಾಲಿ ಬಿಡಬಹುದು ಅಥವಾ ಅಂದಾಜು ಎಂದು ಗುರುತಿಸಬಹುದು; ಆ ಆಯ್ಕೆ ಪ್ರೊಫೈಲ್‌ನೊಂದಿಗೆ ಉಳಿಯುತ್ತದೆ. ಪುರುಷಾರ್ಥ, ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ಹಾಗೂ ವಿಜೆಟ್ ಪುಟಗಳು ನಿಮ್ಮ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳಿಂದ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಲೆಕ್ಕಿಸಲಾಗುತ್ತವೆ; ವಿಜೆಟ್ ನೀವು ಆರಿಸಿದ ಸ್ಥಳವನ್ನೂ ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಜೊತೆಗೆ ಆಪ್ ಆದ್ಯತೆಗಳು (ಭಾಷೆ, ಥೀಮ್, ಕುಂಡಲಿ ಶೈಲಿ, ಗ್ರಹ ಪ್ರದರ್ಶನ, ವಿಜೆಟ್ ಆನ್/ಆಫ್).")+
   li("<b>Why:</b> to calculate your horoscope, panchanga and kundali matching, and to remember your saved profiles on this device. Nothing else.","<b>ಏಕೆ:</b> ನಿಮ್ಮ ಜಾತಕ, ಪಂಚಾಂಗ, ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ ಲೆಕ್ಕಿಸಲು ಮತ್ತು ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ನೆನಪಿಡಲು. ಬೇರೆ ಯಾವುದಕ್ಕೂ ಅಲ್ಲ.")+
   li("<b>Where it stays:</b> only in this browser's local storage on this device. The app has no server, account, analytics, advertising or tracking, and it makes no network request with your data. The developer cannot see your data.","<b>ಎಲ್ಲಿರುತ್ತದೆ:</b> ಈ ಸಾಧನದ ಬ್ರೌಸರ್ ಸ್ಥಳೀಯ ಸಂಗ್ರಹದಲ್ಲಿ ಮಾತ್ರ. ಆಪ್‌ಗೆ ಸರ್ವರ್, ಖಾತೆ, ಅನಾಲಿಟಿಕ್ಸ್, ಜಾಹೀರಾತು ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ; ನಿಮ್ಮ ಮಾಹಿತಿಯೊಂದಿಗೆ ಯಾವುದೇ ನೆಟ್‌ವರ್ಕ್ ವಿನಂತಿ ಮಾಡುವುದಿಲ್ಲ. ಡೆವಲಪರ್‌ಗೆ ನಿಮ್ಮ ಮಾಹಿತಿ ಕಾಣುವುದಿಲ್ಲ.")+
   li("<b>Sharing:</b> never automatic. A match QR carries your full Kundali (9 grahas and Lagna), role and an optional name, scrambled (not encrypted). It stores no birth date, time or place, though these could be estimated by decoding the chart. Files you export stay on your device.","<b>ಹಂಚಿಕೆ:</b> ತಾನಾಗಿ ಎಂದಿಗೂ ಇಲ್ಲ. ಹೊಂದಾಣಿಕೆ QR ನಲ್ಲಿ ನಿಮ್ಮ ಪೂರ್ಣ ಕುಂಡಲಿ, ಪಾತ್ರ ಮತ್ತು ಐಚ್ಛಿಕ ಹೆಸರು ಮರೆಮಾಡಿ ಇರುತ್ತದೆ (ಎನ್‌ಕ್ರಿಪ್ಟ್ ಅಲ್ಲ). ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಇರುವುದಿಲ್ಲ; ಆದರೆ ಕುಂಡಲಿ ಡಿಕೋಡ್ ಮಾಡಿ ಅಂದಾಜಿಸಬಹುದು. ರಫ್ತು ಮಾಡಿದ ಫೈಲ್‌ಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತವೆ."),
   li("<b>Your rights:</b> access / export (Settings → Privacy & data → Export), correction (edit and re-save a profile), erasure (Erase all my data) and withdrawal of consent at any time — as easy as giving it.","<b>ನಿಮ್ಮ ಹಕ್ಕುಗಳು:</b> ಮಾಹಿತಿ ಪಡೆಯುವುದು / ರಫ್ತು (ಸೆಟ್ಟಿಂಗ್ಸ್ → ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ → ರಫ್ತು), ತಿದ್ದುಪಡಿ (ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ ಮತ್ತೆ ಉಳಿಸಿ), ಅಳಿಸುವಿಕೆ (ನನ್ನ ಎಲ್ಲಾ ಮಾಹಿತಿ ಅಳಿಸಿ) ಮತ್ತು ಯಾವ ಸಮಯದಲ್ಲಾದರೂ ಸಮ್ಮತಿ ಹಿಂಪಡೆಯುವುದು — ಸಮ್ಮತಿ ನೀಡುವಷ್ಟೇ ಸುಲಭ.")+
   li("<b>Children:</b> enter details of a person under 18 only as their parent / guardian or with their parent's / guardian's consent.","<b>ಮಕ್ಕಳು:</b> 18 ವರ್ಷದೊಳಗಿನವರ ವಿವರಗಳನ್ನು ಅವರ ಪೋಷಕ/ಪಾಲಕರಾಗಿ ಅಥವಾ ಪೋಷಕರ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಮಾತ್ರ ನಮೂದಿಸಿ.")+
   li("<b>Retention:</b> until you erase it or clear this browser's site data.","<b>ಸಂಗ್ರಹ ಅವಧಿ:</b> ನೀವು ಅಳಿಸುವವರೆಗೆ ಅಥವಾ ಬ್ರೌಸರ್ ಸೈಟ್ ಡೇಟಾ ತೆರವುಗೊಳಿಸುವವರೆಗೆ.")+
   li("<b>Grievance:</b> "+(inConsent?"use Settings → Contact developer in the app. ":"use Contact developer below. ")+"We acknowledge promptly and resolve within the time allowed by law (not more than 90 days). If unresolved, you may complain to the Data Protection Board of India.","<b>ದೂರು:</b> "+(inConsent?"ಆ್ಯಪ್‌ನ ಸೆಟ್ಟಿಂಗ್ಸ್ → ಡೆವಲಪರ್ ಸಂಪರ್ಕ ಬಳಸಿ. ":"ಕೆಳಗಿನ ಡೆವಲಪರ್ ಸಂಪರ್ಕ ಬಳಸಿ. ")+"ತಕ್ಷಣ ಸ್ವೀಕೃತಿ ನೀಡಿ, ಕಾನೂನು ಅನುಮತಿಸುವ ಅವಧಿಯಲ್ಲಿ (ಗರಿಷ್ಠ 90 ದಿನ) ಪರಿಹರಿಸುತ್ತೇವೆ. ಪರಿಹಾರವಾಗದಿದ್ದರೆ ಭಾರತದ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಮಂಡಳಿಗೆ (Data Protection Board of India) ದೂರು ನೀಡಬಹುದು.")+
   '</ol><p class="note">'+K("This notice is given in English and Kannada (an Eighth Schedule language). Because everything is processed on your own device for your own personal use, the app follows the DPDP principles (notice, consent, purpose limitation, data minimisation, erasure) by design. Notice v"+PV_VER+" · "+PV_DATE+". This is not legal advice.","ಈ ಸೂಚನೆ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ (ಎಂಟನೇ ಅನುಸೂಚಿ ಭಾಷೆ) ಎರಡರಲ್ಲೂ ಇದೆ. ಎಲ್ಲವೂ ನಿಮ್ಮ ಸ್ವಂತ ಸಾಧನದಲ್ಲಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಬಳಕೆಗಾಗಿ ಸಂಸ್ಕರಣೆಯಾಗುವುದರಿಂದ ಆಪ್ DPDP ತತ್ವಗಳನ್ನು (ಸೂಚನೆ, ಸಮ್ಮತಿ, ಉದ್ದೇಶ ಮಿತಿ, ಕನಿಷ್ಠ ಮಾಹಿತಿ, ಅಳಿಸುವಿಕೆ) ವಿನ್ಯಾಸದಲ್ಲೇ ಪಾಲಿಸುತ್ತದೆ. ಸೂಚನೆ v"+PV_VER+" · "+PV_DATE+". ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ.")+'</p>';
}
function pvShowConsent(){
  var old=document.getElementById("consent");if(old)old.remove();
  var el=document.createElement("div");el.id="consent";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-labelledby","pvTitle");
  el.innerHTML='<div class="pvbox"><div class="pvhead"><h2 id="pvTitle">'+K("Your privacy & data","ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ")+'</h2>'+
    '<div class="pvlang"><button type="button" data-pl="en" class="'+(lang==="en"?"on":"")+'">EN</button><button type="button" data-pl="kn" class="'+(lang==="kn"?"on":"")+'">ಕನ್ನಡ</button></div></div>'+
    '<p class="muted pvintro" style="margin:0 0 8px">'+K("Notice under the Digital Personal Data Protection Act, 2023. Please read before using the app.","ಡಿಜಿಟಲ್ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2023 ರ ಅಡಿ ಸೂಚನೆ. ಆಪ್ ಬಳಸುವ ಮೊದಲು ಓದಿ.")+'</p>'+
    '<div class="pvscroll">'+pvNoticeHtml(true)+'</div>'+
    '<div class="pvbtns"><button type="button" class="btn" id="pvYes">'+K("I agree — save my profiles on this device","ಒಪ್ಪುತ್ತೇನೆ — ನನ್ನ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿ")+'</button>'+
    '<button type="button" class="btn ghost" id="pvNo">'+K("No thanks — use without saving","ಬೇಡ — ಉಳಿಸದೆ ಬಳಸುತ್ತೇನೆ")+'</button></div>'+
    '<p class="note pvfoot" style="margin:8px 0 0">'+K("You can change this any time in Settings → Privacy & data.","ಇದನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ಸೆಟ್ಟಿಂಗ್ಸ್ → ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ ಯಲ್ಲಿ ಬದಲಿಸಬಹುದು.")+'</p></div>';
  document.body.appendChild(el);
  $$("[data-pl]",el).forEach(function(b){b.onclick=function(){setLang(b.dataset.pl);pvShowConsent()}});
  $("#pvYes").onclick=function(){pvRaw("jd-consent","yes");pvRaw("jd-consent-ts",new Date().toISOString());pvRaw("jd-consent-v",PV_VER);el.remove();if(sheetEl.classList.contains("open"))drawSettings()};
  $("#pvNo").onclick=function(){pvRaw("jd-consent","no");pvRaw("jd-consent-ts",new Date().toISOString());pvRaw("jd-consent-v",PV_VER);el.remove();if(sheetEl.classList.contains("open"))drawSettings()};
  setTimeout(function(){var y=$("#pvYes");if(y)y.focus()},50);
}
function privacySettingsHtml(){
  var c=pvConsent(),ts=pvRaw("jd-consent-ts"),dt=ts?ts.slice(0,10):"";
  var h='<div class="pm-drawer" style="margin-top:16px" id="pvCard"><div class="pm-head"><h3 style="margin:0">'+K("Privacy & data (DPDP Act, 2023)","ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ (DPDP ಕಾಯ್ದೆ, 2023)")+'</h3></div>';
  h+='<p style="margin:8px 0">'+(c==="yes"?'<span class="badge ok">'+K("Consent given","ಸಮ್ಮತಿ ನೀಡಲಾಗಿದೆ")+'</span>':'<span class="badge mid">'+(c==="no"?K("Saving is off","ಉಳಿಸುವುದು ಆಫ್"):K("Not decided","ನಿರ್ಧರಿಸಿಲ್ಲ"))+'</span>')+(dt?' <span class="muted">'+dt+'</span>':'')+'</p>';
  h+='<p class="hint" style="margin:0 0 8px">'+K("Your data stays on this device. No server, no tracking, nothing is sent to the developer.","ನಿಮ್ಮ ಮಾಹಿತಿ ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ. ಸರ್ವರ್, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ; ಡೆವಲಪರ್‌ಗೆ ಏನೂ ಕಳುಹಿಸುವುದಿಲ್ಲ.")+'</p>';
  h+='<div class="btns">'+
    '<button type="button" class="btn ghost sm" data-pv="export">'+K("Export my data","ನನ್ನ ಮಾಹಿತಿ ರಫ್ತು")+'</button>'+
    '<button type="button" class="btn ghost sm" data-pv="erase">'+K("Erase all my data","ನನ್ನ ಎಲ್ಲಾ ಮಾಹಿತಿ ಅಳಿಸಿ")+'</button>'+
    (c==="yes"?'<button type="button" class="btn ghost sm" data-pv="withdraw">'+K("Withdraw consent","ಸಮ್ಮತಿ ಹಿಂಪಡೆಯಿರಿ")+'</button>':'<button type="button" class="btn sm" data-pv="allow">'+K("Allow saving on this device","ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲು ಅನುಮತಿ")+'</button>')+
  '</div>';
  h+='<details class="pr-det"><summary>'+K("Read the privacy notice","ಗೌಪ್ಯತಾ ಸೂಚನೆ ಓದಿ")+'</summary>'+pvNoticeHtml()+'</details></div>';
  h+='<div class="pm-drawer" style="margin-top:12px" id="pvContact"><div class="pm-head"><h3 style="margin:0">'+K("Contact developer","ಡೆವಲಪರ್ ಸಂಪರ್ಕ")+'</h3></div>'+
    '<p style="margin:8px 0">'+K("Feedback, bug reports, data-protection requests and grievances:","ಅಭಿಪ್ರಾಯ, ದೋಷ ವರದಿ, ಮಾಹಿತಿ ಸಂರಕ್ಷಣಾ ವಿನಂತಿ ಮತ್ತು ದೂರುಗಳಿಗಾಗಿ:")+'</p>'+
    '<div class="btns"><a class="btn sm" href="mailto:'+DEV_MAIL+'?subject='+encodeURIComponent("Sanatana Panchanga "+APP_VERSION+" — feedback")+'" style="text-decoration:none;display:inline-block">✉ '+K("Email developer","ಇಮೇಲ್ ಕಳುಹಿಸಿ")+'</a>'+
    (_bip?'<button type="button" class="btn ghost sm" data-pv="install">⬇ '+K("Install app","ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್")+'</button>':'')+'</div>'+
    '<p class="hint" style="margin:8px 0 0">'+K("App version ","ಆಪ್ ಆವೃತ್ತಿ ")+esc(APP_VERSION)+'</p></div>';
  return h;
}
var _bip=null;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();_bip=e;if(sheetEl&&sheetEl.classList.contains("open"))drawSettings()});
addEventListener("appinstalled",function(){_bip=null});
sheetEl.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-pv]");if(!b)return;
  var a=b.dataset.pv;
  if(a==="export"){
    if(!profiles().length){showUndoToast(K("No saved data to export.","ರಫ್ತು ಮಾಡಲು ಉಳಿಸಿದ ಮಾಹಿತಿ ಇಲ್ಲ."));return}
    exportProfiles();
  }else if(a==="erase"){
    if(confirm(K("Erase all saved profiles and personal data from this device? This cannot be undone.","ಈ ಸಾಧನದಿಂದ ಎಲ್ಲಾ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸಬೇಕೆ? ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗದು."))){pvEraseData();location.reload()}
  }else if(a==="withdraw"){
    if(confirm(K("Withdraw consent and erase all saved personal data from this device?","ಸಮ್ಮತಿ ಹಿಂಪಡೆದು ಈ ಸಾಧನದಿಂದ ಎಲ್ಲಾ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಳಿಸಬೇಕೆ?"))){pvEraseData();pvRaw("jd-consent","no");pvRaw("jd-consent-ts",new Date().toISOString());location.reload()}
  }else if(a==="allow"){
    pvRaw("jd-consent","yes");pvRaw("jd-consent-ts",new Date().toISOString());pvRaw("jd-consent-v",PV_VER);drawSettings();
  }else if(a==="install"&&_bip){_bip.prompt();_bip=null;drawSettings()}
});
if(location.protocol==="https:"||location.protocol==="http:"){
  addEventListener("load",function(){try{navigator.serviceWorker&&navigator.serviceWorker.register("sw.js").catch(function(){})}catch(e){}});
}
(function(){
  var l=document.getElementById("pvLink");if(l)l.onclick=function(e){e.preventDefault();var b=$("#profBtn");if(b)b.click();setTimeout(function(){var c=document.getElementById("pvCard");if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"start"})},450)};
  if(pvConsent()===null){
    /* Hare Rama welcome screen first; the privacy notice follows once it has gone */
    var tries=0,iv=setInterval(function(){
      var w=document.getElementById("welcome"),gone=!w||w.style.display==="none"||getComputedStyle(w).display==="none";
      if(gone||++tries>60){clearInterval(iv);if(pvConsent()===null&&!document.getElementById("consent"))pvShowConsent()}
    },150);
  }
})();

