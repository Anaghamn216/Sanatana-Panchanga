/* Sanatana Panchanga v16.1 — Settings: planet display, widget on/off, add to home screen.
   Preferences only (no personal data). Works offline; nothing is sent anywhere. */
"use strict";
var PLANET_MODES=[["abbr","Abbreviations","ಸಂಕ್ಷಿಪ್ತ ರೂಪ"],["full","Full names","ಪೂರ್ಣ ಹೆಸರು"],["image","Planet images","ಗ್ರಹ ಚಿತ್ರಗಳು"]];
function widgetOn(){return store("jd-widget")!=="off"}
function setPlanetMode(m){
  if(m!=="abbr"&&m!=="full"&&m!=="image")m="abbr";
  PLANET_MODE=m;store("jd-planet",m);
  try{if(current)render(current)}catch(e){}
  try{if(activeTab==="today")renderToday()}catch(e){}
}
function setWidgetMode(on){store("jd-widget",on?"on":"off")}
function a2Env(){
  var ua=navigator.userAgent||"",ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  var android=/Android/i.test(ua);
  var standalone=false;try{standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}catch(e){}
  return {ios:ios,android:android,desktop:!ios&&!android,standalone:standalone}
}
function a2Steps(){
  var e=a2Env(),me=K(" — your device"," — ನಿಮ್ಮ ಸಾಧನ");
  var rows=[
    [e.ios,K("iPhone / iPad (Safari)","iPhone / iPad (Safari)"),K("Tap the Share button, then “Add to Home Screen”, then “Add”.","Share ಬಟನ್ ಒತ್ತಿ, “Add to Home Screen” ಆರಿಸಿ, ನಂತರ “Add” ಒತ್ತಿ.")],
    [e.android,K("Android (Chrome)","Android (Chrome)"),K("Tap the ⋮ menu, then “Install app” or “Add to Home screen”.","⋮ ಮೆನು ಒತ್ತಿ, “Install app” ಅಥವಾ “Add to Home screen” ಆರಿಸಿ.")],
    [e.desktop,K("Computer (Chrome / Edge)","ಕಂಪ್ಯೂಟರ್ (Chrome / Edge)"),K("Click the install icon at the right end of the address bar, or open the browser menu and choose “Install”.","ವಿಳಾಸ ಪಟ್ಟಿಯ ಬಲತುದಿಯ ಇನ್‌ಸ್ಟಾಲ್ ಐಕಾನ್ ಒತ್ತಿ, ಅಥವಾ ಬ್ರೌಸರ್ ಮೆನುವಿನಲ್ಲಿ “Install” ಆರಿಸಿ.")]
  ];
  rows.sort(function(a,b){return (b[0]?1:0)-(a[0]?1:0)});
  return '<ul class="a2list">'+rows.map(function(r){return '<li'+(r[0]?' class="me"':'')+'><b>'+r[1]+(r[0]?me:"")+':</b> '+r[2]+'</li>'}).join("")+'</ul>';
}
var _a2Show=false;
function planetSettingsHtml(){
  var m=PLANET_MODE,keys=["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra","Ke"];
  var prev=keys.map(function(k){
    if(m==="image")return '<span class="pvw">'+planetIcon(k,30,gn(k))+'</span>';
    return '<span class="pvw txt">'+esc(m==="full"?gn(k):ab(k))+'</span>';
  }).join("");
  return '<h3>'+K("Planets in the Kundali","ಕುಂಡಲಿಯಲ್ಲಿ ಗ್ರಹಗಳು")+'</h3><div class="pills" role="group" aria-label="'+K("Planet display","ಗ್ರಹ ಪ್ರದರ್ಶನ")+'">'+
    PLANET_MODES.map(function(x){return '<button type="button" data-pm="'+x[0]+'" aria-pressed="'+(m===x[0])+'" class="'+(m===x[0]?'on':'')+'">'+K(x[1],x[2])+'</button>'}).join("")+'</div>'+
    '<div class="pmPrev" aria-hidden="true">'+prev+'</div>'+
    '<p class="hint">'+K("Applies to every chart (D1–D60, Bhāva Chalita) and the graha table. Tap a planet in the chart to see its aspects in any mode.","ಎಲ್ಲ ಚಕ್ರಗಳು (D1–D60, ಭಾವ ಚಲಿತ) ಮತ್ತು ಗ್ರಹ ಕೋಷ್ಟಕಕ್ಕೆ ಅನ್ವಯಿಸುತ್ತದೆ. ಯಾವುದೇ ರೀತಿಯಲ್ಲಿ ಗ್ರಹವನ್ನು ಒತ್ತಿ ಅದರ ದೃಷ್ಟಿ ನೋಡಿ.")+'</p>';
}
function homeSettingsHtml(){
  var on=widgetOn(),e=a2Env();
  var h='<div class="set-sec">'+K("Widgets & home screen","ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್")+'</div>';
  h+='<h3>'+K("Widget","ವಿಜೆಟ್")+'</h3><div class="pills" role="group" aria-label="'+K("Widget on or off","ವಿಜೆಟ್ ಆನ್ ಅಥವಾ ಆಫ್")+'">'+
    '<button type="button" data-wg="on" aria-pressed="'+on+'" class="'+(on?'on':'')+'">'+K("On","ಆನ್")+'</button>'+
    '<button type="button" data-wg="off" aria-pressed="'+(!on)+'" class="'+(!on?'on':'')+'">'+K("Off","ಆಫ್")+'</button></div>'+
    '<p class="hint">'+(on?K("The compact Today widget (Panchanga, Moon phase and hour-by-hour timings) is available.","ಸಂಕ್ಷಿಪ್ತ ಇಂದಿನ ವಿಜೆಟ್ (ಪಂಚಾಂಗ, ಚಂದ್ರ ಹಂತ ಮತ್ತು ಗಂಟೆ ಗಂಟೆಯ ಸಮಯ) ಲಭ್ಯವಿದೆ."):K("The widget page shows a “turned off” note and nothing else until you switch it on.","ನೀವು ಆನ್ ಮಾಡುವವರೆಗೆ ವಿಜೆಟ್ ಪುಟ “ಆಫ್ ಆಗಿದೆ” ಎಂಬ ಟಿಪ್ಪಣಿ ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.")) +'</p>';
  h+='<h3>'+K("Add to Home Screen","ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ")+'</h3>';
  if(e.standalone)h+='<p class="hint a2ok">✔ '+K("You are already using the app from your home screen.","ನೀವು ಈಗಾಗಲೇ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಿಂದ ಆಪ್ ಬಳಸುತ್ತಿದ್ದೀರಿ.")+'</p>';
  h+='<div class="btns a2btns">'+
    '<button type="button" class="btn sm" data-a2="app">'+ico("install")+'<span class="lb">'+K("Add app","ಆಪ್ ಸೇರಿಸಿ")+'</span></button>'+
    (on?'<a class="btn sm ghost" href="widget.html?add=1" target="_blank" rel="noopener" data-a2="widget">'+ico("widget")+'<span class="lb">'+K("Add widget","ವಿಜೆಟ್ ಸೇರಿಸಿ")+'</span></a>'
       :'<button type="button" class="btn sm ghost" disabled aria-disabled="true" title="'+K("Turn the widget on first","ಮೊದಲು ವಿಜೆಟ್ ಆನ್ ಮಾಡಿ")+'">'+ico("widget")+'<span class="lb">'+K("Add widget","ವಿಜೆಟ್ ಸೇರಿಸಿ")+'</span></button>')+
    '</div>';
  h+='<details class="pr-det" id="a2Det"'+(_a2Show?' open':'')+'><summary>'+K("How to add on my device","ನನ್ನ ಸಾಧನದಲ್ಲಿ ಸೇರಿಸುವುದು ಹೇಗೆ")+'</summary>'+a2Steps()+'</details>';
  h+='<p class="hint">'+K("“Add widget” opens the compact widget page so you can place it on your home screen as its own icon. Browsers cannot create the native widgets that appear on the Android or iPhone widget screen; this icon opens the same live view full screen.","“ವಿಜೆಟ್ ಸೇರಿಸಿ” ಸಂಕ್ಷಿಪ್ತ ವಿಜೆಟ್ ಪುಟವನ್ನು ತೆರೆಯುತ್ತದೆ; ಅದನ್ನು ಪ್ರತ್ಯೇಕ ಐಕಾನ್ ಆಗಿ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಹಾಕಬಹುದು. Android ಅಥವಾ iPhone ವಿಜೆಟ್ ಪರದೆಯಲ್ಲಿ ಕಾಣುವ ನೇಟಿವ್ ವಿಜೆಟ್‌ಗಳನ್ನು ಬ್ರೌಸರ್ ರಚಿಸಲಾಗದು; ಈ ಐಕಾನ್ ಅದೇ ಲೈವ್ ನೋಟವನ್ನು ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.")+'</p>';
  return h;
}
function bindHomeSettings(){
  var sh=sheetEl;
  $$("[data-pm]",sh).forEach(function(b){b.onclick=function(){setPlanetMode(b.dataset.pm);drawSettings()}});
  $$("[data-wg]",sh).forEach(function(b){b.onclick=function(){setWidgetMode(b.dataset.wg==="on");drawSettings();showUndoToast(b.dataset.wg==="on"?K("Widget is on.","ವಿಜೆಟ್ ಆನ್ ಆಗಿದೆ."):K("Widget is off.","ವಿಜೆಟ್ ಆಫ್ ಆಗಿದೆ."))}});
  var ab_=$('[data-a2="app"]',sh);
  if(ab_)ab_.onclick=function(){
    if(_bip){var p=_bip;_bip=null;try{p.prompt();if(p.userChoice)p.userChoice.then(function(r){showUndoToast(r&&r.outcome==="accepted"?K("Added. Look for it on your home screen.","ಸೇರಿಸಲಾಗಿದೆ. ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ನೋಡಿ."):K("Not added. You can try again any time.","ಸೇರಿಸಿಲ್ಲ. ಯಾವಾಗ ಬೇಕಾದರೂ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."))})}catch(e){_a2Show=true}drawSettings()}
    else{_a2Show=true;drawSettings();var d=$("#a2Det",sh);if(d&&d.scrollIntoView)d.scrollIntoView({block:"center",behavior:"smooth"});showUndoToast(K("Follow the steps below for your device.","ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ಕೆಳಗಿನ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ."))}
  };
  var dt=$("#a2Det",sh);if(dt)dt.addEventListener("toggle",function(){_a2Show=dt.open});
}
