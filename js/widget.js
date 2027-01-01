/* Sanatana Panchanga — home-screen widget page. Offline, no network. */
"use strict";
var MON_FALLBACK=null;
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fdate(jd,tz){var d=new Date((jd-2440587.5)*86400000+(tz||0)*3600000);return d.getUTCDate()+" "+K(MON_EN,MON_KN)[d.getUTCMonth()]+" "+d.getUTCFullYear()}
function ftime(jd,tz){var d=new Date((jd-2440587.5)*86400000+(tz||0)*3600000);function p(n){return n<10?"0"+n:n}return p(d.getUTCHours())+":"+p(d.getUTCMinutes())}
function signOf(l){return Math.floor(l/30)}
function nakOf(l){return mnak(l)}
function cn(c){return lang==="kn"?c[1]:c[0]}

var PH_EN=["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
var PH_KN=["ಅಮಾವಾಸ್ಯೆ","ಬೆಳೆಯುತ್ತಿರುವ ಕೃಶ ಚಂದ್ರ","ಶುಕ್ಲ ಅರ್ಧಚಂದ್ರ","ಬೆಳೆಯುತ್ತಿರುವ ಪೂರ್ಣಪ್ರಾಯ","ಹುಣ್ಣಿಮೆ","ಕ್ಷೀಣಿಸುತ್ತಿರುವ ಪೂರ್ಣಪ್ರಾಯ","ಕೃಷ್ಣ ಅರ್ಧಚಂದ್ರ","ಕ್ಷೀಣಿಸುತ್ತಿರುವ ಕೃಶ ಚಂದ್ರ"];
function wMoon(deg){
  var k=cosd(deg),rx=Math.abs(k)*50,wax=deg<180;
  var lit="M60 10A50 50 0 0 1 60 110A"+rx.toFixed(2)+" 50 0 0 "+(k>0?0:1)+" 60 10Z";
  return '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="wk"><path d="'+lit+'"'+(wax?'':' transform="translate(120 0) scale(-1 1)"')+'/></clipPath></defs>'+
   '<circle cx="60" cy="60" r="50" fill="#141840"/><g clip-path="url(#wk)"><circle cx="60" cy="60" r="50" fill="#f6e7b8"/><circle cx="45" cy="45" r="8" fill="#7d6a3a" opacity=".22"/><circle cx="72" cy="70" r="11" fill="#7d6a3a" opacity=".2"/><circle cx="52" cy="82" r="6" fill="#7d6a3a" opacity=".2"/></g>'+
   '<circle cx="60" cy="60" r="49.5" fill="none" stroke="#ffe9a8" stroke-opacity=".35"/></svg>';
}
function sv(k){try{return localStorage.getItem(k)}catch(e){return null}}
function ss_(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var W={place:null,sel:-1};
function loadPlace(){
  var p=null;
  try{var j=sv("jd-wplace");if(j)p=JSON.parse(j)}catch(e){}
  if(!p||typeof p.lat!=="number"){var c=CITIES[0];p={n:cn(c),lat:c[2],lon:c[3],tz:c[4],ci:0}}
  W.place=p;
}
function fillCities(){
  var sel=$("#wCity"),h="",i,added=false;
  for(i=0;i<CITIES.length;i++){var c=CITIES[i];if(c[2]===null)continue;h+='<option value="'+i+'">'+esc(cn(c))+'</option>'}
  sel.innerHTML=h;
  var best=-1;for(i=0;i<CITIES.length;i++){var c2=CITIES[i];if(c2[2]!==null&&Math.abs(c2[2]-W.place.lat)<1e-3&&Math.abs(c2[3]-W.place.lon)<1e-3){best=i;break}}
  if(best>=0)sel.value=best;
  else{sel.insertAdjacentHTML("afterbegin",'<option value="-1">'+esc(W.place.n||"Saved place")+'</option>');sel.value=-1}
}
function render(){
  var p=W.place,tz=p.tz,lat=p.lat,lon=p.lon,now=Date.now()/86400000+2440587.5;
  var lt=new Date(Date.now()+tz*36e5),Y=lt.getUTCFullYear(),Mo=lt.getUTCMonth()+1,Dd=lt.getUTCDate(),wd=lt.getUTCDay();
  var mode="lahiri",c=computeChart(now,lat,lon,mode),pan=panchanga(c.g.Su.lon,c.g.Mo.lon,now),nk=nakOf(c.g.Mo.lon);
  var ss=sunRiseSet(Y,Mo,Dd,lat,lon,tz),ok=ss.rise!==null&&ss.set!==null,dl=ok?(ss.set-ss.rise)/8:0;
  $("#wPlace").textContent=p.n;
  $("#wDate").textContent=fdate(now,tz)+" · "+K(VA_EN,VA_KN)[wd];
  /* current hour */
  var plan=hourlyPlan(Y,Mo,Dd,lat,lon,tz),cur=null,i;
  for(i=0;i<plan.rows.length;i++){if(now>=plan.rows[i].s&&now<plan.rows[i].e){cur=plan.rows[i];break}}
  var N=$("#wNow");
  if(cur){
    N.className="wnow wnow "+cur.level;
    N.innerHTML='<div><div class="wbig">'+K(HLVL[cur.level][0],HLVL[cur.level][1])+'</div><small>'+ftime(now,tz)+'</small></div><div><small>'+K("This hour","ಈ ಗಂಟೆ")+' · '+(cur.lord?gn(cur.lord)+' '+K("hora","ಹೋರಾ"):"")+'</small><p>'+esc(hrAdvice(cur))+'</p></div>';
  }else{N.className="wnow";N.textContent="—"}
  /* moon */
  var deg=norm(c.g.Mo.lon-c.g.Su.lon),ill=Math.round((1-cosd(deg))/2*100),ph=Math.floor(((deg+22.5)%360)/45);
  $("#wMoon").innerHTML=wMoon(deg)+'<div><b>'+K(PH_EN,PH_KN)[ph]+'</b><span>'+ill+'% '+K("lit","ಬೆಳಗಿದೆ")+'</span><span>'+K("Moon in ","ಚಂದ್ರ ")+rn(signOf(c.g.Mo.lon))+'</span></div>';
  /* five limbs */
  var kIdx=Math.floor(pan.deg/6);
  function f(label,val,col,sub){return '<div class="wf" style="--c:'+col+'"><span>'+label+'</span><b>'+esc(val)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'}
  var eT=nextChange(PAN_F[0],now,mode),eN=nextChange(PAN_F[1],now,mode),eY=nextChange(PAN_F[2],now,mode),eK=nextChange(PAN_F[3],now,mode);
  var paksha=pan.tithi<=15?K("Śukla","ಶುಕ್ಲ"):K("Kṛṣṇa","ಕೃಷ್ಣ");
  $("#wFive").innerHTML=
    f(K("Tithi","ತಿಥಿ"),(pan.tithi===30?t("amavasya"):paksha+" "+ti((pan.tithi<=15?pan.tithi:pan.tithi-15)-1)),"#ffcf70",K("until ","")+ftime(eT,tz)+K(""," ವರೆಗೆ"))+
    f(K("Nakshatra","ನಕ್ಷತ್ರ"),nn(nk.n)+" "+nk.p,"#5fd1ff",K("until ","")+ftime(eN,tz)+K(""," ವರೆಗೆ"))+
    f(K("Yoga","ಯೋಗ"),yg(pan.yoga),"#4ee0a0",K("until ","")+ftime(eY,tz)+K(""," ವರೆಗೆ"))+
    f(K("Karana","ಕರಣ"),kr(pan.karana),"#ff8fb8",K("until ","")+ftime(eK,tz)+K(""," ವರೆಗೆ"));
  /* sun */
  function part(n){return ok?ftime(ss.rise+(n-1)*dl,tz)+"–"+ftime(ss.rise+n*dl,tz):"—"}
  $("#wSun").innerHTML=
    '<div><span>'+K("Sunrise","ಸೂರ್ಯೋದಯ")+'</span><b>'+(ok?ftime(ss.rise,tz):"—")+'</b></div>'+
    '<div><span>'+K("Sunset","ಸೂರ್ಯಾಸ್ತ")+'</span><b>'+(ok?ftime(ss.set,tz):"—")+'</b></div>'+
    '<div class="bad"><span>'+K("Rāhu kāla","ರಾಹು ಕಾಲ")+'</span><b>'+part(RAHU_P[wd])+'</b></div>';
  /* hours */
  var hh="";
  plan.rows.forEach(function(r){
    hh+='<button type="button" class="wh '+r.level+(cur&&r.h===cur.h?' now':'')+'" data-i="'+r.h+'" role="listitem"><b>'+(r.h<10?"0":"")+r.h+':00</b><small>'+(r.lord?gn(r.lord):"")+'</small></button>';
  });
  $("#wHours").innerHTML=hh;
  $("#wHT").textContent=K("Today, hour by hour","ಇಂದಿನ ಗಂಟೆಯ ಸಮಯ");
  var box=$("#wHours");
  Array.prototype.forEach.call(box.children,function(b){b.onclick=function(){sel(+b.getAttribute("data-i"),plan)}});
  sel(W.sel>=0?W.sel:(cur?cur.h:0),plan,true);
  $("#wTime").textContent=ftime(now,tz);
  $("#wOpen").textContent=K("Open full app","ಪೂರ್ಣ ಆಪ್ ತೆರೆಯಿರಿ");
  $("#wCityL").textContent=K("Place","ಸ್ಥಳ");
  document.documentElement.lang=lang;
  Array.prototype.forEach.call(document.querySelectorAll("#wLang button"),function(b){b.className=b.getAttribute("data-l")===lang?"on":""});
}
function sel(h,plan,center){
  W.sel=h;var r=plan.rows[h],box=$("#wHours");
  Array.prototype.forEach.call(box.children,function(b,i){b.classList.toggle("sel",i===h)});
  $("#wAdv").innerHTML='<b>'+(h<10?"0":"")+h+':00–'+((h+1)%24<10?"0":"")+((h+1)%24)+':00 · '+K(HLVL[r.level][0],HLVL[r.level][1])+'</b> — '+esc(hrAdvice(r));
  if(center){var el=box.children[h];if(el)box.scrollLeft=Math.max(0,el.offsetLeft-box.offsetLeft-box.clientWidth/2+el.offsetWidth/2)}
}
function setLang(l){lang=l;try{localStorage.setItem("jd-lang",l)}catch(e){}fillCities();render()}
var _wBip=null;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();_wBip=e;var bt=$("#wAddBtn");if(bt)bt.hidden=false});
function wOff(){
  var g=$("#wg");if(!g)return;
  g.innerHTML='<section class="wff" role="status"><h2>'+K("Widget is turned off","ವಿಜೆಟ್ ಆಫ್ ಆಗಿದೆ")+'</h2><p>'+K("Turn it on in the app: Settings → Widgets & home screen. Nothing is shown here until then.","ಆಪ್‌ನಲ್ಲಿ ಆನ್ ಮಾಡಿ: ಸೆಟ್ಟಿಂಗ್ಸ್ → ವಿಜೆಟ್ ಮತ್ತು ಹೋಮ್ ಸ್ಕ್ರೀನ್. ಅಲ್ಲಿಯವರೆಗೆ ಇಲ್ಲಿ ಏನೂ ತೋರಿಸುವುದಿಲ್ಲ.")+'</p>'+
    '<a href="index.html">'+K("Open the app","ಆಪ್ ತೆರೆಯಿರಿ")+'</a><button type="button" id="wOnBtn" class="alt">'+K("Turn on here","ಇಲ್ಲಿ ಆನ್ ಮಾಡಿ")+'</button></section>';
  var b=$("#wOnBtn");if(b)b.onclick=function(){ss_("jd-widget","on");location.reload()};
}
function wAddBanner(){
  var ua=navigator.userAgent||"",ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),and=/Android/i.test(ua);
  var rows=[[ios,K("iPhone / iPad (Safari)","iPhone / iPad (Safari)"),K("Tap Share, then “Add to Home Screen”.","Share ಒತ್ತಿ, ನಂತರ “Add to Home Screen”.")],
    [and,K("Android (Chrome)","Android (Chrome)"),K("Tap ⋮, then “Install app” or “Add to Home screen”.","⋮ ಒತ್ತಿ, ನಂತರ “Install app” ಅಥವಾ “Add to Home screen”.")],
    [!ios&&!and,K("Computer (Chrome / Edge)","ಕಂಪ್ಯೂಟರ್ (Chrome / Edge)"),K("Use the install icon in the address bar.","ವಿಳಾಸ ಪಟ್ಟಿಯ ಇನ್‌ಸ್ಟಾಲ್ ಐಕಾನ್ ಬಳಸಿ.")]];
  rows.sort(function(a,b){return (b[0]?1:0)-(a[0]?1:0)});
  var d=document.createElement("section");d.className="wadd";
  d.innerHTML='<b>'+K("Add this widget to your home screen","ಈ ವಿಜೆಟ್ ಅನ್ನು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ")+'</b><button type="button" id="wAddBtn" hidden>'+K("Add now","ಈಗ ಸೇರಿಸಿ")+'</button><ul>'+
    rows.map(function(r){return '<li'+(r[0]?' class="me"':'')+'>'+r[1]+': '+r[2]+'</li>'}).join("")+'</ul>';
  var g=$("#wg");g.insertBefore(d,g.firstChild.nextSibling);
  var bt=$("#wAddBtn");bt.hidden=!_wBip;
  bt.onclick=function(){if(_wBip){var p=_wBip;_wBip=null;p.prompt();bt.hidden=true}};
}
addEventListener("storage",function(e){if(e.key==="jd-widget")location.reload()});
document.addEventListener("DOMContentLoaded",function(){
  if(sv("jd-widget")==="off"){wOff();if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});return}
  loadPlace();fillCities();
  if(/[?&]add=1/.test(location.search))wAddBanner();
  $("#wLang").onclick=function(e){var l=e.target.getAttribute&&e.target.getAttribute("data-l");if(l)setLang(l)};
  $("#wCfg").onclick=function(){var p=$("#wPick");p.hidden=!p.hidden;this.setAttribute("aria-expanded",String(!p.hidden))};
  $("#wCity").onchange=function(){
    var i=+this.value;if(i<0)return;var c=CITIES[i];
    W.place={n:cn(c),lat:c[2],lon:c[3],tz:c[4]};W.sel=-1;
    if(sv("jd-consent")==="yes")ss_("jd-wplace",JSON.stringify(W.place));
    render();
  };
  render();
  setInterval(render,60000);
  if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
});
