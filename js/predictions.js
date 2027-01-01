/* Sanatana Panchanga — Yearly predictions */
"use strict";
/* =====================================================================
   v14 — PREDICTIONS (yearly outlook from dasha + Jupiter/Saturn/Rahu transits)
   ===================================================================== */
var prYear=null;
var PR_OWN={Su:[4],Mo:[3],Ma:[0,7],Me:[2,5],Ju:[8,11],Ve:[1,6],Sa:[9,10],Ra:[],Ke:[]};
var PR_EXA={Su:0,Mo:1,Ma:9,Me:5,Ju:3,Ve:11,Sa:6};
var PR_DEB={Su:6,Mo:7,Ma:3,Me:11,Ju:9,Ve:5,Sa:0};
var PR_BEN={Ju:1,Ve:1,Me:1,Mo:1};
var PR_TH=[
 ["self, health and personal initiative","ಸ್ವಂತ ವ್ಯಕ್ತಿತ್ವ, ಆರೋಗ್ಯ ಮತ್ತು ಸ್ವಂತ ಪ್ರಯತ್ನ"],
 ["wealth, speech and family","ಧನ, ಮಾತು ಮತ್ತು ಕುಟುಂಬ"],
 ["courage, effort, siblings and communication","ಧೈರ್ಯ, ಪ್ರಯತ್ನ, ಒಡಹುಟ್ಟಿದವರು ಮತ್ತು ಸಂವಹನ"],
 ["home, property, vehicles and peace of mind","ಮನೆ, ಆಸ್ತಿ, ವಾಹನ ಮತ್ತು ಮನಃಶಾಂತಿ"],
 ["children, education, creativity and merit","ಮಕ್ಕಳು, ವಿದ್ಯೆ, ಸೃಜನಶೀಲತೆ ಮತ್ತು ಪುಣ್ಯ"],
 ["work routines, competition, health and debts","ಕೆಲಸದ ದಿನಚರಿ, ಸ್ಪರ್ಧೆ, ಆರೋಗ್ಯ ಮತ್ತು ಸಾಲ"],
 ["marriage, partnerships and public dealings","ವಿವಾಹ, ಪಾಲುದಾರಿಕೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ವ್ಯವಹಾರ"],
 ["sudden changes, research, inheritance and obstacles","ಹಠಾತ್ ಬದಲಾವಣೆ, ಸಂಶೋಧನೆ, ಪಿತ್ರಾರ್ಜಿತ ಮತ್ತು ಅಡೆತಡೆ"],
 ["fortune, dharma, higher learning, father and long journeys","ಭಾಗ್ಯ, ಧರ್ಮ, ಉನ್ನತ ವಿದ್ಯೆ, ತಂದೆ ಮತ್ತು ದೂರ ಪ್ರಯಾಣ"],
 ["career, status and responsibilities","ವೃತ್ತಿ, ಸ್ಥಾನಮಾನ ಮತ್ತು ಜವಾಬ್ದಾರಿ"],
 ["gains, networks and fulfilment of wishes","ಲಾಭ, ಸ್ನೇಹ ಜಾಲ ಮತ್ತು ಇಚ್ಛಾಪೂರ್ತಿ"],
 ["expenses, foreign links, rest and spiritual growth","ಖರ್ಚು, ವಿದೇಶ ಸಂಪರ್ಕ, ವಿಶ್ರಾಂತಿ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಬೆಳವಣಿಗೆ"]
];
function prOrd(n){return K(n+(n===1?"st":n===2?"nd":n===3?"rd":"th"),n+"ನೇ")}
function prTheme(h){return K(PR_TH[h-1][0],PR_TH[h-1][1])}
function prDig(k,s){
  if(PR_EXA[k]===s)return {v:2,en:"exalted",kn:"ಉಚ್ಚ"};
  if((PR_OWN[k]||[]).indexOf(s)>-1)return {v:1,en:"in its own sign",kn:"ಸ್ವಕ್ಷೇತ್ರದಲ್ಲಿ"};
  if(PR_DEB[k]===s)return {v:-2,en:"debilitated",kn:"ನೀಚ"};
  return {v:0,en:"",kn:""};
}
function prJd(y,mo,d){return jdFromLocal(y,mo,d,0,0,0,0)}
var prY1=0;
function prDate(jd){return fdate(jd,0)}
function prEnd(jd){return fdate(prY1&&jd>=prY1?prY1-1:jd,0)}
function prTransits(c,y0,y1){
  var keys=["Ju","Sa","Ra"],out={Ju:[],Sa:[],Ra:[]},prev={Ju:-1,Sa:-1,Ra:-1},cur={},jd,k,ch,s;
  for(jd=y0;jd<=y1+0.001;jd+=4){
    ch=computeChart(jd,c.inp.lat,c.inp.lon,c.inp.ayan);
    for(var i=0;i<3;i++){k=keys[i];s=signOf(ch.g[k].lon);
      if(s!==prev[k]){if(cur[k])cur[k].to=jd;cur[k]={s:s,from:(prev[k]<0?y0:jd),to:y1};out[k].push(cur[k]);prev[k]=s}}
  }
  return out;
}
function prDashaRows(c,y0,y1){
  var rows=[];
  c.dasha.forEach(function(m){
    if(m.end<=y0||m.start>=y1)return;
    antarList(m).forEach(function(a){
      if(a.end<=y0||a.start>=y1)return;
      rows.push({m:m.idx,a:a.idx,from:Math.max(a.start,y0),to:Math.min(a.end,y1),mEnd:m.end});
    });
  });
  return rows;
}
function prYears(c){var b=c.inp.y,a=[],y;for(y=b;y<=b+100&&y<=2150;y++)a.push(y);return a}
function prDefaultYear(c){var y=new Date().getFullYear(),yrs=prYears(c);return Math.min(Math.max(y,yrs[0]),yrs[yrs.length-1])}
function prHouse(c,k){return ((signOf(c.g[k].lon)-signOf(c.asc)+12)%12)+1}
function prSegText(segs,c,moS){
  return segs.map(function(x){return rn(x.s)+' ('+((x.s-moS+12)%12+1)+')'+' <span class="muted">'+prDate(x.from)+' – '+prEnd(x.to)+'</span>'}).join(' → ');
}
function prDominant(segs){var b=segs[0];segs.forEach(function(x){if(x.to-x.from>b.to-b.from)b=x});return b}
function predictParagraph(c,Y,dr,tr){
  var asS=signOf(c.asc),moS=signOf(c.g.Mo.lon),score=0,P=[],nm=c.inp.name||"";
  var y0=prJd(Y,1,1),y1=prJd(Y+1,1,1);
  /* dominant mahadasha-antardasha by time */
  var dom=dr[0];dr.forEach(function(r){if(r.to-r.from>dom.to-dom.from)dom=r});
  var mK=DLK[dom.m],aK=DLK[dom.a];
  var mS=signOf(c.g[mK].lon),aS=signOf(c.g[aK].lon),mH=prHouse(c,mK),aH=prHouse(c,aK);
  var mD=prDig(mK,mS),aD=prDig(aK,aS);
  var age=Y-c.inp.y;
  var s1=K("In "+Y+" (age "+age+"), "+(nm?nm+" ":"you ")+(nm?"runs":"run")+" the "+gn(mK)+"–"+gn(aK)+" period","ನ "+Y+" ರಲ್ಲಿ (ವಯಸ್ಸು "+age+"), "+(nm?nm+" ಅವರಿಗೆ ":"ನಿಮಗೆ ")+gn(mK)+"–"+gn(aK)+" ದಶಾ ಭುಕ್ತಿ ನಡೆಯುತ್ತದೆ");
  s1=lang==="kn"?s1.replace(/^ನ /,"")+".":s1+".";
  P.push(s1);
  function dg(d){return d.v?K(", "+d.en+",",", "+d.kn+",") :""}
  var mNat=(mK==="Ra"||mK==="Ke")?K(" As a shadow planet it works through sudden, karmic turns.","  ನೆರಳು ಗ್ರಹವಾದ್ದರಿಂದ ಹಠಾತ್, ಕರ್ಮಜನ್ಯ ತಿರುವುಗಳ ಮೂಲಕ ಫಲ ನೀಡುತ್ತದೆ."):"";
  P.push(K(gn(mK)+dg(mD)+" placed in the "+prOrd(mH)+" house, keeps the focus on "+prTheme(mH)+"."+mNat,
           gn(mK)+dg(mD)+" "+prOrd(mH)+" ಭಾವದಲ್ಲಿದ್ದು, "+prTheme(mH)+" ವಿಷಯಗಳ ಮೇಲೆ ಗಮನ ಹೆಚ್ಚಿಸುತ್ತದೆ."+mNat));
  P.push(K("The "+gn(aK)+" sub-period"+dg(aD)+" placed in the "+prOrd(aH)+" house, brings "+prTheme(aH)+" to the front.",
           gn(aK)+" ಭುಕ್ತಿ"+dg(aD)+" "+prOrd(aH)+" ಭಾವದಲ್ಲಿದ್ದು, "+prTheme(aH)+" ಮುನ್ನೆಲೆಗೆ ಬರುತ್ತದೆ."));
  /* a later sub-period inside the year */
  var later=null;dr.forEach(function(r){if(r!==dom&&r.from>dom.from&&r.to-r.from>=30&&!later)later=r});
  if(later){var lK=DLK[later.a],lH=prHouse(c,lK);
    P.push(K("From "+prDate(later.from)+" the "+gn(DLK[later.m])+"–"+gn(lK)+" sub-period takes over, shifting attention to "+prTheme(lH)+".",
             prDate(later.from)+" ರಿಂದ "+gn(DLK[later.m])+"–"+gn(lK)+" ಭುಕ್ತಿ ಆರಂಭವಾಗಿ, "+prTheme(lH)+" ಕಡೆಗೆ ಗಮನ ಹೊರಳುತ್ತದೆ."));
  }
  score+=(PR_BEN[mK]?1:0)+(mD.v>0?1:0)+(mD.v<0?-1:0)+([6,8,12].indexOf(mH)>-1?-1:1);
  score+=((PR_BEN[aK]?1:0)+(aD.v>0?1:0)+(aD.v<0?-1:0)+([6,8,12].indexOf(aH)>-1?-1:1))/2;
  /* Jupiter */
  var jd=prDominant(tr.Ju),jh=((jd.s-moS+12)%12)+1,jOk=[2,5,7,9,11].indexOf(jh)>-1;
  var jmv=tr.Ju.length>1&&tr.Ju[tr.Ju.length-1].to-tr.Ju[tr.Ju.length-1].from>=30?tr.Ju[tr.Ju.length-1]:null;
  if(jmv===jd)jmv=null;
  P.push(K("Jupiter transits "+rn(jd.s)+", the "+prOrd(jh)+" from your Moon sign"+(jmv?" (moving into "+rn(jmv.s)+" around "+prDate(jmv.from)+")":"")+" — "+(jOk?"a supportive transit that favours growth, learning, family blessings and gains.":"a more testing transit, so avoid over-commitment; steady effort still pays off."),
           "ಗುರು "+rn(jd.s)+" ರಾಶಿಯಲ್ಲಿ, ಚಂದ್ರ ರಾಶಿಯಿಂದ "+prOrd(jh)+" ಸ್ಥಾನದಲ್ಲಿ ಸಂಚರಿಸುತ್ತಾನೆ"+(jmv?" ("+prDate(jmv.from)+" ರ ಸುಮಾರಿಗೆ "+rn(jmv.s)+" ಪ್ರವೇಶ)":"")+" — "+(jOk?"ಇದು ಬೆಳವಣಿಗೆ, ಕಲಿಕೆ, ಕುಟುಂಬ ಆಶೀರ್ವಾದ ಮತ್ತು ಲಾಭಕ್ಕೆ ಅನುಕೂಲಕರ ಗೋಚಾರ.":"ಇದು ಸ್ವಲ್ಪ ಪರೀಕ್ಷೆಯ ಗೋಚಾರ; ಅತಿಯಾದ ಬದ್ಧತೆ ಬೇಡ, ಆದರೂ ನಿರಂತರ ಪ್ರಯತ್ನ ಫಲ ನೀಡುತ್ತದೆ.")));
  score+=jOk?1:0;
  /* Saturn */
  var sd=prDominant(tr.Sa),sh=((sd.s-moS+12)%12)+1,sGood=[3,6,11].indexOf(sh)>-1,sSade=[12,1,2].indexOf(sh)>-1,sKan=[4,8].indexOf(sh)>-1;
  var smv=tr.Sa.length>1&&tr.Sa[tr.Sa.length-1].to-tr.Sa[tr.Sa.length-1].from>=30?tr.Sa[tr.Sa.length-1]:null;
  if(smv===sd)smv=null;
  var sEn=sGood?"a favourable transit that rewards discipline and hard work.":(sSade?"the Sāḍe Sāti phase — keep routines steady, look after health and expect results to come slowly but surely.":(sKan?"a Kaṇṭaka / Aṣṭama Śani phase — avoid risky ventures and take care of health and home.":"a mixed transit: results come together with added responsibility."));
  var sKn=sGood?"ಶಿಸ್ತು ಮತ್ತು ಕಠಿಣ ಪರಿಶ್ರಮಕ್ಕೆ ಫಲ ನೀಡುವ ಅನುಕೂಲಕರ ಗೋಚಾರ.":(sSade?"ಸಾಡೇ ಸಾತಿ ಕಾಲ — ದಿನಚರಿ ಸ್ಥಿರವಾಗಿರಲಿ, ಆರೋಗ್ಯ ಕಾಳಜಿ ವಹಿಸಿ; ಫಲ ನಿಧಾನವಾದರೂ ಖಚಿತ.":(sKan?"ಕಂಟಕ / ಅಷ್ಟಮ ಶನಿ ಕಾಲ — ಅಪಾಯಕರ ಪ್ರಯತ್ನ ಬೇಡ; ಆರೋಗ್ಯ ಮತ್ತು ಮನೆಯ ಕಡೆ ಗಮನ ಕೊಡಿ.":"ಮಿಶ್ರ ಗೋಚಾರ: ಹೆಚ್ಚಿನ ಜವಾಬ್ದಾರಿಯೊಂದಿಗೆ ಫಲ ಸಿಗುತ್ತದೆ."));
  P.push(K("Saturn is in "+rn(sd.s)+", the "+prOrd(sh)+" from your Moon sign"+(smv?" (moving into "+rn(smv.s)+" around "+prDate(smv.from)+")":"")+" — "+sEn,
           "ಶನಿ "+rn(sd.s)+" ರಾಶಿಯಲ್ಲಿ, ಚಂದ್ರ ರಾಶಿಯಿಂದ "+prOrd(sh)+" ಸ್ಥಾನದಲ್ಲಿದ್ದಾನೆ"+(smv?" ("+prDate(smv.from)+" ರ ಸುಮಾರಿಗೆ "+rn(smv.s)+" ಪ್ರವೇಶ)":"")+" — "+sKn));
  score+=sGood?1:((sSade||sKan)?-1:0);
  var v=score>=3?0:(score<=0?2:1);
  var vEn=["favourable","mixed","needing caution"][v],vKn=["ಅನುಕೂಲಕರ","ಮಿಶ್ರ","ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ"][v];
  var aEn=["good for starting new ventures and taking important decisions, while staying consistent with your routines","progress is steady but uneven, so plan carefully, avoid hasty commitments and use the good phases for key tasks","go slowly with major risks, protect health and finances, and lean on patience, prayer and trusted advice"][v];
  var aKn=["ಹೊಸ ಕೆಲಸ ಆರಂಭಿಸಲು ಮತ್ತು ಮುಖ್ಯ ನಿರ್ಧಾರಗಳಿಗೆ ಒಳ್ಳೆಯ ವರ್ಷ; ದಿನಚರಿಯನ್ನು ಸ್ಥಿರವಾಗಿಡಿ","ಪ್ರಗತಿ ಸ್ಥಿರವಾಗಿದ್ದರೂ ಏರಿಳಿತ ಇರುತ್ತದೆ; ಯೋಜಿಸಿ ಮುಂದುವರಿಯಿರಿ, ಆತುರದ ಬದ್ಧತೆ ಬೇಡ, ಒಳ್ಳೆಯ ಅವಧಿಗಳನ್ನು ಮುಖ್ಯ ಕೆಲಸಗಳಿಗೆ ಬಳಸಿ","ದೊಡ್ಡ ಅಪಾಯಗಳನ್ನು ತಪ್ಪಿಸಿ, ಆರೋಗ್ಯ ಮತ್ತು ಹಣಕಾಸು ಕಾಪಾಡಿ; ತಾಳ್ಮೆ, ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಹಿರಿಯರ ಸಲಹೆ ಆಧಾರವಾಗಲಿ"][v];
  P.push(K("Overall the year looks "+vEn+": "+aEn+".","ಒಟ್ಟಾರೆ ಈ ವರ್ಷ "+vKn+": "+aKn+"."));
  return {text:P.join(" "),v:v};
}
function predictBody(c){
  var Y=prYear,y0=prJd(Y,1,1),y1=prJd(Y+1,1,1);prY1=y1;var moS=signOf(c.g.Mo.lon),asS=signOf(c.asc);
  var dr=prDashaRows(c,y0,y1),tr=prTransits(c,y0,y1);
  if(!dr.length)return '<p class="muted">—</p>';
  var pp=predictParagraph(c,Y,dr,tr);
  var h='<div class="dosha"><b>'+K("Dasha running in ","ದಶಾ ಭುಕ್ತಿ — ")+Y+'</b>';
  h+=dr.map(function(r){return '<div>'+gn(DLK[r.m])+' – '+gn(DLK[r.a])+' <span class="muted">'+prDate(r.from)+' – '+prEnd(r.to)+'</span></div>'}).join("")+'</div>';
  h+='<div class="dosha"><b>'+K("Transits during ","ಗೋಚಾರ — ")+Y+' <span class="muted" style="font-weight:400">'+K("(sign, house from Moon in brackets)","(ರಾಶಿ, ಚಂದ್ರನಿಂದ ಭಾವ ಆವರಣದಲ್ಲಿ)")+'</span></b>'+
    [["Ju",tr.Ju],["Sa",tr.Sa],["Ra",tr.Ra]].map(function(x){return '<div><b>'+gn(x[0])+':</b> '+prSegText(x[1],c,moS)+'</div>'}).join("")+
    '<div class="muted" style="font-size:12.5px;margin-top:4px">'+K("Ketu is always opposite Rahu. Ingress dates are approximate (±4 days).","ಕೇತು ಯಾವಾಗಲೂ ರಾಹುವಿಗೆ ಎದುರು. ಪ್ರವೇಶ ದಿನಾಂಕಗಳು ಅಂದಾಜು (±4 ದಿನ).")+'</div></div>';
  var cls=["ok","mid","bad"][pp.v];
  h+='<h3 class="sech">'+K("Outlook for ","ಭವಿಷ್ಯ — ")+Y+' <span class="badge '+cls+'">'+K(["Favourable","Mixed","Caution"][pp.v],["ಅನುಕೂಲಕರ","ಮಿಶ್ರ","ಎಚ್ಚರಿಕೆ"][pp.v])+'</span></h3>';
  h+='<p class="verdict" style="line-height:1.65">'+esc(pp.text)+'</p>';
  return h;
}
function predictCard(c){
  var yrs=prYears(c);
  if(prYear===null||yrs.indexOf(prYear)<0)prYear=prDefaultYear(c);
  var h='<div class="card"><h2>'+K("Predictions","ಭವಿಷ್ಯ")+'</h2><p class="muted" style="margin-top:0">'+K("Yearly outlook from this kundali's running daśā and the current Jupiter, Saturn and Rahu transits.","ಈ ಕುಂಡಲಿಯ ನಡೆಯುತ್ತಿರುವ ದಶಾ ಮತ್ತು ಗುರು, ಶನಿ, ರಾಹು ಗೋಚಾರದ ಆಧಾರಿತ ವಾರ್ಷಿಕ ಫಲ.")+'</p>'+
    '<label for="prYear">'+K("Select year","ವರ್ಷ ಆರಿಸಿ")+'</label><select id="prYear">'+
    yrs.map(function(y){return '<option value="'+y+'"'+(y===prYear?' selected':'')+'>'+y+(y===new Date().getFullYear()?K(" (this year)"," (ಈ ವರ್ಷ)"):'')+'</option>'}).join("")+'</select>'+
    '<div id="prBody" style="margin-top:12px">'+predictBody(c)+'</div>'+
    '<p class="note">'+K("Traditional rule-based reading (daśā lord placement + Jupiter/Saturn gochara from the Moon). For reflection only; it is not a prediction of events. For health, legal or money decisions consult a qualified professional.","ಸಾಂಪ್ರದಾಯಿಕ ನಿಯಮಾಧಾರಿತ ವಿಶ್ಲೇಷಣೆ (ದಶಾಧಿಪತಿ ಸ್ಥಾನ + ಚಂದ್ರನಿಂದ ಗುರು/ಶನಿ ಗೋಚಾರ). ಚಿಂತನೆಗಾಗಿ ಮಾತ್ರ; ಘಟನೆಗಳ ಭವಿಷ್ಯ ಅಲ್ಲ. ಆರೋಗ್ಯ, ಕಾನೂನು ಅಥವಾ ಹಣದ ನಿರ್ಧಾರಕ್ಕೆ ತಜ್ಞರನ್ನು ಕೇಳಿ.")+'</p></div>';
  return h;
}
function bindPredict(){
  var s=$("#prYear");if(s)s.onchange=function(){prYear=+this.value;try{$("#prBody").innerHTML=predictBody(current)}catch(e){$("#prBody").innerHTML='<p class="err">'+esc(e.message)+'</p>'}};
}

/* ---------- v14.2: category-wise yearly reading (career / money / relationship / family / health / caution / advice) ---------- */
var PR_FOCUS=[["self","ಸ್ವಂತ ಬೆಳವಣಿಗೆ"],["wealth, family","ಧನ, ಕುಟುಂಬ"],["effort, skills","ಪ್ರಯತ್ನ, ಕೌಶಲ್ಯ"],["home, peace","ಮನೆ, ಮನಃಶಾಂತಿ"],["learning, children","ವಿದ್ಯೆ, ಮಕ್ಕಳು"],["job, competition","ಉದ್ಯೋಗ, ಸ್ಪರ್ಧೆ"],["marriage, partnership","ವಿವಾಹ, ಪಾಲುದಾರಿಕೆ"],["change, research","ಬದಲಾವಣೆ, ಸಂಶೋಧನೆ"],["fortune, mentors","ಅದೃಷ್ಟ, ಹಿರಿಯರು"],["career, status","ವೃತ್ತಿ, ಸ್ಥಾನಮಾನ"],["gains, network","ಲಾಭ, ನೆಟ್‌ವರ್ಕ್"],["expenses, inner life","ಖರ್ಚು, ಆತ್ಮಾವಲೋಕನ"]];
/* house -> category -> [en, kn]; {L} = planet name */
var PR_HC={
 1:{car:["{L} is linked with your 1st house — personal initiative is strong; take the lead.","{L} 1ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಸ್ವಂತ ಪ್ರಯತ್ನ ಬಲವಾಗಿದೆ; ಮುಂದಾಳತ್ವ ವಹಿಸಿ."],hea:["{L} activates the 1st house — vitality and confidence get a boost; keep a regular routine.","{L} 1ನೇ ಮನೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ — ಚೈತನ್ಯ, ಆತ್ಮವಿಶ್ವಾಸ ಹೆಚ್ಚುತ್ತದೆ; ನಿಯಮಿತ ದಿನಚರಿ ಇರಲಿ."]},
 2:{mon:["{L} is linked with the 2nd house of wealth — savings and income can grow; speak and spend wisely.","{L} 2ನೇ ಧನ ಭಾವದೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಉಳಿತಾಯ, ಆದಾಯ ಹೆಚ್ಚಬಹುದು; ಮಾತು ಮತ್ತು ಖರ್ಚಿನಲ್ಲಿ ಎಚ್ಚರ."],fam:["{L} brings family and speech into focus; good time to settle family money matters.","{L} ಕುಟುಂಬ ಮತ್ತು ಮಾತಿನ ಕಡೆ ಗಮನ ಸೆಳೆಯುತ್ತದೆ; ಕುಟುಂಬದ ಹಣಕಾಸು ವಿಷಯ ಇತ್ಯರ್ಥಕ್ಕೆ ಒಳ್ಳೆಯ ಸಮಯ."]},
 3:{car:["{L} activates the 3rd house — effort, skills, courage and communication bring results; good for learning and short travel.","{L} 3ನೇ ಮನೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ — ಪ್ರಯತ್ನ, ಕೌಶಲ್ಯ, ಧೈರ್ಯ, ಸಂವಹನ ಫಲ ನೀಡುತ್ತವೆ; ಕಲಿಕೆ, ಸಣ್ಣ ಪ್ರಯಾಣಕ್ಕೆ ಒಳ್ಳೆಯದು."],cau:["Keep words gentle with siblings and colleagues.","ಒಡಹುಟ್ಟಿದವರು ಮತ್ತು ಸಹೋದ್ಯೋಗಿಗಳೊಂದಿಗೆ ಮಾತು ಮೃದುವಾಗಿರಲಿ."]},
 4:{fam:["{L} is linked with the 4th house — home, vehicle or property matters and peace of mind come up.","{L} 4ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಮನೆ, ವಾಹನ, ಆಸ್ತಿ ಮತ್ತು ಮನಃಶಾಂತಿಯ ವಿಷಯಗಳು ಮುಂದೆ ಬರುತ್ತವೆ."],hea:["Mental peace needs care; rest well.","ಮನಃಶಾಂತಿಗೆ ಕಾಳಜಿ ಬೇಕು; ಸಾಕಷ್ಟು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ."]},
 5:{rel:["{L} is linked with the 5th house — romance, children and creativity are highlighted.","{L} 5ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಪ್ರೀತಿ, ಮಕ್ಕಳು ಮತ್ತು ಸೃಜನಶೀಲತೆ ಮುನ್ನೆಲೆಗೆ ಬರುತ್ತವೆ."],car:["Education, exams and creative work do well.","ವಿದ್ಯೆ, ಪರೀಕ್ಷೆ ಮತ್ತು ಸೃಜನಾತ್ಮಕ ಕೆಲಸ ಚೆನ್ನಾಗಿ ಸಾಗುತ್ತವೆ."]},
 6:{car:["{L} activates the 6th house — job, service and competition; hard work beats rivals.","{L} 6ನೇ ಮನೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ — ಉದ್ಯೋಗ, ಸೇವೆ, ಸ್ಪರ್ಧೆ; ಶ್ರಮದಿಂದ ಪ್ರತಿಸ್ಪರ್ಧಿಗಳನ್ನು ಮೀರಬಹುದು."],hea:["Health and routine need attention (digestion, stress).","ಆರೋಗ್ಯ ಮತ್ತು ದಿನಚರಿಗೆ ಗಮನ ಕೊಡಿ (ಜೀರ್ಣ, ಒತ್ತಡ)."],mon:["Watch debts, loans and EMIs.","ಸಾಲ, ಇಎಂಐ ಬಗ್ಗೆ ಎಚ್ಚರ."]},
 7:{rel:["{L} is linked with the 7th house — marriage talks, partnerships and public dealings are active.","{L} 7ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ವಿವಾಹದ ಮಾತುಕತೆ, ಪಾಲುದಾರಿಕೆ, ಸಾರ್ವಜನಿಕ ವ್ಯವಹಾರ ಸಕ್ರಿಯ."],car:["Business or partnership opportunities open up.","ವ್ಯವಹಾರ ಅಥವಾ ಪಾಲುದಾರಿಕೆಯ ಅವಕಾಶಗಳು ತೆರೆಯುತ್ತವೆ."]},
 8:{cau:["{L} touches the 8th house — sudden changes, delays or hidden issues; avoid risky moves and sign nothing in haste.","{L} 8ನೇ ಮನೆಯನ್ನು ಮುಟ್ಟುತ್ತದೆ — ಹಠಾತ್ ಬದಲಾವಣೆ, ವಿಳಂಬ, ಗುಪ್ತ ಸಮಸ್ಯೆ; ಅಪಾಯಕರ ನಡೆ ಬೇಡ, ಆತುರದಲ್ಲಿ ಸಹಿ ಹಾಕಬೇಡಿ."],hea:["Take extra care of health; do regular check-ups.","ಆರೋಗ್ಯದ ಬಗ್ಗೆ ವಿಶೇಷ ಕಾಳಜಿ; ನಿಯಮಿತ ತಪಾಸಣೆ ಮಾಡಿಸಿ."],mon:["Insurance, inheritance or joint finances may come up.","ವಿಮೆ, ಪಿತ್ರಾರ್ಜಿತ ಅಥವಾ ಜಂಟಿ ಹಣಕಾಸು ವಿಷಯ ಬರಬಹುದು."]},
 9:{fam:["{L} is linked with the 9th house — blessings of elders, mentors and father; luck supports you.","{L} 9ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಹಿರಿಯರು, ಗುರುಗಳು, ತಂದೆಯ ಆಶೀರ್ವಾದ; ಅದೃಷ್ಟ ಬೆಂಬಲಿಸುತ್ತದೆ."],car:["Higher studies, long journeys and guidance from mentors help.","ಉನ್ನತ ವಿದ್ಯೆ, ದೂರ ಪ್ರಯಾಣ ಮತ್ತು ಮಾರ್ಗದರ್ಶಕರ ಸಹಾಯ ಸಿಗುತ್ತದೆ."]},
 10:{car:["{L} is linked with the 10th house — career, status and responsibility rise; recognition is possible.","{L} 10ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ವೃತ್ತಿ, ಸ್ಥಾನಮಾನ, ಜವಾಬ್ದಾರಿ ಹೆಚ್ಚುತ್ತವೆ; ಮನ್ನಣೆ ಸಾಧ್ಯ."]},
 11:{mon:["{L} is linked with the 11th house of gains — income rises and wishes get fulfilled.","{L} 11ನೇ ಲಾಭ ಭಾವದೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಆದಾಯ ಏರಿಕೆ, ಇಚ್ಛೆಗಳು ಈಡೇರುತ್ತವೆ."],car:["Networks and friends help your growth.","ಸ್ನೇಹಿತರು ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ನಿಮ್ಮ ಬೆಳವಣಿಗೆಗೆ ನೆರವಾಗುತ್ತವೆ."]},
 12:{mon:["{L} is linked with the 12th house — expenses can rise; keep an emergency fund.","{L} 12ನೇ ಮನೆಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ — ಖರ್ಚು ಹೆಚ್ಚಬಹುದು; ತುರ್ತು ನಿಧಿ ಇರಲಿ."],hea:["Sleep and rest need care.","ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿಗೆ ಕಾಳಜಿ ಇರಲಿ."],cau:["Hidden expenses, foreign matters and paperwork need care.","ಗುಪ್ತ ಖರ್ಚು, ವಿದೇಶ ವಿಷಯ ಮತ್ತು ದಾಖಲೆಗಳಲ್ಲಿ ಎಚ್ಚರ."]}
};
var PR_PC={
 Su:["ego clashes with seniors or authority","ಹಿರಿಯರು/ಅಧಿಕಾರಿಗಳೊಂದಿಗೆ ಅಹಂ ಸಂಘರ್ಷ"],
 Mo:["mood swings and over-thinking","ಮನಸ್ಸಿನ ಏರಿಳಿತ ಮತ್ತು ಅತಿಯಾದ ಚಿಂತೆ"],
 Ma:["anger, arguments and haste","ಕೋಪ, ವಾದ ಮತ್ತು ಆತುರ"],
 Me:["nervous tension, over-talking and paperwork errors","ನರ ಒತ್ತಡ, ಅತಿ ಮಾತು ಮತ್ತು ದಾಖಲೆ ತಪ್ಪುಗಳು"],
 Ju:["over-optimism, over-spending and weight gain","ಅತಿ ಆಶಾವಾದ, ಅತಿ ಖರ್ಚು ಮತ್ತು ತೂಕ ಏರಿಕೆ"],
 Ve:["luxury spending and indulgence","ವಿಲಾಸಕ್ಕೆ ಖರ್ಚು ಮತ್ತು ಅತಿ ಭೋಗ"],
 Sa:["delays, fatigue and loneliness","ವಿಳಂಬ, ಆಯಾಸ ಮತ್ತು ಒಂಟಿತನ"],
 Ra:["confusion, speculation and shortcuts","ಗೊಂದಲ, ಊಹಾಪೋಹದ ಹೂಡಿಕೆ ಮತ್ತು ಅಡ್ಡದಾರಿ"],
 Ke:["detachment, hidden expenses and sudden withdrawals","ವೈರಾಗ್ಯ, ಗುಪ್ತ ಖರ್ಚು ಮತ್ತು ಹಠಾತ್ ಹಿಂದೆ ಸರಿಯುವಿಕೆ"]
};
var PR_AD={
 Su:["Be confident but humble; respect elders and authority.","ಆತ್ಮವಿಶ್ವಾಸದ ಜೊತೆ ವಿನಯ ಇರಲಿ; ಹಿರಿಯರನ್ನು ಗೌರವಿಸಿ."],
 Mo:["Protect your sleep and keep a calm routine; family time heals.","ನಿದ್ರೆ ಕಾಪಾಡಿ, ಶಾಂತ ದಿನಚರಿ ಇರಲಿ; ಕುಟುಂಬದ ಜೊತೆ ಸಮಯ ಕಳೆಯಿರಿ."],
 Ma:["Channel energy into exercise and work; pause before reacting.","ಶಕ್ತಿಯನ್ನು ವ್ಯಾಯಾಮ ಮತ್ತು ಕೆಲಸಕ್ಕೆ ಬಳಸಿ; ಪ್ರತಿಕ್ರಿಯಿಸುವ ಮೊದಲು ಒಮ್ಮೆ ನಿಲ್ಲಿ."],
 Me:["Write plans down, double-check documents and keep communication clear.","ಯೋಜನೆಗಳನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ, ದಾಖಲೆಗಳನ್ನು ಎರಡು ಬಾರಿ ಪರಿಶೀಲಿಸಿ, ಸಂವಹನ ಸ್ಪಷ್ಟವಾಗಿರಲಿ."],
 Ju:["Seek guidance from mentors; give, learn and stay generous within your means.","ಹಿರಿಯರ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ; ಕಲಿಯಿರಿ, ಸಾಮರ್ಥ್ಯದೊಳಗೆ ದಾನ ಮಾಡಿ."],
 Ve:["Keep a budget for comforts; nurture relationships with honesty.","ಸುಖ ಸಾಧನೆಗಳಿಗೆ ಬಜೆಟ್ ಇರಲಿ; ಸಂಬಂಧಗಳನ್ನು ಪ್ರಾಮಾಣಿಕತೆಯಿಂದ ಬೆಳೆಸಿ."],
 Sa:["Stay disciplined and patient; slow, steady work pays off.","ಶಿಸ್ತು ಮತ್ತು ತಾಳ್ಮೆ ಇರಲಿ; ನಿಧಾನ, ಸ್ಥಿರ ಶ್ರಮಕ್ಕೆ ಫಲ ಸಿಗುತ್ತದೆ."],
 Ra:["Keep passport and documents ready; avoid shortcuts and unverified schemes.","ಪಾಸ್‌ಪೋರ್ಟ್, ದಾಖಲೆಗಳು ಸಿದ್ಧವಿರಲಿ; ಅಡ್ಡದಾರಿ ಮತ್ತು ಪರಿಶೀಲಿಸದ ಯೋಜನೆ ಬೇಡ."],
 Ke:["Make time for meditation, simple living and inner work.","ಧ್ಯಾನ, ಸರಳ ಜೀವನ ಮತ್ತು ಆತ್ಮಚಿಂತನೆಗೆ ಸಮಯ ಕೊಡಿ."]
};
function prHouses(c,k){
  var asS=signOf(c.asc),out=[],i;
  for(i=0;i<12;i++)if(SIGN_LORD[i]===k)out.push(((i-asS+12)%12)+1);
  var p=prHouse(c,k);
  if(k==="Ra"||k==="Ke"){
    var d=SIGN_LORD[signOf(c.g[k].lon)];
    out=[p];
    for(i=0;i<12;i++)if(SIGN_LORD[i]===d)out.push(((i-asS+12)%12)+1);
  }else if(out.indexOf(p)<0)out.push(p);
  return out;
}
function prLine(cat,lords,c){
  /* lords: [{k, pre}] in priority order; returns up to 3 distinct sentences */
  var res=[],seen={};
  lords.forEach(function(L){
    var hs=prHouses(c,L.k),hit=null;
    for(var i=0;i<hs.length&&!hit;i++){var e=PR_HC[hs[i]];if(e&&e[cat]&&!seen[hs[i]+cat])hit=hs[i]}
    if(hit){seen[hit+cat]=1;var e=PR_HC[hit][cat];var tx=K(e[0],e[1]);if(tx.indexOf("{L}")<0)tx=gn(L.k)+": "+tx;res.push((L.pre||"")+tx.split("{L}").join(gn(L.k)))}
  });
  return res;
}
function prSadeState(c,tr,y0,y1){
  var moS=signOf(c.g.Mo.lon),inS=function(s){var h=((s-moS+12)%12)+1;return h===12||h===1||h===2};
  var a=tr.Sa[0],b=tr.Sa[tr.Sa.length-1],sa=inS(a.s),sb=inS(b.s);
  var kan=tr.Sa.some(function(x){var h=((x.s-moS+12)%12)+1;return h===8||h===4});
  return {start:!sa&&sb,end:sa&&!sb,on:sa&&sb,any:sa||sb,kan:kan,h:((prDominant(tr.Sa).s-moS+12)%12)+1};
}
function prFromM(jd){var m=prMonth(jd);if(lang!=="kn")return "from "+m;return m+(/\u0CBF$/.test(m)?"ಯಿಂದ":(/\u0CCD$/.test(m)?"\u200cನಿಂದ":"ನಿಂದ"))}
function prMonth(jd){var d=new Date((jd-2440587.5)*864e5);return K(MON_EN,MON_KN)[d.getUTCMonth()]}
function prAge(c,jd){return Math.floor((jd-c.jd)/365.25)}
function predictReading(c,Y,dr,tr,para){
  var y0=prJd(Y,1,1),y1=prJd(Y+1,1,1),moS=signOf(c.g.Mo.lon),sg=prSadeState(c,tr,y0,y1);
  dr=dr.slice().sort(function(a,b){return a.from-b.from});
  var dom=dr[0];dr.forEach(function(r){if(r.to-r.from>dom.to-dom.from)dom=r});
  var later=null;dr.forEach(function(r){if(r!==dom&&r.from>dom.from&&r.to-r.from>=30&&!later)later=r});
  var mK=DLK[dom.m],aK=DLK[dom.a];
  /* dasha title */
  var title=dr.map(function(r,i){
    var s=gn(DLK[r.m])+"–"+gn(DLK[r.a]);
    if(i===0)return s;
    var chg=r.m!==dr[i-1].m;
    return K("then ","ನಂತರ ")+(chg?gn(DLK[r.m])+K(" Mahādaśā "," ಮಹಾದಶೆ "):"")+(chg?"":s+" ")+(chg?s+" ":"")+"("+prFromM(r.from)+")";
  }).join(", ");
  var a1=prAge(c,y0),a2=prAge(c,y1-1);
  var focus=PR_FOCUS[prHouses(c,aK)[0]-1];
  var lords=[{k:aK},{k:mK}];
  if(later){var lk=DLK[later.a];if(lk!==aK)lords.push({k:lk,pre:K("From "+prMonth(later.from)+": ",prMonth(later.from)+" ನಂತರ: ")})}
  var L=[],jd=prDominant(tr.Ju),jh=((jd.s-moS+12)%12)+1,jOk=[2,5,7,9,11].indexOf(jh)>-1;
  function add(label,arr){if(arr&&arr.length)L.push({l:label,t:arr})}
  var car=prLine("car",lords,c),mon=prLine("mon",lords,c),rel=prLine("rel",lords,c),fam=prLine("fam",lords,c),hea=prLine("hea",lords,c);
  if(jOk){mon.push(K("Jupiter's transit supports gains and growth this year.","ಈ ವರ್ಷ ಗುರು ಗೋಚಾರ ಲಾಭ ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ."))}
  /* Manglik note */
  var asS=signOf(c.asc),ms=signOf(c.g.Ma.lon),mh1=((ms-asS+12)%12)+1,mh2=((ms-moS+12)%12)+1;
  var manglik=MANGLIK_H.indexOf(mh1)>-1||MANGLIK_H.indexOf(mh2)>-1;
  if(manglik&&(mK==="Ma"||aK==="Ma"||prHouses(c,aK).indexOf(7)>-1||aK==="Ve"))rel.push(K("Manglik dosha is present in the chart — do not rush marriage decisions; match horoscopes carefully.","ಜಾತಕದಲ್ಲಿ ಕುಜ ದೋಷ ಇರುವುದರಿಂದ ವಿವಾಹ ನಿರ್ಧಾರದಲ್ಲಿ ಅವಸರ ಬೇಡ; ಜಾತಕ ಹೊಂದಾಣಿಕೆ ಎಚ್ಚರದಿಂದ ಮಾಡಿ."));
  if(!car.length)car.push(K("Steady progress; keep building skills and reputation.","ಸ್ಥಿರ ಪ್ರಗತಿ; ಕೌಶಲ್ಯ ಮತ್ತು ಹೆಸರನ್ನು ಬೆಳೆಸುತ್ತಾ ಸಾಗಿ."));
  if(!mon.length)mon.push(K("Income and expenses stay balanced; save regularly.","ಆದಾಯ ಮತ್ತು ಖರ್ಚು ಸಮತೋಲನದಲ್ಲಿರುತ್ತವೆ; ನಿಯಮಿತ ಉಳಿತಾಯ ಮಾಡಿ."));
  /* caution */
  var cau=prLine("cau",lords,c);
  var pc=PR_PC[aK];cau.unshift(K("Watch for "+pc[0]+".",pc[1]+" ಬಗ್ಗೆ ಎಚ್ಚರ."));
  if(sg.any){
    var sadeTxt=sg.start?K("Sāḍe Sāti begins this year — patience and routine matter.","ಈ ವರ್ಷ ಸಾಡೇಸಾತಿ ಆರಂಭ — ತಾಳ್ಮೆ ಮತ್ತು ದಿನಚರಿ ಮುಖ್ಯ."):(sg.end?K("Sāḍe Sāti ends this year — relief is on the way.","ಈ ವರ್ಷ ಸಾಡೇಸಾತಿ ಅಂತ್ಯ — ನಿರಾಳತೆ ಬರುತ್ತದೆ."):K("Sāḍe Sāti is running — keep health and routine steady.","ಸಾಡೇಸಾತಿ ನಡೆಯುತ್ತಿದೆ — ಆರೋಗ್ಯ, ದಿನಚರಿ ಸ್ಥಿರವಾಗಿರಲಿ."));
    cau.push(sadeTxt);
  }else if(sg.kan)cau.push(K("Saturn transits the 4th/8th from the Moon at some point — avoid risky ventures and look after home and health.","ಶನಿ ಚಂದ್ರನಿಂದ 4ನೇ/8ನೇ ಸ್ಥಾನದಲ್ಲಿ ಸಂಚರಿಸುತ್ತಾನೆ — ಅಪಾಯಕರ ಪ್ರಯತ್ನ ಬೇಡ; ಮನೆ, ಆರೋಗ್ಯದ ಕಡೆ ಗಮನ ಕೊಡಿ."));
  if(!hea.length)hea.push(K("Health is generally steady; keep regular sleep, food and exercise.","ಆರೋಗ್ಯ ಸಾಮಾನ್ಯವಾಗಿ ಸ್ಥಿರ; ನಿಯಮಿತ ನಿದ್ರೆ, ಆಹಾರ, ವ್ಯಾಯಾಮ ಇರಲಿ."));
  if(sg.any)hea.push(K("Stress may build — sleep and exercise should stay regular.","ಒತ್ತಡ ಹೆಚ್ಚಬಹುದು — ನಿದ್ರೆ, ವ್ಯಾಯಾಮ ನಿಯಮಿತವಾಗಿರಲಿ."));
  var adv=[K(PR_AD[aK][0],PR_AD[aK][1])];
  if(para.v===2)adv.push(K("Go slowly with big risks and lean on trusted advice.","ದೊಡ್ಡ ಅಪಾಯಗಳಲ್ಲಿ ನಿಧಾನ; ನಂಬಿಕಸ್ಥರ ಸಲಹೆ ಪಡೆಯಿರಿ."));
  else if(para.v===0)adv.push(K("A good year to begin new plans — write them down and act steadily.","ಹೊಸ ಯೋಜನೆ ಆರಂಭಿಸಲು ಒಳ್ಳೆಯ ವರ್ಷ — ಬರೆದಿಟ್ಟು ಸ್ಥಿರವಾಗಿ ಮುಂದುವರಿಯಿರಿ."));
  add(K("Career","ವೃತ್ತಿ"),car);add(K("Money","ಹಣ"),mon);add(K("Relationship","ಸಂಬಂಧ"),rel);
  add(K("Family / Home","ಕುಟುಂಬ / ಮನೆ"),fam);add(K("Health","ಆರೋಗ್ಯ"),hea);add(K("Caution","ಎಚ್ಚರ"),cau);add(K("Advice","ಸಲಹೆ"),adv);
  /* status line */
  var mS=signOf(c.g[mK].lon),aS=signOf(c.g[aK].lon),mD=prDig(mK,mS),aD=prDig(aK,aS);
  function st(k,s,d){return gn(k)+K(" in "+rn(s)+" ("+prOrd(prHouse(c,k))+" house"+(d.v?", "+d.en:"")+")"," "+rn(s)+" ("+prOrd(prHouse(c,k))+" ಮನೆ"+(d.v?", "+d.kn:"")+")")}
  var status=st(mK,mS,mD)+(aK!==mK?"; "+st(aK,aS,aD):"");
  var trLine=K("Jupiter in "+rn(jd.s)+" ("+prOrd(jh)+" from Moon) — "+(jOk?"supportive":"testing")+"; Saturn in "+rn(prDominant(tr.Sa).s)+" ("+prOrd(sg.h)+" from Moon)"+(sg.any?" — Sāḍe Sāti":""),
               "ಗುರು "+rn(jd.s)+" (ಚಂದ್ರನಿಂದ "+prOrd(jh)+") — "+(jOk?"ಅನುಕೂಲಕರ":"ಪರೀಕ್ಷೆಯ")+"; ಶನಿ "+rn(prDominant(tr.Sa).s)+" (ಚಂದ್ರನಿಂದ "+prOrd(sg.h)+")"+(sg.any?" — ಸಾಡೇಸಾತಿ":""));
  return {title:title,age:a1===a2?""+a1:a1+"–"+a2,focus:K(focus[0],focus[1]),lines:L,status:status,transit:trLine};
}
function predictBody(c){
  var Y=prYear,y0=prJd(Y,1,1),y1=prJd(Y+1,1,1);prY1=y1;var moS=signOf(c.g.Mo.lon);
  var dr=prDashaRows(c,y0,y1),tr=prTransits(c,y0,y1);
  if(!dr.length)return '<p class="muted">—</p>';
  var pp=predictParagraph(c,Y,dr,tr),R=predictReading(c,Y,dr,tr,pp);
  var cls=["ok","mid","bad"][pp.v];
  var overall=pp.text.slice(pp.text.lastIndexOf(K("Overall","ಒಟ್ಟಾರೆ")));
  var h='<h3 class="sech" style="margin-top:0">'+Y+' <span class="badge '+cls+'">'+K(["Favourable","Mixed","Caution"][pp.v],["ಅನುಕೂಲಕರ","ಮಿಶ್ರ","ಎಚ್ಚರಿಕೆ"][pp.v])+'</span></h3>';
  h+='<div class="pr-dasha"><b>'+esc(R.title)+'</b></div>';
  h+='<p class="muted" style="margin:4px 0 10px">'+K("Age ","ವಯಸ್ಸು ")+R.age+' · '+K("Focus: ","ಮುಖ್ಯ ಒತ್ತು: ")+esc(R.focus)+'</p>';
  h+='<div class="pr-st">'+K("Position: ","ಸ್ಥಿತಿ: ")+esc(R.status)+'</div>';
  h+=R.lines.map(function(x){return '<div class="pr-row"><b>'+esc(x.l)+':</b> '+x.t.map(esc).join(" ")+'</div>'}).join("");
  h+='<div class="pr-row"><b>'+K("Transit","ಗೋಚಾರ")+':</b> '+esc(R.transit)+'</div>';
  h+='<p class="verdict" style="margin-top:10px">'+esc(overall)+'</p>';
  h+='<details class="pr-det"><summary>'+K("Dasha & transit details","ದಶಾ ಮತ್ತು ಗೋಚಾರ ವಿವರ")+'</summary>';
  h+=dr.map(function(r){return '<div>'+gn(DLK[r.m])+' – '+gn(DLK[r.a])+' <span class="muted">'+prDate(r.from)+' – '+prEnd(r.to)+'</span></div>'}).join("");
  h+=[["Ju",tr.Ju],["Sa",tr.Sa],["Ra",tr.Ra]].map(function(x){return '<div style="margin-top:6px"><b>'+gn(x[0])+':</b> '+prSegText(x[1],c,moS)+'</div>'}).join("");
  h+='<div class="muted" style="font-size:12.5px;margin-top:6px">'+K("Sign (house from Moon). Ketu is always opposite Rahu. Dates approximate (±4 days).","ರಾಶಿ (ಚಂದ್ರನಿಂದ ಭಾವ). ಕೇತು ಯಾವಾಗಲೂ ರಾಹುವಿಗೆ ಎದುರು. ದಿನಾಂಕ ಅಂದಾಜು (±4 ದಿನ).")+'</div></details>';
  return h;
}

