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
    if(activeTab==="health"&&typeof renderHealth==="function")renderHealth();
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
$("#city").value=0;wireCity("");applyCityTo("");
fillCities($("#t-city"));
(function(){
  var saved=store("jd-today-city");
  var idx=(saved!==null&&saved!==""&&CITIES[+saved])?+saved:0;
  $("#t-city").value=idx;
  wireCity("t-");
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
["g-","b-"].forEach(function(p){fillCities($("#"+p+"city"));$("#"+p+"city").value=0;wireCity(p);applyCityTo(p)});
$("#g-date").value="1994-03-12";$("#g-time").value="08:30";
$("#b-date").value="1996-08-25";$("#b-time").value="05:45";

