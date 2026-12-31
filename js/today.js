/* Sanatana Panchanga — Today panchanga, gochara, dasha roadmap */
"use strict";
/* ---------- today ---------- */
/*PAN-START*/
var SAMV_EN=["Prabhava","Vibhava","Śukla","Pramoda","Prajāpati","Āṅgirasa","Śrīmukha","Bhāva","Yuva","Dhātu","Īśvara","Bahudhānya","Pramāthi","Vikrama","Vṛṣa","Citrabhānu","Svabhānu","Tāraṇa","Pārthiva","Vyaya","Sarvajit","Sarvadhāri","Virodhi","Vikṛti","Khara","Nandana","Vijaya","Jaya","Manmatha","Durmukhi","Hevilambi","Vilambi","Vikāri","Śārvari","Plava","Śubhakṛt","Śobhakṛt","Krodhi","Viśvāvasu","Parābhava","Plavaṅga","Kīlaka","Saumya","Sādhāraṇa","Virodhikṛt","Paridhāvi","Pramādi","Ānanda","Rākṣasa","Nala","Piṅgala","Kālayukti","Siddhārthi","Raudri","Durmati","Dundubhi","Rudhirodgāri","Raktākṣi","Krodhana","Akṣaya"];
var SAMV_KN=["ಪ್ರಭವ","ವಿಭವ","ಶುಕ್ಲ","ಪ್ರಮೋದೂತ","ಪ್ರಜೋತ್ಪತ್ತಿ","ಆಂಗೀರಸ","ಶ್ರೀಮುಖ","ಭಾವ","ಯುವ","ಧಾತು","ಈಶ್ವರ","ಬಹುಧಾನ್ಯ","ಪ್ರಮಾಥಿ","ವಿಕ್ರಮ","ವೃಷ","ಚಿತ್ರಭಾನು","ಸ್ವಭಾನು","ತಾರಣ","ಪಾರ್ಥಿವ","ವ್ಯಯ","ಸರ್ವಜಿತ್","ಸರ್ವಧಾರಿ","ವಿರೋಧಿ","ವಿಕೃತಿ","ಖರ","ನಂದನ","ವಿಜಯ","ಜಯ","ಮನ್ಮಥ","ದುರ್ಮುಖ","ಹೇವಿಳಂಬಿ","ವಿಳಂಬಿ","ವಿಕಾರಿ","ಶಾರ್ವರಿ","ಪ್ಲವ","ಶುಭಕೃತ್","ಶೋಭಕೃತ್","ಕ್ರೋಧಿ","ವಿಶ್ವಾವಸು","ಪರಾಭವ","ಪ್ಲವಂಗ","ಕೀಲಕ","ಸೌಮ್ಯ","ಸಾಧಾರಣ","ವಿರೋಧಿಕೃತ್","ಪರಿಧಾವಿ","ಪ್ರಮಾದಿ","ಆನಂದ","ರಾಕ್ಷಸ","ನಳ","ಪಿಂಗಳ","ಕಾಳಯುಕ್ತಿ","ಸಿದ್ಧಾರ್ಥಿ","ರೌದ್ರಿ","ದುರ್ಮತಿ","ದುಂದುಭಿ","ರುಧಿರೋದ್ಗಾರಿ","ರಕ್ತಾಕ್ಷಿ","ಕ್ರೋಧನ","ಅಕ್ಷಯ"];
var MASA_EN=["Caitra","Vaiśākha","Jyeṣṭha","Āṣāḍha","Śrāvaṇa","Bhādrapada","Āśvina","Kārtika","Mārgaśira","Pauṣa","Māgha","Phālguna"];
var MASA_KN=["ಚೈತ್ರ","ವೈಶಾಖ","ಜ್ಯೇಷ್ಠ","ಆಷಾಢ","ಶ್ರಾವಣ","ಭಾದ್ರಪದ","ಆಶ್ವಯುಜ","ಕಾರ್ತಿಕ","ಮಾರ್ಗಶಿರ","ಪುಷ್ಯ","ಮಾಘ","ಫಾಲ್ಗುಣ"];
var RITU_EN=["Vasanta","Grīṣma","Varṣā","Śarad","Hemanta","Śiśira"];
var RITU_KN=["ವಸಂತ","ಗ್ರೀಷ್ಮ","ವರ್ಷ","ಶರದ್","ಹೇಮಂತ","ಶಿಶಿರ"];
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
function dashaNow(N){
  var now=Date.now()/86400000+2440587.5,i,j,m,al;
  for(i=0;i<N.dasha.length;i++){m=N.dasha[i];
    if(now>=m.start&&now<m.end){al=antarList(m);
      for(j=0;j<al.length;j++)if(now>=al[j].start&&now<al[j].end)return {m:m,a:al[j]};
      return {m:m,a:null};}
  }
  return null;
}
function pKey(o){return [o.name||"",o.y,o.mo,o.d,o.hh,o.mm+(o.ss?":"+o.ss:""),o.lat,o.lon].join("|")}
function activeIndex(){
  if(!current)return -1;var k=pKey(current.inp),l=profiles(),i;
  for(i=0;i<l.length;i++)if(pKey(l[i])===k)return i;
  return -1;
}
/* Panchanga's own natal chart: resolved from the saved profiles (pointer jd-active), independent of the Jyotisha tab */
var _tn={key:null,chart:null};
function todayNatal(){
  var l=profiles(),k=store("jd-active")||"",o=null,i;
  for(i=0;i<l.length;i++)if(pKey(l[i])===k){o=l[i];break}
  if(!o&&current)return current;
  if(!o&&l.length)o=l[0];
  if(!o)return null;
  var key=pKey(o)+"|"+(o.ayan||"");
  if(_tn.key!==key){try{_tn.chart=compute(o)}catch(e){_tn.chart=null}_tn.key=key}
  return _tn.chart;
}
function activateProfile(i){
  var o=profiles()[i];if(!o)return;
  store("jd-active",pKey(o));
  fillFields("",o);$("#ayan").value=o.ayan||"lahiri";dashaSel=null;render(compute(o));
}
function profileSelectHtml(){
  var l=profiles(),N0=todayNatal(),k0=N0?pKey(N0.inp):"",ai=-1,opts="";
  l.forEach(function(p,i){if(pKey(p)===k0)ai=i});
  if(ai<0&&N0)opts+='<option value="" selected>'+esc(N0.inp.name||t("horoscope"))+' · '+K("not saved","ಉಳಿಸಿಲ್ಲ")+'</option>';
  l.forEach(function(p,i){opts+='<option value="'+i+'"'+(i===ai?' selected':'')+'>'+esc(p.name||t("unnamed"))+' ('+p.d+'-'+p.mo+'-'+p.y+')</option>'});
  return '<div class="profsel"><label>'+K("Profile","ಪ್ರೊಫೈಲ್")+'</label><select id="todayProf"'+(l.length?'':' disabled')+'>'+(opts||'<option>'+K("No saved profiles","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಇಲ್ಲ")+'</option>')+'</select></div>'+
    (l.length?'':'<p class="note">'+K("Save a profile in the Jyotisha tab, then pick it here any time.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ; ನಂತರ ಇಲ್ಲಿ ಆಯ್ಕೆ ಮಾಡಿ.")+'</p>');
}
function meter(n){var h='<span class="meter l'+n+'">',i;for(i=1;i<=5;i++)h+='<i'+(i<=n?' class="on"':'')+'></i>';return h+'</span>'}

function firstGlyph(s){
  s=(s||"").trim();if(!s)return "";
  try{if(window.Intl&&Intl.Segmenter){return new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(s)[Symbol.iterator]().next().value.segment}}catch(e){}
  return Array.from(s)[0];
}
function updateProfBadge(){
  var b=$("#profBtn");if(!b)return;
  var N0=todayNatal(),n=N0?(N0.inp.name||t("horoscope")):"";
  $("#profIni").textContent=n?firstGlyph(n).toUpperCase():"👤";
  $("#profName").textContent=n||K("No profile","ಪ್ರೊಫೈಲ್ ಇಲ್ಲ");
  var k0=N0?pKey(N0.inp):"",sv=profiles().some(function(p){return pKey(p)===k0});
  b.classList.toggle("saved",sv);
  b.title=K("Profile: ","ಪ್ರೊಫೈಲ್: ")+(n||"—")+K(" · tap for settings · swipe to switch profile"," · ಸೆಟ್ಟಿಂಗ್ಸ್‌ಗೆ ಒತ್ತಿ · ಪ್ರೊಫೈಲ್ ಬದಲಿಸಲು ಸ್ವೈಪ್ ಮಾಡಿ");
}

function personalCard(c,X){
  var title=X.isToday===false?K("Sky on your birth chart (selected date)","ಆಯ್ದ ದಿನದ ಗ್ರಹಗಳ ಪ್ರಭಾವ ನಿಮ್ಮ ಜಾತಕದ ಮೇಲೆ"):K("Today's sky on your birth chart","ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿಯ ಮೇಲೆ ಇಂದಿನ ಪ್ರಭಾವ");
  var N=todayNatal(),h='<div class="card" id="personal"><h2>'+title+'</h2>'+profileSelectHtml();
  if(!N){
    return h+'<p class="muted">'+K("Calculate a horoscope or pick a saved profile to see how today's planets affect it.","ಇಂದಿನ ಗ್ರಹಗಳ ಪ್ರಭಾವ ನೋಡಲು ಜಾತಕ ಲೆಕ್ಕಿಸಿ ಅಥವಾ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ.")+'</p><button class="btn sm" id="goChart">'+K("Go to Jyotisha","ಜ್ಯೋತಿಷ್ಯಕ್ಕೆ ಹೋಗಿ")+'</button></div>';
  }
  if(tuOf(N))return h+'<p class="muted">'+esc(N.inp.name||t("horoscope"))+' · '+K("birth time unknown","ಜನ್ಮ ಸಮಯ ಗೊತ್ತಿಲ್ಲ")+'</p><p>'+K("The personal reading and the personal hours need the Lagna, which needs the birth time. Add the time in the Jyotisha tab (Birth details) to see it. The panchanga and the hour-by-hour timings above/below are general and still apply.","ವೈಯಕ್ತಿಕ ಫಲ ಮತ್ತು ವೈಯಕ್ತಿಕ ಗಂಟೆಗಳಿಗೆ ಲಗ್ನ ಬೇಕು, ಅದಕ್ಕೆ ಜನ್ಮ ಸಮಯ ಬೇಕು. ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನ ಜನ್ಮ ವಿವರಗಳಲ್ಲಿ ಸಮಯ ಸೇರಿಸಿ. ಪಂಚಾಂಗ ಮತ್ತು ಗಂಟೆ ಗಂಟೆಯ ಸಾಮಾನ್ಯ ಸಮಯಗಳು ಈಗಲೂ ಅನ್ವಯಿಸುತ್ತವೆ.")+'</p></div>';
  var asN=signOf(N.asc),moN=signOf(N.g.Mo.lon),info={},good=0;
  ORDER.forEach(function(k){
    var s=signOf(c.g[k].lon),hm=((s-moN+12)%12)+1,hl=((s-asN+12)%12)+1,ok=GOOD_MOON[k].indexOf(hm)>-1;
    if(ok)good++;info[k]={s:s,hm:hm,hl:hl,ok:ok};
  });
  var tr=taraOf(nakOf(c.g.Mo.lon).n,nakOf(N.g.Mo.lon).n),cm=info.Mo.hm,chGood=GOOD_MOON.Mo.indexOf(cm)>-1;
  var verdict=good>=6?K("Mostly supportive day","ಹೆಚ್ಚಾಗಿ ಅನುಕೂಲಕರ ದಿನ"):(good>=4?K("Mixed day – steady progress","ಮಿಶ್ರ ದಿನ – ನಿಧಾನ ಪ್ರಗತಿ"):K("Challenging day – go slow","ಕಠಿಣ ದಿನ – ನಿಧಾನವಾಗಿರಿ"));
  h+='<p class="muted" style="margin-top:0">'+esc(N.inp.name||t("horoscope"))+' · '+K("Lagna","ಲಗ್ನ")+' '+rn(asN)+' · '+K("Moon","ಚಂದ್ರ")+' '+rn(moN)+' · '+nn(nakOf(N.g.Mo.lon).n)+'</p>';
  h+='<p class="verdict"><b>'+verdict+'</b> — '+good+K(" of 9 grahas favour you (counted from your Moon).","/9 ಗ್ರಹಗಳು ನಿಮಗೆ ಅನುಕೂಲ (ಚಂದ್ರನಿಂದ ಲೆಕ್ಕ).")+'</p>';
  /* alerts */
  var tips=[];
  if(cm===8)tips.push('<span class="tb">⚠ '+K("Chandrāṣṭama: Moon is in your 8th – avoid big decisions today.","ಚಂದ್ರಾಷ್ಟಮ: ಇಂದು ದೊಡ್ಡ ನಿರ್ಧಾರ ಬೇಡ.")+'</span>');
  else tips.push('<span class="'+(chGood?'tg':'tb')+'">'+(chGood?'✔ ':'⚠ ')+K("Moon in your "+ord(cm)+" from Moon: ","ಚಂದ್ರ ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+ord(cm)+": ")+(chGood?K("mind steady, good for routine work.","ಮನಸ್ಸು ಸ್ಥಿರ, ದೈನಂದಿನ ಕೆಲಸಕ್ಕೆ ಒಳ್ಳೆಯದು."):K("mood may swing; keep plans simple.","ಮನಸ್ಸು ಚಂಚಲ; ಯೋಜನೆ ಸರಳವಾಗಿರಲಿ."))+'</span>');
  tips.push('<span class="'+(tr.good?'tg':'tb')+'">'+(tr.good?'✔ ':'⚠ ')+K("Tārā: ","ತಾರಾ: ")+K(TARA_EN,TARA_KN)[tr.i]+" – "+(tr.good?K("favourable for new starts.","ಹೊಸ ಕೆಲಸಕ್ಕೆ ಅನುಕೂಲ."):(tr.i===1?K("neutral; routine is fine.","ಸಾಮಾನ್ಯ; ದೈನಂದಿನ ಕೆಲಸ ಸರಿ."):K("avoid risks and new ventures.","ಅಪಾಯ ಮತ್ತು ಹೊಸ ಉದ್ಯಮ ಬೇಡ.")))+'</span>');
  var sa=info.Sa.hm,ju=info.Ju.hm;
  if(sa===12||sa===1||sa===2)tips.push('<span class="tb">⚠ '+K("Sāḍe Sāti phase (Saturn near your Moon): patience and discipline pay off.","ಸಾಡೆ ಸಾತಿ (ಶನಿ ನಿಮ್ಮ ಚಂದ್ರನ ಬಳಿ): ತಾಳ್ಮೆ ಮತ್ತು ಶಿಸ್ತು ಫಲ ನೀಡುತ್ತದೆ.")+'</span>');
  else if(sa===8)tips.push('<span class="tb">⚠ '+K("Aṣṭama Śani (Saturn in 8th from Moon): avoid risky moves.","ಅಷ್ಟಮ ಶನಿ: ಅಪಾಯಕರ ಹೆಜ್ಜೆ ಬೇಡ.")+'</span>');
  else if(sa===4)tips.push('<span class="tb">⚠ '+K("Kaṇṭaka Śani (Saturn in 4th from Moon): guard peace at home.","ಕಂಟಕ ಶನಿ: ಮನೆಯ ನೆಮ್ಮದಿ ಕಾಪಾಡಿ.")+'</span>');
  if(GOOD_MOON.Ju.indexOf(ju)>-1)tips.push('<span class="tg">✔ '+K("Guru is in a blessed place for you: good for learning, money and family matters.","ಗುರು ನಿಮಗೆ ಶುಭ ಸ್ಥಾನದಲ್ಲಿ: ವಿದ್ಯೆ, ಹಣ, ಕುಟುಂಬಕ್ಕೆ ಒಳ್ಳೆಯದು.")+'</span>');
  h+='<ul class="tips">'+tips.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>';
  /* life areas */
  var mod=(cm===8?-1:(chGood?.5:-.5))+(tr.good?.5:(tr.i===1?0:-.5));
  h+='<h3 class="sech">'+K("Life areas today","ಇಂದಿನ ಜೀವನ ಕ್ಷೇತ್ರಗಳು")+'</h3><div class="areas">';
  AREAS.forEach(function(a){
    var sc=3+mod;
    ORDER.forEach(function(k){if(a.h.indexOf(info[k].hl)>-1)sc+=(info[k].ok?1:-1)*PW[k]});
    var n=Math.max(1,Math.min(5,Math.round(sc))),lv=n>=4?2:(n===3?1:0);
    h+='<div class="area"><div class="ah"><b>'+K(a.en,a.kn)+'</b>'+meter(n)+'</div><small class="sub">'+K(a.tx[lv*2],a.tx[lv*2+1])+'</small></div>';
  });
  h+='</div>';
  /* hora + moon change */
  var hr=horaNow(X.jd,X.tz,X.lat,X.lon),mc=nextChange(function(s,m){return m/30},X.jd,X.mode),ns=(signOf(c.g.Mo.lon)+1)%12,nh=((ns-moN+12)%12)+1,nGood=GOOD_MOON.Mo.indexOf(nh)>-1;
  h+='<h3 class="sech">'+K("Timing","ಸಮಯ")+'</h3><ul class="tips">';
  if(hr)h+='<li><span class="'+(HORA_GOOD[hr.lord]?'tg':'tb')+'">'+(HORA_GOOD[hr.lord]?'✔ ':'⚠ ')+gn(hr.lord)+K(" hora until "," ಹೋರೆ ")+whenStr(hr.end,X.jd,X.tz)+K(""," ವರೆಗೆ")+'</span> – '+K(HORA_TXT[hr.lord][0],HORA_TXT[hr.lord][1])+'</li>';
  h+='<li><span class="'+(nGood?'tg':'tb')+'">'+(nGood?'✔ ':'⚠ ')+K("Moon enters ","ಚಂದ್ರ ")+rn(ns)+K(" at "," ")+whenStr(mc,X.jd,X.tz)+K(""," ಕ್ಕೆ ಪ್ರವೇಶ")+'</span> – '+K("your "+ord(nh)+" from Moon: "+(nh===8?"Chandrāṣṭama, be careful.":(nGood?"mood improves.":"stay patient.")),"ನಿಮ್ಮ ಚಂದ್ರನಿಂದ "+ord(nh)+": "+(nh===8?"ಚಂದ್ರಾಷ್ಟಮ, ಎಚ್ಚರ.":(nGood?"ಮನಸ್ಸು ಉತ್ತಮ.":"ತಾಳ್ಮೆ ಇರಲಿ.")))+'</li></ul>';
  /* Today & Tomorrow only */
  h+='<h3 class="sech">'+K("Today & Tomorrow (Moon-based)","ಇಂದು ಮತ್ತು ನಾಳೆ (ಚಂದ್ರ ಆಧಾರಿತ)")+'</h3><div class="days">';
  var DN=K(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["ಭಾನು","ಸೋಮ","ಮಂಗಳ","ಬುಧ","ಗುರು","ಶುಕ್ರ","ಶನಿ"]),DLB=X.isToday===false?K(["That day","Next day"],["ಆ ದಿನ","ಮರುದಿನ"]):K(["Today","Tomorrow"],["ಇಂದು","ನಾಳೆ"]),k2;
  for(k2=0;k2<2;k2++){
    var jk=X.jd+k2,ml2=smLon(jk,X.mode)[1],hh=((Math.floor(ml2/30)-moN+12)%12)+1,tk=taraOf(Math.floor(ml2/(360/27)),nakOf(N.g.Mo.lon).n);
    var sc2=(hh===8?-2:(GOOD_MOON.Mo.indexOf(hh)>-1?1:0))+(tk.good?1:(tk.i===1?0:-1));
    var cl=sc2>=2?"g":(sc2>=1?"m":"b"),lb=sc2>=2?K("Good","ಶುಭ"):(sc2>=1?K("Fair","ಮಧ್ಯಮ"):K("Careful","ಎಚ್ಚರ"));
    var dd=new Date((jk-2440587.5)*864e5+X.tz*36e5);
    h+='<div class="day '+cl+(k2===0?' today':'')+'"><small>'+DLB[k2]+' · '+DN[dd.getUTCDay()]+' '+dd.getUTCDate()+'</small><b>'+rn(Math.floor(ml2/30))+'</b><span>'+lb+'</span></div>';
  }
  h+='</div>';
  /* long-term */
  function lt_(k){var i=info[k];return '<li><span class="'+(i.ok?'tg':'tb')+'">'+(i.ok?'✔ ':'⚠ ')+gn(k)+'</span> – '+K("in your "+ord(i.hl)+" house ("+HOUSE_EN[i.hl-1]+"): "+(i.ok?"supportive for this area.":"go slowly in this area."),"ನಿಮ್ಮ "+ord(i.hl)+" ಭಾವದಲ್ಲಿ ("+HOUSE_KN[i.hl-1]+"): "+(i.ok?"ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಬೆಂಬಲ.":"ಈ ಕ್ಷೇತ್ರದಲ್ಲಿ ನಿಧಾನ."))+'</li>'}
  h+='<h3 class="sech">'+K("Bigger picture (slow planets)","ದೀರ್ಘಕಾಲದ ಚಿತ್ರ (ನಿಧಾನ ಗ್ರಹಗಳು)")+'</h3><ul class="tips">'+lt_("Ju")+lt_("Sa")+lt_("Ra")+'</ul>';
  h+='<p class="note">'+K("Classical gochara: each graha is judged by its house from your natal Moon. These are general, indicative guides – not predictions or professional advice.","ಶಾಸ್ತ್ರೀಯ ಗೋಚಾರ: ಪ್ರತಿ ಗ್ರಹವನ್ನು ಜನ್ಮ ಚಂದ್ರನಿಂದ ಎಣಿಸಿ ಅಳೆಯಲಾಗುತ್ತದೆ. ಇದು ಸಾಮಾನ್ಯ ಸೂಚನೆ ಮಾತ್ರ – ಭವಿಷ್ಯವಾಣಿ ಅಥವಾ ವೃತ್ತಿಪರ ಸಲಹೆ ಅಲ್ಲ.")+'</p></div>';
  return h;
}

/* ---------- Dasha roadmap (D1 + transits) ---------- */
var EXALT={Su:0,Mo:1,Ma:9,Me:5,Ju:3,Ve:11,Sa:6};
var DUS_TXT={6:["health, debts and rivals","ಆರೋಗ್ಯ, ಸಾಲ ಮತ್ತು ವಿರೋಧಿಗಳು"],8:["sudden setbacks and safety","ಹಠಾತ್ ತೊಂದರೆ ಮತ್ತು ಸುರಕ್ಷತೆ"],12:["expenses, sleep and losses","ಖರ್ಚು, ನಿದ್ರೆ ಮತ್ತು ನಷ್ಟ"]};
function pratyList(a){
  var out=[],s=a.start,len=a.end-a.start,k,idx,l;
  for(k=0;k<9;k++){idx=(a.idx+k)%9;l=len*DY[idx]/120;out.push({idx:idx,start:s,end:s+l});s+=l}
  return out;
}
function natalInfo(N){
  var asN=signOf(N.asc),res={};
  ORDER.forEach(function(k){
    var s=signOf(N.g[k].lon),hl=((s-asN+12)%12)+1,sc=0,own=false,ex=false,de=false,owns=[];
    SIGN_LORD.forEach(function(l,si){if(l===k)owns.push(((si-asN+12)%12)+1)});
    if(k!=="Ra"&&k!=="Ke"){
      own=SIGN_LORD[s]===k;ex=EXALT[k]===s;de=(EXALT[k]+6)%12===s;
      sc+=ex?2:(own?1:(de?-2:0));
    }
    if([1,4,5,7,9,10].indexOf(hl)>-1)sc+=(k==="Ra"||k==="Ke")?0:1;
    if(k==="Ra"||k==="Ke"){if([3,6,10,11].indexOf(hl)>-1)sc+=1;if(hl===8||hl===12)sc-=1}
    else if([6,8,12].indexOf(hl)>-1)sc-=1;
    var dus=owns.filter(function(h){return h===6||h===8||h===12});
    if(owns.length&&dus.length===owns.length)sc-=.5;
    res[k]={hl:hl,owns:owns,dus:dus,own:own,ex:ex,de:de,lvl:sc>=1.5?2:(sc>=0?1:0)};
  });
  return res;
}
function toneHtml(l){return '<span class="tone '+(l===2?'s':(l===1?'m':'w'))+'">'+(l===2?K("Strong in D1","ಜನ್ಮದಲ್ಲಿ ಬಲ"):(l===1?K("Mixed in D1","ಜನ್ಮದಲ್ಲಿ ಮಿಶ್ರ"):K("Weak in D1","ಜನ್ಮದಲ್ಲಿ ದುರ್ಬಲ")))+'</span>'}
function themeOf(k){return K(DASHA_TXT[k][0].split(",")[0],DASHA_TXT[k][1].split(",")[0])}
function dusLine(ni){
  if(!ni.dus.length)return "";
  var h=ni.dus[0];
  return " "+K("It rules your "+ord(h)+" house – watch "+DUS_TXT[h][0]+".","ಇದು ನಿಮ್ಮ "+ord(h)+" ಭಾವದ ಅಧಿಪತಿ – "+DUS_TXT[h][1]+" ಬಗ್ಗೆ ಎಚ್ಚರ.");
}
function futureNote(k,ni){
  var th=themeOf(k),l=ni.lvl;
  return (l===2?K("Favourable phase – use it for "+th+".","ಅನುಕೂಲ ಕಾಲ – "+th+" ಗೆ ಬಳಸಿ.")
    :(l===1?K("Mixed phase – plan carefully around "+th+".","ಮಿಶ್ರ ಕಾಲ – "+th+" ವಿಷಯದಲ್ಲಿ ಯೋಜನೆಯಿಂದ ಮುಂದುವರಿಯಿರಿ.")
    :K("Demanding phase – go slowly; avoid risks in "+th+".","ಕಠಿಣ ಕಾಲ – ನಿಧಾನವಾಗಿರಿ; "+th+" ನಲ್ಲಿ ಅಪಾಯ ಬೇಡ.")))+dusLine(ni);
}
function nowNote(k,ni,ok){
  var l=ni.lvl,th=themeOf(k),s;
  if(l===2)s=ok?K("Well supported by your birth chart and today's sky – act on "+th+".","ಜನ್ಮ ಕುಂಡಲಿ ಮತ್ತು ಇಂದಿನ ಗೋಚಾರ ಎರಡೂ ಬೆಂಬಲ – "+th+" ವಿಷಯದಲ್ಲಿ ಮುಂದುವರಿಯಿರಿ."):K("Strong by birth, but today's transit is tight – be patient, avoid haste in "+th+".","ಜನ್ಮದಲ್ಲಿ ಬಲ, ಆದರೆ ಇಂದಿನ ಗೋಚಾರ ಕಠಿಣ – "+th+" ನಲ್ಲಿ ತಾಳ್ಮೆ, ಆತುರ ಬೇಡ.");
  else if(l===1)s=ok?K("Mixed by birth; today's sky helps – prefer planned actions in "+th+".","ಜನ್ಮದಲ್ಲಿ ಮಿಶ್ರ; ಇಂದಿನ ಗೋಚಾರ ಸಹಾಯಕ – "+th+" ನಲ್ಲಿ ಯೋಜಿತ ಕ್ರಮ ಒಳ್ಳೆಯದು."):K("Mixed by birth and today's sky is tight – double-check and go slowly in "+th+".","ಜನ್ಮದಲ್ಲಿ ಮಿಶ್ರ, ಇಂದಿನ ಗೋಚಾರ ಕಠಿಣ – "+th+" ನಲ್ಲಿ ಮರುಪರಿಶೀಲಿಸಿ, ನಿಧಾನ.");
  else s=ok?K("Testing by birth; today's transit eases it – steady effort works in "+th+".","ಜನ್ಮದಲ್ಲಿ ಪರೀಕ್ಷೆ; ಇಂದಿನ ಗೋಚಾರ ಸರಾಗ – "+th+" ನಲ್ಲಿ ಸ್ಥಿರ ಪ್ರಯತ್ನ ಫಲ ನೀಡುತ್ತದೆ."):K("Take extra care: avoid risky moves and big commitments in "+th+".","ಹೆಚ್ಚಿನ ಎಚ್ಚರ: "+th+" ನಲ್ಲಿ ಅಪಾಯಕರ ಹೆಜ್ಜೆ, ದೊಡ್ಡ ಬದ್ಧತೆ ಬೇಡ.");
  return s+dusLine(ni);
}
function nextIngress(k,jd,mode,maxDays){
  function sg(x){var T=(x-2451545)/36525;return Math.floor(norm(tropAll(x)[k]-ayanamsa(T,mode))/30)}
  var s0=sg(jd),a=jd,b=jd,j,step=5;
  for(j=1;j*step<=maxDays;j++){b=jd+j*step;if(sg(b)!==s0)break;a=b}
  if(sg(b)===s0)return null;
  for(j=0;j<30;j++){var m=(a+b)/2;if(sg(m)!==s0)b=m;else a=m}
  return {jd:b,to:sg(b+0.02)};
}
var trPeriodMode=store("jd-tr-mode")||"upcoming";
function prevIngress(k,jd,mode,maxDays){
  function sg(x){var T=(x-2451545)/36525;return Math.floor(norm(tropAll(x)[k]-ayanamsa(T,mode))/30)}
  var s0=sg(jd),a=jd,b=jd,j,step=3;
  for(j=1;j*step<=maxDays;j++){b=jd-j*step;if(sg(b)!==s0)break;a=b}
  if(sg(b)===s0)return null;
  for(j=0;j<30;j++){var m=(a+b)/2;if(sg(m)!==s0)b=m;else a=m}
  return {jd:b,to:s0};
}
function roadmapCard(c,X){
  var N=todayNatal();if(!N)return "";
  var asN=signOf(N.asc),moN=signOf(N.g.Mo.lon),ing=[];
  if(trPeriodMode==="previous"){
    var cut=X.jd-183;
    ["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra"].forEach(function(k){
      var curJd=X.jd,guard=0;
      while(curJd>cut&&guard<12){
        guard++;
        var r=prevIngress(k,curJd-0.05,X.mode,185);
        if(!r||r.jd<cut)break;
        ing.push({k:k,r:r});
        curJd=r.jd-1.5;
      }
    });
    ing.sort(function(a,b){return b.r.jd-a.r.jd});
  }else{
    [["Ju",2],["Sa",1],["Ra",1]].forEach(function(e){
      var k=e[0],from=X.jd,n;
      for(n=0;n<e[1];n++){var r=nextIngress(k,from,X.mode,1500);if(!r)break;ing.push({k:k,r:r});from=r.jd+10}
    });
    ing.sort(function(a,b){return a.r.jd-b.r.jd});
  }
  /* running dasha: 3 simple lines */
  var ni=natalInfo(N),mi=-1,i,cm,ca=null,cp=null,j,now=X.jd,dl="";
  for(i=0;i<N.dasha.length;i++)if(now>=N.dasha[i].start&&now<N.dasha[i].end){mi=i;break}
  if(mi>=0){
    cm=N.dasha[mi];var al=antarList(cm);
    for(j=0;j<al.length;j++)if(now>=al[j].start&&now<al[j].end){ca=al[j];break}
    var pl=ca?pratyList(ca):[];
    for(j=0;j<pl.length;j++)if(now>=pl[j].start&&now<pl[j].end){cp=pl[j];break}
    var line=function(label,x){
      var k=DLK[x.idx],l=ni[k].lvl,th=themeOf(k);
      var tx=l===2?K("favourable – good for "+th+".","ಅನುಕೂಲ – "+th+" ಗೆ ಒಳ್ಳೆಯದು."):(l===1?K("mixed – plan carefully around "+th+".","ಮಿಶ್ರ – "+th+" ವಿಷಯದಲ್ಲಿ ಯೋಜನೆಯಿಂದ ಮುಂದುವರಿಯಿರಿ."):K("demanding – go slowly with "+th+".","ಕಠಿಣ – "+th+" ನಲ್ಲಿ ನಿಧಾನವಾಗಿರಿ."));
      return '<li><div class="rr"><b>'+label+': '+gn(k)+'</b><span>'+K("until ","")+fdate(x.end,0)+K(""," ವರೆಗೆ")+'</span></div><small class="sub"><span class="'+(l===0?'tb':'tg')+'">'+(l===0?'⚠ ':'✔ ')+'</span>'+tx+'</small></li>';
    };
    dl='<h3 class="sech">'+K("Running now","ಈಗ ನಡೆಯುತ್ತಿರುವುದು")+'</h3><ul class="rml">'+line(K("Mahādaśā","ಮಹಾದಶೆ"),cm)+(ca?line(K("Antardaśā","ಅಂತರ್ದಶೆ"),ca):'')+(cp?line(K("Pratyantara","ಪ್ರತ್ಯಂತರ"),cp):'')+'</ul>';
  }
  var selHtml='<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:14px 0 8px">'+
    '<h3 class="sech" style="margin:0">'+(trPeriodMode==="previous"?K("Previous 6 months planet changes","ಕಳೆದ 6 ತಿಂಗಳ ಗ್ರಹ ಬದಲಾವಣೆ"):K("Upcoming planet changes","ಮುಂದಿನ ಗ್ರಹ ಬದಲಾವಣೆ"))+'</h3>'+
    '<select id="trPeriodSel" style="width:auto;min-width:190px;border-radius:999px;padding:6px 14px;font-size:13px">'+
      '<option value="upcoming"'+(trPeriodMode==="upcoming"?' selected':'')+'>'+K("Upcoming","ಮುಂದಿನ ಬದಲಾವಣೆ")+'</option>'+
      '<option value="previous"'+(trPeriodMode==="previous"?' selected':'')+'>'+K("Previous (6 months)","ಹಿಂದಿನ (6 ತಿಂಗಳು)")+'</option>'+
    '</select></div>';
  var h='<div class="card" id="roadmap"><h2>'+K("Daśā & planet changes","ದಶಾ ಮತ್ತು ಗ್ರಹ ಬದಲಾವಣೆ")+'</h2>'+
    '<p class="muted" style="margin-top:0">'+esc(N.inp.name||t("horoscope"))+' · '+K("When planets change sign, and what to watch.","ಗ್ರಹಗಳು ರಾಶಿ ಬದಲಿಸುವ ದಿನ ಮತ್ತು ಎಚ್ಚರಿಕೆ.")+'</p>'+dl+selHtml+'<ul class="rml">';
  if(!ing.length){
    h+='<li><span class="muted">'+K("No sign changes found in this window.","ಈ ಅವಧಿಯಲ್ಲಿ ರಾಶಿ ಬದಲಾವಣೆ ಕಂಡುಬಂದಿಲ್ಲ.")+'</span></li>';
  }else{
    ing.forEach(function(e){
      var k=e.k,to=e.r.to,hm=((to-moN+12)%12)+1,hl=((to-asN+12)%12)+1,ok=GOOD_MOON[k].indexOf(hm)>-1;
      var title=k==="Ra"?gn("Ra")+' → '+rn(to)+' · '+gn("Ke")+' → '+rn((to+6)%12):gn(k)+' → '+rn(to);
      h+='<li><div class="rr"><b>'+title+'</b><span>'+fdate(e.r.jd,0)+'</span></div><small class="sub"><span class="'+(ok?'tg':'tb')+'">'+(ok?'✔ ':'⚠ ')+(ok?K("Supportive","ಅನುಕೂಲ"):K("Go slowly","ನಿಧಾನವಾಗಿರಿ"))+'</span> · '+K(HOUSE_EN[hl-1],HOUSE_KN[hl-1])+'</small></li>';
    });
  }
  h+='</ul><p class="note">'+K("Based on your birth Moon. Your Daśā, Antardaśā and Pratyantara are in the Jyotisha tab. General guidance, not professional advice.","ನಿಮ್ಮ ಜನ್ಮ ಚಂದ್ರನ ಆಧಾರ. ದಶಾ, ಅಂತರ್ದಶಾ, ಪ್ರತ್ಯಂತರ ದಶಾ ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಇವೆ. ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ, ವೃತ್ತಿಪರ ಸಲಹೆ ಅಲ್ಲ.")+'</p></div>';
  return h;
}


/* ---------- Panchanga date selector + daily Moon phase ---------- */
STR.en.todays_sky="Pick a date & place";STR.kn.todays_sky="ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ ಆರಿಸಿ";
STR.en.p_date="Date";STR.kn.p_date="ದಿನಾಂಕ";
STR.en.p_time="Time (optional)";STR.kn.p_time="ಸಮಯ (ಐಚ್ಛಿಕ)";
STR.en.p_today="Today";STR.kn.p_today="ಇಂದು";
STR.en.today_note="Choose any date (1900–2150) and place. Leave the time empty to use the current time for today, or sunrise for any other day. Search by place or 6-digit Indian PIN code (default: Bengaluru). Uses the ayanāṁśa chosen on the Jyotisha tab.";
STR.kn.today_note="ಯಾವುದೇ ದಿನಾಂಕ (1900–2150) ಮತ್ತು ಸ್ಥಳ ಆರಿಸಿ. ಸಮಯ ಖಾಲಿ ಬಿಟ್ಟರೆ ಇಂದಿಗೆ ಈಗಿನ ಸಮಯ, ಬೇರೆ ದಿನಕ್ಕೆ ಸೂರ್ಯೋದಯ ಬಳಕೆಯಾಗುತ್ತದೆ. ಸ್ಥಳ ಅಥವಾ ಪಿನ್‌ಕೋಡ್ ಮೂಲಕ ಹುಡುಕಬಹುದು (ಪೂರ್ವನಿಯೋಜಿತ: ಬೆಂಗಳೂರು). ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನ ಅಯನಾಂಶ ಬಳಸಲಾಗುತ್ತದೆ.";
var PHASE_EN=["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
var PHASE_KN=["ಅಮಾವಾಸ್ಯೆ","ಬೆಳೆಯುತ್ತಿರುವ ಕೃಶ ಚಂದ್ರ","ಶುಕ್ಲ ಅರ್ಧಚಂದ್ರ","ಬೆಳೆಯುತ್ತಿರುವ ಪೂರ್ಣಪ್ರಾಯ","ಹುಣ್ಣಿಮೆ","ಕ್ಷೀಣಿಸುತ್ತಿರುವ ಪೂರ್ಣಪ್ರಾಯ","ಕೃಷ್ಣ ಅರ್ಧಚಂದ್ರ","ಕ್ಷೀಣಿಸುತ್ತಿರುವ ಕೃಶ ಚಂದ್ರ"];
function z2(n){return n<10?"0"+n:""+n}
function isoDate(y,m,d){return y+"-"+z2(m)+"-"+z2(d)}
function localToday(tz){var n=new Date(Date.now()+tz*3600000);return {y:n.getUTCFullYear(),m:n.getUTCMonth()+1,d:n.getUTCDate()}}
var CRATERS=[[44,40,9],[71,31,6],[77,59,11],[50,73,8],[67,85,7],[35,64,5],[59,52,4],[84,42,4]];
var moonUid=0;
/* Moon disc. deg = Moon-Sun elongation (0 new, 180 full). Lit side is on the right while waxing (northern-hemisphere view). */
function moonSvg(deg,label){
  var u=++moonUid,k=cosd(deg),rx=Math.abs(k)*50,wax=deg<180,i,cr="",dk="";
  var lit="M60 10A50 50 0 0 1 60 110A"+rx.toFixed(2)+" 50 0 0 "+(k>0?0:1)+" 60 10Z";
  for(i=0;i<CRATERS.length;i++){var c=CRATERS[i];
    cr+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#7d6a3a" opacity=".24"/>';
    dk+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#9aa4ff" opacity=".07"/>';
  }
  return '<svg viewBox="0 0 120 120" role="img" aria-label="'+esc(label)+'"><defs>'+
    '<radialGradient id="md'+u+'" cx=".38" cy=".33" r=".85"><stop offset="0" stop-color="#2c3468"/><stop offset="1" stop-color="#0b0e2b"/></radialGradient>'+
    '<radialGradient id="ml'+u+'" cx=".4" cy=".34" r=".9"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#f6e7b8"/><stop offset="1" stop-color="#d6b978"/></radialGradient>'+
    '<clipPath id="mc'+u+'"><circle cx="60" cy="60" r="50"/></clipPath>'+
    '<clipPath id="mk'+u+'"><path d="'+lit+'"'+(wax?'':' transform="translate(120 0) scale(-1 1)"')+'/></clipPath></defs>'+
    '<circle cx="60" cy="60" r="50" fill="url(#md'+u+')"/><g clip-path="url(#mc'+u+')">'+dk+'</g>'+
    '<g clip-path="url(#mk'+u+')"><circle cx="60" cy="60" r="50" fill="url(#ml'+u+')"/>'+cr+'</g>'+
    '<circle cx="60" cy="60" r="49.5" fill="none" stroke="#ffe9a8" stroke-opacity=".3"/></svg>';
}
function moonDeg(jd,mode){var s=smLon(jd,mode);return norm(s[1]-s[0])}
/* next time the Moon-Sun elongation reaches target (0 = new, 180 = full) */
function moonEvent(jd,mode,target){
  var a=jd,b,fa=norm180(moonDeg(a,mode)-target),fb,j,mid,fm;
  for(j=1;j<=70;j++){
    b=jd+j*0.5;fb=norm180(moonDeg(b,mode)-target);
    if(fa<0&&fb>=0&&fb<90){
      for(var q=0;q<40;q++){mid=(a+b)/2;fm=norm180(moonDeg(mid,mode)-target);if(fm<0)a=mid;else b=mid}
      return (a+b)/2;
    }
    a=b;fa=fb;
  }
  return null;
}
function shortTithi(n){return n===30?t("amavasya"):ti((n<=15?n:n-15)-1)}
function moonCard(deg,jd,tz,Y,Mo,Dd,mode,tithiN,moonS,nkN,selIso){
  var ill=(1-cosd(deg))/2,pct=Math.round(ill*100),pi=Math.floor(((deg+22.5)%360)/45),age=deg/12.1907;
  var pname=K(PHASE_EN,PHASE_KN)[pi],pk=deg<180?K("Śukla pakṣa · waxing","ಶುಕ್ಲ ಪಕ್ಷ · ವೃದ್ಧಿ"):K("Kṛṣṇa pakṣa · waning","ಕೃಷ್ಣ ಪಕ್ಷ · ಕ್ಷಯ");
  var nf=moonEvent(jd,mode,180),nn_=moonEvent(jd,mode,0);
  function ev(x){return x===null?"—":fdate(x,tz)+", "+ftime(x,tz)}
  var h='<div class="card moonCard"><h2>'+K("Moon of the day","ದಿನದ ಚಂದ್ರ")+'</h2><div class="moonTop">'+
    '<div class="bigMoon" style="--glow:'+(0.1+0.55*ill).toFixed(2)+'">'+moonSvg(deg,pname)+'</div><div>'+
    '<p class="phaseName">'+pname+'</p><p class="phaseSub">'+pk+' · '+tithiStr(tithiN)+'</p>'+
    '<div class="mstats">'+
    '<div class="mstat"><span>'+K("Illumination","ಪ್ರಕಾಶ")+'</span><b>'+pct+'%</b><div class="illum"><i style="width:'+pct+'%"></i></div></div>'+
    '<div class="mstat"><span>'+K("Moon age","ಚಂದ್ರ ವಯಸ್ಸು")+'</span><b>'+age.toFixed(1)+K(" d"," ದಿನ")+'</b></div>'+
    '<div class="mstat"><span>'+K("Moon sign","ಚಂದ್ರ ರಾಶಿ")+'</span><b>'+rn(moonS)+'</b></div>'+
    '<div class="mstat"><span>'+t("nak")+'</span><b>'+nn(nkN)+'</b></div>'+
    '</div>'+
    '<p class="muted" style="margin:12px 0 0;font-size:13px">'+K("Next Full Moon","ಮುಂದಿನ ಹುಣ್ಣಿಮೆ")+': <b>'+ev(nf)+'</b><br>'+K("Next New Moon","ಮುಂದಿನ ಅಮಾವಾಸ್ಯೆ")+': <b>'+ev(nn_)+'</b></p>'+
    '</div></div>'+
    '<h3 class="sech">'+K("Phase through the week","ವಾರದ ಚಂದ್ರ ಕಲೆಗಳು")+'</h3><div class="strip">';
  for(var i=-3;i<=3;i++){
    var dt=new Date(Date.UTC(Y,Mo-1,Dd+i)),uy=dt.getUTCFullYear(),um=dt.getUTCMonth()+1,ud=dt.getUTCDate();
    var dj=i===0?jd:jdFromLocal(uy,um,ud,6,0,tz),dd=i===0?deg:moonDeg(dj,mode),tn=Math.floor(dd/12)+1,iso=isoDate(uy,um,ud);
    h+='<button type="button" class="sd'+(i===0?' sel':'')+'" data-d="'+iso+'" aria-label="'+iso+'">'+moonSvg(dd,K(PHASE_EN,PHASE_KN)[Math.floor(((dd+22.5)%360)/45)])+
      '<i>'+K(VS_EN,VS_KN)[dt.getUTCDay()]+'</i><b>'+ud+'</b><small>'+shortTithi(tn)+'</small></button>';
  }
  return h+'</div></div>';
}
var VS_EN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],VS_KN=["ಭಾನು","ಸೋಮ","ಮಂಗಳ","ಬುಧ","ಗುರು","ಶುಕ್ರ","ಶನಿ"];
var tAuto=true;
function readTzLoc(){
  var tz=parseFloat($("#t-tz").value),lat=parseFloat($("#t-lat").value),lon=parseFloat($("#t-lon").value);
  if(isNaN(lat))lat=12.9716;if(isNaN(lon))lon=77.5946;if(isNaN(tz))tz=5.5;
  return {tz:tz,lat:lat,lon:lon};
}
function shiftDay(n){
  var L=readTzLoc(),m=/^(\d{4})-(\d{2})-(\d{2})$/.exec($("#t-date").value||""),b=m?{y:+m[1],m:+m[2],d:+m[3]}:localToday(L.tz);
  var d=new Date(Date.UTC(b.y,b.m-1,b.d+n));
  if(d.getUTCFullYear()<1900||d.getUTCFullYear()>2150)return;
  $("#t-date").value=isoDate(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate());tAuto=false;renderToday();
}
$("#tPrev").onclick=function(){shiftDay(-1)};
$("#tNext").onclick=function(){shiftDay(1)};
$("#tNowBtn").onclick=function(){tAuto=true;$("#t-date").value="";$("#t-time").value="";renderToday()};
$("#t-date").addEventListener("change",function(){tAuto=!this.value;renderToday()});
$("#t-time").addEventListener("change",function(){renderToday()});

function renderToday(){
  var L=readTzLoc(),tz=L.tz,lat=L.lat,lon=L.lon,mode=$("#ayan").value;
  var tc=CITIES[+$("#t-city").value],placeLabel=(tc&&tc[2]!==null)?cn(tc):K("Custom","ಕಸ್ಟಮ್")+" ("+lat.toFixed(2)+"°, "+lon.toFixed(2)+"°)";
  /* chosen date: empty / auto = today at the chosen place */
  var tl=localToday(tz),dm=/^(\d{4})-(\d{2})-(\d{2})$/.exec($("#t-date").value||""),Y,Mo,Dd;
  if(dm&&!tAuto){Y=+dm[1];Mo=+dm[2];Dd=+dm[3]}else{Y=tl.y;Mo=tl.m;Dd=tl.d}
  if(Y<1900||Y>2150){Y=tl.y;Mo=tl.m;Dd=tl.d;tAuto=true}
  $("#t-date").value=isoDate(Y,Mo,Dd);
  var isToday=(Y===tl.y&&Mo===tl.m&&Dd===tl.d),tm=$("#t-time").value,hasT=/^\d\d:\d\d/.test(tm||"");
  var lt=new Date(Date.UTC(Y,Mo-1,Dd)),ss=sunRiseSet(Y,Mo,Dd,lat,lon,tz),jd,basis,basisTxt;
  if(hasT){jd=jdFromLocal(Y,Mo,Dd,+tm.slice(0,2),+tm.slice(3,5),tz)+0.5/1440;basis="t";basisTxt=K("at "+tm.slice(0,5),tm.slice(0,5)+" ಕ್ಕೆ")}
  else if(isToday){jd=Date.now()/86400000+2440587.5;basis="n";basisTxt=K("now","ಈಗ")}
  else if(ss.rise!==null){jd=ss.rise;basis="s";basisTxt=K("at sunrise","ಸೂರ್ಯೋದಯಕ್ಕೆ")}
  else{jd=jdFromLocal(Y,Mo,Dd,12,0,tz);basis="m";basisTxt=K("at noon","ಮಧ್ಯಾಹ್ನಕ್ಕೆ")}
  var c=computeChart(jd,lat,lon,mode);
  var pan=panchanga(c.g.Su.lon,c.g.Mo.lon,jd);
  $("#todayWhen").innerHTML='<b>'+esc(placeLabel)+'</b> · '+fdate(jd,tz)+', '+K(VA_EN,VA_KN)[lt.getUTCDay()]+'<small>'+ftime(jd,tz)+' (UTC'+(tz>=0?"+":"")+tz+') · '+basisTxt+'</small>';
  var wd=lt.getUTCDay(),nk=nakOf(c.g.Mo.lon),asS=signOf(c.asc);
  var sunS=signOf(c.g.Su.lon),moonS=signOf(c.g.Mo.lon);
  /* end times */
  var eT=nextChange(PAN_F[0],jd,mode),eN=nextChange(PAN_F[1],jd,mode),eY=nextChange(PAN_F[2],jd,mode),eK=nextChange(PAN_F[3],jd,mode);
  var kIdx=Math.floor(pan.deg/6),nextKar=(function(k){k=(k+1)%60;return k===0?0:(k>=57?k-57+8:((k-1)%7)+1)})(kIdx);
  var nextTithi=(pan.tithi%30)+1,nextNak=(nk.n+1)%27,nextYoga=(pan.yoga+1)%27;
  /* sun times */
  var rise=ss.rise,set=ss.set,ok=rise!==null&&set!==null,dl=ok?(set-rise)/8:0;
  function part(n){return ok?rangeStr(rise+(n-1)*dl,rise+n*dl,tz):"—"}
  var lm=lunarMonth(jd,mode),yi=yearInfo(lt.getUTCFullYear(),lt.getUTCMonth()+1,lm.idx);
  var ritu=Math.floor(lm.idx/2),uttar=(sunS>=9||sunS<=2);
  var dayLen="—";if(ok){var mins=Math.round((set-rise)*1440);dayLen=Math.floor(mins/60)+K(" h ","ಗಂ ")+(mins%60)+K(" min","ನಿ")}
  var rows="";
  ORDER.forEach(function(k){
    var g=c.g[k],s=signOf(g.lon),n=nakOf(g.lon);
    rows+='<tr><td>'+gn(k)+(lang==="en"?' ('+k+')':'')+'</td><td>'+rn(s)+'</td><td>'+dms(g.lon-s*30)+'</td><td>'+nn(n.n)+' '+n.p+'</td><td>'+(g.retro?'<span class="retro">R</span>':"")+'</td></tr>';
  });
  var h='';
  h+=moonCard(pan.deg,jd,tz,Y,Mo,Dd,mode,pan.tithi,moonS,nk.n);
  h+='<div class="card"><h2>'+K("Complete Panchanga","ಸಂಪೂರ್ಣ ಪಂಚಾಂಗ")+'</h2>'+
    '<h3 class="sech">'+K("Five limbs (","ಪಂಚಾಂಗದ ಐದು ಅಂಗಗಳು (")+basisTxt+')'+'</h3><div class="facts">'+
    pf(t("vara"),va(wd),K("Lord: ","ಅಧಿಪತಿ: ")+gn(["Su","Mo","Ma","Me","Ju","Ve","Sa"][wd]),5)+
    pf(t("tithi"),tithiStr(pan.tithi),untilStr(eT,jd,tz)+'<br>'+K("then ","ನಂತರ ")+tithiStr(nextTithi),1)+
    pf(t("nak"),nn(nk.n)+' · '+K("pada ","ಪಾದ ")+nk.p,untilStr(eN,jd,tz)+'<br>'+K("Lord: ","ಅಧಿಪತಿ: ")+gn(DLK[nk.n%9])+' · '+K("then ","ನಂತರ ")+nn(nextNak),2)+
    pf(t("yoga"),yg(pan.yoga),untilStr(eY,jd,tz)+'<br>'+K("then ","ನಂತರ ")+yg(nextYoga),3)+
    pf(t("karana"),kr(pan.karana),untilStr(eK,jd,tz)+'<br>'+K("then ","ನಂತರ ")+kr(nextKar),4)+
    '</div>'+
    '<h3 class="sech">'+K("Calendar","ಪಂಚಾಂಗ ಕ್ಯಾಲೆಂಡರ್")+'</h3><div class="facts">'+
    pf(K("Lunar month (amānta)","ಚಾಂದ್ರ ಮಾಸ (ಅಮಾಂತ)"),K(MASA_EN,MASA_KN)[lm.idx]+(lm.adhika?' ('+K("Adhika","ಅಧಿಕ")+')':''),pan.tithi<=15?K("Śukla pakṣa","ಶುಕ್ಲ ಪಕ್ಷ"):K("Kṛṣṇa pakṣa","ಕೃಷ್ಣ ಪಕ್ಷ"),7)+
    pf(K("Saṃvatsara","ಸಂವತ್ಸರ"),K(SAMV_EN,SAMV_KN)[yi.samv],K("Śaka ","ಶಕ ")+yi.shaka+' · '+K("Vikrama ","ವಿಕ್ರಮ ")+yi.vikrama,3)+
    pf(K("Ṛtu","ಋತು"),K(RITU_EN,RITU_KN)[ritu],"",6)+
    pf(K("Ayana","ಅಯನ"),uttar?K("Uttarāyaṇa","ಉತ್ತರಾಯಣ"):K("Dakṣiṇāyana","ದಕ್ಷಿಣಾಯನ"),"",1)+
    pf(K("Sun sign","ಸೂರ್ಯ ರಾಶಿ"),rn(sunS),nn(nakOf(c.g.Su.lon).n),3)+
    pf(K("Moon sign","ಚಂದ್ರ ರಾಶಿ"),rn(moonS),"",1)+
    pf(t("rising"),rn(asS),"",4)+
    '</div>'+
    '<h3 class="sech">'+K("Sun & day timings","ಸೂರ್ಯೋದಯ ಮತ್ತು ಕಾಲಗಳು")+'</h3><div class="facts">'+
    pf(K("Sunrise","ಸೂರ್ಯೋದಯ"),ok?ftime(rise,tz):"—","",3)+
    pf(K("Sunset","ಸೂರ್ಯಾಸ್ತ"),ok?ftime(set,tz):"—","",5)+
    pf(K("Day length","ದಿನಮಾನ"),dayLen,"",7)+
    pf(K("Brahma muhūrta","ಬ್ರಹ್ಮ ಮುಹೂರ್ತ"),ok?rangeStr(rise-96/1440,rise-48/1440,tz):"—","",1)+
    pf(K("Abhijit muhūrta","ಅಭಿಜಿತ್ ಮುಹೂರ್ತ"),ok?rangeStr(rise+7*dl*8/15,rise+8*dl*8/15,tz):"—",'<span class="tg">'+K("auspicious","ಶುಭ")+'</span>',6)+
    pf(K("Rāhu kāla","ರಾಹು ಕಾಲ"),part(RAHU_P[wd]),'<span class="tb">'+K("avoid new starts","ಹೊಸ ಕೆಲಸ ಬೇಡ")+'</span>')+
    pf(K("Yamagaṇḍa","ಯಮಗಂಡ"),part(YAMA_P[wd]),'<span class="tb">'+K("inauspicious","ಅಶುಭ")+'</span>')+
    pf(K("Gulika kāla","ಗುಳಿಕ ಕಾಲ"),part(GULI_P[wd]),'<span class="tb">'+K("inauspicious","ಅಶುಭ")+'</span>')+
    '</div>'+
    (!ok?'<p class="note" style="color:var(--warn)">'+K("Polar day / midnight sun or polar night at this latitude: sunrise/sunset timings do not occur today.","ಈ ಅಕ್ಷಾಂಶದಲ್ಲಿ ಧ್ರುವ ಹಗಲು ಅಥವಾ ಧ್ರುವ ರಾತ್ರಿ ಇರುವುದರಿಂದ ಇಂದು ಸೂರ್ಯೋದಯ/ಸೂರ್ಯಾಸ್ತ ಸಮಯಗಳು ಅನ್ವಯಿಸುವುದಿಲ್ಲ.")+'</p>':'')+
    '<p class="note">'+K("Values are computed offline for the selected Panchanga location and ayanāṁśa. Times may differ by a few minutes from printed almanacs.","ಮೌಲ್ಯಗಳು ಪಂಚಾಂಗಕ್ಕೆ ಆರಿಸಿದ ಸ್ಥಳ ಮತ್ತು ಅಯನಾಂಶಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲೆಕ್ಕಿಸಿದವು. ಮುದ್ರಿತ ಪಂಚಾಂಗಕ್ಕಿಂತ ಕೆಲವು ನಿಮಿಷ ವ್ಯತ್ಯಾಸ ಇರಬಹುದು.")+'</p></div>';
  /* planetary charts */
  h+='<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px"><h2 style="margin:0">'+K("Planetary chart (","ಗ್ರಹ ಚಕ್ರ (")+basisTxt+')'+'</h2><div class="seg" id="tStyleSeg"><button data-s="north"'+(chartStyle==="north"?' class="on"':'')+'>'+t("north")+'</button><button data-s="south"'+(chartStyle==="south"?' class="on"':'')+'>'+t("south")+'</button></div></div>'+
    '<div class="charts"><div>'+buildChart(c.g,c.asc,false,K("Sky (Lagna at this time)","ಆಕಾಶ (ಈ ಸಮಯದ ಲಗ್ನ)"))+'</div>'+
    (todayNatal()?'<div>'+buildChart(c.g,todayNatal().asc,false,K("Transits over your Lagna","ನಿಮ್ಮ ಲಗ್ನದ ಮೇಲೆ ಗೋಚಾರ"))+'</div>':'')+'</div>'+
    '<h3 class="sech" style="margin-top:16px">'+K("Graha positions ","ಗ್ರಹ ಸ್ಥಾನಗಳು ")+basisTxt+'</h3><div class="scroll"><table class="nw"><tr><th>'+t("th_graha")+'</th><th>'+t("th_rashi")+'</th><th>'+t("th_degree")+'</th><th>'+t("th_nak")+'</th><th></th></tr>'+rows+'</table></div></div>';
  /* effect on natal chart */
  var X={jd:jd,tz:tz,lat:lat,lon:lon,mode:mode,isToday:isToday&&basis==='n'};
  h+=personalCard(c,X);
  if(typeof hourlyCard==="function")h+=hourlyCard(Y,Mo,Dd,lat,lon,tz,isToday?Date.now()/86400000+2440587.5:(hasT?jd:null),tuOf(todayNatal())?null:todayNatal());
  h+=roadmapCard(c,X);
  $("#todayOut").innerHTML=h;
  if(typeof hourlyScrollNow==="function")hourlyScrollNow();
  try{if(localStorage.getItem("jd-consent")==="yes")localStorage.setItem("jd-wplace",JSON.stringify({n:placeLabel,lat:lat,lon:lon,tz:tz}))}catch(e){}
  $$("#todayOut .sd").forEach(function(b){b.onclick=function(){$("#t-date").value=b.dataset.d;tAuto=false;renderToday()}});
  var trs=$("#trPeriodSel");if(trs)trs.onchange=function(){trPeriodMode=this.value;store("jd-tr-mode",trPeriodMode);renderToday()};
  var tp=$("#todayProf");if(tp)tp.onchange=function(){var o=profiles()[+this.value];if(o)store("jd-active",pKey(o));updateProfBadge();renderToday()};
  $$("#tStyleSeg button").forEach(function(b){b.onclick=function(){chartStyle=b.dataset.s;store("jd-style",chartStyle);renderToday()}});
  var gc=$("#goChart");if(gc)gc.onclick=function(){var tb=$('.tabs button[data-t="chart"]');if(tb)tb.click()};
}
$("#todayRefresh").onclick=renderToday;

