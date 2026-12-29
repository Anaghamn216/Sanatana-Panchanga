/* Sanatana Panchanga — shared Panchanga helpers for the home-screen widget page (same code as today.js) */
"use strict";
var RAHU_P=[8,2,7,5,6,4,3],YAMA_P=[5,4,3,2,1,7,6],GULI_P=[7,6,5,4,3,2,1];

function smLon(jd,mode){var T=(jd-2451545)/36525,ay=ayanamsa(T,mode);return [norm(sunTropical(T)-ay),norm(moonTropical(T)-ay)]}
var PAN_F=[
  function(s,m){return norm(m-s)/12},
  function(s,m){return m/(360/27)},
  function(s,m){return norm(s+m)/(360/27)},
  function(s,m){return norm(m-s)/6}
];
function nextChange(f,jd,mode){
  var s=smLon(jd,mode),i0=Math.floor(f(s[0],s[1])),a=jd,b=jd,j,mid;
  for(j=1;j<=120;j++){b=jd+j*0.04;s=smLon(b,mode);if(Math.floor(f(s[0],s[1]))!==i0)break;a=b}
  for(j=0;j<40;j++){mid=(a+b)/2;s=smLon(mid,mode);if(Math.floor(f(s[0],s[1]))!==i0)b=mid;else a=mid}
  return b;
}
function sunAlt(jd,lat,lon){
  var T=(jd-2451545)/36525,lam=sunTropical(T),eps=23.439291-0.0130042*T;
  var ra=Math.atan2(cosd(eps)*sind(lam),cosd(lam))/D2R,dec=Math.asin(sind(eps)*sind(lam))/D2R;
  var H=280.46061837+360.98564736629*(jd-2451545)+lon-ra;
  return Math.asin(sind(lat)*sind(dec)+cosd(lat)*cosd(dec)*cosd(H))/D2R+0.833;
}
function bisAlt(a,b,lat,lon){
  var fa=sunAlt(a,lat,lon),m,fm,i;
  for(i=0;i<30;i++){m=(a+b)/2;fm=sunAlt(m,lat,lon);if((fa<0)===(fm<0)){a=m;fa=fm}else b=m}
  return (a+b)/2;
}
function sunRiseSet(y,mo,d,lat,lon,tz){
  var j0=jdFromLocal(y,mo,d,0,0,tz),rise=null,set=null,a=j0,prev=sunAlt(j0,lat,lon),k,b,v;
  for(k=1;k<=144;k++){
    b=j0+k/144;v=sunAlt(b,lat,lon);
    if(prev<0&&v>=0&&rise===null)rise=bisAlt(a,b,lat,lon);
    if(prev>0&&v<=0&&set===null)set=bisAlt(a,b,lat,lon);
    prev=v;a=b;
  }
  return {rise:rise,set:set};
}
function newMoonAt(x,mode){
  var i,s;
  for(i=0;i<8;i++){s=smLon(x,mode);x-=norm180(s[1]-s[0])/12.19}
  return x;
}
function lunarMonth(jd,mode){
  var s=smLon(jd,mode),n1=newMoonAt(jd-norm(s[1]-s[0])/12.19,mode),n2=newMoonAt(n1+29.53,mode);
  var s1=Math.floor(smLon(n1,mode)[0]/30),s2=Math.floor(smLon(n2,mode)[0]/30);
  return {idx:(s1+1)%12,adhika:s1===s2};
}
function yearInfo(y,gm,idx){
  var st=y;
  if(gm<=3&&idx!==0)st=y-1;
  if(gm===4&&idx===11)st=y-1;
  return {samv:(((st-1987)%60)+60)%60,shaka:st-78,vikrama:st+57};
}
/*PAN-END*/

function untilStr(jdEnd,jdNow,tz){return K("until ","")+whenStr(jdEnd,jdNow,tz)+K(""," ವರೆಗೆ")}
function rangeStr(a,b,tz){return (a===null||b===null)?"—":ftime(a,tz)+" – "+ftime(b,tz)}
function pf(label,val,sub,c){return '<div class="fact"'+(c?' data-c="'+c+'"':'')+'><span>'+label+'</span><b>'+val+'</b>'+(sub?'<small class="sub">'+sub+'</small>':'')+'</div>'}

/* gochara (transit) guide */
var GOOD_MOON={Su:[3,6,10,11],Mo:[1,3,6,7,10,11],Ma:[3,6,11],Me:[2,4,6,8,10,11],Ju:[2,5,7,9,11],Ve:[1,2,3,4,5,8,9,11,12],Sa:[3,6,11],Ra:[3,6,10,11],Ke:[3,6,11]};
var HOUSE_EN=["self & health","money & family","effort & courage","home & peace","children & learning","work, health & rivals","marriage & partners","sudden change","luck & guidance","career & status","gains & friends","expenses & rest"];
var HOUSE_KN=["ಆರೋಗ್ಯ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವ","ಹಣ ಮತ್ತು ಕುಟುಂಬ","ಪ್ರಯತ್ನ ಮತ್ತು ಧೈರ್ಯ","ಮನೆ ಮತ್ತು ನೆಮ್ಮದಿ","ಮಕ್ಕಳು ಮತ್ತು ವಿದ್ಯೆ","ಕೆಲಸ ಮತ್ತು ವಿರೋಧಿಗಳು","ದಾಂಪತ್ಯ ಮತ್ತು ಪಾಲುದಾರಿಕೆ","ಹಠಾತ್ ಬದಲಾವಣೆ","ಭಾಗ್ಯ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ","ವೃತ್ತಿ ಮತ್ತು ಸ್ಥಾನಮಾನ","ಲಾಭ ಮತ್ತು ಸ್ನೇಹಿತರು","ಖರ್ಚು ಮತ್ತು ವಿಶ್ರಾಂತಿ"];
function taraOf(todayNak,birthNak){
  var cnt=((todayNak-birthNak)%27+27)%27+1,i=cnt%9;
  return {i:i,good:(i===0||i===2||i===4||i===6||i===8)};
}
function whenStr(jdEnd,jdNow,tz){
  var a=new Date((jdEnd-2440587.5)*864e5+tz*36e5),b=new Date((jdNow-2440587.5)*864e5+tz*36e5);
  var s=ftime(jdEnd,tz);
  if(a.getUTCDate()!==b.getUTCDate()||a.getUTCMonth()!==b.getUTCMonth())s+=" ("+a.getUTCDate()+" "+K(MON_EN,MON_KN)[a.getUTCMonth()]+")";
  return s;
}
/* ---- life-area outlook ---- */
var AREAS=[
 {en:"Career & work",kn:"ವೃತ್ತಿ ಮತ್ತು ಕೆಲಸ",h:[10,6],tx:["Avoid conflicts at work; double-check details.","ಕೆಲಸದಲ್ಲಿ ವಾದ ಬೇಡ; ವಿವರ ಮರುಪರಿಶೀಲಿಸಿ.","Routine progress; stay consistent.","ಸಾಮಾನ್ಯ ಪ್ರಗತಿ; ಸ್ಥಿರವಾಗಿರಿ.","Push important work; seniors supportive.","ಮುಖ್ಯ ಕೆಲಸ ಮುಂದುವರಿಸಿ; ಹಿರಿಯರ ಬೆಂಬಲ."]},
 {en:"Money",kn:"ಹಣ",h:[2,11],tx:["Avoid big spends or lending.","ದೊಡ್ಡ ಖರ್ಚು, ಸಾಲ ನೀಡುವುದು ಬೇಡ.","Spend as planned; no surprises.","ಯೋಜನೆಯಂತೆ ಖರ್ಚು ಮಾಡಿ.","Good for savings and gains.","ಉಳಿತಾಯ ಮತ್ತು ಲಾಭಕ್ಕೆ ಒಳ್ಳೆಯದು."]},
 {en:"Family & relations",kn:"ಕುಟುಂಬ ಮತ್ತು ಸಂಬಂಧ",h:[7,5],tx:["Avoid arguments; listen more.","ವಾದ ಬೇಡ; ಹೆಚ್ಚು ಆಲಿಸಿ.","Keep communication clear.","ಮಾತುಕತೆ ಸ್ಪಷ್ಟವಾಗಿರಲಿ.","Warm talks; good for family time.","ಆತ್ಮೀಯ ಮಾತು; ಕುಟುಂಬದೊಂದಿಗೆ ಸಮಯ ಕಳೆಯಿರಿ."]},
 {en:"Health & energy",kn:"ಆರೋಗ್ಯ ಮತ್ತು ಶಕ್ತಿ",h:[1,6],tx:["Rest well; avoid over-exertion.","ಚೆನ್ನಾಗಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ; ಅತಿಶ್ರಮ ಬೇಡ.","Normal; keep your routine.","ಸಾಮಾನ್ಯ; ದಿನಚರಿ ಪಾಲಿಸಿ.","Energy is good; stay active.","ಶಕ್ತಿ ಚೆನ್ನಾಗಿದೆ; ಚಟುವಟಿಕೆಯಿಂದಿರಿ."]},
 {en:"Mind & learning",kn:"ಮನಸ್ಸು ಮತ್ತು ಕಲಿಕೆ",h:[4,9],tx:["Mood may swing; avoid big decisions.","ಮನಸ್ಸು ಚಂಚಲ; ದೊಡ್ಡ ನಿರ್ಧಾರ ಬೇಡ.","Focus in short sessions.","ಸ್ವಲ್ಪ ಸ್ವಲ್ಪ ಸಮಯ ಗಮನಿಸಿ ಕಲಿಯಿರಿ.","Clear mind; good to learn and plan.","ಮನಸ್ಸು ಸ್ಪಷ್ಟ; ಕಲಿಕೆ, ಯೋಜನೆಗೆ ಒಳ್ಳೆಯದು."]}
];
var PW={Ju:1.5,Sa:1.5,Ve:1,Me:1,Su:1,Mo:.5,Ma:1,Ra:.75,Ke:.75};
var DASHA_TXT={Su:["authority, career, confidence","ಅಧಿಕಾರ, ವೃತ್ತಿ, ಆತ್ಮವಿಶ್ವಾಸ"],Mo:["mind, home, public life","ಮನಸ್ಸು, ಮನೆ, ಜನಸಂಪರ್ಕ"],Ma:["energy, property, courage","ಶಕ್ತಿ, ಆಸ್ತಿ, ಧೈರ್ಯ"],Me:["business, learning, speech","ವ್ಯಾಪಾರ, ಕಲಿಕೆ, ಮಾತು"],Ju:["growth, wisdom, children","ಬೆಳವಣಿಗೆ, ಜ್ಞಾನ, ಮಕ್ಕಳು"],Ve:["comfort, love, arts","ಸುಖ, ಪ್ರೀತಿ, ಕಲೆ"],Sa:["hard work, discipline, delays","ಶ್ರಮ, ಶಿಸ್ತು, ವಿಳಂಬ"],Ra:["ambition, change, foreign links","ಮಹತ್ವಾಕಾಂಕ್ಷೆ, ಬದಲಾವಣೆ, ವಿದೇಶ"],Ke:["detachment, spirituality, research","ವೈರಾಗ್ಯ, ಆಧ್ಯಾತ್ಮ, ಸಂಶೋಧನೆ"]};
var HORA_SEQ=["Su","Ve","Me","Mo","Sa","Ju","Ma"],DAY_LORD=["Su","Mo","Ma","Me","Ju","Ve","Sa"];
var HORA_TXT={Su:["official work, authority","ಅಧಿಕೃತ ಕೆಲಸ, ಅಧಿಕಾರ"],Mo:["travel, family, public dealings","ಪ್ರಯಾಣ, ಕುಟುಂಬ, ಜನಸಂಪರ್ಕ"],Ma:["energy work; avoid talks and deals","ಶ್ರಮದ ಕೆಲಸ; ಮಾತುಕತೆ, ವ್ಯವಹಾರ ಬೇಡ"],Me:["business, study, writing","ವ್ಯಾಪಾರ, ಅಧ್ಯಯನ, ಬರವಣಿಗೆ"],Ju:["learning, advice, auspicious starts","ಕಲಿಕೆ, ಸಲಹೆ, ಶುಭ ಆರಂಭ"],Ve:["arts, shopping, relationships","ಕಲೆ, ಖರೀದಿ, ಸಂಬಂಧ"],Sa:["routine, hard work; avoid new starts","ದಿನಚರಿ, ಶ್ರಮ; ಹೊಸ ಆರಂಭ ಬೇಡ"]};
var HORA_GOOD={Su:1,Mo:1,Me:1,Ju:1,Ve:1,Ma:0,Sa:0};
function horaNow(jd,tz,lat,lon){
  var lt=new Date((jd-2440587.5)*864e5+tz*36e5),wd=lt.getUTCDay();
  function rs(dt){return sunRiseSet(dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate(),lat,lon,tz)}
  var td=rs(lt);if(td.rise===null||td.set===null)return null;
  var rise,set,nrise,wv,o;
  if(jd<td.rise){o=rs(new Date(lt.getTime()-864e5));if(o.rise===null)return null;rise=o.rise;set=o.set;nrise=td.rise;wv=(wd+6)%7}
  else{o=rs(new Date(lt.getTime()+864e5));if(o.rise===null)return null;rise=td.rise;set=td.set;nrise=o.rise;wv=wd}
  var idx,start,len;
  if(jd<set){len=(set-rise)/12;idx=Math.floor((jd-rise)/len);start=rise+idx*len}
  else{len=(nrise-set)/12;idx=12+Math.floor((jd-set)/len);start=set+(idx-12)*len}
  var f=HORA_SEQ.indexOf(DAY_LORD[wv]);
  return {lord:HORA_SEQ[(f+idx)%7],next:HORA_SEQ[(f+idx+1)%7],end:start+len};
}
