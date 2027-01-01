/* Sanatana Panchanga — Horoscope result, Avakahada, Ashtakavarga */
"use strict";
/* ---------- horoscope result ---------- */
var current=null;
function compute(inp){
  var jd=jdFromLocal(inp.y,inp.mo,inp.d,inp.hh,inp.mm,inp.tz,inp.ss||0);
  var c=computeChart(jd,inp.lat,inp.lon,inp.ayan);
  c.jd=jd;c.inp=inp;
  c.pan=panchanga(c.g.Su.lon,c.g.Mo.lon,jd);
  c.dasha=dashaList(c.g.Mo.lon,jd);
  return c;
}
function tithiStr(n){
  var pk=n<=15?t("shukla"):t("krishna"),tn=n<=15?n:n-15;
  return pk+" "+(n===30?t("amavasya"):ti(tn-1));
}
function panLines(c){
  var p=c.pan,wd=new Date(Date.UTC(c.inp.y,c.inp.mo-1,c.inp.d)).getUTCDay();
  return {vara:va(wd),tithi:tithiStr(p.tithi),yoga:yg(p.yoga),karana:kr(p.karana)};
}
function grahaTable(c){
  var as=signOf(c.asc),bc=computeBhavaChalita(c),jm=jaiminiInfo(c),rows="";
  var tu=tuOf(c);
  var all=(tu?[]:[["As",{lon:c.asc,retro:false}]]).concat(ORDER.map(function(k){return [k,c.g[k]]}));
  all.forEach(function(e){
    var k=e[0],g=e[1],s=signOf(g.lon),nk=nakOf(g.lon),nm=k==="As"?t("lagna_name"):(planetMode()==="image"?planetIcon(k,20,gn(k)):"")+gn(k)+(lang==="en"?" ("+k+")":"");
    var rt=(k==="Ra"||k==="Ke")?'<span class="muted">R</span>':(g.retro?'<span class="retro">R</span>':"");
    var rHouse=((s-as+12)%12)+1;
    var bHouse=k==="As"?1:bc.planets[k].bhava;
    var bhStr=k==="As"?"1":(bHouse!==rHouse?rHouse+' → <b>'+bHouse+'</b>':String(rHouse));
    var d9s=rn(vargaSign(g.lon,9)),d10s=rn(vargaSign(g.lon,10)),d60=d60Info(g.lon);
    var d60Str=rn(d60.sign)+' · <span class="'+(d60.good?'tg':'tb')+'">'+d60.name+'</span> (#'+d60.num+')';
    var kTag=(jm.map[k])?'<span class="karaka-tag">'+K(jm.map[k].en,jm.map[k].kn).split(" (")[1].replace(")","")+'</span>':'';
    var dTags=planetStatus(c,k).map(function(tg){return '<span class="dig-tag '+tg.cls+'">'+tg.tx+'</span>'}).join("");
    rows+=tu?('<tr><td>'+nm+kTag+dTags+'</td><td>'+rn(s)+'</td><td>'+dms(g.lon-s*30)+'</td><td>'+nn(nk.n)+' '+nk.p+'</td><td>'+rt+'</td></tr>'):('<tr><td>'+nm+kTag+dTags+'</td><td>'+rn(s)+'</td><td>'+dms(g.lon-s*30)+'</td><td>'+nn(nk.n)+' '+nk.p+'</td><td>'+bhStr+'</td><td>'+d9s+'</td><td>'+d10s+'</td><td>'+d60Str+'</td><td>'+rt+'</td></tr>');
  });
  if(tu)return '<div class="scroll"><table class="nw"><tr><th>'+t("th_graha")+'</th><th>'+t("th_rashi")+'</th><th>'+t("th_degree")+'</th><th>'+t("th_nak")+'</th><th></th></tr>'+rows+'</table></div>'+
    '<p class="note">'+K("Lagna, houses and the time-sensitive columns (Bhāva, D9, D10, D60) are hidden until the birth time is known. The Moon row is for 12:00 noon.","ಜನ್ಮ ಸಮಯ ತಿಳಿಯುವವರೆಗೆ ಲಗ್ನ, ಭಾವಗಳು ಮತ್ತು ಸಮಯ-ಸೂಕ್ಷ್ಮ ಕಾಲಮ್‌ಗಳು (ಭಾವ, D9, D10, D60) ಮರೆಯಾಗಿವೆ. ಚಂದ್ರನ ಸಾಲು ಮಧ್ಯಾಹ್ನ 12:00 ಕ್ಕೆ.")+'</p>';
  return '<div class="scroll"><table class="nw"><tr><th>'+t("th_graha")+'</th><th>'+t("th_rashi")+'</th><th>'+t("th_degree")+'</th><th>'+t("th_nak")+'</th><th>'+K("Bhāva (D1→Chalita)","ಭಾವ (D1→ಚಲಿತ)")+'</th><th>D9</th><th>D10</th><th>'+K("D60 (Ṣaṣṭiaṁśa)","D60 (ಷಷ್ಟಿಯಾಂಶ)")+'</th><th></th></tr>'+rows+'</table></div>'+
    '<p class="note">'+K("Bhāva (D1→Chalita) shows the whole-sign house and, if shifted in Śrīpati Bhāva Chalita, the exact cusp house. D60 shows the Shashtiamsha sign, classical deity (benefic in green, malefic in red), and division (1–60).","ಭಾವ (D1→ಚಲಿತ) ರಾಶಿ ಭಾವ ಮತ್ತು ಶ್ರೀಪತಿ ಭಾವ ಚಲಿತದಲ್ಲಿ ಬದಲಾದರೆ ನಿಖರ ಭಾವವನ್ನು ತೋರಿಸುತ್ತದೆ. D60 ಷಷ್ಟಿಯಾಂಶ ರಾಶಿ, ದೇವತೆ (ಶುಭ ಹಸಿರು, ಅಶುಭ ಕೆಂಪು) ಮತ್ತು ಭಾಗ (1–60) ತೋರಿಸುತ್ತದೆ.")+'</p>';
}


/* ---------- Avakahada Chakra (ಅವಕಹಡ ಚಕ್ರ) & Ghataka Chakra (ಘಾತಕ ಚಕ್ರ) ---------- */
var PAYA_EN=["Gold (Suvarṇa)","Silver (Rajata)","Copper (Tāmra)","Iron (Loha)"];
var PAYA_KN=["ಸ್ವರ್ಣ (ಚಿನ್ನ)","ರಜತ (ಬೆಳ್ಳಿ)","ತಾಮ್ರ","ಲೋಹ (ಕಬ್ಬಿಣ)"];
/* Nakshatra Paya (by Moon nakshatra 0..26): 0 Gold, 1 Silver, 2 Copper, 3 Iron */
var NAK_PAYA=[1,2,3,0,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,2,3,1,0];
/* Janma Akshara (4 syllables per nakshatra, 27x4) */
var AKSHARA_EN=[
  ["Chu","Che","Cho","La"],["Li","Lu","Le","Lo"],["A","I","U","E"],["O","Va","Vi","Vu"],
  ["Ve","Vo","Ka","Ki"],["Ku","Gha","Nga","Chha"],["Ke","Ko","Ha","Hi"],["Hu","He","Ho","Da"],
  ["Di","Du","De","Do"],["Ma","Mi","Mu","Me"],["Mo","Ta","Ti","Tu"],["Te","To","Pa","Pi"],
  ["Pu","Sha","Na","Tha"],["Pe","Po","Ra","Ri"],["Ru","Re","Ro","Ta"],["Ti","Tu","Te","To"],
  ["Na","Ni","Nu","Ne"],["No","Ya","Yi","Yu"],["Ye","Yo","Bha","Bhi"],["Bhu","Dha","Pha","Dha"],
  ["Bhe","Bho","Ja","Ji"],["Ju","Je","Jo","Gha"],["Ga","Gi","Gu","Ge"],["Go","Sa","Si","Su"],
  ["Se","So","Da","Di"],["Du","Tha","Jha","Nya"],["De","Do","Cha","Chi"]
];
var AKSHARA_KN=[
  ["ಚು","ಚೆ","ಚೋ","ಲ"],["ಲಿ","ಲು","ಲೆ","ಲೋ"],["ಅ","ಇ","ಉ","ಎ"],["ಒ","ವ","ವಿ","ವು"],
  ["ವೆ","ವೋ","ಕ","ಕಿ"],["ಕು","ಘ","ಙ","ಛ"],["ಕೆ","ಕೋ","ಹ","ಹಿ"],["ಹು","ಹೆ","ಹೋ","ಡ"],
  ["ಡಿ","ಡು","ಡೆ","ಡೋ"],["ಮ","ಮಿ","ಮು","ಮೆ"],["ಮೋ","ಟ","ಟಿ","ಟು"],["ಟೆ","ಟೋ","ಪ","ಪಿ"],
  ["ಪು","ಷ","ಣ","ಠ"],["ಪೆ","ಪೋ","ರ","ರಿ"],["ರು","ರೆ","ರೋ","ತ"],["ತಿ","ತು","ತೆ","ತೋ"],
  ["ನ","ನಿ","ನು","ನೆ"],["ನೋ","ಯ","ಯಿ","ಯು"],["ಯೆ","ಯೋ","ಭ","ಭಿ"],["ಭು","ಧ","ಫ","ಢ"],
  ["ಭೆ","ಭೋ","ಜ","ಜಿ"],["ಜು","ಜೆ","ಜೋ","ಘ"],["ಗ","ಗಿ","ಗು","ಗೆ"],["ಗೋ","ಸ","ಸಿ","ಸು"],
  ["ಸೆ","ಸೋ","ದ","ದಿ"],["ದು","ಥ","ಝ","ಞ"],["ದೆ","ದೋ","ಚ","ಚಿ"]
];
var TATTVA_EN=["Agni (Fire)","Pṛthvī (Earth)","Vāyu (Air)","Jala (Water)"];
var TATTVA_KN=["ಅಗ್ನಿ (ಬೆಂಕಿ)","ಪೃಥ್ವಿ (ಭೂಮಿ)","ವಾಯು (ಗಾಳಿ)","ಜಲ (ನೀರು)"];
/* Ghataka (adverse) factors by Moon sign (0..11) */
var GHATAKA_RASHI=[0,5,10,4,6,11,7,2,3,8,1,9]; /* adverse Moon sign index */
var GHATAKA_VARA=[0,6,1,2,5,6,4]; /* weekday 0=Sun..6=Sat */
var GHATAKA_TITHI=["1, 6, 11","4, 9, 14","2, 7, 12","2, 7, 12","3, 8, 13","5, 10, 15","3, 8, 13","1, 6, 11","4, 9, 14","4, 9, 14","3, 8, 13","5, 10, 15"];
var GHATAKA_NAK=[9,12,5,7,13,21,1,26,20,16,24,18]; /* nakshatra index 0..26 */

function avakahadaCard(c){
  var mo=c.g.Mo.lon,ms=signOf(mo),nk=nakOf(mo),as=signOf(c.asc);
  var p=nk.p-1; /* 0..3 */
  var varna=K(VARNA_EN,VARNA_KN)[VARNA_RANK[ms]-1];
  var vashya=K(VASH_EN,VASH_KN)[vashyaGroup(ms,mo-ms*30)];
  var yoni=K(YONI_EN,YONI_KN)[YONI_OF[nk.n]];
  var gana=K(GANA_EN,GANA_KN)[GANA_OF[nk.n]];
  var nadi=K(NADI_EN,NADI_KN)[NADI_OF(nk.n)];
  var rajju=K(RAJJU_EN,RAJJU_KN)[RAJJU_OF[nk.n]];
  var paya=K(PAYA_EN,PAYA_KN)[NAK_PAYA[nk.n]];
  var tattva=K(TATTVA_EN,TATTVA_KN)[ms%4];
  var akshara=K(AKSHARA_EN,AKSHARA_KN)[nk.n][p];
  var allAkshara=K(AKSHARA_EN,AKSHARA_KN)[nk.n].join(", ");
  var rLord=gn(SIGN_LORD[ms]);
  var nLord=dn(nk.n%9);
  var lLord=gn(SIGN_LORD[as]);
  var charan=nk.p;
  var yunja=["Ādi (First)","Madhya (Middle)","Antya (Last)"][nk.n%3];
  var yunjaKn=["ಆದಿ (ಮೊದಲ)","ಮಧ್ಯ (ನಡುವಿನ)","ಅಂತ್ಯ (ಕೊನೆಯ)"][nk.n%3];
  var hansak=K(["Bhūmi (Earth)","Agni (Fire)","Vāyu (Air)","Jala (Water)","Ākāśa (Ether)"][ms%5],["ಭೂಮಿ","ಅಗ್ನಿ","ವಾಯು","ಜಲ","ಆಕಾಶ"][ms%5]);

  var rows=[
    [K("Pāya (Foot)","ಪಾಯ (ಪಾದ)"),paya,K("Varṇa","ವರ್ಣ"),varna],
    [K("Yoni","ಯೋನಿ"),yoni,K("Gaṇa","ಗಣ"),gana],
    [K("Vaśya","ವಶ್ಯ"),vashya,K("Nāḍī","ನಾಡಿ"),nadi],
    [K("Rajju","ರಜ್ಜು"),rajju,K("Tattva (Element)","ತತ್ವ"),tattva],
    [K("Nāmākṣara (Birth Syllable)","ನಾಮಾಕ್ಷರ (ಹೆಸರಿನ ಅಕ್ಷರ)"),'<b>'+akshara+'</b> <span class="muted">('+allAkshara+')</span>',K("Nakṣatra · Pāda","ನಕ್ಷತ್ರ · ಪಾದ"),nn(nk.n)+' · '+charan],
    [K("Janma Rāśi & Lord","ಜನ್ಮ ರಾಶಿ ಮತ್ತು ಅಧಿಪತಿ"),rn(ms)+' ('+rLord+')',K("Nakṣatra Lord","ನಕ್ಷತ್ರ ಅಧಿಪತಿ"),nLord],
    [K("Lagna & Lord","ಲಗ್ನ ಮತ್ತು ಅಧಿಪತಿ"),rn(as)+' ('+lLord+')',K("Yuñjā · Haṁsaka","ಯುಂಜಾ · ಹಂಸಕ"),K(yunja,yunjaKn)+' · '+hansak]
  ];
  var tbl='<div class="scroll"><table class="nw">';
  rows.forEach(function(r){
    tbl+='<tr><th style="width:22%">'+r[0]+'</th><td style="width:28%"><b>'+r[1]+'</b></td><th style="width:22%">'+r[2]+'</th><td style="width:28%"><b>'+r[3]+'</b></td></tr>';
  });
  tbl+='</table></div>';

  /* Ghataka Chakra strip */
  var gh='<h3 class="sech" style="margin-top:16px">'+K("Ghātaka Chakra (Cautious Factors for Janma Rāśi)","ಘಾತಕ ಚಕ್ರ (ಜನ್ಮ ರಾಶಿಗೆ ಎಚ್ಚರಿಕೆಯ ಅಂಶಗಳು)")+'</h3><div class="facts">'+
    '<div class="fact"><span>'+K("Ghātaka Rāśi","ಘಾತಕ ರಾಶಿ")+'</span><b>'+rn(GHATAKA_RASHI[ms])+'</b></div>'+
    '<div class="fact"><span>'+K("Ghātaka Vāra (Day)","ಘಾತಕ ವಾರ")+'</span><b>'+va(GHATAKA_VARA[ms])+'</b></div>'+
    '<div class="fact"><span>'+K("Ghātaka Tithi","ಘಾತಕ ತಿಥಿ")+'</span><b>'+GHATAKA_TITHI[ms]+'</b></div>'+
    '<div class="fact"><span>'+K("Ghātaka Nakṣatra","ಘಾತಕ ನಕ್ಷತ್ರ")+'</span><b>'+nn(GHATAKA_NAK[ms])+'</b></div></div>';

  return '<div class="card"><h2>'+K("Avakahada Chakra & Ghātaka","ಅವಕಹಡ ಚಕ್ರ ಮತ್ತು ಘಾತಕ")+'</h2>'+tbl+gh+
    '<p class="note">'+K("Avakahada Chakra summarizes your birth attributes (Varṇa, Vaśya, Yoni, Gaṇa, Nāḍī, Pāya, and auspicious naming syllable Nāmākṣara) used for naming and Kundali matching.","ಅವಕಹಡ ಚಕ್ರವು ನಾಮಕರಣ ಮತ್ತು ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆಗೆ ಬಳಸುವ ನಿಮ್ಮ ಜನ್ಮ ಗುಣಲಕ್ಷಣಗಳನ್ನು (ವರ್ಣ, ವಶ್ಯ, ಯೋನಿ, ಗಣ, ನಾಡಿ, ಪಾಯ ಮತ್ತು ನಾಮಾಕ್ಷರ) ತೋರಿಸುತ್ತದೆ.")+'</p></div>';
}

/* ---------- Ashtakavarga (Sarvashtakavarga & Bhinnashtakavarga) ---------- */
var AV_RULES={
  Su:{Su:[1,2,4,7,8,9,10,11],Mo:[3,6,10,11],Ma:[1,2,4,7,8,9,10,11],Me:[3,5,6,9,10,11,12],Ju:[5,6,9,11],Ve:[6,7,12],Sa:[1,2,4,7,8,9,10,11],As:[3,4,6,10,11,12]},
  Mo:{Su:[3,6,7,8,10,11],Mo:[1,3,6,7,10,11],Ma:[2,3,5,6,9,10,11],Me:[1,3,4,5,7,8,10,11],Ju:[1,4,7,8,10,11,12],Ve:[3,4,5,7,9,10,11],Sa:[3,5,6,11],As:[3,6,10,11]},
  Ma:{Su:[3,5,6,10,11],Mo:[3,6,11],Ma:[1,2,4,7,8,10,11],Me:[3,5,6,11],Ju:[6,10,11,12],Ve:[6,8,11,12],Sa:[1,4,7,8,9,10,11],As:[1,3,6,10,11]},
  Me:{Su:[5,6,9,11,12],Mo:[2,4,6,8,10,11],Ma:[1,2,4,7,8,9,10,11],Me:[1,3,5,6,9,10,11,12],Ju:[6,8,11,12],Ve:[1,2,3,4,5,8,9,11],Sa:[1,2,4,7,8,9,10,11],As:[1,2,4,6,8,10,11]},
  Ju:{Su:[1,2,3,4,7,8,9,10,11],Mo:[2,5,7,9,11],Ma:[1,2,4,7,8,10,11],Me:[1,2,4,5,6,9,10,11],Ju:[1,2,3,4,7,8,10,11],Ve:[2,5,6,9,10,11],Sa:[3,5,6,12],As:[1,2,4,5,6,7,9,10,11]},
  Ve:{Su:[8,11,12],Mo:[1,2,3,4,5,8,9,11,12],Ma:[3,5,6,9,11,12],Me:[3,5,6,9,11],Ju:[5,8,9,10,11],Ve:[1,2,3,4,5,8,9,10,11],Sa:[3,4,5,8,9,10,11],As:[1,2,3,4,5,8,9,11]},
  Sa:{Su:[1,2,4,7,8,10,11],Mo:[3,6,11],Ma:[3,5,6,10,11,12],Me:[6,8,9,10,11,12],Ju:[5,6,11,12],Ve:[6,11,12],Sa:[3,5,6,11],As:[1,3,4,6,10,11]}
};
function computeAshtakavarga(c){
  var P7=["Su","Mo","Ma","Me","Ju","Ve","Sa"],pos={As:signOf(c.asc)};
  P7.forEach(function(k){pos[k]=signOf(c.g[k].lon)});
  var bav={},sav=[0,0,0,0,0,0,0,0,0,0,0,0];
  P7.forEach(function(target){
    var arr=[0,0,0,0,0,0,0,0,0,0,0,0],rules=AV_RULES[target];
    Object.keys(rules).forEach(function(ref){
      var base=pos[ref];
      rules[ref].forEach(function(h){
        var sg=(base+h-1)%12;
        arr[sg]++;sav[sg]++;
      });
    });
    bav[target]=arr;
  });
  return {bav:bav,sav:sav};
}
function ashtakavargaCard(c){
  var av=computeAshtakavarga(c),as=signOf(c.asc),P7=["Su","Mo","Ma","Me","Ju","Ve","Sa"];
  var hdr='<tr><th>'+t("th_rashi")+'</th><th>'+t("th_bhava")+'</th>'+P7.map(function(k){return '<th>'+ab(k)+'</th>'}).join("")+'<th><b>SAV</b></th></tr>';
  var rows="";
  for(var h=0;h<12;h++){
    var sg=(as+h)%12,tot=av.sav[sg];
    var cls=tot>=30?'tg':(tot<=24?'tb':'');
    rows+='<tr><td><b>'+rn(sg)+'</b></td><td>'+ord(h+1)+'</td>'+P7.map(function(k){
      var v=av.bav[k][sg];
      return '<td style="text-align:center">'+(v>=5?'<b class="tg">'+v+'</b>':(v<=2?'<span class="tb">'+v+'</span>':v))+'</td>';
    }).join("")+'<td style="text-align:center"><b class="'+cls+'">'+tot+'</b></td></tr>';
  }
  return '<div class="card"><h2>'+K("Aṣṭakavarga (Bhinnāṣṭakavarga & SAV)","ಅಷ್ಟಕವರ್ಗ (ಭಿನ್ನಾಷ್ಟಕವರ್ಗ ಮತ್ತು ಸರ್ವಾಷ್ಟಕವರ್ಗ)")+'</h2>'+
    '<div class="scroll"><table class="nw">'+hdr+rows+'</table></div>'+
    '<p class="note">'+K("Total Sarvāṣṭakavarga (SAV) = 337 bindus. Rāśis with 30+ bindus give strong transit and house results; 25–29 are balanced; below 25 need care.","ಒಟ್ಟು ಸರ್ವಾಷ್ಟಕವರ್ಗ (SAV) = 337 ಬಿಂದುಗಳು. 30+ ಬಿಂದುಗಳಿರುವ ರಾಶಿಗಳು ಬಲಿಷ್ಠ ಫಲ ನೀಡುತ್ತವೆ; 25–29 ಸಮತೋಲಿತ; 25 ಕ್ಕಿಂತ ಕಡಿಮೆ ಎಚ್ಚರಿಕೆ ಬೇಕು.")+'</p></div>';
}

function bhavaCuspCard(c){
  var bc=computeBhavaChalita(c),rows="";
  for(var i=0;i<12;i++){
    var m=bc.madhya[i],s0=bc.sandhi[i],ms=signOf(m),ss=signOf(s0);
    var occ=ORDER.filter(function(k){return bc.planets[k].bhava===(i+1)}).map(function(k){
      return gn(k)+(bc.planets[k].shifted?'*':'');
    });
    rows+='<tr><td><b>'+ord(i+1)+'</b> ('+K(HOUSE_EN[i],HOUSE_KN[i])+')</td><td>'+rn(ss)+' '+dms(s0-ss*30)+'</td><td>'+rn(ms)+' '+dms(m-ms*30)+'</td><td>'+(occ.length?occ.join(", "):'<span class="muted">—</span>')+'</td></tr>';
  }
  return '<div class="card"><h2>'+K("Bhāva Chalita Cusps (Śrīpati Paddhati)","ಭಾವ ಚಲಿತ ಕುಂಡಲಿ ಸ್ಫುಟ (ಶ್ರೀಪತಿ ಪದ್ಧತಿ)")+'</h2>'+
    '<div class="scroll"><table class="nw"><tr><th>'+t("th_bhava")+'</th><th>'+K("Bhāva Sandhi (Start)","ಭಾವ ಸಂಧಿ (ಆರಂಭ)")+'</th><th>'+K("Bhāva Madhya (Midpoint)","ಭಾವ ಮಧ್ಯ")+'</th><th>'+K("Grahas in Bhāva","ಭಾವದಲ್ಲಿರುವ ಗ್ರಹಗಳು")+'</th></tr>'+rows+'</table></div>'+
    '<p class="note">'+K("* indicates a graha whose Bhāva Chalita house differs from its D1 Rāśi house.","* ಚಿಹ್ನೆಯು D1 ರಾಶಿ ಭಾವಕ್ಕಿಂತ ಭಾವ ಚಲಿತ ಭಾವ ಬದಲಾಗಿರುವ ಗ್ರಹವನ್ನು ಸೂಚಿಸುತ್ತದೆ.")+'</p></div>';
}
function dashaHtml(c,sel){
  var now=Date.now()/86400000+2440587.5,h="";
  h+='<div class="scroll"><table class="nw"><tr><th>'+t("maha")+'</th><th>'+t("from")+'</th><th>'+t("to")+'</th><th>'+t("years")+'</th></tr>';
  c.dasha.forEach(function(m,i){
    var cur=now>=m.start&&now<m.end;
    h+='<tr class="click'+(cur?" cur":"")+'" data-m="'+i+'"><td>'+dn(m.idx)+(i===sel?" ▾":"")+'</td><td>'+fdate(m.start,0)+'</td><td>'+fdate(m.end,0)+'</td><td>'+m.years+'</td></tr>';
    if(i===sel){
      antarList(m).forEach(function(a,j){
        var ac=now>=a.start&&now<a.end,key=i+"-"+j,open=antarSel===key;
        h+='<tr class="click2'+(ac?' cur':'')+'" data-a="'+key+'"><td style="padding-left:26px">'+dn(m.idx)+" – "+dn(a.idx)+(open?" ▾":"")+'</td><td>'+fdate(a.start,0)+'</td><td>'+fdate(a.end,0)+'</td><td></td></tr>';
        if(open)pratyList(a).forEach(function(p){
          var pc=now>=p.start&&now<p.end;
          h+='<tr'+(pc?' class="cur"':'')+'><td style="padding-left:48px">'+dn(m.idx)+" – "+dn(a.idx)+" – "+dn(p.idx)+'</td><td>'+fdate(p.start,0)+'</td><td>'+fdate(p.end,0)+'</td><td></td></tr>';
        });
      });
    }
  });
  return h+'</table></div>';
}
function currentDasha(c){
  var now=Date.now()/86400000+2440587.5;
  for(var i=0;i<c.dasha.length;i++){
    var m=c.dasha[i];
    if(now>=m.start&&now<m.end){
      var al=antarList(m);
      for(var j=0;j<al.length;j++)if(now>=al[j].start&&now<al[j].end)return {m:i,t:dn(m.idx)+" – "+dn(al[j].idx)};
      return {m:i,t:dn(m.idx)};
    }
  }
  return {m:0,t:"—"};
}
var dashaSel=null,antarSel=null;
var jSubTab=store("jd-jsub")||"charts";
function render(c){
  current=c;updateProfBadge();
  var i=c.inp,g=c.g,mo=g.Mo.lon,nk=nakOf(mo),pl=panLines(c),cd=currentDasha(c);
  var as=signOf(c.asc),title=i.name||t("horoscope"),tstr=tuOf(c)?K("time unknown (12:00 used)","ಸಮಯ ಗೊತ್ತಿಲ್ಲ (12:00 ಬಳಕೆ)"):(ftime(c.jd,i.tz)+(i.ss?':'+(i.ss<10?'0'+i.ss:i.ss):'')),TU=tuOf(c);
  if(dashaSel===null){dashaSel=cd.m;antarSel=null;var _al=antarList(c.dasha[cd.m]),_n=Date.now()/86400000+2440587.5;_al.forEach(function(a,j){if(_n>=a.start&&_n<a.end)antarSel=cd.m+"-"+j})}
  var phdr='<div class="print-hdr"><h1>'+esc(t("title"))+' — '+esc(title)+'</h1><small>'+fdate(c.jd,i.tz)+', '+tstr+' (UTC'+(i.tz>=0?"+":"")+i.tz+') · '+i.lat.toFixed(2)+'°, '+i.lon.toFixed(2)+'° · '+t("ayan_word")+' '+dms(c.ayanamsa)+'</small></div>';
  var h=phdr+'<div class="card"><h2>'+esc(title)+'</h2><p class="muted">'+fdate(c.jd,i.tz)+', '+tstr+' (UTC'+(i.tz>=0?"+":"")+i.tz+') · '+i.lat.toFixed(2)+'°, '+i.lon.toFixed(2)+'° · '+t("ayan_word")+' '+dms(c.ayanamsa)+'</p>';
  h+='<div class="facts">'+
    (i.gender?'<div class="fact"><span>'+t("gender")+'</span><b>'+genderName(i.gender)+'</b></div>':'')+
    (tuOf(c)?'':'<div class="fact"><span>'+t("lagna")+'</span><b>'+rn(as)+' '+dms(c.asc-as*30)+'</b></div>')+
    '<div class="fact"><span>'+t("moon_sign")+'</span><b>'+rn(signOf(mo))+'</b></div>'+
    '<div class="fact"><span>'+t("birth_nak")+'</span><b>'+nn(nk.n)+' · '+nk.p+'</b></div>'+
    '<div class="fact"><span>'+t("vara")+'</span><b>'+pl.vara+'</b></div>'+
    '<div class="fact"><span>'+t("tithi")+'</span><b>'+pl.tithi+'</b></div>'+
    '<div class="fact"><span>'+t("yoga")+'</span><b>'+pl.yoga+'</b></div>'+
    '<div class="fact"><span>'+t("karana")+'</span><b>'+pl.karana+'</b></div>'+
    '<div class="fact"><span>'+t("running_dasha")+'</span><b>'+cd.t+'</b></div>'+
    (function(){
      var jm=jaiminiInfo(c),ak=jm.list[0],amk=jm.list[1];
      return '<div class="fact"><span>'+K("Ātmakāraka (AK)","ಆತ್ಮಕಾರಕ (AK)")+'</span><b>'+gn(ak.k)+' ('+dms(ak.deg)+')</b></div>'+
        '<div class="fact"><span>'+K("Amātyakāraka (AmK)","ಅಮಾತ್ಯಕಾರಕ (AmK)")+'</span><b>'+gn(amk.k)+'</b></div>'+
        (tuOf(c)?'':'<div class="fact"><span>'+K("Ārūḍha Lagna (AL)","ಆರೂಢ ಲಗ್ನ (AL)")+'</span><b>'+rn(jm.al)+'</b></div>'+
        '<div class="fact"><span>'+K("Upapada Lagna (UL)","ಉಪಪದ ಲಗ್ನ (UL)")+'</span><b>'+rn(jm.ul)+'</b></div>');
    })()+'</div>';
  h+='<div class="btns noprint"><button class="btn ghost sm" data-print="1">'+ico("print")+"<span class=\"lb\">"+t("print")+"</span>"+'</button>'+
    (tuOf(c)?'':'<button class="btn ghost sm" data-nudge="-60" title="'+K("Subtract 1 minute","1 ನಿಮಿಷ ಹಿಂದಕ್ಕೆ")+'">−1m</button>'+
    '<button class="btn ghost sm" data-nudge="-10" title="'+K("Subtract 10 seconds","10 ಸೆಕೆಂಡ್ ಹಿಂದಕ್ಕೆ")+'">−10s</button>'+
    '<button class="btn ghost sm" data-nudge="10" title="'+K("Add 10 seconds","10 ಸೆಕೆಂಡ್ ಮುಂದಕ್ಕೆ")+'">+10s</button>'+
    '<button class="btn ghost sm" data-nudge="60" title="'+K("Add 1 minute","1 ನಿಮಿಷ ಮುಂದಕ್ಕೆ")+'">+1m</button>')+'</div></div>';

  if(TU)h+=tuWarnHtml(i);else{
  h+='<div class="charts-perm" data-jsec="charts">';
  h+='<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px"><h2 style="margin:0">'+t("charts")+'</h2><div class="seg noprint" id="styleSeg"><button data-s="north"'+(chartStyle==="north"?' class="on"':'')+'>'+t("north")+'</button><button data-s="south"'+(chartStyle==="south"?' class="on"':'')+'>'+t("south")+'</button></div></div>';
  h+='<div id="chartsBox">'+chartsHtml(c)+'</div><div id="drishtiBox">'+drishtiHtml(c)+'</div>';
  h+='<p class="note">'+t("chart_note")+'</p></div></div>';

  }
  /* Left-to-right selectable feature tabs for Jyotisha */
  var JSECS=[
    ["grahas",t("graha_positions")],
    ["avakahada",K("Avakahada Chakra","ಅವಕಹಡ ಚಕ್ರ")],
    ["bhava",K("Bhāva Chalita","ಭಾವ ಚಲಿತ")],
    ["dasha",t("dasha_title")],
    ["ashtakavarga",K("Aṣṭakavarga","ಅಷ್ಟಕವರ್ಗ")],
    ["yogas",K("Yogas & Doshas","ಯೋಗ ಮತ್ತು ದೋಷ")],
    ["predict",K("Predictions","ಭವಿಷ್ಯ")],
    ["all",K("All (Full View)","ಎಲ್ಲವೂ (ಪೂರ್ಣ)")]
  ];
  if(TU)JSECS=JSECS.filter(function(x){return ["bhava","ashtakavarga","yogas","predict"].indexOf(x[0])<0});
  var validKeys=JSECS.map(function(x){return x[0]});
  if(validKeys.indexOf(jSubTab)<0)jSubTab="grahas";

  h+='<div class="jtabs-wrap noprint"><div class="jtabs" id="jSubTabs" role="tablist">';
  JSECS.forEach(function(s){
    h+='<button type="button" role="tab" data-jt="'+s[0]+'" class="'+(jSubTab===s[0]?'on':'')+'">'+ico(s[0])+'<span class="lb">'+esc(s[1])+'</span></button>';
  });
  h+='</div></div>';

  function secOpen(key){return (jSubTab===key||jSubTab==="all")?' on':''}

  h+='<div class="jsec'+secOpen("grahas")+'" data-jsec="grahas">';
  h+='<div class="card"><h2>'+t("graha_positions")+'</h2>'+grahaTable(c)+'</div></div>';

  h+='<div class="jsec'+secOpen("avakahada")+'" data-jsec="avakahada">'+avakahadaCard(c)+'</div>';

  if(!TU)h+='<div class="jsec'+secOpen("bhava")+'" data-jsec="bhava">'+bhavaCuspCard(c)+'</div>';

  h+='<div class="jsec'+secOpen("dasha")+'" data-jsec="dasha">';
  h+='<div class="card"><h2>'+t("dasha_title")+'</h2><div id="dashaBox">'+dashaHtml(c,dashaSel)+'</div><p class="note">'+t("dasha_note")+'</p></div></div>';

  if(!TU)h+='<div class="jsec'+secOpen("ashtakavarga")+'" data-jsec="ashtakavarga">'+ashtakavargaCard(c)+'</div>';

  if(!TU)h+='<div class="jsec'+secOpen("yogas")+'" data-jsec="yogas">'+yogaDoshaCard(c)+'</div>';
  if(!TU)h+='<div class="jsec'+secOpen("predict")+'" data-jsec="predict">'+predictCard(c)+'</div>';

  $("#result").innerHTML=h;bindPredict();

  $$("#jSubTabs button").forEach(function(b){
    b.onclick=function(){
      jSubTab=b.dataset.jt;
      store("jd-jsub",jSubTab);
      $$("#jSubTabs button").forEach(function(x){x.classList.toggle("on",x===b)});
      $$(".jsec",$("#result")).forEach(function(sec){
        sec.classList.toggle("on",jSubTab==="all"||sec.dataset.jsec===jSubTab);
      });
      if(b.scrollIntoView)b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"});
    };
  });

  $$("#styleSeg button").forEach(function(b){b.onclick=function(){chartStyle=b.dataset.s;store("jd-style",chartStyle);render(current)}});
  $$("[data-nudge]").forEach(function(b){b.onclick=function(){
    var sec=+b.dataset.nudge,inp=Object.assign({},current.inp);
    var dt=new Date(Date.UTC(inp.y,inp.mo-1,inp.d,inp.hh,inp.mm,(inp.ss||0)+sec));
    inp.y=dt.getUTCFullYear();inp.mo=dt.getUTCMonth()+1;inp.d=dt.getUTCDate();
    inp.hh=dt.getUTCHours();inp.mm=dt.getUTCMinutes();inp.ss=dt.getUTCSeconds();
    if(inp.y<1900||inp.y>2150)return;
    fillFields("",inp);dashaSel=null;render(compute(inp));
  }});
  bindDasha(c);bindDrishti(c);
}
function bindDasha(c){
  $$("#dashaBox tr.click").forEach(function(tr){
    tr.onclick=function(){var m=+tr.dataset.m;dashaSel=(m===dashaSel)?-1:m;antarSel=null;$("#dashaBox").innerHTML=dashaHtml(c,dashaSel);bindDasha(c)};
  });
  $$("#dashaBox tr.click2").forEach(function(tr){
    tr.onclick=function(){antarSel=(antarSel===tr.dataset.a)?null:tr.dataset.a;$("#dashaBox").innerHTML=dashaHtml(c,dashaSel);bindDasha(c)};
  });
}
function showEmpty(){$("#result").innerHTML='<div class="card empty">'+t("empty_result")+'</div>'}

