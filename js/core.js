/* Sanatana Panchanga — Helpers, theme, tabs, city selects, matching form */
"use strict";
/* ---------- helpers ---------- */
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function store(k,v){try{if(/^jd-(profiles|active|default|recent|sharename|today-city|today-custom)$/.test(k)&&localStorage.getItem("jd-consent")!=="yes"){return null}if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dms(x){var d=Math.floor(x),m=Math.floor((x-d)*60),s=Math.floor(((x-d)*60-m)*60);return d+"°"+(m<10?"0":"")+m+"′"+(s<10?"0":"")+s+"″"}
function signOf(l){return Math.floor(l/30)}
function nakOf(l){return mnak(l)}
function navSign(l){return Math.floor(l/(30/9))%12}
function fdate(jd,tz){var d=new Date((jd-2440587.5)*86400000+(tz||0)*3600000);return d.getUTCDate()+" "+K(MON_EN,MON_KN)[d.getUTCMonth()]+" "+d.getUTCFullYear()}
function ftime(jd,tz){var d=new Date((jd-2440587.5)*86400000+(tz||0)*3600000);function p(n){return n<10?"0"+n:n}return p(d.getUTCHours())+":"+p(d.getUTCMinutes())}
function fnum(x){return (Math.round(x*10)/10).toString()}

/* ---------- v16: unknown / approximate birth time, daylight-saving note ---------- */
function tuOf(o){var i=(o&&o.inp)?o.inp:o;return !!(i&&(i.tu||i.ta))}
/* Does the Moon change sign / nakshatra during the local birth date? (so the noon value may be off) */
function tuMoonSpan(i){
  try{
    var a=computeChart(jdFromLocal(i.y,i.mo,i.d,0,0,i.tz,0),i.lat,i.lon,i.ayan).g.Mo.lon,
        b=computeChart(jdFromLocal(i.y,i.mo,i.d,0,0,i.tz,0)+1,i.lat,i.lon,i.ayan).g.Mo.lon;
    return {sign:Math.floor(a/30)===Math.floor(norm(b)/30),nak:mnak(a).n===mnak(norm(b)).n&&mnak(a).p===mnak(norm(b)).p};
  }catch(e){return {sign:false,nak:false}}
}
function tuWarnHtml(i,what){
  var sp=tuMoonSpan(i),mo;
  if(sp.sign&&sp.nak)mo=K("The Moon stays in the same sign and nakshatra pada all day, so Moon-based items are reliable.","ಆ ದಿನ ಪೂರ್ತಿ ಚಂದ್ರ ಅದೇ ರಾಶಿ ಮತ್ತು ನಕ್ಷತ್ರ ಪಾದದಲ್ಲಿರುತ್ತಾನೆ; ಆದ್ದರಿಂದ ಚಂದ್ರನ ಆಧಾರಿತ ಅಂಶಗಳು ವಿಶ್ವಾಸಾರ್ಹ.");
  else if(sp.sign)mo=K("The Moon stays in the same sign all day, but its nakshatra pada may change; nakshatra and daśā are approximate.","ಆ ದಿನ ಚಂದ್ರ ಒಂದೇ ರಾಶಿಯಲ್ಲಿರುತ್ತಾನೆ, ಆದರೆ ನಕ್ಷತ್ರ ಪಾದ ಬದಲಾಗಬಹುದು; ನಕ್ಷತ್ರ ಮತ್ತು ದಶಾ ಅಂದಾಜು.");
  else mo=K("The Moon changes sign on this date, so the Moon sign, nakshatra and daśā shown (worked out for 12:00 noon) may differ from the real birth values.","ಈ ದಿನ ಚಂದ್ರ ರಾಶಿ ಬದಲಾಯಿಸುತ್ತಾನೆ; ಆದ್ದರಿಂದ (ಮಧ್ಯಾಹ್ನ 12:00 ಕ್ಕೆ ಲೆಕ್ಕಿಸಿದ) ಚಂದ್ರ ರಾಶಿ, ನಕ್ಷತ್ರ ಮತ್ತು ದಶಾ ನಿಜವಾದ ಜನ್ಮ ಮೌಲ್ಯಗಳಿಗಿಂತ ಭಿನ್ನವಾಗಿರಬಹುದು.");
  return '<div class="card tuCard" role="note"><h2>'+K("Birth time unknown or approximate","ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ ಅಥವಾ ಅಂದಾಜು")+'</h2><p>'+
    K("Calculated for 12:00 noon. The Lagna, houses and everything that depends on them are hidden because they change every few minutes and would be misleading.","ಮಧ್ಯಾಹ್ನ 12:00 ಕ್ಕೆ ಲೆಕ್ಕಿಸಲಾಗಿದೆ. ಲಗ್ನ, ಭಾವಗಳು ಮತ್ತು ಅವುಗಳ ಮೇಲೆ ಅವಲಂಬಿತ ಫಲಿತಾಂಶಗಳನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ; ಅವು ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಬದಲಾಗುತ್ತವೆ ಮತ್ತು ತಪ್ಪುದಾರಿಗೆಳೆಯಬಹುದು.")+
    '</p><p class="muted">'+mo+'</p>'+(what?'<p class="muted">'+what+'</p>':'')+
    '<p class="muted">'+K("Add the birth time in the Jyotisha tab (Birth details) to see them.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನ ಜನ್ಮ ವಿವರಗಳಲ್ಲಿ ಜನ್ಮ ಸಮಯ ಸೇರಿಸಿ.")+'</p></div>';
}
function tuSync(){
  var tm=$("#time"),ck=$("#timeUnk"),n=$("#tuNote");if(!tm||!ck||!n)return;
  var on=ck.checked||!tm.value;
  n.hidden=!on;
  n.textContent=on?K("Birth time unknown: the chart is worked out for 12:00 noon; the Lagna, houses and house-based results will be hidden.","ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ: ಜಾತಕವನ್ನು ಮಧ್ಯಾಹ್ನ 12:00 ಕ್ಕೆ ಲೆಕ್ಕಿಸಲಾಗುತ್ತದೆ; ಲಗ್ನ, ಭಾವಗಳು ಮತ್ತು ಭಾವ ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳು ಮರೆಯಾಗುತ್ತವೆ."):"";
}
function v16Static(){
  if(typeof v16Icons==="function")v16Icons();
  var l=$("#timeUnkLbl");if(l)l.textContent=K("Birth time unknown / approximate","ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ / ಅಂದಾಜು");
  tuSync();
  ["","t-","g-","b-"].forEach(function(p){if(typeof dstUpd==="function")dstUpd(p)});
}
var _dst={};
function dstUpd(p){
  var d=_dst[p];if(!d)return;var cs=$("#"+p+"city");
  var custom=cs&&(+cs.value===CITIES.length-1);
  d.note.hidden=!(d.manual||custom);
  d.note.textContent=K("Daylight saving: enter the UTC offset that was actually in force at the birth moment, including summer time (for example UTC−4 for New York in July, not −5). Some places used a different local time in older years. If unsure, check the birth record.","ಬೇಸಿಗೆ ಸಮಯ (DST): ಜನ್ಮ ಕ್ಷಣದಲ್ಲಿ ಜಾರಿಯಲ್ಲಿದ್ದ UTC ವ್ಯತ್ಯಾಸವನ್ನೇ ನಮೂದಿಸಿ, ಬೇಸಿಗೆ ಸಮಯ ಸೇರಿದಂತೆ (ಉದಾ: ಜುಲೈನಲ್ಲಿ ನ್ಯೂಯಾರ್ಕ್‌ಗೆ UTC−4, −5 ಅಲ್ಲ). ಕೆಲವು ಸ್ಥಳಗಳು ಹಳೆಯ ವರ್ಷಗಳಲ್ಲಿ ಬೇರೆ ಸ್ಥಳೀಯ ಸಮಯ ಬಳಸಿದ್ದವು. ಖಚಿತವಿಲ್ಲದಿದ್ದರೆ ಜನ್ಮ ದಾಖಲೆ ನೋಡಿ.");
}
function dstWire(p){
  var tz=$("#"+p+"tz"),cs=$("#"+p+"city");if(!tz||!cs)return;
  var note=$("#"+p+"dstNote");
  if(!note){note=document.createElement("p");note.className="note dstNote";note.id=p+"dstNote";note.hidden=true;tz.parentNode.insertBefore(note,tz.nextSibling)}
  var d=_dst[p]={note:note,manual:false};
  tz.addEventListener("input",function(){d.manual=true;dstUpd(p)});
  cs.addEventListener("change",function(){d.manual=false;dstUpd(p)});
  dstUpd(p);
}

/* ---------- theme ---------- */
var root=document.documentElement;
function setTheme(th){root.setAttribute("data-theme",th);var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute("content",th==="dark"?"#1C1B2B":"#33265B");$("#themeBtn").textContent=th==="dark"?"☀":"☾";store("jd-theme",th)}
(function(){var m=store("jd-mode");if(m==="auto"||(!m&&!store("jd-theme"))){setTheme(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");store("jd-theme","");store("jd-mode","auto")}else{setTheme(store("jd-theme")||m||"dark")}})();
$("#themeBtn").onclick=function(){var nxt=root.getAttribute("data-theme")==="dark"?"light":"dark";setTheme(nxt);store("jd-mode",nxt)};

/* ---------- tabs ---------- */
var activeTab="today";
$$("#tabs button").forEach(function(b){
  b.onclick=function(){
    activeTab=b.dataset.t;
    $$("#tabs button").forEach(function(x){x.classList.toggle("on",x===b)});
    $$(".panel").forEach(function(p){p.classList.toggle("on",p.id==="p-"+activeTab)});
    if(activeTab==="today")renderToday();
    if(activeTab==="health"&&typeof renderPurushartha==="function")renderPurushartha();
    if(activeTab!=="match")stopCam();
  };
});

/* ---------- city selects ---------- */
function distName(c){return (c[5]===undefined||c[5]===null)?"":(lang==="kn"?DISTRICTS[c[5]][1]:DISTRICTS[c[5]][0])}
function fillCities(sel,q){
  var si=sel._si;if(q===undefined)q=si?si.value:"";
  q=q.trim().toLowerCase();
  var keep=sel.value,html="",cur=null,open=false,hits=0;
  CITIES.forEach(function(c,i){
    var custom=c[2]===null;
    var hasDist=(c[5]!==undefined&&c[5]!==null);
    if(q&&!custom){
      var hay=(c[0]+" "+c[1]+" "+(c[6]||"")+" "+(hasDist?DISTRICTS[c[5]][0]+" "+DISTRICTS[c[5]][1]:"")).toLowerCase();
      if(hay.indexOf(q)<0)return;
    }
    if(!custom)hits++;
    var dKey=hasDist?c[5]:null;
    if(dKey!==cur){
      if(open){html+="</optgroup>";open=false}
      if(dKey!==null){html+='<optgroup label="'+esc(distName(c)+" · "+(lang==="kn"?"ತಾಲೂಕುಗಳು":"taluks"))+'">';open=true}
      cur=dKey;
    }
    html+='<option value="'+i+'">'+esc(cn(c))+'</option>';
  });
  if(open)html+="</optgroup>";
  sel.innerHTML=html;
  if(keep!==""&&sel.querySelector('option[value="'+keep+'"]'))sel.value=keep;
  else{var f=sel.querySelector("option");if(f&&hits)sel.value=f.value}
  if(q&&hits>1){sel.size=Math.min(7,hits+(sel.querySelectorAll("optgroup").length)+1);sel.classList.add("lst")}
  else{sel.removeAttribute("size");sel.classList.remove("lst")}
  if(si)si.placeholder=lang==="kn"?"ಸ್ಥಳ, ತಾಲೂಕು ಅಥವಾ ಪಿನ್‌ಕೋಡ್ (560001) ಹುಡುಕಿ…":"Search place, taluk or PIN code (560001)…";
}
function applyCityTo(p){
  var c=CITIES[+$("#"+p+"city").value];
  if(c&&c[2]!==null){$("#"+p+"lat").value=c[2];$("#"+p+"lon").value=c[3];$("#"+p+"tz").value=c[4]}
}
function syncCity(p){
  var sel=$("#"+p+"city"),si=sel._si;
  var lat=+$("#"+p+"lat").value,lon=+$("#"+p+"lon").value,tz=+$("#"+p+"tz").value;
  if(si&&si.value){si.value="";fillCities(sel,"")}
  for(var i=0;i<CITIES.length-1;i++){
    var c=CITIES[i];
    if(Math.abs(c[2]-lat)<1e-4&&Math.abs(c[3]-lon)<1e-4&&c[4]===tz){sel.value=i;return}
  }
  sel.value=CITIES.length-1;
}
function wireCity(p){
  var sel=$("#"+p+"city"),si=document.createElement("input");
  si.type="search";si.className="citysearch";si.autocomplete="off";si.setAttribute("aria-label","Search place");
  sel.parentNode.insertBefore(si,sel);sel._si=si;
  si.placeholder=lang==="kn"?"ಸ್ಥಳ, ತಾಲೂಕು ಅಥವಾ ಪಿನ್‌ಕೋಡ್ (560001) ಹುಡುಕಿ…":"Search place, taluk or PIN code (560001)…";
  si.addEventListener("input",function(){fillCities(sel,si.value);applyCityTo(p)});
  sel.onchange=function(){
    applyCityTo(p);
    if(si.value){var v=sel.value;si.value="";fillCities(sel,"");sel.value=v}
  };
  ["lat","lon","tz"].forEach(function(id){$("#"+p+id).addEventListener("input",function(){syncCity(p)})});
}
fillCities($("#city"));
$("#city").value=0;wireCity("");applyCityTo("");dstWire("");
fillCities($("#t-city"));
(function(){
  var saved=store("jd-today-city");
  var idx=(saved!==null&&saved!==""&&CITIES[+saved])?+saved:0;
  $("#t-city").value=idx;
  wireCity("t-");dstWire("t-");
  if(idx===CITIES.length-1){
    var sc=null;try{sc=JSON.parse(store("jd-today-custom")||"null")}catch(e){}
    if(sc){$("#t-lat").value=sc.lat;$("#t-lon").value=sc.lon;$("#t-tz").value=sc.tz}
    $("#t-custom-box").style.display="block";
  }else{
    applyCityTo("t-");
  }
  function onTodayLocChange(){
    var v=+$("#t-city").value;
    store("jd-today-city",v);
    if(v===CITIES.length-1){
      $("#t-custom-box").style.display="block";
      store("jd-today-custom",JSON.stringify({lat:parseFloat($("#t-lat").value)||12.9716,lon:parseFloat($("#t-lon").value)||77.5946,tz:parseFloat($("#t-tz").value)||5.5}));
    }else{
      $("#t-custom-box").style.display="none";
    }
    if(activeTab==="today")renderToday();
  }
  $("#t-city").addEventListener("change",onTodayLocChange);
  if($("#t-city")._si)$("#t-city")._si.addEventListener("input",onTodayLocChange);
  ["t-lat","t-lon","t-tz"].forEach(function(id){
    $("#"+id).addEventListener("input",function(){
      store("jd-today-custom",JSON.stringify({lat:parseFloat($("#t-lat").value)||12.9716,lon:parseFloat($("#t-lon").value)||77.5946,tz:parseFloat($("#t-tz").value)||5.5}));
      if(activeTab==="today")renderToday();
    });
  });
})();
$("#date").value="1990-01-01";
(function(){var tm=$("#time"),ck=$("#timeUnk");if(tm&&ck){tm.addEventListener("input",tuSync);ck.addEventListener("change",tuSync)}tuSync()})();

/* ---------- build matching form ---------- */
function personBox(p,titleKey){
  return '<div class="card"><h2 data-i="'+titleKey+'"></h2>'+
   '<label data-i="load_profile"></label><select id="'+p+'load"></select>'+
   '<label data-i="name"></label><input id="'+p+'name" type="text">'+
   '<div class="row2"><div><label data-i="date"></label><input id="'+p+'date" type="date" min="1900-01-01" max="2150-12-31" required></div>'+
   '<div><label data-i="time"></label><input id="'+p+'time" type="time" step="1" required></div></div>'+
   '<label data-i="place"></label><select id="'+p+'city"></select>'+
   '<div class="row2"><div><label data-i="lat"></label><input id="'+p+'lat" type="number" step="0.0001" min="-66" max="66" required></div>'+
   '<div><label data-i="lon"></label><input id="'+p+'lon" type="number" step="0.0001" min="-180" max="180" required></div></div>'+
   '<label data-i="tz"></label><input id="'+p+'tz" type="number" step="0.25" min="-12" max="14" required>'+
   '<label data-i="gotra"></label><select id="'+p+'gotra"></select></div>';
}
$("#pairBox").innerHTML=personBox("g-","groom")+personBox("b-","bride");
["g-","b-"].forEach(function(p){fillCities($("#"+p+"city"));$("#"+p+"city").value=0;wireCity(p);applyCityTo(p);dstWire(p)});
$("#g-date").value="1994-03-12";$("#g-time").value="08:30";
$("#b-date").value="1996-08-25";$("#b-time").value="05:45";

