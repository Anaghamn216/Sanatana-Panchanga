/* Sanatana Panchanga — Purushartha tab (v16.0).
   Dharma, Artha, Kama, Moksha and Health & Finance. Every reading is built from the birth chart and shows
   the chart factors it used, dasha and transit periods, positives, challenges, precautions, practical
   guidance, optional free remedies and why it appears. Traditional, rule-based, for reflection only:
   not a prediction, not medical, legal or financial advice. Runs fully offline. */
"use strict";
STR.en.tab_health="Purushartha";STR.kn.tab_health="ಪುರುಷಾರ್ಥ";

var PU={sel:"",pillar:"dharma",sub:{dharma:"edu",artha:"career",kama:"rel",moksha:"incl"}};
var PU_ASP={Ma:[4,7,8],Ju:[5,7,9],Sa:[3,7,10],Su:[7],Mo:[7],Me:[7],Ve:[7]};   /* houses counted from the planet */
var PU_KEND=[1,4,5,7,9,10],PU_DUS=[6,8,12],PU_UPA=[3,6,10,11],PU_BEN={Ju:1,Ve:1,Me:1,Mo:1};
var PU_TONE_L={good:["Favourable","ಅನುಕೂಲ"],mixed:["Mixed","ಮಿಶ್ರ"],care:["Needs patience","ತಾಳ್ಮೆ ಬೇಕು"]};
var PU_TONE_C={good:"good",mixed:"warn",care:"bad"};
function pu(a){return K(a[0],a[1])}
function puOrd(n){return K(hfOe(n),n+"ನೇ")}
function puDigTxt(d){return d==="exa"?K("exalted","ಉಚ್ಚ"):(d==="own"?K("in its own sign","ಸ್ವಕ್ಷೇತ್ರದಲ್ಲಿ"):(d==="deb"?K("debilitated","ನೀಚ"):""))}
function puList(a){return a.length?'<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>':""}
function puNames(a){return a.length?a.map(function(k){return gn(k)}).join(", "):K("none","ಇಲ್ಲ")}
function puJupOn(h){return [h,(h+7)%12||12,(h+5)%12||12,(h+3)%12||12]}   /* houses from which Jupiter influences house h: h, h-4, h-6, h-8 */

/* ---------- chart state (cached on the chart object) ---------- */
function puState(c){
  if(c._pu)return c._pu;
  var S={c:c,as:signOf(c.asc),p:{},hs:{},now:Date.now()/86400000+2440587.5,tr:null};
  HF_KEYS.forEach(function(k){
    var s=signOf(c.g[k].lon);
    S.p[k]={s:s,h:prHouse(c,k),dig:hfDig(k,s),comb:hfCombust(c,k),retro:(k!=="Ra"&&k!=="Ke"&&k!=="Su"&&k!=="Mo")&&!!c.g[k].retro};
  });
  for(var h=1;h<=12;h++){
    var sg=(S.as+h-1)%12,lord=SIGN_LORD[sg],asp=[];
    HF_KEYS.forEach(function(k){
      if(!PU_ASP[k]||S.p[k].h===h)return;
      var d=((h-S.p[k].h+12)%12)+1;
      if(PU_ASP[k].indexOf(d)>-1)asp.push(k);
    });
    S.hs[h]={sign:sg,lord:lord,lh:S.p[lord].h,ls:S.p[lord].s,occ:hfOccupants(c,h),asp:asp};
  }
  c._pu=S;return S;
}
function puTone(S,k){
  var p=S.p[k],sc=0;
  sc+=p.dig==="exa"?2:(p.dig==="own"?1:(p.dig==="deb"?-2:0));
  if(p.comb)sc-=1;
  if(PU_KEND.indexOf(p.h)>-1)sc+=1;
  if(PU_DUS.indexOf(p.h)>-1)sc-=1;
  if(PU_BEN[k])sc+=1;else if(PU_UPA.indexOf(p.h)>-1)sc+=1;
  return sc>=2?"good":(sc<=-1?"care":"mixed");
}
function puToneSum(a,b){
  var v={good:1,mixed:0,care:-1},s=v[a]+v[b];
  return s>=1?"good":(s<=-1?"care":"mixed");
}

/* ---------- house and planet lines: [fact, positives, challenges, weak planets] ---------- */
function puHouse(S,h,role,theme,out){
  var H=S.hs[h],L=H.lord,P=S.p[L],dg=puDigTxt(P.dig),nat=function(q){return pu(PU_NAT[q])};
  out.facts.push(K(puOrd(h)+" house ("+pu(role)+"): "+rn(H.sign)+"; lord "+gn(L)+" in the "+puOrd(P.h)+" house ("+rn(P.s)+")"+(dg?", "+dg:"")+(P.retro?", retrograde":"")+(P.comb?", close to the Sun":"")+"; planets here: "+puNames(H.occ)+"; aspected by: "+puNames(H.asp),
    puOrd(h)+" ಭಾವ ("+pu(role)+"): "+rn(H.sign)+"; ಅಧಿಪತಿ "+gn(L)+" "+puOrd(P.h)+" ಭಾವದಲ್ಲಿ ("+rn(P.s)+")"+(dg?", "+dg:"")+(P.retro?", ವಕ್ರ":"")+(P.comb?", ಸೂರ್ಯನ ಸಮೀಪ":"")+"; ಇಲ್ಲಿರುವ ಗ್ರಹಗಳು: "+puNames(H.occ)+"; ದೃಷ್ಟಿ: "+puNames(H.asp)));
  var th=pu(theme),nm=gn(L);
  if(P.dig==="exa"||P.dig==="own")out.pos.push(K("The lord of the "+puOrd(h)+" house, "+nm+", is "+dg+", which supports this area ("+th+").","ಭಾವಾಧಿಪತಿ "+nm+" ("+puOrd(h)+") "+dg+" ಇದ್ದಾನೆ; ಇದು ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ ("+th+")."));
  if(PU_KEND.indexOf(P.h)>-1)out.pos.push(K(nm+", lord of the "+puOrd(h)+", sits in the "+puOrd(P.h)+" house, a supportive position.",nm+" ("+puOrd(h)+" ಅಧಿಪತಿ) "+puOrd(P.h)+" ಭಾವದಲ್ಲಿ ಇದ್ದು, ಇದು ಬೆಂಬಲದ ಸ್ಥಾನ."));
  else if([2,3,11].indexOf(P.h)>-1)out.pos.push(K(nm+", lord of the "+puOrd(h)+", is in the "+puOrd(P.h)+" house, a house of effort and gain; results tend to come through steady work.",nm+" ("+puOrd(h)+" ಅಧಿಪತಿ) "+puOrd(P.h)+" ಭಾವದಲ್ಲಿ, ಇದು ಪ್ರಯತ್ನ ಮತ್ತು ಲಾಭದ ಭಾವ; ಸ್ಥಿರ ಶ್ರಮದಿಂದ ಫಲ ಬರುತ್ತದೆ."));
  if(PU_DUS.indexOf(P.h)>-1){
    if(h===6)out.pos.push(K(nm+", lord of the 6th, is in a house of struggle; traditionally this helps in overcoming competition.",nm+" (6ನೇ ಅಧಿಪತಿ) ಹೋರಾಟದ ಭಾವದಲ್ಲಿ; ಸಂಪ್ರದಾಯದಲ್ಲಿ ಇದು ಸ್ಪರ್ಧೆಯನ್ನು ಮೀರಲು ಸಹಾಯಕ."));
    else if(PU_DUS.indexOf(h)<0){out.chal.push(K(nm+", lord of the "+puOrd(h)+", is in the "+puOrd(P.h)+" house, a house of effort, hidden matters or expense, so results here may need extra effort and time.",nm+" ("+puOrd(h)+" ಅಧಿಪತಿ) "+puOrd(P.h)+" ಭಾವದಲ್ಲಿ; ಇದು ಶ್ರಮ, ಗುಪ್ತ ವಿಷಯ ಅಥವಾ ಖರ್ಚಿನ ಭಾವ; ಇಲ್ಲಿ ಫಲಕ್ಕೆ ಹೆಚ್ಚಿನ ಶ್ರಮ ಮತ್ತು ಸಮಯ ಬೇಕಾಗಬಹುದು."));out.weak(L,K("it is in the "+puOrd(P.h)+" house","ಅದು "+puOrd(P.h)+" ಭಾವದಲ್ಲಿದೆ"))}
  }
  if(P.dig==="deb"){out.chal.push(K(nm+", lord of the "+puOrd(h)+", is debilitated, so this area gains from preparation and patience.",nm+" ("+puOrd(h)+" ಅಧಿಪತಿ) ನೀಚನಾಗಿದ್ದಾನೆ; ಆದ್ದರಿಂದ ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಸಿದ್ಧತೆ ಮತ್ತು ತಾಳ್ಮೆ ಸಹಾಯಕ."));out.weak(L,K("it is debilitated","ಅದು ನೀಚ"))}
  if(P.comb){out.chal.push(K(nm+" is close to the Sun, so its matters need extra conscious effort.",nm+" ಸೂರ್ಯನ ಸಮೀಪದಲ್ಲಿದ್ದಾನೆ; ಅದರ ವಿಷಯಗಳಿಗೆ ಹೆಚ್ಚಿನ ಜಾಗರೂಕ ಪ್ರಯತ್ನ ಬೇಕು."));out.weak(L,K("it is close to the Sun","ಅದು ಸೂರ್ಯನ ಸಮೀಪದಲ್ಲಿದೆ"))}
  if(P.retro)out.chal.push(K(nm+" is retrograde: progress may involve revisiting plans before they settle.",nm+" ವಕ್ರ: ಯೋಜನೆಗಳು ಸ್ಥಿರವಾಗುವ ಮೊದಲು ಮರುಪರಿಶೀಲನೆ ಬೇಕಾಗಬಹುದು."));
  H.occ.forEach(function(q){
    if(PU_BEN[q])out.pos.push(K(gn(q)+" in the "+puOrd(h)+" house adds "+nat(q)+".",puOrd(h)+" ಭಾವದಲ್ಲಿ "+gn(q)+" ಇದ್ದು "+nat(q)+" ನೀಡುತ್ತಾನೆ."));
    else if(PU_UPA.indexOf(h)>-1)out.pos.push(K(gn(q)+" in the "+puOrd(h)+", a house that rewards effort, is traditionally helpful ("+nat(q)+").",gn(q)+" "+puOrd(h)+" ಭಾವದಲ್ಲಿ, ಪ್ರಯತ್ನಕ್ಕೆ ಫಲ ನೀಡುವ ಭಾವ; ಸಂಪ್ರದಾಯದಲ್ಲಿ ಸಹಾಯಕ ("+nat(q)+")."));
    else{out.chal.push(K(gn(q)+" in the "+puOrd(h)+" house brings "+nat(q)+"; handle with patience.",puOrd(h)+" ಭಾವದಲ್ಲಿ "+gn(q)+" ಇದ್ದು "+nat(q)+" ತರುತ್ತಾನೆ; ತಾಳ್ಮೆಯಿಂದ ನಿರ್ವಹಿಸಿ."));out.weak(q,K("it sits in the "+puOrd(h)+" house","ಅದು "+puOrd(h)+" ಭಾವದಲ್ಲಿದೆ"))}
  });
  H.asp.forEach(function(q){
    if(q==="Ju")out.pos.push(K("Jupiter's aspect on the "+puOrd(h)+" house is traditionally supportive.","ಗುರುವಿನ ದೃಷ್ಟಿ "+puOrd(h)+" ಭಾವದ ಮೇಲಿದೆ; ಸಂಪ್ರದಾಯದಲ್ಲಿ ಇದು ಬೆಂಬಲ."));
    else if(q==="Sa"||q==="Ma")out.chal.push(K(gn(q)+" aspects the "+puOrd(h)+" house, which can test patience ("+nat(q)+").",gn(q)+" "+puOrd(h)+" ಭಾವವನ್ನು ನೋಡುತ್ತಾನೆ; ಇದು ತಾಳ್ಮೆ ಪರೀಕ್ಷಿಸಬಹುದು ("+nat(q)+")."));
  });
}
function puPlanet(S,k,role,theme,out){
  var P=S.p[k],dg=puDigTxt(P.dig),th=pu(theme),nm=gn(k),r=pu(role);
  out.facts.push(K(nm+" ("+r+"): "+rn(P.s)+", "+puOrd(P.h)+" house"+(dg?", "+dg:"")+(P.retro?", retrograde":"")+(P.comb?", close to the Sun":""),
    nm+" ("+r+"): "+rn(P.s)+", "+puOrd(P.h)+" ಭಾವ"+(dg?", "+dg:"")+(P.retro?", ವಕ್ರ":"")+(P.comb?", ಸೂರ್ಯನ ಸಮೀಪ":"")));
  if(P.dig==="exa"||P.dig==="own")out.pos.push(K(nm+", the planet of "+r+", is "+dg+", which supports this area ("+th+").",r+"ದ ಗ್ರಹ "+nm+" "+dg+" ಇದ್ದಾನೆ; ಇದು ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ ("+th+")."));
  if(PU_KEND.indexOf(P.h)>-1&&P.dig!=="deb")out.pos.push(K(nm+" is in the "+puOrd(P.h)+" house, a supportive position for "+r+".",nm+" "+puOrd(P.h)+" ಭಾವದಲ್ಲಿದ್ದು, "+r+"ಕ್ಕೆ ಬೆಂಬಲದ ಸ್ಥಾನ."));
  if(P.dig==="deb"){out.chal.push(K(nm+" is debilitated, so "+r+" gains from preparation and patience.",nm+" ನೀಚನಾಗಿದ್ದಾನೆ; ಆದ್ದರಿಂದ "+r+"ಕ್ಕೆ ಸಿದ್ಧತೆ ಮತ್ತು ತಾಳ್ಮೆ ಸಹಾಯಕ."));out.weak(k,K("it is debilitated","ಅದು ನೀಚ"))}
  if(P.comb){out.chal.push(K(nm+" is close to the Sun, so "+r+" needs extra conscious effort.",nm+" ಸೂರ್ಯನ ಸಮೀಪದಲ್ಲಿದ್ದಾನೆ; "+r+"ಕ್ಕೆ ಹೆಚ್ಚಿನ ಜಾಗರೂಕ ಪ್ರಯತ್ನ ಬೇಕು."));out.weak(k,K("it is close to the Sun","ಅದು ಸೂರ್ಯನ ಸಮೀಪದಲ್ಲಿದೆ"))}
  if(PU_DUS.indexOf(P.h)>-1&&PU_BEN[k]&&P.dig!=="exa"&&P.dig!=="own"){out.chal.push(K(nm+" is in the "+puOrd(P.h)+" house, so "+r+" may need more deliberate effort.",nm+" "+puOrd(P.h)+" ಭಾವದಲ್ಲಿದ್ದು, "+r+"ಕ್ಕೆ ಹೆಚ್ಚಿನ ಉದ್ದೇಶಪೂರ್ವಕ ಪ್ರಯತ್ನ ಬೇಕಾಗಬಹುದು."));out.weak(k,K("it is in the "+puOrd(P.h)+" house","ಅದು "+puOrd(P.h)+" ಭಾವದಲ್ಲಿದೆ"))}
  if(P.retro)out.chal.push(K(nm+" is retrograde: "+r+" may move in loops of revisiting before it settles.",nm+" ವಕ್ರ: "+r+" ಸ್ಥಿರವಾಗುವ ಮೊದಲು ಮರುಪರಿಶೀಲನೆಯ ಹಂತಗಳ ಮೂಲಕ ಸಾಗಬಹುದು."));
}

/* ---------- periods ---------- */
function puPlanetSet(S,houses,planets){
  var set={};
  function add(k,en,kn){(set[k]=set[k]||[]).push([en,kn])}
  houses.forEach(function(h){
    add(S.hs[h].lord,"lord of the "+hfOe(h)+" house",puOrd(h)+" ಭಾವಾಧಿಪತಿ");
    S.hs[h].occ.forEach(function(q){add(q,"sits in the "+hfOe(h)+" house",puOrd(h)+" ಭಾವದಲ್ಲಿದೆ")});
  });
  planets.forEach(function(k){add(k,"natural significator","ಸಹಜ ಕಾರಕ")});
  return set;
}
function puWhy(set,k){return (set[k]||[]).map(function(a){return K(a[0],a[1])}).filter(function(x,i,a){return a.indexOf(x)===i}).join(", ")}
function puPeriods(c,S,set,years,max){
  var rows=[],end=S.now+years*365.25,i;
  for(i=0;i<c.dasha.length&&rows.length<max;i++){
    var m=c.dasha[i];if(m.end<S.now||m.start>end)continue;
    var md=HF_DASHA_KEYS[m.idx];
    antarList(m).forEach(function(a){
      if(a.end<S.now||a.start>end||rows.length>=max)return;
      var ad=HF_DASHA_KEYS[a.idx],rel=(set[md]?1:0)+(set[ad]?1:0);
      if(!set[ad]||!rel)return;
      rows.push({md:md,ad:ad,s:Math.max(a.start,S.now),e:a.end,rel:rel,tone:puToneSum(puTone(S,md),puTone(S,ad))});
    });
  }
  return rows;
}
/* long period lists: show the first rows, keep the rest behind a "show more" fold (screen only; print shows the first rows) */
function puCap(items,n){
  if(items.length<=n)return '<div class="hfGrid">'+items.join("")+'</div>';
  return '<div class="hfGrid">'+items.slice(0,n).join("")+'</div><details class="puMore noprint"><summary>'+K("Show "+(items.length-n)+" more periods","ಇನ್ನೂ "+(items.length-n)+" ಅವಧಿಗಳನ್ನು ತೋರಿಸಿ")+'</summary><div class="hfGrid">'+items.slice(n).join("")+'</div></details>';
}
function puPeriodRows(c,rows,set){
  var tz=c.inp.tz||0;
  if(!rows.length)return '<p class="muted">'+K("No sub-period of the key planets of this area falls in the next 15 years. See the pillar Timeline for the wider picture.","ಈ ಕ್ಷೇತ್ರದ ಪ್ರಮುಖ ಗ್ರಹಗಳ ಉಪ-ಅವಧಿ ಮುಂದಿನ 15 ವರ್ಷಗಳಲ್ಲಿ ಇಲ್ಲ. ವಿಶಾಲ ಚಿತ್ರಕ್ಕೆ ಸ್ತಂಭದ ಕಾಲರೇಖೆ ನೋಡಿ.")+'</p>';
  return puCap(rows.map(function(r){
    return hfBox(PU_TONE_C[r.tone],gn(r.md)+' – '+gn(r.ad)+' <span class="puTag">'+pu(PU_TONE_L[r.tone])+'</span>',
      '<p class="muted">'+fdate(r.s,tz)+' → '+fdate(r.e,tz)+'</p><p>'+(r.rel===2?K("Both the main period and the sub-period lords are linked to this area. ","ಮುಖ್ಯ ಮತ್ತು ಉಪ ಅವಧಿಯ ಅಧಿಪತಿಗಳು ಇಬ್ಬರೂ ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ್ದಾರೆ. "):"")+gn(r.ad)+": "+puWhy(set,r.ad)+'.</p>');
  }),6);
}
function puTransits(c,S){
  if(S.tr)return S.tr;
  try{S.tr=prTransits(c,S.now,S.now+10*365.25)}catch(e){S.tr={Ju:[],Sa:[],Ra:[]}}
  return S.tr;
}
function puTransitHtml(c,S,houses){
  var tr=puTransits(c,S),tz=c.inp.tz||0,as=S.as,infl={},rows=[];
  houses.forEach(function(h){puJupOn(h).forEach(function(x){(infl[x]=infl[x]||[]).push(h)})});
  (tr.Ju||[]).forEach(function(g){
    var hh=((g.s-as+12)%12)+1;
    if(infl[hh])rows.push({cls:"good",t:K("Jupiter in "+rn(g.s)+" ("+puOrd(hh)+" house)","ಗುರು "+rn(g.s)+"ನಲ್ಲಿ ("+puOrd(hh)+" ಭಾವ)"),
      d:K("supports the "+infl[hh].map(function(x){return hfOe(x)}).join(", ")+" house by position or aspect; a time of openings and guidance.",infl[hh].map(function(x){return puOrd(x)}).join(", ")+" ಭಾವಕ್ಕೆ ಸ್ಥಾನ ಅಥವಾ ದೃಷ್ಟಿಯಿಂದ ಬೆಂಬಲ; ಅವಕಾಶ ಮತ್ತು ಮಾರ್ಗದರ್ಶನದ ಸಮಯ."),s:g.from,e:g.to});
  });
  (tr.Sa||[]).forEach(function(g){
    var hh=((g.s-as+12)%12)+1;
    if(houses.indexOf(hh)>-1)rows.push({cls:"warn",t:K("Saturn in "+rn(g.s)+" ("+puOrd(hh)+" house)","ಶನಿ "+rn(g.s)+"ನಲ್ಲಿ ("+puOrd(hh)+" ಭಾವ)"),
      d:K("a period of steady, patient work on this house; results come slowly but last.","ಈ ಭಾವದಲ್ಲಿ ಸ್ಥಿರ, ತಾಳ್ಮೆಯ ಕೆಲಸದ ಅವಧಿ; ಫಲ ನಿಧಾನ, ಆದರೆ ಶಾಶ್ವತ."),s:g.from,e:g.to});
  });
  rows.sort(function(a,b){return a.s-b.s});
  if(!rows.length)return '<p class="muted">'+K("Jupiter and Saturn do not make a notable pass over these houses in the next 10 years.","ಮುಂದಿನ 10 ವರ್ಷಗಳಲ್ಲಿ ಗುರು ಮತ್ತು ಶನಿ ಈ ಭಾವಗಳ ಮೇಲೆ ಗಮನಾರ್ಹ ಸಂಚಾರ ಮಾಡುವುದಿಲ್ಲ.")+'</p>';
  return puCap(rows.map(function(r){return hfBox(r.cls,r.t,'<p class="muted">'+fdate(r.s,tz)+' → '+fdate(Math.min(r.e,S.now+10*365.25),tz)+'</p><p>'+r.d+'</p>')}),6);
}

/* ---------- extra, topic-specific rules ---------- */
var PU_X={
 abroad:function(S,out){
  var L9=S.hs[9].lord,L12=S.hs[12].lord,conn=(L9===L12)||S.p[L9].h===12||S.p[L12].h===9||S.p[L9].h===S.p[L12].h;
  out.facts.push(K("Lords of the 9th and 12th: "+gn(L9)+" and "+gn(L12)+(conn?" (connected)":" (not directly connected)"),"9ನೇ ಮತ್ತು 12ನೇ ಅಧಿಪತಿಗಳು: "+gn(L9)+" ಮತ್ತು "+gn(L12)+(conn?" (ಸಂಬಂಧಿತ)":" (ನೇರ ಸಂಬಂಧವಿಲ್ಲ)")));
  if(conn)out.pos.push(K("The lords of the 9th and 12th houses are connected, a traditional sign of study or work away from home.","9ನೇ ಮತ್ತು 12ನೇ ಅಧಿಪತಿಗಳು ಸಂಬಂಧಿತರು; ಮನೆಯಿಂದ ದೂರ ಅಧ್ಯಯನ ಅಥವಾ ಕೆಲಸದ ಸಂಪ್ರದಾಯ ಸೂಚನೆ."));
  ["Ra","Sa"].forEach(function(q){if(S.p[q].h===9||S.p[q].h===12)out.pos.push(K(gn(q)+" is in the "+puOrd(S.p[q].h)+" house, traditionally linked with foreign settings and long distances.",gn(q)+" "+puOrd(S.p[q].h)+" ಭಾವದಲ್ಲಿದ್ದು, ಸಂಪ್ರದಾಯದಲ್ಲಿ ವಿದೇಶ ಮತ್ತು ದೂರದೊಂದಿಗೆ ಸಂಬಂಧಿತ."))});
  if(S.p[S.hs[4].lord].h===4||S.p.Mo.h===4)out.chal.push(K("The 4th house of home is strong, which can make leaving home feel harder; it is a personal choice.","ಮನೆಯ 4ನೇ ಭಾವ ಬಲವಾಗಿದೆ; ಮನೆ ಬಿಡುವುದು ಕಷ್ಟವೆನಿಸಬಹುದು. ಇದು ವೈಯಕ್ತಿಕ ಆಯ್ಕೆ."));
  if(!conn&&S.p.Ra.h!==9&&S.p.Ra.h!==12&&S.p.Sa.h!==9&&S.p.Sa.h!==12)out.notes.push(K("No strong 9th–12th link is found, so study or work abroad is not specially marked in this chart. It remains open by choice and effort.","9ನೇ–12ನೇ ಭಾವಗಳ ಬಲವಾದ ಸಂಬಂಧ ಕಂಡುಬಂದಿಲ್ಲ; ಆದ್ದರಿಂದ ವಿದೇಶ ಅಧ್ಯಯನ ಅಥವಾ ಕೆಲಸ ಈ ಜಾತಕದಲ್ಲಿ ವಿಶೇಷವಾಗಿ ಗುರುತಿಸಿಲ್ಲ. ಆಯ್ಕೆ ಮತ್ತು ಪ್ರಯತ್ನದಿಂದ ಅದು ಸಾಧ್ಯವೇ."));
 },
 career:function(S,out){
  var jm=jaiminiInfo(S.c),amk=jm.list[1].k;
  puPlanet(S,amk,["career, as the Amātyakāraka","ವೃತ್ತಿ (ಅಮಾತ್ಯಕಾರಕ)"],["career growth","ವೃತ್ತಿ ಬೆಳವಣಿಗೆ"],out);
 },
 govt:function(S,out){
  var su=S.p.Su;
  if(su.dig==="exa"||su.dig==="own"||[1,9,10,11].indexOf(su.h)>-1)out.pos.push(K("The Sun, signifier of state authority, is in the "+puOrd(su.h)+" house"+(su.dig&&su.dig!=="deb"?" ("+puDigTxt(su.dig)+")":"")+", which suits institutional work.","ಸರ್ಕಾರಿ ಅಧಿಕಾರದ ಕಾರಕ ಸೂರ್ಯ "+puOrd(su.h)+" ಭಾವದಲ್ಲಿದ್ದು"+(su.dig&&su.dig!=="deb"?" ("+puDigTxt(su.dig)+")":"")+", ಸಂಸ್ಥೆಯ ಕೆಲಸಕ್ಕೆ ಹೊಂದುತ್ತದೆ."));
  else out.notes.push(K("The Sun is not specially placed for institutional authority; government work is still open through exams and eligibility.","ಸೂರ್ಯ ಸಂಸ್ಥೆಯ ಅಧಿಕಾರಕ್ಕೆ ವಿಶೇಷವಾಗಿ ಸ್ಥಿತನಲ್ಲ; ಪರೀಕ್ಷೆ ಮತ್ತು ಅರ್ಹತೆಯ ಮೂಲಕ ಸರ್ಕಾರಿ ಕೆಲಸ ಈಗಲೂ ಸಾಧ್ಯ."));
  if(S.p.Sa.h===10||S.p.Sa.h===6)out.pos.push(K("Saturn in the "+puOrd(S.p.Sa.h)+" house favours rule-based, long-term service.","ಶನಿ "+puOrd(S.p.Sa.h)+" ಭಾವದಲ್ಲಿ; ನಿಯಮಾಧಾರಿತ, ದೀರ್ಘಕಾಲದ ಸೇವೆಗೆ ಅನುಕೂಲ."));
  if(su.dig==="deb"||su.comb)out.chal.push(K("The Sun is weak by sign, so recognition may need more visible effort.","ಸೂರ್ಯ ರಾಶಿಯಲ್ಲಿ ದುರ್ಬಲ; ಮಾನ್ಯತೆಗೆ ಹೆಚ್ಚಿನ ಕಾಣುವ ಪ್ರಯತ್ನ ಬೇಕಾಗಬಹುದು."));
 },
 jobs:function(S,out){
  var v={good:1,mixed:0,care:-1};
  var sv=v[puTone(S,S.hs[6].lord)]+v[puTone(S,S.hs[10].lord)]+v[puTone(S,"Sa")],
      bz=v[puTone(S,S.hs[7].lord)]+v[puTone(S,S.hs[3].lord)]+v[puTone(S,"Me")];
  out.facts.push(K("Service factors (6th lord, 10th lord, Saturn) and independent-work factors (7th lord, 3rd lord, Mercury) were compared.","ಸೇವಾ ಅಂಶಗಳು (6ನೇ ಅಧಿಪತಿ, 10ನೇ ಅಧಿಪತಿ, ಶನಿ) ಮತ್ತು ಸ್ವತಂತ್ರ ಕೆಲಸದ ಅಂಶಗಳು (7ನೇ ಅಧಿಪತಿ, 3ನೇ ಅಧಿಪತಿ, ಬುಧ) ಹೋಲಿಸಲಾಗಿದೆ."));
  out.notes.push(sv>bz?K("The chart leans slightly towards salaried or institutional work; independent work remains open.","ಜಾತಕ ವೇತನದ ಅಥವಾ ಸಂಸ್ಥೆಯ ಕೆಲಸದ ಕಡೆಗೆ ಸ್ವಲ್ಪ ಒಲಿದಿದೆ; ಸ್ವತಂತ್ರ ಕೆಲಸವೂ ಮುಕ್ತ."):(bz>sv?K("The chart leans slightly towards independent work or partnerships; salaried work remains open.","ಜಾತಕ ಸ್ವತಂತ್ರ ಕೆಲಸ ಅಥವಾ ಪಾಲುದಾರಿಕೆಯ ಕಡೆಗೆ ಸ್ವಲ್ಪ ಒಲಿದಿದೆ; ವೇತನದ ಕೆಲಸವೂ ಮುಕ್ತ."):K("Service and independent-work factors are balanced; choose by interest and circumstances.","ಸೇವೆ ಮತ್ತು ಸ್ವತಂತ್ರ ಕೆಲಸದ ಅಂಶಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ; ಆಸಕ್ತಿ ಮತ್ತು ಪರಿಸ್ಥಿತಿ ನೋಡಿ ಆರಿಸಿ.")));
 },
 marriage:function(S,out){
  var jm=jaiminiInfo(S.c),dk=jm.list[6].k;
  puPlanet(S,dk,["spouse, as the Dārakāraka","ಸಂಗಾತಿ (ದಾರಕಾರಕ)"],["marriage and commitment","ವಿವಾಹ ಮತ್ತು ಬದ್ಧತೆ"],out);
  out.factsExtra=K("Upapada Lagna (marriage point): "+rn(jm.ul),"ಉಪಪದ ಲಗ್ನ (ವಿವಾಹ ಬಿಂದು): "+rn(jm.ul));
 },
 spouse:function(S,out){
  var jm=jaiminiInfo(S.c),dk=jm.list[6].k,sg=S.hs[7].sign,el=["fire","earth","air","water"][sg%4];
  out.facts.push(K("Upapada Lagna: "+rn(jm.ul)+"; Dārakāraka: "+gn(dk)+" in "+rn(S.p[dk].s),"ಉಪಪದ ಲಗ್ನ: "+rn(jm.ul)+"; ದಾರಕಾರಕ: "+gn(dk)+" "+rn(S.p[dk].s)+"ನಲ್ಲಿ"));
  out.pos.push(K("The 7th sign ("+rn(sg)+") is of the "+PU_ELEM[sg%4][0]+" element: a partner who is "+PU_ELEM_TXT[el][0]+".","7ನೇ ರಾಶಿ ("+rn(sg)+") "+PU_ELEM[sg%4][1]+" ತತ್ತ್ವದ್ದು: "+PU_ELEM_TXT[el][1]+" ಸಂಗಾತಿ."));
  var l7=S.hs[7].lord;
  out.pos.push(K("The 7th lord "+gn(l7)+" adds the quality of "+pu(PU_NAT[l7])+" to the partnership.","7ನೇ ಅಧಿಪತಿ "+gn(l7)+" ಸಂಗಾತಿ ಸಂಬಂಧಕ್ಕೆ "+pu(PU_NAT[l7])+" ಎಂಬ ಗುಣ ಸೇರಿಸುತ್ತಾನೆ."));
 },
 children:function(S,out){
  var jm=jaiminiInfo(S.c),pk=jm.list[4].k;
  puPlanet(S,pk,["children, as the Putrakāraka","ಮಕ್ಕಳು (ಪುತ್ರಕಾರಕ)"],["family growth","ಕುಟುಂಬ ಬೆಳವಣಿಗೆ"],out);
 },
 incl:function(S,out){
  var jm=jaiminiInfo(S.c),ak=jm.list[0].k,ks=vargaSign(S.c.g[ak].lon,9);
  out.facts.push(K("Ātmakāraka (planet of the soul): "+gn(ak)+"; Karakāṁśa (its Navāṁśa sign): "+rn(ks),"ಆತ್ಮಕಾರಕ (ಆತ್ಮದ ಗ್ರಹ): "+gn(ak)+"; ಕಾರಕಾಂಶ (ಅದರ ನವಾಂಶ ರಾಶಿ): "+rn(ks)));
  out.pos.push(K("Your Ātmakāraka is "+gn(ak)+", which points to a path of "+pu(PU_NAT[ak])+".","ನಿಮ್ಮ ಆತ್ಮಕಾರಕ "+gn(ak)+"; ಇದು "+pu(PU_NAT[ak])+" ಎಂಬ ದಾರಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ."));
  out.weakKaraka=ak;
 },
 mantra:function(S,out){
  var jm=jaiminiInfo(S.c),ak=jm.list[0].k,ks=vargaSign(S.c.g[ak].lon,9),tw=(ks+11)%12,here=HF_KEYS.filter(function(k){return vargaSign(S.c.g[k].lon,9)===tw}),
      pl=here.length?here[0]:SIGN_LORD[tw];
  out.facts.push(K("Karakāṁśa "+rn(ks)+"; the 12th from it is "+rn(tw)+(here.length?", holding "+puNames(here):", whose lord is "+gn(SIGN_LORD[tw])),"ಕಾರಕಾಂಶ "+rn(ks)+"; ಅದರಿಂದ 12ನೇ "+rn(tw)+(here.length?", ಇಲ್ಲಿ "+puNames(here):", ಇದರ ಅಧಿಪತಿ "+gn(SIGN_LORD[tw]))));
  out.pos.push(K("One traditional method (Jaimini, 12th from Karakāṁśa) points to "+gn(pl)+", whose deities in common tradition include "+pu(PU_DEITY[pl])+". Traditions differ; choose the form you feel connected to. A simple mantra for "+gn(pl)+": "+pu(PU_MANTRA[pl])+".","ಒಂದು ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನ (ಜೈಮಿನಿ, ಕಾರಕಾಂಶದಿಂದ 12ನೇ) "+gn(pl)+" ಕಡೆಗೆ ಸೂಚಿಸುತ್ತದೆ; ಸಾಮಾನ್ಯ ಸಂಪ್ರದಾಯದಲ್ಲಿ ಅದರ ದೇವತೆ "+pu(PU_DEITY[pl])+". ಸಂಪ್ರದಾಯಗಳು ಭಿನ್ನ; ನಿಮಗೆ ಹತ್ತಿರವೆನಿಸುವ ರೂಪವನ್ನು ಆರಿಸಿ. "+gn(pl)+"ಗೆ ಸರಳ ಮಂತ್ರ: "+pu(PU_MANTRA[pl])+"."));
 }
};

/* ---------- a reading card ---------- */
function puCard(c,S,id){
  var sp=PU_SPECS[id],out={facts:[],pos:[],chal:[],notes:[],weakMap:{},weak:function(p,why){if(!out.weakMap[p])out.weakMap[p]=why}},houses=[],planets=[];
  sp.h.forEach(function(x){houses.push(x[0]);puHouse(S,x[0],x[1],sp.th,out)});
  sp.pl.forEach(function(x){planets.push(x[0]);puPlanet(S,x[0],x[1],sp.th,out)});
  if(sp.x&&PU_X[sp.x])PU_X[sp.x](S,out);
  if(id==="marrtime"){var jm=jaiminiInfo(c);planets=planets.concat([jm.list[6].k])}
  var set=puPlanetSet(S,houses,planets);
  if(id==="marrtime"){var l7=S.hs[7].lord;if(!set[l7])set[l7]=[["lord of the 7th house","7ನೇ ಭಾವಾಧಿಪತಿ"]]}
  var running=hfDashaNow(c),runTxt="";
  if(running){
    var rel=(set[running.md]?1:0)+(set[running.ad]?1:0);
    runTxt='<p>'+K("Running now: ","ಈಗ ನಡೆಯುತ್ತಿರುವುದು: ")+'<b>'+gn(running.md)+' – '+gn(running.ad||running.md)+'</b>. '+
      (rel===2?K("Both lords are linked to this area, so it is an active time for it.","ಇಬ್ಬರು ಅಧಿಪತಿಗಳೂ ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ್ದಾರೆ; ಆದ್ದರಿಂದ ಇದು ಸಕ್ರಿಯ ಸಮಯ."):
       (rel===1?K("One of the two lords is linked to this area.","ಇಬ್ಬರಲ್ಲಿ ಒಬ್ಬ ಅಧಿಪತಿ ಈ ಕ್ಷೇತ್ರಕ್ಕೆ ಸಂಬಂಧಿಸಿದ್ದಾನೆ."):K("Neither lord is a key planet of this area right now, so it runs in the background.","ಈಗ ಇಬ್ಬರೂ ಅಧಿಪತಿಗಳು ಈ ಕ್ಷೇತ್ರದ ಪ್ರಮುಖ ಗ್ರಹಗಳಲ್ಲ; ಆದ್ದರಿಂದ ಅದು ಹಿನ್ನೆಲೆಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ.")))+'</p>';
  }
  var rows=puPeriods(c,S,set,15,6);
  var tHouses=houses.slice(0,4);
  var pk=PU_PACK[sp.pk]||{g:[],p:[]};
  /* remedies for the planets that raised a challenge; otherwise the main significator */
  var rp=Object.keys(out.weakMap).filter(function(k){return PU_REM[k]}).slice(0,3),remWhy={};
  rp.forEach(function(k){remWhy[k]=out.weakMap[k]});
  if(!rp.length){var main=sp.pl[0][0];rp=[main];remWhy[main]=K("it is the main significator of this area","ಇದು ಈ ಕ್ಷೇತ್ರದ ಮುಖ್ಯ ಕಾರಕ")}
  var h='<div class="card puCard"><h2>'+ico(PU_ICO[id]||"purushartha")+'<span>'+pu(sp.t)+'</span></h2><p class="muted">'+pu(sp.i)+'</p>';
  h+='<h3 class="sech">'+K("Chart factors used","ಬಳಸಿದ ಜಾತಕ ಅಂಶಗಳು")+'</h3>'+puList(out.facts)+(out.factsExtra?'<p class="muted">'+esc(out.factsExtra)+'</p>':'');
  h+='<h3 class="sech">'+K("Dasha and transit periods","ದಶಾ ಮತ್ತು ಸಂಚಾರ ಅವಧಿಗಳು")+'</h3>'+runTxt+puPeriodRows(c,rows,set)+
     '<h4>'+K("Jupiter and Saturn over these houses (next 10 years)","ಈ ಭಾವಗಳ ಮೇಲೆ ಗುರು ಮತ್ತು ಶನಿ (ಮುಂದಿನ 10 ವರ್ಷ)")+'</h4>'+puTransitHtml(c,S,tHouses);
  h+='<h3 class="sech">'+K("Positives","ಅನುಕೂಲಗಳು")+'</h3>'+(out.pos.length?puList(out.pos):'<p class="muted">'+K("No standout supportive factor was found; steady effort is the main route.","ವಿಶೇಷ ಅನುಕೂಲಕರ ಅಂಶ ಕಂಡುಬಂದಿಲ್ಲ; ಸ್ಥಿರ ಪ್ರಯತ್ನವೇ ಮುಖ್ಯ ದಾರಿ.")+'</p>');
  h+='<h3 class="sech">'+K("Challenges","ಸವಾಲುಗಳು")+'</h3>'+(out.chal.length?puList(out.chal):'<p class="muted">'+K("No strong strain was found in these factors.","ಈ ಅಂಶಗಳಲ್ಲಿ ಬಲವಾದ ಒತ್ತಡ ಕಂಡುಬಂದಿಲ್ಲ.")+'</p>');
  if(out.notes.length)h+=puList(out.notes);
  h+='<h3 class="sech">'+K("Precautions","ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು")+'</h3>'+puList(pk.p.map(pu));
  h+='<h3 class="sech">'+K("Practical guidance","ಪ್ರಾಯೋಗಿಕ ಮಾರ್ಗದರ್ಶನ")+'</h3>'+puList(pk.g.map(pu));
  h+='<details class="puRem"><summary>'+ico("remedy")+'<span>'+K("Optional free or low-cost remedies","ಐಚ್ಛಿಕ ಉಚಿತ ಅಥವಾ ಕಡಿಮೆ ವೆಚ್ಚದ ಪರಿಹಾರಗಳು")+'</span></summary>'+
    rp.map(function(k){return '<p><b>'+gn(k)+'</b> <span class="muted">('+K("shown because ","ತೋರಿಸಿದ ಕಾರಣ: ")+remWhy[k]+')</span><br>'+pu(PU_REM[k])+'</p>'}).join("")+
    '<p class="muted">'+pu(PU_REM_NOTE)+'</p></details>';
  h+='<p class="puWhy">'+ico("info")+'<span><b>'+K("Why this appears: ","ಇದು ಏಕೆ ಕಾಣುತ್ತದೆ: ")+'</b>'+
    K("This reading is built from the "+houses.map(hfOe).join(", ")+" houses and "+planets.map(function(k){return gn(k)}).join(", ")+" in your chart. Each point above names the exact factor that triggered it; the guidance and precautions are standard good practice for this topic. Traditional and rule-based, for reflection only.",
      "ಈ ಓದು ನಿಮ್ಮ ಜಾತಕದ "+houses.map(puOrd).join(", ")+" ಭಾವಗಳು ಮತ್ತು "+planets.map(function(k){return gn(k)}).join(", ")+" ಇವುಗಳಿಂದ ರಚಿತ. ಮೇಲಿನ ಪ್ರತಿ ಅಂಶವೂ ಅದನ್ನು ಉಂಟುಮಾಡಿದ ನಿಖರ ಕಾರಣವನ್ನು ಹೇಳುತ್ತದೆ; ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು ಈ ವಿಷಯಕ್ಕೆ ಸಾಮಾನ್ಯ ಉತ್ತಮ ಅಭ್ಯಾಸ. ಸಾಂಪ್ರದಾಯಿಕ ಮತ್ತು ನಿಯಮಾಧಾರಿತ, ಚಿಂತನೆಗೆ ಮಾತ್ರ.")+'</span></p>';
  if(id==="marrtime")h+='<div class="btns noprint"><button type="button" class="btn ghost sm" data-gomatch="1">'+ico("match")+'<span class="lb">'+K("Open Kundali Matching","ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ ತೆರೆಯಿರಿ")+'</span></button></div><p class="muted">'+K("Matching two charts is done in the Matching tab; it is not repeated here.","ಎರಡು ಜಾತಕಗಳ ಹೊಂದಾಣಿಕೆಯನ್ನು ಹೊಂದಾಣಿಕೆ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಮಾಡಲಾಗುತ್ತದೆ; ಇಲ್ಲಿ ಪುನರಾವರ್ತಿಸಿಲ್ಲ.")+'</p>';
  if(id==="income")h+='<div class="btns noprint"><button type="button" class="btn ghost sm" data-gohf="finance">'+ico("finance")+'<span class="lb">'+K("Wealth yogas: Health & Finance → Finance","ಸಂಪತ್ತಿನ ಯೋಗ: ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು → ಹಣಕಾಸು")+'</span></button></div>';
  return h+'</div>';
}
var PU_ICO={edu:"edu",abroad:"pilgrim",exam:"exam",skills:"calc",mentor:"mentor",duty:"dharma",career:"career",govt:"jobs",jobs:"jobs",biz:"career",foreign:"pilgrim",income:"income",assets:"family",rel:"people",social:"people",marrtime:"marriage",spouse:"people",family:"family",children:"family",incl:"compass",meditation:"sadhana",bhakti:"kama",mantra:"yogas",pilgrim:"pilgrim"};

/* ---------- pillar timeline ---------- */
function puTimeline(c,S,pid){
  var tl=PU_TL[pid],set=puPlanetSet(S,tl.houses,tl.planets),run=hfDashaNow(c),tz=c.inp.tz||0;
  var h='<div class="card puCard"><h2>'+ico("timeline")+'<span>'+K("Timeline","ಕಾಲರೇಖೆ")+' · '+pu(tl.theme)+'</span></h2>'+
   '<p class="muted">'+K("Dasha sub-periods whose lord is linked to this pillar (lord or occupant of "+tl.houses.map(hfOe).join(", ")+" houses, or a natural significator), and Jupiter and Saturn passes over those houses. These are times to look at, not predictions.","ಈ ಸ್ತಂಭಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಅಧಿಪತಿಯ ದಶಾ ಉಪ-ಅವಧಿಗಳು ("+tl.houses.map(puOrd).join(", ")+" ಭಾವಗಳ ಅಧಿಪತಿ ಅಥವಾ ಅಲ್ಲಿರುವ ಗ್ರಹ, ಅಥವಾ ಸಹಜ ಕಾರಕ) ಮತ್ತು ಆ ಭಾವಗಳ ಮೇಲೆ ಗುರು ಮತ್ತು ಶನಿಯ ಸಂಚಾರ. ಇವು ಗಮನಿಸಬೇಕಾದ ಸಮಯಗಳು, ಭವಿಷ್ಯವಾಣಿ ಅಲ್ಲ.")+'</p>';
  if(run)h+='<p>'+K("Running now: ","ಈಗ ನಡೆಯುತ್ತಿರುವುದು: ")+'<b>'+gn(run.md)+' – '+gn(run.ad||run.md)+'</b> · '+fdate(run.a?run.a.start:run.m.start,tz)+' → '+fdate(run.a?run.a.end:run.m.end,tz)+'</p>';
  h+='<h3 class="sech">'+K("Dasha sub-periods (next 15 years)","ದಶಾ ಉಪ-ಅವಧಿಗಳು (ಮುಂದಿನ 15 ವರ್ಷ)")+'</h3>'+puPeriodRows(c,puPeriods(c,S,set,15,14),set);
  h+='<h3 class="sech">'+K("Jupiter and Saturn over these houses (next 10 years)","ಈ ಭಾವಗಳ ಮೇಲೆ ಗುರು ಮತ್ತು ಶನಿ (ಮುಂದಿನ 10 ವರ್ಷ)")+'</h3>'+puTransitHtml(c,S,tl.houses);
  h+='<p class="puWhy">'+ico("info")+'<span><b>'+K("Why this appears: ","ಇದು ಏಕೆ ಕಾಣುತ್ತದೆ: ")+'</b>'+K("The table lists only sub-periods whose lord is linked to the "+tl.houses.map(hfOe).join(", ")+" houses or the natural significators of this pillar. Tones: Favourable, Mixed, Needs patience, from the dignity and house position of the two lords. Precautions: avoid big one-way commitments only because of a timing; use the periods as prompts to plan.","ಕೋಷ್ಟಕವು ಈ ಸ್ತಂಭದ "+tl.houses.map(puOrd).join(", ")+" ಭಾವಗಳು ಅಥವಾ ಸಹಜ ಕಾರಕರಿಗೆ ಸಂಬಂಧಿಸಿದ ಅಧಿಪತಿಯ ಉಪ-ಅವಧಿಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ. ಅನುಕೂಲ, ಮಿಶ್ರ, ತಾಳ್ಮೆ ಬೇಕು ಎಂಬ ಸ್ವರಗಳು ಇಬ್ಬರು ಅಧಿಪತಿಗಳ ಬಲ ಮತ್ತು ಭಾವ ಸ್ಥಾನದಿಂದ. ಮುನ್ನೆಚ್ಚರಿಕೆ: ಕೇವಲ ಸಮಯದ ಕಾರಣಕ್ಕೆ ದೊಡ್ಡ ಬದ್ಧತೆ ಮಾಡಬೇಡಿ; ಈ ಅವಧಿಗಳನ್ನು ಯೋಜನೆಗೆ ಪ್ರೇರಣೆಯಾಗಿ ಬಳಸಿ.")+'</span></p></div>';
  return h;
}

/* ---------- sub-tab / pillar bodies ---------- */
function puSubHtml(c,S,pid,sid){
  if(sid==="time")return puTimeline(c,S,pid);
  var ids=(PU_LAYOUT[pid]||{})[sid]||[];
  return ids.map(function(id){try{return puCard(c,S,id)}catch(e){return '<div class="card"><p>'+esc(K("Could not read this part of the chart.","ಜಾತಕದ ಈ ಭಾಗವನ್ನು ಓದಲಾಗಲಿಲ್ಲ."))+'</p></div>'}}).join("");
}
function puPillar(id){for(var i=0;i<PU_PILLARS.length;i++)if(PU_PILLARS[i].id===id)return PU_PILLARS[i];return PU_PILLARS[0]}
var PU_DISC=["Traditional Jyotisha, for reflection and planning only. It is not a prediction or guarantee, and not medical, legal or financial advice. For health, consult a doctor; for money, a licensed adviser.","ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಯೋತಿಷ್ಯ, ಚಿಂತನೆ ಮತ್ತು ಯೋಜನೆಗೆ ಮಾತ್ರ. ಇದು ಭವಿಷ್ಯವಾಣಿ ಅಥವಾ ಖಾತರಿ ಅಲ್ಲ, ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ಸಲಹೆಯೂ ಅಲ್ಲ. ಆರೋಗ್ಯಕ್ಕೆ ವೈದ್ಯರನ್ನು, ಹಣಕ್ಕೆ ಪರವಾನಗಿ ಪಡೆದ ಸಲಹೆಗಾರರನ್ನು ಕೇಳಿ."];

/* ---------- the tab ---------- */
function puChart(){
  var l=profiles();
  if(PU.sel!==""&&l[+PU.sel])return compute(l[+PU.sel]);
  return todayNatal()||null;
}
function renderPurushartha(){
  var box=$("#puRoot");if(!box)return;
  HF.sel=PU.sel;HF.hosted=true;
  var l=profiles(),N=todayNatal(),k0=N?pKey(N.inp):"",opts="",ai=-1;
  if(PU.sel===""){l.forEach(function(p,i){if(pKey(p)===k0)ai=i})}else ai=+PU.sel;
  if(PU.sel===""&&ai<0&&N)opts+='<option value="" selected>'+esc(N.inp.name||t("horoscope"))+' · '+K("current chart","ಪ್ರಸ್ತುತ ಜಾತಕ")+'</option>';
  l.forEach(function(p,i){opts+='<option value="'+i+'"'+(i===ai?' selected':'')+'>'+esc(p.name||t("unnamed"))+' ('+p.d+'-'+p.mo+'-'+p.y+')</option>'});
  var pl=puPillar(PU.pillar),h='<div class="card puHead"><h2>'+ico("purushartha")+'<span>Purushartha / ಪುರುಷಾರ್ಥ</span></h2>'+
   '<p class="muted">'+K("The four goals of life, read from your birth chart: Dharma (learning and duty), Artha (work and income), Kama (relationships) and Moksha (inner life), plus Health & Finance.","ಜೀವನದ ನಾಲ್ಕು ಗುರಿಗಳು, ನಿಮ್ಮ ಜಾತಕದಿಂದ: ಧರ್ಮ (ವಿದ್ಯೆ ಮತ್ತು ಕರ್ತವ್ಯ), ಅರ್ಥ (ಕೆಲಸ ಮತ್ತು ಆದಾಯ), ಕಾಮ (ಸಂಬಂಧ) ಮತ್ತು ಮೋಕ್ಷ (ಅಂತರಂಗ), ಜೊತೆಗೆ ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು.")+'</p>'+
   '<div class="hfBar"><div><label for="puProf">'+K("Profile","ಪ್ರೊಫೈಲ್")+'</label><select id="puProf"'+(opts?'':' disabled')+'>'+(opts||'<option>'+K("No saved profiles","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಇಲ್ಲ")+'</option>')+'</select></div>'+
   '<div class="btns noprint" style="margin:0;align-self:end"><button type="button" class="btn ghost sm" id="puPrint">'+ico("print")+'<span class="lb">'+K("Print / Save as PDF","ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ")+'</span></button></div></div>'+
   '<div class="puPillars" role="tablist" aria-label="'+K("Purushartha sections","ಪುರುಷಾರ್ಥ ವಿಭಾಗಗಳು")+'">'+PU_PILLARS.map(function(p){
     return '<button type="button" role="tab" aria-selected="'+(p.id===PU.pillar)+'" data-pp="'+p.id+'" class="'+(p.id===PU.pillar?"on":"")+'">'+ico(p.ico)+'<span class="lb">'+pu(p.n)+'</span></button>'}).join("")+'</div>'+
   '<p class="hfDisc">'+pu(PU_DISC)+'</p></div>';
  var c=null,body="";
  try{c=puChart()}catch(e){c=null}
  if(!c){body='<div class="card"><p>'+K("Calculate a horoscope in the Jyotisha tab or save a profile, then come back here.","ಜ್ಯೋತಿಷ್ಯ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಜಾತಕ ಲೆಕ್ಕಿಸಿ ಅಥವಾ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ, ನಂತರ ಇಲ್ಲಿಗೆ ಬನ್ನಿ.")+'</p></div>'}
  else if(tuOf(c)){body=tuWarnHtml(c.inp)}
  else if(PU.pillar==="hf"){body='<div id="hfRoot"></div>'}
  else{
    var S=puState(c),sid=PU.sub[PU.pillar];
    body='<div class="jtabs-wrap noprint"><div class="jtabs puSubs" role="tablist">'+pl.subs.map(function(s){
      return '<button type="button" role="tab" aria-selected="'+(s[0]===sid)+'" data-ps="'+s[0]+'" class="'+(s[0]===sid?"on":"")+'">'+ico(s[1])+'<span class="lb">'+pu(s[2])+'</span></button>'}).join("")+'</div></div>'+
      '<div id="puBody">'+puSubHtml(c,S,PU.pillar,sid)+'</div>';
  }
  box.innerHTML=h+body;
  if(c&&!tuOf(c)&&PU.pillar==="hf")renderHealth();
  puBind();
}
function puBind(){
  var box=$("#puRoot");if(!box)return;
  var sel=$("#puProf");if(sel)sel.onchange=function(){PU.sel=this.value;renderPurushartha()};
  $$(".puPillars button",box).forEach(function(b){b.onclick=function(){PU.pillar=b.getAttribute("data-pp");renderPurushartha();var s=$(".puPillars",box);if(s&&s.scrollIntoView)s.scrollIntoView({block:"nearest"})}});
  $$(".puSubs button",box).forEach(function(b){b.onclick=function(){PU.sub[PU.pillar]=b.getAttribute("data-ps");renderPurushartha()}});
  $$("[data-gomatch]",box).forEach(function(b){b.onclick=function(){var t=$('#tabs button[data-t="match"]');if(t)t.click()}});
  $$("[data-gohf]",box).forEach(function(b){b.onclick=function(){PU.pillar="hf";HF.view=b.getAttribute("data-gohf");renderPurushartha()}});
  var pr=$("#puPrint");if(pr)pr.onclick=puPrint;
}

/* ---------- print / save as PDF: every section and sub-tab for the selected profile ---------- */
function puPrintHtml(c){
  var i=c.inp,S=puState(c),tz=i.tz||0;
  function z(n){return n<10?"0"+n:n}
  var tstr=tuOf(c)?K("time unknown","ಸಮಯ ಗೊತ್ತಿಲ್ಲ"):z(i.hh)+":"+z(i.mm)+(i.ss?":"+z(i.ss):"")+(i.ta?K(" (approximate)"," (ಅಂದಾಜು)"):"");
  var ayn=i.ayan==="raman"?t("ay_raman"):(i.ayan==="none"?t("ay_none"):t("ay_lahiri"));
  var now=new Date(),pd=now.getDate()+" "+K(MON_EN,MON_KN)[now.getMonth()]+" "+now.getFullYear();
  var h='<div class="puPrintHdr"><h1>Purushartha / ಪುರುಷಾರ್ಥ — '+esc(i.name||t("horoscope"))+'</h1>'+
   '<p>'+K("Birth","ಜನನ")+': '+z(i.d)+'-'+z(i.mo)+'-'+i.y+', '+tstr+' (UTC'+(tz>=0?"+":"")+tz+') · '+i.lat.toFixed(2)+'°, '+i.lon.toFixed(2)+'°<br>'+
   K("Ayanāṁśa","ಅಯನಾಂಶ")+': '+esc(ayn)+' ('+dms(c.ayanamsa)+') · '+K("Language","ಭಾಷೆ")+': '+K("English","ಕನ್ನಡ")+' · '+K("Printed on","ಮುದ್ರಿತ ದಿನಾಂಕ")+': '+pd+'</p>'+
   '<p class="puPrintDisc"><b>'+K("Disclaimer","ಹಕ್ಕುತ್ಯಾಗ")+':</b> '+pu(PU_DISC)+'</p></div>';
  PU_PILLARS.forEach(function(p){
    h+='<section class="puPrintPillar"><h2 class="puPrintH2">'+pu(p.n)+' — '+pu(p.d)+'</h2>';
    if(p.id==="hf"){
      try{HF.hosted=true;h+='<h3 class="puPrintH3">'+K("Health","ಆರೋಗ್ಯ")+'</h3>'+hfHealth(c)+'<h3 class="puPrintH3">'+K("Finance","ಹಣಕಾಸು")+'</h3>'+hfFinance(c)}catch(e){}
    }else p.subs.forEach(function(s){h+='<h3 class="puPrintH3">'+pu(s[2])+'</h3>'+puSubHtml(c,S,p.id,s[0])});
    h+='</section>';
  });
  return h;
}
function puPrint(){
  var c=null;try{c=puChart()}catch(e){}
  if(!c)return;
  if(tuOf(c)){window.print();return}      /* only the notice is shown, nothing time-dependent is printed */
  var old=$("#purPrint");if(old)old.remove();
  var d=document.createElement("div");d.id="purPrint";
  d.innerHTML=puPrintHtml(c).replace(/<details class="puRem"/g,"<details open class=\"puRem\"");
  document.body.appendChild(d);document.body.classList.add("pp-mode");
  var done=function(){document.body.classList.remove("pp-mode");var x=$("#purPrint");if(x)x.remove();removeEventListener("afterprint",done)};
  addEventListener("afterprint",done);
  setTimeout(function(){window.print()},60);
}
