/* Sanatana Panchanga — Hour-by-hour timings (good / neutral / avoid), shared by the app and the widget */
"use strict";
/* Score of each hora lord for starting work: Jupiter best, Saturn and Mars slow */
var HSC={Ju:2,Ve:1,Me:1,Mo:1,Su:0,Ma:-1,Sa:-1};
var HTAG={rahu:["Rāhu kāla","ರಾಹು ಕಾಲ"],yama:["Yamagaṇḍa","ಯಮಗಂಡ"],guli:["Gulika kāla","ಗುಳಿಕ ಕಾಲ"],abh:["Abhijit muhūrta","ಅಭಿಜಿತ್ ಮುಹೂರ್ತ"],brm:["Brahma muhūrta","ಬ್ರಹ್ಮ ಮುಹೂರ್ತ"]};
var HLVL={good:["Good","ಶುಭ"],neutral:["Neutral","ಸಾಮಾನ್ಯ"],avoid:["Avoid","ಅಶುಭ"]};

/* Plan for one local calendar day: 24 clock hours, each rated good / neutral / avoid */
function hourlyPlan(Y,Mo,Dd,lat,lon,tz,N){
  var ss=sunRiseSet(Y,Mo,Dd,lat,lon,tz),rise=ss.rise,set=ss.set,ok=rise!==null&&set!==null,dl=ok?(set-rise)/8:0;
  var wd=new Date(Date.UTC(Y,Mo-1,Dd)).getUTCDay(),rows=[],h,i,r_;
  function part(n){return [rise+(n-1)*dl,rise+n*dl]}
  var win=[];
  if(ok){
    win.push({k:"rahu",w:2,r:part(RAHU_P[wd])},{k:"yama",w:1,r:part(YAMA_P[wd])},{k:"guli",w:1,r:part(GULI_P[wd])},
      {k:"abh",w:-2,r:[rise+7*dl*8/15,rise+8*dl*8/15]},{k:"brm",w:-1,r:[rise-96/1440,rise-48/1440]});
  }
  for(h=0;h<24;h++){
    var s=jdFromLocal(Y,Mo,Dd,h,0,tz),e=s+1/24,hr=ok?horaNow(s+0.5/24,tz,lat,lon):null,lord=hr?hr.lord:null;
    var score=lord?HSC[lord]:0,tags=[],rahu=false;
    for(i=0;i<win.length;i++){
      var w=win[i],f=Math.max(0,Math.min(e,w.r[1])-Math.max(s,w.r[0]))*24;
      if(f>=0.34){tags.push(w.k);score-=w.w;if(w.k==="rahu")rahu=true}
    }
    r_=null;
    if(N){
      var pa=hrPersonal(N,lord,s+0.5/24,lat,lon,tz);score+=pa.v;r_=pa;
    }
    var lvl=rahu?"avoid":(score>=1?"good":(score<=-2?"avoid":"neutral"));
    rows.push({h:h,s:s,e:e,lord:lord,tags:tags,score:score,level:lvl,pers:r_});
  }
  return {rows:rows,rise:rise,set:set,ok:ok};
}
/* how an hour sits with the birth chart: hora lord by transit from natal Moon, its natal role, and the rising sign of that hour from natal lagna */
function hrPersonal(N,lord,jdm,lat,lon,tz){
  var v=0,notes=[],asN=signOf(N.asc),moN=signOf(N.g.Mo.lon),tc=null;
  try{tc=computeChart(jdm,lat,lon,(N.inp&&N.inp.ayan)||"lahiri")}catch(e){}
  if(!tc)return {v:0,notes:[],rise:null};
  if(lord){
    var hm=((signOf(tc.g[lord].lon)-moN+12)%12)+1;
    if(GOOD_MOON[lord].indexOf(hm)>-1){v+=1;notes.push(1)}else{v-=1;notes.push(-1)}
    var own=[];for(var i=0;i<12;i++)if(SIGN_LORD[i]===lord)own.push(((i-asN+12)%12)+1);
    var dus=own.some(function(x){return x===6||x===8||x===12}),good=own.some(function(x){return [1,2,5,9,10,11].indexOf(x)>-1});
    if(dus&&!good)v-=1;else if(good&&!dus)v+=1;
  }
  var rs=signOf(tc.asc),rh=((rs-asN+12)%12)+1;
  if([6,8,12].indexOf(rh)>-1)v-=1;else if([1,5,9,10,11,4,7].indexOf(rh)>-1)v+=1;
  return {v:v,rise:rs,rh:rh,notes:notes};
}
function hrP(n){return n<10?"0"+n:""+n}
function hrAdvice(r){
  var tx=r.lord&&HORA_TXT[r.lord]?K(HORA_TXT[r.lord][0],HORA_TXT[r.lord][1]):"";
  if(r.level==="avoid"){
    if(r.tags.indexOf("rahu")>-1)return K("Avoid new starts, signing, travel and purchases.","ಹೊಸ ಆರಂಭ, ಸಹಿ, ಪ್ರಯಾಣ, ಖರೀದಿ ಬೇಡ.");
    return K("Slow hour: keep to routine, postpone big decisions.","ನಿಧಾನ ಸಮಯ: ದೈನಂದಿನ ಕೆಲಸ ಮಾತ್ರ, ದೊಡ್ಡ ನಿರ್ಧಾರ ಮುಂದೂಡಿ.");
  }
  if(r.tags.indexOf("abh")>-1)return K("Most auspicious window: good for any important work.","ಅತ್ಯಂತ ಶುಭ ಸಮಯ: ಯಾವುದೇ ಮುಖ್ಯ ಕೆಲಸಕ್ಕೆ ಒಳ್ಳೆಯದು.");
  if(r.tags.indexOf("brm")>-1)return K("Calm pre-dawn hour: prayer, study, meditation.","ಶಾಂತ ಬ್ರಾಹ್ಮೀ ಸಮಯ: ಪ್ರಾರ್ಥನೆ, ಅಧ್ಯಯನ, ಧ್ಯಾನ.");
  if(r.level==="good")return K("Good for: ","ಸೂಕ್ತ: ")+tx;
  return K("Fine for routine work.","ದೈನಂದಿನ ಕೆಲಸಕ್ಕೆ ಸರಿ.");
}
function hrGoodBadSummary(p){
  var g=0,b=0,n=0;p.rows.forEach(function(r){if(r.level==="good")g++;else if(r.level==="avoid")b++;else n++});
  return {g:g,b:b,n:n};
}
/* HTML for the Panchanga tab */
function hourlyCard(Y,Mo,Dd,lat,lon,tz,nowJd,N){
  var p=hourlyPlan(Y,Mo,Dd,lat,lon,tz,N||null),sm=hrGoodBadSummary(p),L=function(l){return K(HLVL[l][0],HLVL[l][1])};
  var h='<div class="card hrCard"><h2>'+(N?K("Your hours today, as per your kundali","ನಿಮ್ಮ ಕುಂಡಲಿಯ ಪ್ರಕಾರ ಇಂದಿನ ಗಂಟೆಗಳು"):K("Hour-by-hour timings","ಗಂಟೆಯ ಪ್ರಕಾರ ಸಮಯಗಳು"))+'</h2>'+
    (N?'<p class="muted" style="margin-top:0">'+esc(N.inp.name||t("horoscope"))+'</p>':'<p class="muted" style="margin-top:0">'+K("Pick a profile above to make this personal.","ವೈಯಕ್ತಿಕಗೊಳಿಸಲು ಮೇಲೆ ಪ್ರೊಫೈಲ್ ಆರಿಸಿ.")+'</p>')+
    '<div class="hrLegend"><span class="hl good">'+L("good")+' · '+sm.g+'</span><span class="hl neutral">'+L("neutral")+' · '+sm.n+'</span><span class="hl avoid">'+L("avoid")+' · '+sm.b+'</span></div>'+
    '<div class="hrStrip" aria-hidden="true">';
  p.rows.forEach(function(r){h+='<i class="'+r.level+'" title="'+hrP(r.h)+':00">'+r.h+'</i>'});
  h+='</div><div class="hrList" id="hrList" tabindex="0" role="list" aria-label="'+K("Hourly timings","ಗಂಟೆಯ ಸಮಯಗಳು")+'">';
  p.rows.forEach(function(r){
    var isNow=nowJd!==null&&nowJd>=r.s&&nowJd<r.e;
    h+='<div class="hr '+r.level+(isNow?' now':'')+'" role="listitem"><div class="hrt"><b>'+hrP(r.h)+':00</b><small>'+hrP((r.h+1)%24)+':00</small></div>'+
      '<div class="hrb"><div class="hrh"><span class="hbadge '+r.level+'">'+L(r.level)+'</span>'+
      (r.lord?'<span class="hlord">'+gn(r.lord)+' '+K("hora","ಹೋರಾ")+'</span>':'')+
      r.tags.map(function(k){return '<span class="htag '+k+'">'+K(HTAG[k][0],HTAG[k][1])+'</span>'}).join("")+
      (isNow?'<span class="hnow">'+K("now","ಈಗ")+'</span>':'')+'</div><div class="hra">'+hrAdvice(r)+'</div>'+(r.pers&&r.pers.rh?'<div class="hrp">'+K("Rising "+rn(r.pers.rise)+" · house "+r.pers.rh+" from your lagna",rn(r.pers.rise)+" ಉದಯ · ನಿಮ್ಮ ಲಗ್ನದಿಂದ "+r.pers.rh+"ನೇ ಭಾವ")+'</div>':'')+'</div></div>';
  });
  h+='</div></div>';
  return h;
}
function hourlyScrollNow(){
  var box=document.getElementById("hrList");if(!box)return;
  var n=box.querySelector(".hr.now");
  if(n)box.scrollTop=Math.max(0,n.offsetTop-box.offsetTop-6);
  var strip=box.parentNode.querySelectorAll(".hrStrip i"),i;
  if(n){var idx=Array.prototype.indexOf.call(box.children,n);if(strip[idx])strip[idx].classList.add("now")}
  var cells=box.parentNode.querySelectorAll(".hrStrip i");
  Array.prototype.forEach.call(cells,function(c,k){c.onclick=function(){var r=box.children[k];if(r)box.scrollTo({top:r.offsetTop-box.offsetTop-6,behavior:"smooth"})}});
}
