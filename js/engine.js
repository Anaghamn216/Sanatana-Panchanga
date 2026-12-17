/* Sanatana Panchanga — Astronomy engine, panchanga maths and Ashtakoota core */
"use strict";
/*ENGINE-START*/
var D2R=Math.PI/180;
function norm(x){x%=360;return x<0?x+360:x}
function norm180(x){x=norm(x);return x>180?x-360:x}
function sind(x){return Math.sin(x*D2R)}
function cosd(x){return Math.cos(x*D2R)}

function jdFromLocal(y,mo,d,hh,mm,tz,ss){
  return Date.UTC(y,mo-1,d,0,0,0)/86400000+2440587.5+(hh+mm/60+(ss||0)/3600-tz)/24;
}

/* Keplerian elements (JPL, 1800-2050): a,da,e,de,I,dI,L,dL,varpi,dvarpi,Omega,dOmega */
var EL={
 mercury:[0.38709927,0.00000037,0.20563593,0.00001906,7.00497902,-0.00594749,252.25032350,149472.67411175,77.45779628,0.16047689,48.33076593,-0.12534081],
 venus:[0.72333566,0.00000390,0.00677672,-0.00004107,3.39467605,-0.00078890,181.97909950,58517.81538729,131.60246718,0.00268329,76.67984255,-0.27769418],
 earth:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0],
 mars:[1.52371034,0.00001847,0.09339410,0.00007882,1.84969142,-0.00813131,-4.55343205,19140.30268499,-23.94362959,0.44441088,49.55953891,-0.29257343],
 jupiter:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106],
 saturn:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794]
};
function helio(el,T){
  var a=el[0]+el[1]*T,e=el[2]+el[3]*T,I=el[4]+el[5]*T,L=el[6]+el[7]*T,w=el[8]+el[9]*T,O=el[10]+el[11]*T;
  var M=norm180(L-w)*D2R,E=M;
  for(var i=0;i<30;i++){E=M+e*Math.sin(E)}
  var xp=a*(Math.cos(E)-e),yp=a*Math.sqrt(1-e*e)*Math.sin(E);
  var om=(w-O)*D2R,Om=O*D2R,Ir=I*D2R;
  var co=Math.cos(om),so=Math.sin(om),cO=Math.cos(Om),sO=Math.sin(Om),cI=Math.cos(Ir),sI=Math.sin(Ir);
  return [
    (co*cO-so*sO*cI)*xp+(-so*cO-co*sO*cI)*yp,
    (co*sO+so*cO*cI)*xp+(-so*sO+co*cO*cI)*yp,
    (so*sI)*xp+(co*sI)*yp
  ];
}
function precession(T){return 1.396971*T+0.0003086*T*T}

function planetTropical(name,T){
  var p=helio(EL[name],T),e=helio(EL.earth,T);
  var lon=Math.atan2(p[1]-e[1],p[0]-e[0])/D2R;
  return norm(lon+precession(T));
}
function sunTropical(T){
  var L0=280.46646+36000.76983*T+0.0003032*T*T;
  var M=357.52911+35999.05029*T-0.0001537*T*T;
  var C=(1.914602-0.004817*T-0.000014*T*T)*sind(M)+(0.019993-0.000101*T)*sind(2*M)+0.000289*sind(3*M);
  var om=125.04-1934.136*T;
  return norm(L0+C-0.00569-0.00478*sind(om));
}
var MOON=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]];
function moonTropical(T){
  var Lp=218.3164477+481267.88123421*T-0.0015786*T*T;
  var D=297.8501921+445267.1114034*T-0.0018819*T*T;
  var M=357.5291092+35999.0502909*T-0.0001536*T*T;
  var Mp=134.9633964+477198.8675055*T+0.0087414*T*T;
  var F=93.2720950+483202.0175233*T-0.0036539*T*T;
  var A1=119.75+131.849*T,A2=53.09+479264.290*T;
  var E=1-0.002516*T-0.0000074*T*T,s=0;
  for(var i=0;i<MOON.length;i++){
    var t=MOON[i],c=t[4],m=Math.abs(t[1]);
    if(m===1)c*=E;else if(m===2)c*=E*E;
    s+=c*sind(t[0]*D+t[1]*M+t[2]*Mp+t[3]*F);
  }
  s+=3958*sind(A1)+1962*sind(Lp-F)+318*sind(A2);
  return norm(Lp+s/1e6);
}
function rahuTropical(T){return norm(125.0445479-1934.1362891*T+0.0020754*T*T)}

function ayanamsa(T,mode){
  if(mode==="none")return 0;
  var base=23.85306+precession(T);
  if(mode==="raman")base-=1.4;
  return base;
}
function tropAll(jd){
  var T=(jd-2451545)/36525;
  return {
    Su:sunTropical(T),Mo:moonTropical(T),Ma:planetTropical("mars",T),Me:planetTropical("mercury",T),
    Ju:planetTropical("jupiter",T),Ve:planetTropical("venus",T),Sa:planetTropical("saturn",T),
    Ra:rahuTropical(T),Ke:norm(rahuTropical(T)+180)
  };
}
function ascTropical(jd,lat,lon){
  var T=(jd-2451545)/36525;
  var th=norm(280.46061837+360.98564736629*(jd-2451545)+0.000387933*T*T+lon);
  var eps=23.439291-0.0130042*T;
  return norm(Math.atan2(cosd(th),-(sind(th)*cosd(eps)+Math.tan(lat*D2R)*sind(eps)))/D2R);
}
var ORDER=["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra","Ke"];
function computeChart(jd,lat,lon,mode){
  var T=(jd-2451545)/36525,ay=ayanamsa(T,mode);
  var tr=tropAll(jd),a=tropAll(jd-0.5),b=tropAll(jd+0.5);
  var out={ayanamsa:ay,g:{}};
  ORDER.forEach(function(k){
    var retro=false;
    if(k==="Ra"||k==="Ke")retro=true;
    else if(k!=="Su"&&k!=="Mo")retro=norm180(b[k]-a[k])<0;
    out.g[k]={lon:norm(tr[k]-ay),retro:retro};
  });
  out.asc=norm(ascTropical(jd,lat,lon)-ay);
  return out;
}
/* Panchanga */
function panchanga(sun,moon,jd){
  var d=norm(moon-sun),k=Math.floor(d/6);
  var tithi=Math.floor(d/12)+1;
  var yoga=Math.floor(norm(sun+moon)/(360/27));
  var kar;
  if(k===0)kar=0;else if(k>=57)kar=k-57+8;else kar=((k-1)%7)+1;
  return {tithi:tithi,yoga:yoga,karana:kar,deg:d};
}
/* Vimshottari (index order: Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury) */
var DY=[7,20,6,10,7,18,16,19,17];
var YR=365.25;
function dashaList(moon,jd){
  var span=360/27,n=Math.floor(moon/span),f=(moon-n*span)/span,i=n%9;
  var out=[],start=jd-f*DY[i]*YR;
  for(var k=0;k<9;k++){
    var idx=(i+k)%9,len=DY[idx]*YR;
    out.push({idx:idx,years:DY[idx],start:start,end:start+len});
    start+=len;
  }
  return out;
}
function antarList(m){
  var out=[],s=m.start;
  for(var k=0;k<9;k++){
    var idx=(m.idx+k)%9,len=m.years*DY[idx]/120*YR;
    out.push({idx:idx,start:s,end:s+len});s+=len;
  }
  return out;
}
/*ENGINE-END*/

/*MATCH-START*/
/* ---------- Ashtakoota (36 guna) matching ---------- */
function msign(l){return Math.floor(l/30)}
function mnak(l){var sp=360/27,n=Math.floor(l/sp),p=Math.floor((l-n*sp)/(sp/4))+1;return {n:n,p:p}}
var SIGN_LORD=["Ma","Ve","Me","Mo","Su","Me","Ve","Ma","Ju","Sa","Sa","Ju"];
var VARNA_RANK=[3,2,1,4,3,2,1,4,3,2,1,4];               /* by sign: 1 Shudra .. 4 Brahmin */
function vashyaGroup(sign,deg){
  var g=[0,0,1,2,3,1,1,4,(deg<15?1:0),(deg<15?0:2),1,2];  /* 0 Chatushpada 1 Manava 2 Jalachara 3 Vanachara 4 Keeta */
  return g[sign];
}
var VASHYA=[[2,1,1,0.5,1],[1,2,0.5,0,1],[1,0.5,2,1,1],[0.5,0,1,2,0],[1,1,1,0,2]];
var GANA_OF=[0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0]; /* 0 Deva 1 Manushya 2 Rakshasa */
var NADI_OF=function(n){return [0,1,2,2,1,0][n%6]};      /* 0 Aadi 1 Madhya 2 Antya */
var YONI_OF=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
var YONI_M=[
[4,2,2,3,2,2,2,1,0,1,3,3,2,1],
[2,4,3,3,2,2,2,2,3,1,2,3,2,0],
[2,3,4,2,1,2,1,3,3,1,2,0,3,1],
[3,3,2,4,2,1,1,1,1,2,2,2,0,2],
[2,2,1,2,4,2,1,2,2,1,0,2,1,1],
[2,2,2,1,2,4,0,2,2,1,3,3,2,1],
[2,2,1,1,1,0,4,2,2,2,2,2,1,2],
[1,2,3,1,2,2,2,4,3,0,3,2,2,1],
[0,3,3,1,2,2,2,3,4,1,2,2,2,1],
[1,1,1,2,1,1,2,0,1,4,1,1,2,1],
[3,2,2,2,0,3,2,3,2,1,4,2,2,1],
[3,3,0,2,2,3,2,2,2,1,2,4,3,2],
[2,2,3,0,1,2,1,2,2,2,2,3,4,2],
[1,0,1,2,1,1,2,1,1,1,1,2,2,4]];
var FR={Su:{F:["Mo","Ma","Ju"],E:["Ve","Sa"]},Mo:{F:["Su","Me"],E:[]},Ma:{F:["Su","Mo","Ju"],E:["Me"]},Me:{F:["Su","Ve"],E:["Mo"]},Ju:{F:["Su","Mo","Ma"],E:["Me","Ve"]},Ve:{F:["Me","Sa"],E:["Su","Mo"]},Sa:{F:["Me","Ve"],E:["Su","Mo","Ma"]}};
function rel(a,b){if(FR[a].F.indexOf(b)>-1)return "F";if(FR[a].E.indexOf(b)>-1)return "E";return "N"}
function maitri(la,lb){
  if(la===lb)return {s:5,k:"same"};
  var x=rel(la,lb),y=rel(lb,la),key=[x,y].sort().join("");
  var map={FF:5,FN:4,NN:3,EF:1,EN:0.5,EE:0};
  return {s:map[key],k:key};
}
var MANGLIK_H=[1,2,4,7,8,12];

function matchCalc(G,B){
  var gm=G.g.Mo.lon,bm=B.g.Mo.lon;
  var gs=msign(gm),bs=msign(bm),gN=mnak(gm),bN=mnak(bm),R={k:{}};
  /* 1 Varna */
  var gv=VARNA_RANK[gs],bv=VARNA_RANK[bs];
  R.k.varna={s:gv>=bv?1:0,max:1,g:gv,b:bv};
  /* 2 Vashya */
  var gva=vashyaGroup(gs,gm-gs*30),bva=vashyaGroup(bs,bm-bs*30);
  R.k.vashya={s:VASHYA[gva][bva],max:2,g:gva,b:bva};
  /* 3 Tara */
  var c1=((gN.n-bN.n+27)%27)+1,c2=((bN.n-gN.n+27)%27)+1,r1=c1%9,r2=c2%9;
  var a1=[3,5,7].indexOf(r1)<0,a2=[3,5,7].indexOf(r2)<0;
  R.k.tara={s:(a1?1.5:0)+(a2?1.5:0),max:3,c1:c1,c2:c2,r1:r1,r2:r2,a1:a1,a2:a2};
  /* 4 Yoni */
  var gy=YONI_OF[gN.n],by=YONI_OF[bN.n];
  R.k.yoni={s:YONI_M[gy][by],max:4,g:gy,b:by};
  /* 5 Graha Maitri */
  var gl=SIGN_LORD[gs],bl=SIGN_LORD[bs],mt=maitri(gl,bl);
  R.k.maitri={s:mt.s,max:5,gl:gl,bl:bl,rel:mt.k};
  /* 6 Gana */
  var gg=GANA_OF[gN.n],bg=GANA_OF[bN.n],gsc;
  if(gg===bg)gsc=6;else{var pr=[gg,bg].sort().join("");gsc=pr==="01"?5:(pr==="02"?1:0)}
  R.k.gana={s:gsc,max:6,g:gg,b:bg};
  /* 7 Bhakoot */
  var d=((gs-bs+12)%12)+1,d2=13-d,bt=null;
  if(d===2||d===12)bt="dwir";else if(d===5||d===9)bt="nava";else if(d===6||d===8)bt="shad";
  R.k.bhakoot={s:bt?0:7,max:7,gs:gs,bs:bs,d1:d,d2:d2,type:bt};
  /* 8 Nadi */
  var gn=NADI_OF(gN.n),bn=NADI_OF(bN.n);
  R.k.nadi={s:gn===bn?0:8,max:8,g:gn,b:bn};
  R.gs=gs;R.bs=bs;R.gN=gN;R.bN=bN;
  /* totals */
  var keys=["varna","vashya","tara","yoni","maitri","gana","bhakoot","nadi"],tot=0;
  keys.forEach(function(k){tot+=R.k[k].s});
  R.total=tot;
  /* dosha & cancellations */
  var lordsFriendly=(gl===bl)||(rel(gl,bl)==="F"&&rel(bl,gl)==="F");
  R.lordsFriendly=lordsFriendly;
  R.dosha={};
  R.dosha.nadi={present:R.k.nadi.s===0,cancel:null};
  if(R.dosha.nadi.present){
    if(gs===bs&&gN.n!==bN.n)R.dosha.nadi.cancel="n1";
    else if(gN.n===bN.n&&gN.p!==bN.p)R.dosha.nadi.cancel="n2";
    else if(lordsFriendly)R.dosha.nadi.cancel="lords";
  }
  R.dosha.bhakoot={present:!!bt,cancel:(bt&&lordsFriendly)?"lords":null};
  R.dosha.gana={present:gsc<=1,cancel:(gsc<=1&&lordsFriendly)?"lords":null};
  var add=0;
  if(R.dosha.nadi.cancel)add+=8;
  if(R.dosha.bhakoot.cancel)add+=7;
  if(R.dosha.gana.cancel)add+=(6-gsc);
  R.effective=tot+add;
  /* manglik */
  function man(C){
    var ms=msign(C.g.Ma.lon),asS=msign(C.asc),moS=msign(C.g.Mo.lon);
    var h1=((ms-asS+12)%12)+1,h2=((ms-moS+12)%12)+1;
    var inL=MANGLIK_H.indexOf(h1)>-1,inM=MANGLIK_H.indexOf(h2)>-1;
    var st=0;
    if(inL||inM){st=([0,7,9].indexOf(ms)>-1)?1:2}
    return {h1:h1,h2:h2,inL:inL,inM:inM,status:st};
  }
  R.manglik={g:man(G),b:man(B)};
  return R;
}
function levelOf(s){return s>=33?"excellent":(s>=25?"good":(s>=18?"acceptable":"low"))}
/*MATCH-END*/

