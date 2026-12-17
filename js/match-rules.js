/* Sanatana Panchanga — Extra match rules and couple-level yogas / doshas */
"use strict";
/* ---------- extra match rules ---------- */
/* Rajju groups by Moon nakshatra index: 0 Pada(feet) 1 Kati(waist) 2 Nabhi(navel) 3 Kantha(neck) 4 Siro(head) */
var RAJJU_OF=[0,1,2,3,4,3,2,1,0,0,1,2,3,4,3,2,1,0,0,1,2,3,4,3,2,1,0];
var RAJJU_EN=["Pāda (feet)","Kaṭi (waist)","Nābhi (navel)","Kaṇṭha (neck)","Śiro (head)"];
var RAJJU_KN=["ಪಾದ","ಕಟಿ (ಸೊಂಟ)","ನಾಭಿ","ಕಂಠ","ಶಿರ (ತಲೆ)"];
var RAJJU_WHY_EN=["travel and stability","wealth and prosperity","children and family","the wife's well-being","the husband's longevity"];
var RAJJU_WHY_KN=["ಪ್ರಯಾಣ ಮತ್ತು ಸ್ಥಿರತೆ","ಸಂಪತ್ತು ಮತ್ತು ಸಮೃದ್ಧಿ","ಮಕ್ಕಳು ಮತ್ತು ಕುಟುಂಬ","ಪತ್ನಿಯ ಕ್ಷೇಮ","ಪತಿಯ ಆಯುಷ್ಯ"];
var VEDHA_PAIRS=[[0,17],[1,16],[2,15],[3,14],[5,21],[6,20],[7,19],[8,18],[9,26],[10,25],[11,24],[12,23],[4,13],[4,22],[13,22]];
function isVedha(a,b){return VEDHA_PAIRS.some(function(p){return (p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a)})}
var OWN={Ma:[0,7],Me:[2,5],Ju:[8,11],Ve:[1,6],Sa:[9,10]};
var EXA={Ma:9,Me:5,Ju:3,Ve:11,Sa:6};
var MP_NAME={Ma:["Ruchaka","ರುಚಕ"],Me:["Bhadra","ಭದ್ರ"],Ju:["Haṁsa","ಹಂಸ"],Ve:["Mālavya","ಮಾಲವ್ಯ"],Sa:["Śaśa","ಶಶ"]};

/* yogas & chart-level doshas for one chart */
function chartYogas(C){
  var asS=msign(C.asc),moS=msign(C.g.Mo.lon),Y=[],D=[];
  function sg(k){return msign(C.g[k].lon)}
  function hl(k){return ((sg(k)-asS+12)%12)+1}
  function hm(k){return ((sg(k)-moS+12)%12)+1}
  /* Gajakesari */
  if([1,4,7,10].indexOf(hm("Ju"))>-1)Y.push({en:"Gajakesari yoga",kn:"ಗಜಕೇಸರಿ ಯೋಗ",tx:["Jupiter is in a kendra (1/4/7/10) from the Moon: good reputation, wisdom and lasting support.","ಗುರು ಚಂದ್ರನಿಂದ ಕೇಂದ್ರದಲ್ಲಿ (1/4/7/10): ಒಳ್ಳೆಯ ಹೆಸರು, ವಿವೇಕ, ಶಾಶ್ವತ ಬೆಂಬಲ."]});
  /* Budhaditya */
  if(sg("Su")===sg("Me"))Y.push({en:"Budhāditya yoga",kn:"ಬುಧಾದಿತ್ಯ ಯೋಗ",tx:["Sun and Mercury share a sign: sharp intellect, skill in speech and learning.","ಸೂರ್ಯ-ಬುಧ ಒಂದೇ ರಾಶಿಯಲ್ಲಿ: ಚುರುಕು ಬುದ್ಧಿ, ಮಾತು ಮತ್ತು ಕಲಿಕೆಯಲ್ಲಿ ಕೌಶಲ್ಯ."]});
  /* Chandra-Mangala */
  if(sg("Mo")===sg("Ma"))Y.push({en:"Chandra–Maṅgala yoga",kn:"ಚಂದ್ರ–ಮಂಗಳ ಯೋಗ",tx:["Moon and Mars share a sign: enterprise and earning drive.","ಚಂದ್ರ-ಮಂಗಳ ಒಂದೇ ರಾಶಿಯಲ್ಲಿ: ಉದ್ಯಮಶೀಲತೆ, ಗಳಿಕೆಯ ಹುರುಪು."]});
  /* Pancha Mahapurusha */
  ["Ma","Me","Ju","Ve","Sa"].forEach(function(k){
    var s=sg(k);
    if((OWN[k].indexOf(s)>-1||EXA[k]===s)&&[1,4,7,10].indexOf(hl(k))>-1)
      Y.push({en:MP_NAME[k][0]+" yoga (Pañca-mahāpuruṣa)",kn:MP_NAME[k][1]+" ಯೋಗ (ಪಂಚ ಮಹಾಪುರುಷ)",tx:[GN_EN[k]+" is in its own or exalted sign in a kendra from the Lagna: a strong, distinguished life-theme.",GN_KN[k]+" ಸ್ವಕ್ಷೇತ್ರ/ಉಚ್ಚದಲ್ಲಿ ಲಗ್ನದಿಂದ ಕೇಂದ್ರದಲ್ಲಿ: ಬಲಿಷ್ಠ, ವಿಶಿಷ್ಟ ಜೀವನ ಫಲ."]});
  });
  /* Raja yoga: kendra lord (4/7/10) conjunct trikona lord (5/9) */
  function lord(n){return SIGN_LORD[(asS+n-1)%12]}
  var seen={};
  [4,7,10].forEach(function(kh){[5,9].forEach(function(th){
    var a=lord(kh),b=lord(th);
    if(a!==b&&sg(a)===sg(b)){var key=[a,b].sort().join("");if(!seen[key]){seen[key]=1;
      Y.push({en:"Rāja yoga ("+GN_EN[a]+" + "+GN_EN[b]+")",kn:"ರಾಜ ಯೋಗ ("+GN_KN[a]+" + "+GN_KN[b]+")",tx:["A kendra lord and a trikona lord are together: rise in status and responsibility.","ಕೇಂದ್ರಾಧಿಪತಿ ಮತ್ತು ತ್ರಿಕೋಣಾಧಿಪತಿ ಒಟ್ಟಿಗೆ: ಸ್ಥಾನಮಾನ, ಜವಾಬ್ದಾರಿಯಲ್ಲಿ ಏರಿಕೆ."]})}}
  })});
  /* Kemadruma */
  var around=["Ma","Me","Ju","Ve","Sa"].some(function(k){var h=hm(k);return h===1||h===2||h===12});
  if(!around){
    var cancel=["Ma","Me","Ju","Ve","Sa"].some(function(k){return [4,7,10].indexOf(hm(k))>-1})||[1,4,7,10].indexOf(((moS-asS+12)%12)+1)>-1;
    D.push({en:"Kemadruma yoga",kn:"ಕೇಮದ್ರುಮ ಯೋಗ",cancel:cancel,tx:["No planet (other than Sun and nodes) is beside the Moon: tendency to feel alone or unsupported at times.","ಚಂದ್ರನ ಪಕ್ಕದಲ್ಲಿ (ಸೂರ್ಯ, ನೋಡ್ ಹೊರತು) ಯಾವ ಗ್ರಹವೂ ಇಲ್ಲ: ಕೆಲವೊಮ್ಮೆ ಒಂಟಿತನ/ಬೆಂಬಲದ ಕೊರತೆಯ ಭಾವ."],ctx:["Cancelled: a planet or the Moon itself stands in a kendra.","ರದ್ದು: ಒಂದು ಗ್ರಹ ಅಥವಾ ಚಂದ್ರನೇ ಕೇಂದ್ರದಲ್ಲಿ ಇದೆ."]});
  }
  /* Kala Sarpa */
  var ra=C.g.Ra.lon,inF=0,inB=0;
  ["Su","Mo","Ma","Me","Ju","Ve","Sa"].forEach(function(k){var d=(C.g[k].lon-ra+360)%360;if(d<180)inF++;else inB++});
  if(inF===7||inB===7)D.push({en:"Kāla Sarpa dosha",kn:"ಕಾಲ ಸರ್ಪ ದೋಷ",cancel:false,tx:["All seven planets lie on one side of the Rāhu–Ketu axis: delays and sudden turns, but also a driven, karmic life path.","ಏಳೂ ಗ್ರಹಗಳು ರಾಹು–ಕೇತು ಅಕ್ಷದ ಒಂದೇ ಬದಿಯಲ್ಲಿ: ವಿಳಂಬ, ಹಠಾತ್ ತಿರುವುಗಳು; ಜೊತೆಗೆ ಕರ್ಮಪ್ರೇರಿತ ಜೀವನ ಪಥ."]});
  /* ---- Jyotisha-tab extras (marked jt) ---- */
  var hn={},hh2={};ORDER.forEach(function(k){hn[k]=hm(k);hh2[k]=hl(k)});
  function nm(k){return [GN_EN[k],GN_KN[k]]}
  function add(arr,en,kn,tx,extra){var o={en:en,kn:kn,tx:tx,jt:true};if(extra)for(var q in extra)o[q]=extra[q];arr.push(o)}
  var P7=["Su","Mo","Ma","Me","Ju","Ve","Sa"];
  /* Dhana yoga */
  (function(){
    var hs=[1,2,5,9,11],found=null;
    hs.forEach(function(a){hs.forEach(function(b){
      if(a<b&&(a===2||a===11||b===2||b===11)){var la=lord(a),lb=lord(b);if(la!==lb&&sg(la)===sg(lb)&&!found)found=[la,lb]}
    })});
    if(found)add(Y,"Dhana yoga ("+GN_EN[found[0]]+" + "+GN_EN[found[1]]+")","ಧನ ಯೋಗ ("+GN_KN[found[0]]+" + "+GN_KN[found[1]]+")",["Lords of wealth houses (1/2/5/9/11) are together: good earning and saving ability.","ಧನ ಭಾವಗಳ (1/2/5/9/11) ಅಧಿಪತಿಗಳು ಒಟ್ಟಿಗೆ: ಒಳ್ಳೆಯ ಗಳಿಕೆ ಮತ್ತು ಉಳಿತಾಯ ಸಾಮರ್ಥ್ಯ."]);
  })();
  /* Viparita Raja yoga */
  [[6,"Harṣa","ಹರ್ಷ"],[8,"Sarala","ಸರಳ"],[12,"Vimala","ವಿಮಲ"]].forEach(function(e){
    var l=lord(e[0]);
    if([6,8,12].indexOf(hl(l))>-1)
      add(Y,"Viparīta Rāja yoga – "+e[1],"ವಿಪರೀತ ರಾಜ ಯೋಗ – "+e[2],["Lord of the "+ord(e[0])+" house sits in a dusthāna (6/8/12): success after difficulty, gains from setbacks.","ಭಾವ "+e[0]+" ರ ಅಧಿಪತಿ ದುಸ್ಥಾನದಲ್ಲಿ (6/8/12): ಕಷ್ಟದ ನಂತರ ಯಶಸ್ಸು, ಹಿನ್ನಡೆಯಿಂದ ಲಾಭ."]);
  });
  /* Neecha Bhanga Raja yoga */
  ["Su","Mo","Ma","Me","Ju","Ve","Sa"].forEach(function(k){
    var deb=(EXALT[k]+6)%12;
    if(sg(k)!==deb)return;
    var disp=SIGN_LORD[deb],exh=null;ORDER.forEach(function(p){if(EXALT[p]===deb)exh=p});
    function kend(p){return p&&[1,4,7,10].indexOf(hl(p))>-1||p&&[1,4,7,10].indexOf(hm(p))>-1}
    if(kend(disp)||kend(exh))add(Y,"Nīcha Bhaṅga Rāja yoga ("+GN_EN[k]+")","ನೀಚ ಭಂಗ ರಾಜ ಯೋಗ ("+GN_KN[k]+")",[GN_EN[k]+" is debilitated but its weakness is cancelled: rise after early struggle.",GN_KN[k]+" ನೀಚದಲ್ಲಿ ಆದರೆ ದೋಷ ಭಂಗವಾಗಿದೆ: ಆರಂಭದ ಹೋರಾಟದ ನಂತರ ಏಳಿಗೆ."]);
  });
  /* Amala yoga */
  ["Ju","Ve","Me"].forEach(function(k){if(hl(k)===10)add(Y,"Amala yoga ("+GN_EN[k]+")","ಅಮಲ ಯೋಗ ("+GN_KN[k]+")",["A natural benefic is in the 10th from the Lagna: spotless reputation and lasting good name.","ಶುಭ ಗ್ರಹ ಲಗ್ನದಿಂದ 10ನೇ ಭಾವದಲ್ಲಿ: ನಿರ್ಮಲ ಕೀರ್ತಿ, ಶಾಶ್ವತ ಒಳ್ಳೆಯ ಹೆಸರು."])});
  /* Adhi yoga */
  var adh=["Me","Ju","Ve"].filter(function(k){return [6,7,8].indexOf(hm(k))>-1});
  if(adh.length>=2)add(Y,"Adhi yoga","ಅಧಿ ಯೋಗ",["Benefics are in the 6th/7th/8th from the Moon: leadership, support from others and comfort.","ಶುಭ ಗ್ರಹಗಳು ಚಂದ್ರನಿಂದ 6/7/8ನೇ ಭಾವದಲ್ಲಿ: ನಾಯಕತ್ವ, ಇತರರ ಬೆಂಬಲ, ಸುಖ."]);
  /* Saraswati yoga */
  if(["Ju","Ve","Me"].every(function(k){return [1,2,4,5,7,9,10].indexOf(hl(k))>-1})&&(OWN.Ju.indexOf(sg("Ju"))>-1||EXA.Ju===sg("Ju")))
    add(Y,"Sarasvatī yoga","ಸರಸ್ವತೀ ಯೋಗ",["Jupiter, Venus and Mercury are well placed with Jupiter strong: learning, arts and eloquence.","ಗುರು, ಶುಕ್ರ, ಬುಧ ಶುಭ ಸ್ಥಾನದಲ್ಲಿ, ಗುರು ಬಲಿಷ್ಠ: ವಿದ್ಯೆ, ಕಲೆ, ವಾಕ್ಚಾತುರ್ಯ."]);
  /* Sunapha / Anapha / Durudhara */
  var sun2=["Ma","Me","Ju","Ve","Sa"].filter(function(k){return hm(k)===2}),an12=["Ma","Me","Ju","Ve","Sa"].filter(function(k){return hm(k)===12});
  if(sun2.length&&an12.length)add(Y,"Durudhara yoga","ದುರುಧರ ಯೋಗ",["Planets stand on both sides of the Moon: comfort, generosity and support from many.","ಚಂದ್ರನ ಎರಡೂ ಬದಿಯಲ್ಲಿ ಗ್ರಹಗಳು: ಸುಖ, ಉದಾರತೆ, ಹಲವರ ಬೆಂಬಲ."]);
  else if(sun2.length)add(Y,"Sunaphā yoga","ಸುನಫಾ ಯೋಗ",["A planet is in the 2nd from the Moon: self-earned wealth and good intellect.","ಚಂದ್ರನಿಂದ 2ನೇ ಭಾವದಲ್ಲಿ ಗ್ರಹ: ಸ್ವಯಾರ್ಜಿತ ಸಂಪತ್ತು, ಒಳ್ಳೆಯ ಬುದ್ಧಿ."]);
  else if(an12.length)add(Y,"Anaphā yoga","ಅನಫಾ ಯೋಗ",["A planet is in the 12th from the Moon: good health, fame and a pleasant nature.","ಚಂದ್ರನಿಂದ 12ನೇ ಭಾವದಲ್ಲಿ ಗ್ರಹ: ಆರೋಗ್ಯ, ಖ್ಯಾತಿ, ಸೌಮ್ಯ ಸ್ವಭಾವ."]);
  /* Parivartana */
  (function(){
    var seenp={};
    P7.forEach(function(a){P7.forEach(function(b){
      if(a<b&&SIGN_LORD[sg(a)]===b&&SIGN_LORD[sg(b)]===a&&sg(a)!==sg(b)){var key=a+b;if(!seenp[key]){seenp[key]=1;
        add(Y,"Parivartana yoga ("+GN_EN[a]+" ⇄ "+GN_EN[b]+")","ಪರಿವರ್ತನ ಯೋಗ ("+GN_KN[a]+" ⇄ "+GN_KN[b]+")",["Two planets exchange signs: their houses support each other strongly.","ಎರಡು ಗ್ರಹಗಳು ರಾಶಿ ವಿನಿಮಯ ಮಾಡಿಕೊಂಡಿವೆ: ಅವುಗಳ ಭಾವಗಳು ಪರಸ್ಪರ ಬಲ ನೀಡುತ್ತವೆ."])}}
    })});
  })();
  /* Doshas: Guru Chandala, Grahan, Shrapit, Pitru */
  if(sg("Ju")===sg("Ra"))add(D,"Guru Chāṇḍāla dosha","ಗುರು ಚಾಂಡಾಲ ದೋಷ",["Jupiter is with Rāhu: conflict between belief and ambition; choose teachers and advice carefully.","ಗುರು ರಾಹುವಿನೊಂದಿಗೆ: ನಂಬಿಕೆ ಮತ್ತು ಆಸೆಯ ಸಂಘರ್ಷ; ಗುರು-ಸಲಹೆ ಜಾಗರೂಕತೆಯಿಂದ ಆರಿಸಿ."],{cancel:false});
  [["Su","Sūrya","ಸೂರ್ಯ"],["Mo","Candra","ಚಂದ್ರ"]].forEach(function(e){
    if(sg(e[0])===sg("Ra")||sg(e[0])===sg("Ke"))add(D,e[1]+" Grahaṇa dosha","ಗ್ರಹಣ ದೋಷ ("+e[2]+")",["The "+GN_EN[e[0]]+" is with Rāhu or Ketu: needs patience with "+(e[0]==="Su"?"confidence and authority.":"the mind and emotions."),GN_KN[e[0]]+" ರಾಹು/ಕೇತುವಿನೊಂದಿಗೆ: "+(e[0]==="Su"?"ಆತ್ಮವಿಶ್ವಾಸ, ಅಧಿಕಾರ ವಿಷಯದಲ್ಲಿ ತಾಳ್ಮೆ ಬೇಕು.":"ಮನಸ್ಸು, ಭಾವನೆಗಳ ವಿಷಯದಲ್ಲಿ ತಾಳ್ಮೆ ಬೇಕು.")],{cancel:false});
  });
  if(sg("Sa")===sg("Ra"))add(D,"Śāpita dosha","ಶಾಪಿತ ದೋಷ",["Saturn is with Rāhu: delays and karmic lessons; steady discipline and service help.","ಶನಿ ರಾಹುವಿನೊಂದಿಗೆ: ವಿಳಂಬ, ಕರ್ಮ ಪಾಠ; ಶಿಸ್ತು ಮತ್ತು ಸೇವೆ ಸಹಾಯಕ."],{cancel:false});
  if(sg("Su")===sg("Ra")||sg("Su")===sg("Sa")||hl("Ra")===9)add(D,"Pitṛ dosha","ಪಿತೃ ದೋಷ",["Sun is with Rāhu or Saturn, or Rāhu is in the 9th: traditionally linked with ancestral matters; offerings and respect to elders are advised.","ಸೂರ್ಯ ರಾಹು/ಶನಿಯೊಂದಿಗೆ ಅಥವಾ ರಾಹು 9ನೇ ಭಾವದಲ್ಲಿ: ಪೂರ್ವಿಕರ ವಿಷಯಕ್ಕೆ ಸಂಬಂಧ; ಹಿರಿಯರಿಗೆ ಗೌರವ, ತರ್ಪಣ ಸೂಚನೆ."],{cancel:false});
  return {Y:Y,D:D};
}

/* ---------- couple-level yogas & doshas (comparison of the two charts) ---------- */
function coupleHtml(M,flagged){
  var R=M.R,G=M.G,B=M.B,rows="",nG=0,nC=0;
  function bd(c,x){return '<span class="badge '+c+'">'+x+'</span>'}
  function row(c,name,txt){if(c==="ok")nG++;else nC++;return '<div class="dosha"><b>'+name+' '+bd(c,c==="ok"?K("Favourable","ಅನುಕೂಲ"):(c==="bad"?K("Caution","ಎಚ್ಚರ"):K("Mild caution","ಸ್ವಲ್ಪ ಎಚ್ಚರ")))+'</b><span>'+txt+'</span></div>'}
  function sg(C,k){return msign(C.g[k].lon)}
  var gs=R.gs,bs=R.bs,gL=msign(G.asc),bL=msign(B.asc);
  /* 1 Moon-sign relation */
  var d=((gs-bs+12)%12)+1,rel=d>6?13-d:d;
  if(d===1||d===7||rel===3||rel===4)rows+=row("ok",K("Moon-sign relation (Rāśi kūṭa)","ಚಂದ್ರ ರಾಶಿ ಸಂಬಂಧ (ರಾಶಿ ಕೂಟ)"),K("Moon signs are "+(d===1?"the same (1/1)":d===7?"opposite (7/7 – Samasaptaka)":rel===3?"3/11 apart":"4/10 apart")+": mutual understanding, affection and shared goals.","ಚಂದ್ರ ರಾಶಿಗಳು "+(d===1?"ಒಂದೇ (1/1)":d===7?"ಎದುರು (7/7 – ಸಮಸಪ್ತಕ)":rel===3?"3/11":"4/10")+" ಸಂಬಂಧದಲ್ಲಿವೆ: ಪರಸ್ಪರ ಅರ್ಥ, ಪ್ರೀತಿ, ಸಮಾನ ಗುರಿ."));
  else{
    var nmz=rel===2?K("Dvirdvādaśa (2/12)","ದ್ವಿರ್ದ್ವಾದಶ (2/12)"):rel===5?K("Navapañcama (5/9)","ನವಪಂಚಮ (5/9)"):K("Ṣaḍaṣṭaka (6/8)","ಷಡಷ್ಟಕ (6/8)");
    var cn2=R.dosha.bhakoot.cancel;
    rows+=row(rel===6&&!cn2?"bad":"mid",K("Moon-sign relation (Rāśi kūṭa)","ಚಂದ್ರ ರಾಶಿ ಸಂಬಂಧ (ರಾಶಿ ಕೂಟ)"),K("Moon signs are in "+nmz+" relation"+(cn2?" – the Bhakūṭa dosha is cancelled by friendly sign lords.":" – see the Bhakūṭa dosha above."),"ಚಂದ್ರ ರಾಶಿಗಳು "+nmz+" ಸಂಬಂಧದಲ್ಲಿವೆ"+(cn2?" – ಸ್ನೇಹಿ ರಾಶ್ಯಧಿಪತಿಗಳಿಂದ ಭಕೂಟ ದೋಷ ರದ್ದಾಗಿದೆ.":" – ಮೇಲಿನ ಭಕೂಟ ದೋಷ ನೋಡಿ.")));
    if(rel===6&&!cn2)flagged.push(K("Ṣaḍaṣṭaka","ಷಡಷ್ಟಕ"));
  }
  /* 2 Lagna relation */
  var dl=((gL-bL+12)%12)+1,rl=dl>6?13-dl:dl;
  if(dl===1||dl===7||rl===5||rl===3||rl===4)rows+=row("ok",K("Lagna relation","ಲಗ್ನ ಸಂಬಂಧ"),K("The two Lagnas are "+(dl===1?"the same":dl===7?"opposite (7/7)":rl===5?"in trine (5/9)":rl===3?"3/11 apart":"4/10 apart")+": natural harmony in outlook and daily life.","ಎರಡೂ ಲಗ್ನಗಳು "+(dl===1?"ಒಂದೇ":dl===7?"ಎದುರು (7/7)":rl===5?"ತ್ರಿಕೋಣ (5/9)":rl===3?"3/11":"4/10")+" ಸಂಬಂಧದಲ್ಲಿವೆ: ದೃಷ್ಟಿಕೋನ ಮತ್ತು ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ಸಹಜ ಹೊಂದಾಣಿಕೆ."));
  else if(rl===6){rows+=row("bad",K("Lagna Ṣaḍaṣṭaka (6/8)","ಲಗ್ನ ಷಡಷ್ಟಕ (6/8)"),K("The two Lagnas are 6/8 from each other: differences in temperament; needs patience.","ಎರಡೂ ಲಗ್ನಗಳು ಪರಸ್ಪರ 6/8 ರಲ್ಲಿವೆ: ಸ್ವಭಾವ ವ್ಯತ್ಯಾಸ; ತಾಳ್ಮೆ ಬೇಕು."));flagged.push(K("Lagna Ṣaḍaṣṭaka","ಲಗ್ನ ಷಡಷ್ಟಕ"))}
  else rows+=row("mid",K("Lagna relation","ಲಗ್ನ ಸಂಬಂಧ"),K("The two Lagnas are 2/12 from each other: money and spending habits may differ.","ಎರಡೂ ಲಗ್ನಗಳು ಪರಸ್ಪರ 2/12 ರಲ್ಲಿವೆ: ಹಣ ಮತ್ತು ಖರ್ಚಿನ ಅಭ್ಯಾಸ ಬೇರೆ ಇರಬಹುದು."));
  /* 3 Ekanakshatra */
  if(R.gN.n===R.bN.n){
    var same=R.gN.p===R.bN.p;
    rows+=row(same?"bad":"mid",K("Ekanakshatra (same birth star)","ಏಕ ನಕ್ಷತ್ರ (ಒಂದೇ ಜನ್ಮ ನಕ್ಷತ್ರ)"),K("Both are born in "+NK_EN[R.gN.n]+(same?" and the same pāda: traditionally avoided.":" but different pādas: considered acceptable by many, check with an astrologer."),"ಇಬ್ಬರೂ "+NK_KN[R.gN.n]+" ನಕ್ಷತ್ರದಲ್ಲಿ"+(same?" ಮತ್ತು ಒಂದೇ ಪಾದ: ಸಂಪ್ರದಾಯದಲ್ಲಿ ವರ್ಜ್ಯ.":" ಆದರೆ ಬೇರೆ ಪಾದ: ಅನೇಕರು ಸ್ವೀಕಾರಾರ್ಹ ಎನ್ನುತ್ತಾರೆ, ಜ್ಯೋತಿಷಿಯನ್ನು ಕೇಳಿ.")));
    if(same)flagged.push(K("Ekanakshatra","ಏಕ ನಕ್ಷತ್ರ"));
  }
  /* 4 cross-chart planets */
  var cross="";
  [[t("groom"),t("bride"),G,B],[t("bride"),t("groom"),B,G]].forEach(function(e){
    var mo=sg(e[3],"Mo");
    [["Ve","ok","affection and attraction","ಪ್ರೀತಿ ಮತ್ತು ಆಕರ್ಷಣೆ"],["Ju","ok","blessing, guidance and goodwill","ಆಶೀರ್ವಾದ, ಮಾರ್ಗದರ್ಶನ, ಸದ್ಭಾವನೆ"],["Sa","mid","coolness or heaviness; needs patience","ತಣ್ಣಗಿನ ಭಾವ ಅಥವಾ ಭಾರ; ತಾಳ್ಮೆ ಬೇಕು"],["Ma","mid","quick temper or friction; keep calm","ಬೇಗ ಕೋಪ ಅಥವಾ ಘರ್ಷಣೆ; ಶಾಂತವಾಗಿರಿ"],["Ra","mid","confusion or obsession; keep communication clear","ಗೊಂದಲ ಅಥವಾ ಅತಿ ಆಸಕ್ತಿ; ಸ್ಪಷ್ಟ ಸಂವಹನ ಇರಲಿ"],["Ke","mid","distance or detachment; make time together","ಅಂತರ ಅಥವಾ ವೈರಾಗ್ಯ; ಜೊತೆಯಲ್ಲಿ ಸಮಯ ಕಳೆಯಿರಿ"]].forEach(function(q){
      if(sg(e[2],q[0])===mo)cross+=row(q[1],K(e[0]+"'s "+GN_EN[q[0]]+" on "+e[1]+"'s Moon sign",(e[2]===G?"ವರನ":"ವಧುವಿನ")+" "+GN_KN[q[0]]+" "+(e[2]===G?"ವಧುವಿನ":"ವರನ")+" ಚಂದ್ರ ರಾಶಿಯಲ್ಲಿ"),K(GN_EN[q[0]]+" falls in the same sign as the partner's Moon: "+q[2]+".",GN_KN[q[0]]+" ಸಂಗಾತಿಯ ಚಂದ್ರ ರಾಶಿಯಲ್ಲೇ ಬಿದ್ದಿದೆ: "+q[3]+"."));
    });
  });
  rows+=cross||'<div class="dosha"><b>'+K("Planets on each other's Moon","ಪರಸ್ಪರ ಚಂದ್ರನ ಮೇಲೆ ಗ್ರಹಗಳು")+'</b><span class="muted">'+K("No Venus, Jupiter, Saturn, Mars or node of one chart falls on the other's Moon sign.","ಒಬ್ಬರ ಶುಕ್ರ, ಗುರು, ಶನಿ, ಮಂಗಳ, ನೋಡ್ ಇನ್ನೊಬ್ಬರ ಚಂದ್ರ ರಾಶಿಯಲ್ಲಿ ಇಲ್ಲ.")+'</span></div>';
  /* 5 Papa-samya */
  function pap(C){var a=msign(C.asc),n=0;["Su","Ma","Sa","Ra","Ke"].forEach(function(k){if([1,2,4,7,8,12].indexOf(((sg(C,k)-a+12)%12)+1)>-1)n++});return n}
  var pg=pap(G),pb=pap(B),pd=Math.abs(pg-pb);
  rows+=row(pd<=1?"ok":"mid",K("Pāpa-sāmya (balance of afflictions)","ಪಾಪ ಸಾಮ್ಯ (ದೋಷ ಸಮತೋಲನ)"),K("Malefics (Sun, Mars, Saturn, Rāhu, Ketu) in houses 1/2/4/7/8/12 from the Lagna: groom "+pg+", bride "+pb+(pd<=1?" – well balanced.":" – unequal; the partner with fewer should be supportive."),"ಲಗ್ನದಿಂದ 1/2/4/7/8/12ನೇ ಭಾವದಲ್ಲಿರುವ ಪಾಪ ಗ್ರಹಗಳು (ಸೂರ್ಯ, ಮಂಗಳ, ಶನಿ, ರಾಹು, ಕೇತು): ವರ "+pg+", ವಧು "+pb+(pd<=1?" – ಚೆನ್ನಾಗಿ ಸಮತೋಲನ.":" – ಅಸಮಾನ; ಕಡಿಮೆ ಇರುವವರು ಬೆಂಬಲಿಸಬೇಕು.")));
  return '<div class="card"><h2>'+K("Yogas & doshas of this match","ಈ ಹೊಂದಾಣಿಕೆಯ ಯೋಗ ಮತ್ತು ದೋಷಗಳು")+'</h2><p class="muted" style="margin-top:0">'+K("Found by comparing the two charts: "+nG+" favourable, "+nC+" to watch.","ಎರಡು ಜಾತಕಗಳನ್ನು ಹೋಲಿಸಿ ಕಂಡದ್ದು: "+nG+" ಅನುಕೂಲ, "+nC+" ಗಮನಿಸಬೇಕಾದವು.")+'</p>'+rows+'<p class="note">'+K("Together with the eight kūṭas, Nāḍī/Bhakūṭa/Gaṇa, Kuja, Rajju, Vedha and gotra checks shown here, these cover the major factors of a match. Traditional guides, not verdicts.","ಎಂಟು ಕೂಟಗಳು, ನಾಡಿ/ಭಕೂಟ/ಗಣ, ಕುಜ, ರಜ್ಜು, ವೇಧ, ಗೋತ್ರ ಪರಿಶೀಲನೆಗಳ ಜೊತೆ ಇವು ಹೊಂದಾಣಿಕೆಯ ಪ್ರಮುಖ ಅಂಶಗಳನ್ನು ಒಳಗೊಂಡಿವೆ. ಸಂಪ್ರದಾಯ ಮಾರ್ಗದರ್ಶನ, ತೀರ್ಪಲ್ಲ.")+'</p></div>';
}


function marriageLifeCard(M,flagged){
  var G=M.G,B=M.B,rows="",okCnt=0,warnCnt=0;
  function bd(c,tx){return '<span class="badge '+c+'">'+tx+'</span>'}
  function blk(c,title,why){
    if(c==="ok")okCnt++;else warnCnt++;
    return '<div class="dosha"><b>'+title+' '+bd(c,c==="ok"?K("Supportive","ಅನುಕೂಲ"):(c==="bad"?K("High Caution","ಹೆಚ್ಚಿನ ಎಚ್ಚರ"):K("Watch & Balance","ಗಮನಿಸಿ")))+'</b><span>'+why+'</span></div>';
  }

  /* 1. 7th House (Kalatra Bhāva) & 7th Lord Harmony */
  var g7s=(msign(G.asc)+6)%12,b7s=(msign(B.asc)+6)%12;
  var g7l=SIGN_LORD[g7s],b7l=SIGN_LORD[b7s];
  var mt7=maitri(g7l,b7l);
  var c7=mt7.s>=4?"ok":(mt7.s>=2?"mid":"bad");
  rows+=blk(c7,K("7th House & Lord Compatibility (Kalatra Bhāva)","7ನೇ ಭಾವ ಮತ್ತು ಅಧಿಪತಿ ಹೊಂದಾಣಿಕೆ (ಕಳತ್ರ ಭಾವ)"),
    K("Groom 7th: "+RA_EN[g7s]+" ("+GN_EN[g7l]+") · Bride 7th: "+RA_EN[b7s]+" ("+GN_EN[b7l]+") — lords are "+t("mr_"+mt7.k)+" ("+fnum(mt7.s)+"/5). Reflects partnership tone, commitments, and mutual give-and-take.",
      "ವರನ 7ನೇ: "+RA_KN[g7s]+" ("+GN_KN[g7l]+") · ವಧುವಿನ 7ನೇ: "+RA_KN[b7s]+" ("+GN_KN[b7l]+") — ಅಧಿಪತಿಗಳು "+t("mr_"+mt7.k)+" ("+fnum(mt7.s)+"/5). ದಾಂಪತ್ಯದ ಬದ್ಧತೆ ಮತ್ತು ಹೊಂದಾಣಿಕೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."));

  /* 2. D9 Navāṁśa Ascendant & Moon Harmony */
  var g9a=navSign(G.asc),b9a=navSign(B.asc),g9m=navSign(G.g.Mo.lon),b9m=navSign(B.g.Mo.lon);
  var d9m=((g9m-b9m+12)%12)+1,r9m=d9m>6?13-d9m:d9m;
  var c9=(d9m===1||d9m===7||r9m===5||r9m===3)?"ok":(r9m===6?"bad":"mid");
  rows+=blk(c9,K("Navāṁśa (D9) Marital Depth & Moon Harmony","ನವಾಂಶ (D9) ದಾಂಪತ್ಯ ಆಳ ಮತ್ತು ಚಂದ್ರ ಹೊಂದಾಣಿಕೆ"),
    K("D9 Lagna: Groom "+RA_EN[g9a]+", Bride "+RA_EN[b9a]+" · D9 Moon: Groom "+RA_EN[g9m]+", Bride "+RA_EN[b9m]+" ("+d9m+"/"+((b9m-g9m+12)%12+1)+" apart). D9 shows long-term inner maturity in marriage.",
      "D9 ಲಗ್ನ: ವರ "+RA_KN[g9a]+", ವಧು "+RA_KN[b9a]+" · D9 ಚಂದ್ರ: ವರ "+RA_KN[g9m]+", ವಧು "+RA_KN[b9m]+" ("+d9m+"/"+((b9m-g9m+12)%12+1)+"). D9 ದೀರ್ಘಕಾಲದ ದಾಂಪತ್ಯ ಪ್ರಬುದ್ಧತೆಯನ್ನು ತೋರಿಸುತ್ತದೆ."));

  /* 3. Upapada Lagna (UL) & 2nd from UL (Sustenance of Marriage) */
  var jmG=jaiminiInfo(G),jmB=jaiminiInfo(B);
  var ulDiff=((jmG.ul-jmB.ul+12)%12)+1,ulRel=ulDiff>6?13-ulDiff:ulDiff;
  var cUl=(ulDiff===1||ulDiff===7||ulRel===5||ulRel===3||ulRel===4)?"ok":(ulRel===6?"mid":"mid");
  rows+=blk(cUl,K("Upapada Lagna (UL) Alignment","ಉಪಪದ ಲಗ್ನ (UL) ಹೊಂದಾಣಿಕೆ"),
    K("Groom UL: "+RA_EN[jmG.ul]+" · Bride UL: "+RA_EN[jmB.ul]+". In Jaimini astrology, Upapada Lagna relates to marriage bonds, shared household life, and endurance.",
      "ವರನ UL: "+RA_KN[jmG.ul]+" · ವಧುವಿನ UL: "+RA_KN[jmB.ul]+". ಜೈಮಿನಿ ಪದ್ಧತಿಯಲ್ಲಿ ಉಪಪದ ಲಗ್ನವು ವಿವಾಹ ಬಂಧ ಮತ್ತು ಸಂಸಾರದ ಸ್ಥಿರತೆಗೆ ಸಂಬಂಧಿಸಿದೆ."));

  /* 4. Running Vimshottari Daśā & Daśā Sandhi Check */
  var nowJd=Date.now()/86400000+2440587.5;
  function curMaha(C){
    for(var i=0;i<C.dasha.length;i++){
      if(nowJd>=C.dasha[i].start&&nowJd<C.dasha[i].end)return C.dasha[i];
    }
    return C.dasha[0];
  }
  var gmD=curMaha(G),bmD=curMaha(B);
  var gRemDays=Math.max(0,Math.round(gmD.end-nowJd)),bRemDays=Math.max(0,Math.round(bmD.end-nowJd));
  var sandhiSoon=(gRemDays<=365||bRemDays<=365);
  rows+=blk(sandhiSoon?"mid":"ok",K("Running Mahādaśā & Daśā Sandhi Check","ನಡೆಯುತ್ತಿರುವ ಮಹಾದಶೆ ಮತ್ತು ದಶಾ ಸಂಧಿ"),
    K("Groom running: "+GN_EN[DLK[gmD.idx]]+" (until "+fdate(gmD.end,0)+") · Bride running: "+GN_EN[DLK[bmD.idx]]+" (until "+fdate(bmD.end,0)+")."+
      (sandhiSoon?" A major daśā transition occurs within 12 months — plan major life/relocation decisions thoughtfully.":" No immediate major daśā boundary within 12 months."),
      "ವರನ ದಶೆ: "+GN_KN[DLK[gmD.idx]]+" ("+fdate(gmD.end,0)+" ವರೆಗೆ) · ವಧುವಿನ ದಶೆ: "+GN_KN[DLK[bmD.idx]]+" ("+fdate(bmD.end,0)+" ವರೆಗೆ)."+
      (sandhiSoon?" 12 ತಿಂಗಳೊಳಗೆ ಪ್ರಮುಖ ದಶಾ ಬದಲಾವಣೆ ಇದೆ — ದೊಡ್ಡ ನಿರ್ಧಾರಗಳಲ್ಲಿ ಎಚ್ಚರ.":" 12 ತಿಂಗಳೊಳಗೆ ತಕ್ಷಣದ ದಶಾ ಸಂಧಿ ಇಲ್ಲ.")));

  return '<div class="card"><h2>'+K("Marriage Life & Daśā Insights","ದಾಂಪತ್ಯ ಜೀವನ ಮತ್ತು ದಶಾ ವಿಶ್ಲೇಷಣೆ")+'</h2>'+
    '<p class="muted" style="margin-top:0">'+K("Evaluated "+okCnt+" supportive and "+warnCnt+" watch/balance points across 7th house, D9, Upapada Lagna, and current Mahādaśā.","7ನೇ ಭಾವ, D9, ಉಪಪದ ಲಗ್ನ ಮತ್ತು ಪ್ರಸ್ತುತ ಮಹಾದಶೆ ಆಧಾರದಲ್ಲಿ "+okCnt+" ಅನುಕೂಲ ಮತ್ತು "+warnCnt+" ಗಮನಿಸಬೇಕಾದ ಅಂಶಗಳು.")+'</p>'+rows+'</div>';
}

function precautionAdvisoryHtml(){
  return '<div class="caution" style="margin-top:14px"><b>⚠ '+K("Important Marriage Life & Precaution Note","ಪ್ರಮುಖ ದಾಂಪತ್ಯ ಜೀವನ ಮತ್ತು ಎಚ್ಚರಿಕೆ ಸೂಚನೆ")+'</b>'+
    '<p>'+K("Kūṭa scores and doshas highlight traditional tendencies, not destiny. Even when scores are high or doshas appear, healthy communication, shared values, mutual respect, emotional maturity, and practical life alignment shape real-world marriage success.",
      "ಕೂಟ ಅಂಕಗಳು ಮತ್ತು ದೋಷಗಳು ಕೇವಲ ಸಾಂಪ್ರದಾಯಿಕ ಸೂಚನೆಗಳೇ ಹೊರತು ವಿಧಿಯಲ್ಲ. ಅಂಕ ಹೆಚ್ಚಿರಲಿ ಅಥವಾ ದೋಷ ಇರಲಿ — ಮುಕ್ತ ಮಾತುಕತೆ, ಪರಸ್ಪರ ಗೌರವ, ಭಾವನಾತ್ಮಕ ಪ್ರಬುದ್ಧತೆ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಹೊಂದಾಣಿಕೆಗಳೇ ನಿಜವಾದ ದಾಂಪತ್ಯ ಯಶಸ್ಸಿನ ತಳಹದಿ.")+'</p>'+
    '<ul class="rl" style="margin-top:8px">'+
      '<li>'+K("<b>Do not reject a match on a single factor alone:</b> Many traditional doshas (such as Nāḍī, Bhakūṭa, Gaṇa, or Kuja) have exceptions or mitigations across the full birth chart, Navāṁśa (D9), and running daśās — consult a knowledgeable astrologer for holistic reading.",
        "<b>ಒಂದೇ ದೋಷದ ಆಧಾರದ ಮೇಲೆ ತೀರ್ಮಾನ ಬೇಡ:</b> ನಾಡಿ, ಭಕೂಟ, ಗಣ ಅಥವಾ ಕುಜ ದೋಷಗಳಿಗೆ ಸಂಪೂರ್ಣ ಜಾತಕ, ನವಾಂಶ (D9) ಮತ್ತು ದಶಾ ಬಲದಲ್ಲಿ ಪರಿಹಾರ/ವಿನಾಯಿತಿ ಇರಬಹುದು — ಸಮಗ್ರ ವಿಶ್ಲೇಷಣೆಗೆ ಅನುಭವಿ ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.")+'</li>'+
      '<li>'+K("<b>Health & medical screening:</b> Where Nāḍī, Rajju, or family health concerns are flagged, practical medical checkups and open family health discussions are wise alongside traditional guidance.",
        "<b>ಆರೋಗ್ಯ ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆ:</b> ನಾಡಿ, ರಜ್ಜು ಅಥವಾ ಕುಟುಂಬ ಆರೋಗ್ಯದ ಅಂಶಗಳು ಕಂಡುಬಂದಾಗ ಸಂಪ್ರದಾಯದ ಜೊತೆಗೆ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಮತ್ತು ಮುಕ್ತ ಚರ್ಚೆ ಒಳಿತು.")+'</li>'+
      '<li>'+K("<b>Family, career & financial expectations:</b> Discuss career mobility, living arrangements, financial habits, and family boundaries openly before marriage so both partners enter with clarity.",
        "<b>ಕುಟುಂಬ, ವೃತ್ತಿ ಮತ್ತು ಆರ್ಥಿಕ ಸ್ಪಷ್ಟತೆ:</b> ವಿವಾಹಕ್ಕೆ ಮುನ್ನ ವೃತ್ತಿ, ವಾಸಸ್ಥಳ, ಹಣಕಾಸಿನ ನಿರ್ವಹಣೆ ಮತ್ತು ಕುಟುಂಬದ ಗಡಿಗಳ ಬಗ್ಗೆ ಮುಕ್ತವಾಗಿ ಚರ್ಚಿಸಿ.")+'</li>'+
    '</ul></div>';
}

function extraMatchHtml(M,flagged){
  var R=M.R,G=M.G,B=M.B,gN=R.gN.n,bN=R.bN.n,h="",rows="";
  function badge(c,txt){return '<span class="badge '+c+'">'+txt+'</span>'}
  function row(name,b,why){return '<div class="dosha"><b>'+name+' '+b+'</b><span>'+why+'</span></div>'}
  /* ---- additional doshas ---- */
  h+=coupleHtml(M,flagged);
  h+='<div class="card"><h2>'+K("Additional doshas","ಹೆಚ್ಚುವರಿ ದೋಷಗಳು")+'</h2>';
  /* Rajju */
  var rg=RAJJU_OF[gN],rb=RAJJU_OF[bN];
  if(rg===rb){
    flagged.push(K("Rajju","ರಜ್ಜು"));
    h+=row(K("Rajju dosha","ರಜ್ಜು ದೋಷ"),badge("bad",t("d_present")),K("Both Moon nakshatras fall in the same Rajju – "+RAJJU_EN[rg]+", linked to "+RAJJU_WHY_EN[rg]+". Traditionally advised to be checked with an astrologer.","ಇಬ್ಬರ ಚಂದ್ರ ನಕ್ಷತ್ರಗಳು ಒಂದೇ ರಜ್ಜುವಿನಲ್ಲಿ – "+RAJJU_KN[rg]+" ("+RAJJU_WHY_KN[rg]+" ಗೆ ಸಂಬಂಧ). ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಲು ಸಂಪ್ರದಾಯ ಸೂಚಿಸುತ್ತದೆ."));
  }else h+=row(K("Rajju dosha","ರಜ್ಜು ದೋಷ"),badge("ok",t("d_absent")),K("Different Rajju: groom "+RAJJU_EN[rg]+", bride "+RAJJU_EN[rb]+".","ಬೇರೆ ಬೇರೆ ರಜ್ಜು: ವರ "+RAJJU_KN[rg]+", ವಧು "+RAJJU_KN[rb]+"."));
  /* Vedha */
  if(isVedha(gN,bN)){
    flagged.push(K("Vedha","ವೇಧ"));
    h+=row(K("Vedha dosha","ವೇಧ ದೋಷ"),badge("bad",t("d_present")),K(NK_EN[gN]+" and "+NK_EN[bN]+" are a Vedha (mutually obstructing) pair of nakshatras.",NK_KN[gN]+" ಮತ್ತು "+NK_KN[bN]+" ಪರಸ್ಪರ ವೇಧ (ಅಡ್ಡಿ) ನಕ್ಷತ್ರ ಜೋಡಿ."));
  }else h+=row(K("Vedha dosha","ವೇಧ ದೋಷ"),badge("ok",t("d_absent")),K("The two nakshatras are not a Vedha pair.","ಎರಡೂ ನಕ್ಷತ್ರಗಳು ವೇಧ ಜೋಡಿ ಅಲ್ಲ."));
  /* Gotra */
  var gg=G.gotra,bg=B.gotra;
  if(gg===""||bg===""||gg===undefined||bg===undefined){
    h+=row(K("Gotra (Sagotra) check","ಗೋತ್ರ (ಸಗೋತ್ರ) ಪರಿಶೀಲನೆ"),badge("mid",K("Not checked","ಪರಿಶೀಲಿಸಿಲ್ಲ")),K("Select the gotra of both partners to check this rule.","ಈ ನಿಯಮ ಪರಿಶೀಲಿಸಲು ಇಬ್ಬರ ಗೋತ್ರ ಆರಿಸಿ."));
  }else if(gg===bg&&GOTRAS[+gg][0]!=="Other"){
    flagged.push(K("Sagotra","ಸಗೋತ್ರ"));
    h+=row(K("Gotra (Sagotra) check","ಗೋತ್ರ (ಸಗೋತ್ರ) ಪರಿಶೀಲನೆ"),badge("bad",t("d_present")),K("Both belong to the "+GOTRAS[+gg][0]+" gotra. Marriage within the same gotra (sagotra) is traditionally avoided.","ಇಬ್ಬರೂ "+GOTRAS[+gg][1]+" ಗೋತ್ರದವರು. ಒಂದೇ ಗೋತ್ರದಲ್ಲಿ (ಸಗೋತ್ರ) ವಿವಾಹ ಸಂಪ್ರದಾಯದಲ್ಲಿ ವರ್ಜ್ಯ."));
  }else h+=row(K("Gotra (Sagotra) check","ಗೋತ್ರ (ಸಗೋತ್ರ) ಪರಿಶೀಲನೆ"),badge("ok",t("d_absent")),K("Different gotras: groom "+GOTRAS[+gg][0]+", bride "+GOTRAS[+bg][0]+". (Many families also avoid the mother's gotra – check your own custom.)","ಬೇರೆ ಬೇರೆ ಗೋತ್ರ: ವರ "+GOTRAS[+gg][1]+", ವಧು "+GOTRAS[+bg][1]+". (ಅನೇಕ ಕುಟುಂಬಗಳು ತಾಯಿಯ ಗೋತ್ರವನ್ನೂ ಪರಿಗಣಿಸುತ್ತವೆ – ನಿಮ್ಮ ಸಂಪ್ರದಾಯ ನೋಡಿ.)"));
  /* per-chart doshas */
  var cg=chartYogas(G),cb=chartYogas(B),any=false,t2="";
  [[t("groom"),cg],[t("bride"),cb]].forEach(function(e){
    e[1].D.forEach(function(d){
      any=true;
      var b=d.cancel?badge("mid",t("d_cancelled")):badge("bad",t("d_present"));
      if(!d.cancel)flagged.push(K(d.en,d.kn)+" ("+e[0]+")");
      t2+=row(K(d.en,d.kn)+" — "+e[0],b,K(d.tx[0],d.tx[1])+(d.cancel?'<br><span class="muted">'+K(d.ctx[0],d.ctx[1])+'</span>':''));
    });
  });
  h+=t2;
  if(!any)h+='<p><span class="badge ok">'+t("d_absent")+'</span> '+K("None of the chart doshas checked (Kāla Sarpa, Kemadruma, Guru Chāṇḍāla, Grahaṇa, Śāpita, Pitṛ) is present in either chart.","ಪರಿಶೀಲಿಸಿದ ಜಾತಕ ದೋಷಗಳಲ್ಲಿ (ಕಾಲ ಸರ್ಪ, ಕೇಮದ್ರುಮ, ಗುರು ಚಾಂಡಾಲ, ಗ್ರಹಣ, ಶಾಪಿತ, ಪಿತೃ) ಯಾವುದೂ ಇಬ್ಬರ ಜಾತಕದಲ್ಲಿ ಇಲ್ಲ.")+'</p>';
  h+='<p class="note">'+K("Kuja (Manglik), Nāḍī, Bhakūṭa and Gaṇa doshas are shown above. These extra checks are traditional guides, not verdicts – please consult a learned astrologer for important decisions.","ಕುಜ (ಮಾಂಗಲ್ಯ), ನಾಡಿ, ಭಕೂಟ, ಗಣ ದೋಷಗಳು ಮೇಲೆ ಇವೆ. ಇವು ಸಂಪ್ರದಾಯದ ಮಾರ್ಗದರ್ಶನಗಳು, ತೀರ್ಪುಗಳಲ್ಲ – ಮುಖ್ಯ ನಿರ್ಧಾರಕ್ಕೆ ತಿಳಿದ ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.")+'</p></div>';
  /* ---- yogas ---- */
  h+='<div class="card"><h2>'+K("Yogas","ಯೋಗಗಳು")+'</h2><h3 class="sech">'+K("Compatibility yogas","ಹೊಂದಾಣಿಕೆಯ ಯೋಗಗಳು")+'</h3><ul class="tips">';
  var c=((gN-bN+27)%27)+1; /* count from bride's nakshatra to groom's */
  var mah=[4,7,10,13,16,19,22,25].indexOf(c)>-1;
  h+='<li><span class="'+(mah?'tg':'muted')+'">'+(mah?'✔ ':'• ')+K("Mahendra: ","ಮಹೇಂದ್ರ: ")+(mah?K("formed (count "+c+") – wealth, children and family growth.","ಇದೆ (ಎಣಿಕೆ "+c+") – ಸಂಪತ್ತು, ಮಕ್ಕಳು, ಕುಟುಂಬ ವೃದ್ಧಿ."):K("not formed (count "+c+").","ಇಲ್ಲ (ಎಣಿಕೆ "+c+")."))+'</span></li>';
  var sd=c>=13;
  h+='<li><span class="'+(sd?'tg':'muted')+'">'+(sd?'✔ ':'• ')+K("Strī-dīrgha: ","ಸ್ತ್ರೀ ದೀರ್ಘ: ")+(sd?K("formed (groom's star is "+c+" from the bride's) – supports the wife's well-being and long marriage.","ಇದೆ (ವರನ ನಕ್ಷತ್ರ ವಧುವಿನಿಂದ "+c+"ನೇದು) – ಪತ್ನಿಯ ಕ್ಷೇಮ, ದೀರ್ಘ ದಾಂಪತ್ಯಕ್ಕೆ ಬೆಂಬಲ."):K("not formed (count "+c+"; needs 13 or more).","ಇಲ್ಲ (ಎಣಿಕೆ "+c+"; 13 ಅಥವಾ ಹೆಚ್ಚು ಬೇಕು)."))+'</span></li>';
  h+='<li><span class="'+(R.lordsFriendly?'tg':'muted')+'">'+(R.lordsFriendly?'✔ ':'• ')+K("Rāśi-lords: ","ರಾಶ್ಯಧಿಪತಿಗಳು: ")+(R.lordsFriendly?K("the two Moon-sign lords are the same or mutual friends – steady understanding.","ಎರಡೂ ಚಂದ್ರ ರಾಶಿಯ ಅಧಿಪತಿಗಳು ಒಂದೇ ಅಥವಾ ಪರಸ್ಪರ ಮಿತ್ರರು – ಸ್ಥಿರ ಹೊಂದಾಣಿಕೆ."):K("not mutual friends.","ಪರಸ್ಪರ ಮಿತ್ರರಲ್ಲ."))+'</span></li>';
  h+='<li><span class="'+(rg!==rb?'tg':'tb')+'">'+(rg!==rb?'✔ ':'⚠ ')+K("Rajju: ","ರಜ್ಜು: ")+(rg!==rb?K("different – favourable.","ಬೇರೆ – ಅನುಕೂಲ."):K("same – see dosha above.","ಒಂದೇ – ಮೇಲಿನ ದೋಷ ನೋಡಿ."))+'</span></li></ul>';
  [[t("groom"),cg,G],[t("bride"),cb,B]].forEach(function(e){
    h+='<h3 class="sech">'+e[0]+(e[2].inp.name?' — '+esc(e[2].inp.name):'')+' · '+K("Yogas in the birth chart","ಜನ್ಮ ಕುಂಡಲಿಯ ಯೋಗಗಳು")+'</h3>';
    if(!e[1].Y.length)h+='<p class="muted">'+K("No major yoga from the list used here was found.","ಇಲ್ಲಿ ಬಳಸಿದ ಪಟ್ಟಿಯ ಯಾವ ಪ್ರಮುಖ ಯೋಗವೂ ಕಂಡುಬಂದಿಲ್ಲ.")+'</p>';
    else h+='<ul class="tips">'+e[1].Y.map(function(y){return '<li><span class="tg">✔ <b>'+K(y.en,y.kn)+'</b></span> – '+K(y.tx[0],y.tx[1])+'</li>'}).join("")+'</ul>';
  });
  h+='<p class="note">'+K("All 17 yogas and 7 doshas of the Jyotisha tab are checked for each partner; only those present are shown. See the Learn tab for the exact rules.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನ ಎಲ್ಲಾ 17 ಯೋಗ ಮತ್ತು 7 ದೋಷಗಳನ್ನು ಇಬ್ಬರಿಗೂ ಪರಿಶೀಲಿಸಲಾಗಿದೆ; ಇರುವವು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ. ನಿಖರ ನಿಯಮಗಳಿಗೆ ಕಲಿಕೆ ಟ್ಯಾಬ್ ನೋಡಿ.")+'</p></div>';
  return h;
}

