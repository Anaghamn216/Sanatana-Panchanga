/* Sanatana Panchanga — SVG charts, Shodashavarga, Bhava Chalita */
"use strict";
/* ---------- SVG charts ---------- */
/* v16.1: planet display mode chosen in Settings: "abbr" (default), "full" or "image" */
var PLANET_MODE=(function(){var m=store("jd-planet");return m==="full"||m==="image"?m:"abbr"})();
function planetMode(){return PLANET_MODE}
function planetLabel(k,g){return (PLANET_MODE==="full"?gn(k):ab(k))+(g.retro&&k!=="Ra"&&k!=="Ke"?"ʳ":"")}
var _pgChart="";
function imgBlock(cx,cy,num,items){
  var u=_pgChart,rows=[],i,s="";
  for(i=0;i<items.length;i+=3)rows.push(items.slice(i,i+3));
  var total=14+rows.length*22,y0=cy-total/2+8;
  s+='<text class="sn" x="'+cx+'" y="'+y0+'" text-anchor="middle">'+esc(num)+'</text>';
  rows.forEach(function(r,j){
    var yy=y0+14+j*22,x0=cx-(r.length-1)*12.5;
    r.forEach(function(it,m){
      var x=x0+m*25;
      if(typeof it==="string"){s+='<text class="pl" x="'+x+'" y="'+(yy+4)+'" text-anchor="middle">'+esc(it)+'</text>';return}
      var retro=it.s.indexOf("ʳ")>-1,shift=it.s.indexOf("*")>-1,nm=gn(it.k)+(retro?" ("+K("retrograde","ವಕ್ರಿ")+")":"");
      s+='<g class="tp pimg'+(it.k===selP?' sel':'')+'" data-p="'+it.k+'" transform="translate('+x.toFixed(1)+' '+yy.toFixed(1)+')"><title>'+esc(nm)+'</title>'+
        '<circle class="ring" r="12.5" fill="transparent"/>'+planetArt(it.k,u)+
        (retro||shift?'<text class="rmk" x="8" y="10" text-anchor="middle">'+(retro?"R":"")+(shift?"*":"")+'</text>':'')+'</g>';
    });
  });
  return s;
}
function textBlock(cx,cy,num,items){
  if(PLANET_MODE==="image")return imgBlock(cx,cy,num,items);
  var rows=[],i,per=PLANET_MODE==="full"?2:3;
  if(PLANET_MODE==="full"){
    /* pack names into rows that stay inside the house (about 13 characters a row) */
    var cur=[],len=0;
    items.forEach(function(it){var l=(typeof it==="string"?it:it.s).length;if(cur.length&&len+1+l>13){rows.push(cur);cur=[];len=0}cur.push(it);len+=(len?1:0)+l});
    if(cur.length)rows.push(cur);
  }else for(i=0;i<items.length;i+=per)rows.push(items.slice(i,i+per));
  var n=rows.length+1,y0=cy-(n-1)*8,s="";
  s+='<text class="sn" x="'+cx+'" y="'+y0+'" text-anchor="middle">'+esc(num)+'</text>';
  rows.forEach(function(r,j){
    s+='<text class="pl'+(PLANET_MODE==="full"?' pfull':'')+'" x="'+cx+'" y="'+(y0+16*(j+1))+'" text-anchor="middle">'+r.map(function(it){
      if(typeof it==="string")return esc(it);
      return '<tspan class="tp'+(it.k===selP?' sel':'')+'" data-p="'+it.k+'">'+esc(it.s)+'</tspan>';
    }).join(" ")+'</text>';
  });
  return s;
}
var selP=null;
var NPOLY=["200,0 300,100 200,200 100,100","0,0 200,0 100,100","0,0 100,100 0,200","100,100 200,200 100,300 0,200","0,200 100,300 0,400","0,400 100,300 200,400","100,300 200,200 300,300 200,400","200,400 300,300 400,400","400,400 300,300 400,200","300,100 400,200 300,300 200,200","400,200 300,100 400,0","400,0 300,100 200,0"];
function hlClass(sg,hl){if(!hl)return "";if(sg===hl.own)return "hs-own";return hl.asp.indexOf(sg)>-1?"hs-asp":""}
function northChart(signItems,lagnaSign,title,hl){
  var polys=["200,0 300,100 200,200 100,100"];_pgChart=planetUid();
  var lab=[[200,95],[100,38],[38,100],[100,200],[38,300],[100,362],[200,305],[300,362],[362,300],[300,200],[362,100],[300,38]];
  var s='<svg class="chart" viewBox="0 0 400 400" role="img" aria-label="'+esc(title)+'">'+(PLANET_MODE==="image"?planetDefs(_pgChart):"")+'<rect class="bg" width="400" height="400"/>';
  s+='<polygon class="asc" points="'+polys[0]+'"/>';
  for(var q=0;q<12;q++){var c0=hlClass((lagnaSign+q)%12,hl);if(c0)s+='<polygon class="'+c0+'" points="'+NPOLY[q]+'"/>'}
  s+='<rect class="ln" x="1" y="1" width="398" height="398"/><path class="ln" d="M0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z"/>';
  for(var h=0;h<12;h++){
    var sg=(lagnaSign+h)%12;
    s+=textBlock(lab[h][0],lab[h][1],String(sg+1),signItems[sg]||[]);
  }
  return s+'</svg>';
}
function southChart(signItems,lagnaSign,title,center,hl){
  _pgChart=planetUid();
  var pos={11:[0,0],0:[1,0],1:[2,0],2:[3,0],10:[0,1],3:[3,1],9:[0,2],4:[3,2],8:[0,3],7:[1,3],6:[2,3],5:[3,3]};
  var s='<svg class="chart" viewBox="0 0 400 400" role="img" aria-label="'+esc(title)+'">'+(PLANET_MODE==="image"?planetDefs(_pgChart):"")+'<rect class="bg" width="400" height="400"/>';
  s+='<rect class="asc" x="'+pos[lagnaSign][0]*100+'" y="'+pos[lagnaSign][1]*100+'" width="100" height="100"/>';
  for(var q=0;q<12;q++){var c0=hlClass(q,hl);if(c0)s+='<rect class="'+c0+'" x="'+pos[q][0]*100+'" y="'+pos[q][1]*100+'" width="100" height="100"/>'}
  s+='<rect class="ln" x="1" y="1" width="398" height="398"/><path class="ln" d="M100 0V400M200 0V100M200 300V400M300 0V400M0 100H400M0 200H100M300 200H400M0 300H400"/>';
  for(var sg=0;sg<12;sg++){
    var p=pos[sg],cx=p[0]*100+50,cy=p[1]*100+52;
    s+=textBlock(cx,cy,lang==="kn"?RA_KN[sg]:RA_W[sg].slice(0,3),signItems[sg]||[]);
  }
  s+='<text class="ctr" x="200" y="198" text-anchor="middle">'+esc(center)+'</text>';
  return s+'</svg>';
}

/* ---------- Shodashavarga (D1–D60) & Bhava Chalita Engine ---------- */
function vargaSign(lon, D){
  var s=Math.floor(lon/30),deg=lon%30;
  if(D===1)return s;
  if(D===2){/* Parashari Hora: Odd signs 0-15 Sun(4), 15-30 Moon(3); Even signs 0-15 Moon(3), 15-30 Sun(4) */
    var odd=(s%2===0);
    return odd?(deg<15?4:3):(deg<15?3:4);
  }
  if(D===3){/* Drekkana: 1st, 5th, 9th */
    var p=Math.floor(deg/10);
    return (s+p*4)%12;
  }
  if(D===4){/* Chaturthamsha: 1st, 4th, 7th, 10th */
    var p=Math.floor(deg/7.5);
    return (s+p*3)%12;
  }
  if(D===7){/* Saptamsha: Odd starts same sign, Even starts 7th */
    var p=Math.floor(deg/(30/7));
    return ((s%2===0?s:s+6)+p)%12;
  }
  if(D===9){/* Navamsha */
    return Math.floor(lon/(30/9))%12;
  }
  if(D===10){/* Dashamsha: Odd starts same sign, Even starts 9th */
    var p=Math.floor(deg/3);
    return ((s%2===0?s:s+8)+p)%12;
  }
  if(D===12){/* Dwadashamsha: starts same sign */
    var p=Math.floor(deg/2.5);
    return (s+p)%12;
  }
  if(D===16){/* Shodashamsha (Kalamsa): Movable Aries(0), Fixed Leo(4), Dual Sagittarius(8) */
    var p=Math.floor(deg/(30/16)),st=[0,4,8][s%3];
    return (st+p)%12;
  }
  if(D===20){/* Vimshamsha: Movable Aries(0), Fixed Sagittarius(8), Dual Leo(4) */
    var p=Math.floor(deg/1.5),st=[0,8,4][s%3];
    return (st+p)%12;
  }
  if(D===24){/* Chaturvimshamsha (Siddhamsha): Odd starts Leo(4), Even starts Cancer(3) */
    var p=Math.floor(deg/1.25),st=(s%2===0)?4:3;
    return (st+p)%12;
  }
  if(D===27){/* Saptavimshamsha (Bhamsha / Nakshatramsha): Fire Aries(0), Earth Cancer(3), Air Libra(6), Water Capricorn(9) */
    var p=Math.floor(deg/(30/27)),st=[0,3,6,9][s%4];
    return (st+p)%12;
  }
  if(D===30){/* Trimshamsha (Parashari unequal degrees) */
    var odd=(s%2===0);
    if(odd){
      if(deg<5)return 0;   /* Mars - Aries */
      if(deg<10)return 10; /* Saturn - Aquarius */
      if(deg<18)return 8;  /* Jupiter - Sagittarius */
      if(deg<25)return 2;  /* Mercury - Gemini */
      return 6;            /* Venus - Libra */
    }else{
      if(deg<5)return 1;   /* Venus - Taurus */
      if(deg<12)return 5;  /* Mercury - Virgo */
      if(deg<20)return 11; /* Jupiter - Pisces */
      if(deg<25)return 9;  /* Saturn - Capricorn */
      return 7;            /* Mars - Scorpio */
    }
  }
  if(D===40){/* Khavedamsha: Odd starts Aries(0), Even starts Libra(6) */
    var p=Math.floor(deg/0.75),st=(s%2===0)?0:6;
    return (st+p)%12;
  }
  if(D===45){/* Akshavedamsha: Movable Aries(0), Fixed Leo(4), Dual Sagittarius(8) */
    var p=Math.floor(deg/(30/45)),st=[0,4,8][s%3];
    return (st+p)%12;
  }
  if(D===60){/* Shashtiamsha: ignore sign, floor(deg*2) + s */
    var p=Math.floor(deg*2);
    return (s+p)%12;
  }
  return s;
}

var VARGAS=[
  {d:1,en:"Rāśi (D1) — Body & Self",kn:"ರಾಶಿ (D1) — ದೇಹ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವ"},
  {d:2,en:"Horā (D2) — Wealth",kn:"ಹೋರಾ (D2) — ಸಂಪತ್ತು"},
  {d:3,en:"Drekkāṇa (D3) — Siblings & Courage",kn:"ದ್ರೇಕ್ಕಾಣ (D3) — ಸಹೋದರರು ಮತ್ತು ಪರಾಕ್ರಮ"},
  {d:4,en:"Caturthāṁśa (D4) — Property & Home",kn:"ಚತುರ್ಥಾಂಶ (D4) — ಆಸ್ತಿ ಮತ್ತು ಸುಖ"},
  {d:7,en:"Saptāṁśa (D7) — Progeny",kn:"ಸಪ್ತಾಂಶ (D7) — ಸಂತಾನ"},
  {d:9,en:"Navāṁśa (D9) — Dharma & Spouse",kn:"ನವಾಂಶ (D9) — ಧರ್ಮ ಮತ್ತು ದಾಂಪತ್ಯ"},
  {d:10,en:"Daśāṁśa (D10) — Career & Status",kn:"ದಶಾಂಶ (D10) — ವೃತ್ತಿ ಮತ್ತು ಕೀರ್ತಿ"},
  {d:12,en:"Dvādaśāṁśa (D12) — Parents",kn:"ದ್ವಾದಶಾಂಶ (D12) — ತಂದೆ-ತಾಯಿ"},
  {d:16,en:"Ṣoḍaśāṁśa (D16) — Vehicles & Comforts",kn:"ಷೋಡಶಾಂಶ (D16) — ವಾಹನ ಮತ್ತು ಸುಖ"},
  {d:20,en:"Viṁśāṁśa (D20) — Spiritual Progress",kn:"ವಿಂಶಾಂಶ (D20) — ಉಪಾಸನೆ ಮತ್ತು ಆಧ್ಯಾತ್ಮ"},
  {d:24,en:"Caturviṁśāṁśa (D24) — Education & Vidyā",kn:"ಚತುರ್ವಿಂಶಾಂಶ (D24) — ವಿದ್ಯೆ ಮತ್ತು ಜ್ಞಾನ"},
  {d:27,en:"Saptaviṁśāṁśa (D27) — Strength & Stamina",kn:"ಸಪ್ತವಿಂಶಾಂಶ (D27) — ಬಲ ಮತ್ತು ಸಾಮರ್ಥ್ಯ"},
  {d:30,en:"Triṁśāṁśa (D30) — Misfortunes & Arishta",kn:"ತ್ರಿಂಶಾಂಶ (D30) — ಅರಿಷ್ಟ ಮತ್ತು ದೋಷ"},
  {d:40,en:"Khavedāṁśa (D40) — Auspicious Legacy",kn:"ಖವೇದಾಂಶ (D40) — ಶುಭಾಶುಭ ಫಲ"},
  {d:45,en:"Akṣavedāṁśa (D45) — Character & Conduct",kn:"ಅಕ್ಷವೇದಾಂಶ (D45) — ಚಾರಿತ್ರ್ಯ"},
  {d:60,en:"Ṣaṣṭiaṁśa (D60) — Past Karma & Root",kn:"ಷಷ್ಟಿಯಾಂಶ (D60) — ಪೂರ್ವ ಕರ್ಮ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಫಲ"}
];

var D60_EN=["Ghora","Rākṣasa","Deva","Kubera","Yakṣa","Kinnara","Bhraṣṭa","Kulaghna","Garala","Vahni","Māyā","Purīṣaka","Apāmpati","Marutvān","Kāla","Sarpa","Amṛta","Indu","Mṛdu","Komala","Heramba","Brahmā","Viṣṇu","Maheśvara","Deva","Ārdra","Kalināśa","Kṣitīśa","Kamalākara","Gulika","Mṛtyu","Kāla","Dāvāgni","Ghora","Yama","Kaṇṭaka","Sudhā","Amṛta","Pūrṇacandra","Viṣadagdha","Kulanāśa","Vaṁśakṣaya","Utpāta","Kāla","Saumya","Komala","Śītala","Karāladamṣṭra","Candramukhī","Pravīṇa","Kālapāvaka","Daṇḍāyudha","Nirmala","Śubha","Aśubha","Atiśītala","Sudhāpayodhi","Bhramaṇa","Indurekhā","Nidhi"];
var D60_KN=["ಘೋರ","ರಾಕ್ಷಸ","ದೇವ","ಕುಬೇರ","ಯಕ್ಷ","ಕಿನ್ನರ","ಭ್ರಷ್ಟ","ಕುಲಘ್ನ","ಗರಳ","ವಹ್ನಿ","ಮಾಯಾ","ಪುರೀಷಕ","ಅಪಾಂಪತಿ","ಮರುತ್ವಾನ್","ಕಾಲ","ಸರ್ಪ","ಅಮೃತ","ಇಂದು","ಮೃದು","ಕೋಮಲ","ಹೇರಂಬ","ಬ್ರಹ್ಮಾ","ವಿಷ್ಣು","ಮಹೇಶ್ವರ","ದೇವ","ಆರ್ದ್ರ","ಕಲಿನಾಶ","ಕ್ಷಿತೀಶ","ಕಮಲಾಕರ","ಗುಳಿಕ","ಮೃತ್ಯು","ಕಾಲ","ದಾವಾಗ್ನಿ","ಘೋರ","ಯಮ","ಕಂಟಕ","ಸುಧಾ","ಅಮೃತ","ಪೂರ್ಣಚಂದ್ರ","ವಿಷದಗ್ಧ","ಕುಲನಾಶ","ವಂಶಕ್ಷಯ","ಉತ್ಪಾತ","ಕಾಲ","ಸೌಮ್ಯ","ಕೋಮಲ","ಶೀತಲ","ಕರಾಲದಂಷ್ಟ್ರ","ಚಂದ್ರಮುಖೀ","ಪ್ರವೀಣ","ಕಾಲಪಾವಕ","ದಂಡಾಯುಧ","ನಿರ್ಮಲ","ಶುಭ","ಅಶುಭ","ಅತಿಶೀತಲ","ಸುಧಾಪಯೋಧಿ","ಭ್ರಮಣ","ಇಂದುರೇಖಾ","ನಿಧಿ"];
var D60_BENEFIC=[0,0,1,1,1,1,0,0,0,0,0,0,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,1,1,0,0,1,1,0,1,1,0,1,1];

function d60Info(lon){
  var s=Math.floor(lon/30),deg=lon%30,p=Math.floor(deg*2);
  var idx=(s%2===0)?p:(59-p);
  return {num:p+1,idx:idx,name:K(D60_EN[idx],D60_KN[idx]),good:!!D60_BENEFIC[idx],sign:(s+p)%12};
}

/* Sripati Bhava Chalita Cusps (12 Bhava Madhyas & Sandhis) */
function computeBhavaChalita(c){
  var jd=c.jd,lat=c.inp.lat,lon=c.inp.lon,ay=c.ayanamsa;
  var T=(jd-2451545)/36525;
  var ramc=norm(280.46061837+360.98564736629*(jd-2451545)+0.000387933*T*T+lon);
  var eps=23.439291-0.0130042*T;
  var mcTrop=norm(Math.atan2(sind(ramc),cosd(ramc)*cosd(eps))/D2R);
  var mc=norm(mcTrop-ay);
  var asc=c.asc;
  var ic=norm(mc+180);
  var dsc=norm(asc+180);
  /* Sripati trisection of the 4 quadrants between cardinal cusps (1=Asc, 4=IC, 7=Dsc, 10=MC) */
  function arc(a,b){return norm(b-a)}
  var q1=arc(asc,ic)/3,q2=arc(ic,dsc)/3,q3=arc(dsc,mc)/3,q4=arc(mc,asc)/3;
  var madhya=[
    asc,
    norm(asc+q1),
    norm(asc+2*q1),
    ic,
    norm(ic+q2),
    norm(ic+2*q2),
    dsc,
    norm(dsc+q3),
    norm(dsc+2*q3),
    mc,
    norm(mc+q4),
    norm(mc+2*q4)
  ];
  var sandhi=[];
  for(var i=0;i<12;i++){
    var prev=madhya[(i+11)%12],cur=madhya[i];
    sandhi.push(norm(prev+arc(prev,cur)/2));
  }
  function bhavaOf(plon){
    for(var i=0;i<12;i++){
      var s0=sandhi[i],s1=sandhi[(i+1)%12];
      var span=arc(s0,s1),dist=arc(s0,plon);
      if(dist<span)return i+1;
    }
    return 1;
  }
  var asSign=signOf(asc);
  var planets={};
  ORDER.forEach(function(k){
    var b=bhavaOf(c.g[k].lon);
    var rashiHouse=((signOf(c.g[k].lon)-asSign+12)%12)+1;
    planets[k]={bhava:b,rashiHouse:rashiHouse,shifted:(b!==rashiHouse)};
  });
  return {madhya:madhya,sandhi:sandhi,mc:mc,planets:planets};
}

/* Jaimini Chara Karakas (7-karaka scheme: Su..Sa sorted by degree within sign) & Arudha Lagna */
var KARAKA_EN=["Ātmakāraka (AK)","Amātyakāraka (AmK)","Bhrātṛkāraka (BK)","Mātṛkāraka (MK)","Putrakāraka (PK)","Jñātikāraka (GK)","Dārakāraka (DK)"];
var KARAKA_KN=["ಆತ್ಮಕಾರಕ (AK)","ಅಮಾತ್ಯಕಾರಕ (AmK)","ಭ್ರಾತೃಕಾರಕ (BK)","ಮಾತೃಕಾರಕ (MK)","ಪುತ್ರಕಾರಕ (PK)","ಜ್ಞಾತಿಕಾರಕ (GK)","ದಾರಕಾರಕ (DK)"];
function jaiminiInfo(c){
  var arr=["Su","Mo","Ma","Me","Ju","Ve","Sa"].map(function(k){
    return {k:k,deg:c.g[k].lon%30};
  });
  arr.sort(function(a,b){return b.deg-a.deg});
  var map={};
  arr.forEach(function(it,idx){
    map[it.k]={idx:idx,en:KARAKA_EN[idx],kn:KARAKA_KN[idx],deg:it.deg};
  });
  /* Arudha Lagna (AL): count from Lagna sign to Lagna lord's sign, then count same distance from Lagna lord */
  var asS=signOf(c.asc),lord=SIGN_LORD[asS],lS=signOf(c.g[lord].lon);
  var dist=(lS-asS+12)%12;
  var al=(lS+dist)%12;
  if(al===asS||al===(asS+6)%12)al=(al+9)%12; /* classical exception: 1st or 7th shifts by 10 signs */
  /* Upapada Lagna (UL): Arudha of 12th house */
  var h12=(asS+11)%12,l12=SIGN_LORD[h12],l12S=signOf(c.g[l12].lon);
  var d12=(l12S-h12+12)%12,ul=(l12S+d12)%12;
  if(ul===h12||ul===(h12+6)%12)ul=(ul+9)%12;
  return {list:arr,map:map,al:al,ul:ul};
}

/* Planetary Dignity & Combustion (Asta) */
var MOOL={Su:[4,0,20],Mo:[1,3,30],Ma:[0,0,12],Me:[5,15,20],Ju:[8,0,10],Ve:[6,0,15],Sa:[10,0,20]};
var COMBUST_ORB={Mo:12,Ma:17,Me:14,Ju:11,Ve:10,Sa:15};
function planetStatus(c,k){
  if(k==="As")return [];
  var lon=c.g[k].lon,s=signOf(lon),deg=lon%30,tags=[];
  if(EXALT[k]===s)tags.push({cls:"ex",tx:K("Exalted","ಉಚ್ಚ")});
  else if(EXALT[k]!==undefined&&(EXALT[k]+6)%12===s)tags.push({cls:"db",tx:K("Debilitated","ನೀಚ")});
  else if(MOOL[k]&&MOOL[k][0]===s&&deg>=MOOL[k][1]&&deg<MOOL[k][2])tags.push({cls:"ow",tx:K("Mūlatrikoṇa","ಮೂಲತ್ರಿಕೋಣ")});
  else if(SIGN_LORD[s]===k)tags.push({cls:"ow",tx:K("Own sign","ಸ್ವಕ್ಷೇತ್ರ")});
  /* Vargottama: same sign in D1 and D9 */
  if(signOf(lon)===navSign(lon))tags.push({cls:"ex",tx:K("Vargottama","ವರ್ಗೋತ್ತಮ")});
  /* Combustion (Asta) */
  if(COMBUST_ORB[k]){
    var diff=Math.abs(norm180(lon-c.g.Su.lon));
    var orb=COMBUST_ORB[k];
    if((k==="Me"||k==="Ve")&&c.g[k].retro)orb-=2;
    if(diff<=orb)tags.push({cls:"db",tx:K("Combust","ಅಸ್ತ")});
  }
  return tags;
}

var chartStyle=store("jd-style")||"north";
var ASPN={Su:[7],Mo:[7],Me:[7],Ve:[7],Ma:[4,7,8],Ju:[5,7,9],Sa:[3,7,10],Ra:[5,7,9],Ke:[5,7,9]};
var selVarga=store("jd-varga")||"bhava";
var showAllVargas=false;
function signFn(divisional){
  if(divisional===true)return navSign;
  if(typeof divisional==="number")return function(l){return vargaSign(l,divisional)};
  return signOf;
}
function aspSigns(k,sign){return ASPN[k].map(function(n){return (sign+n-1)%12})}
function hlFor(g,divisional){
  if(!selP)return null;
  var own=signFn(divisional)(g[selP].lon);
  return {own:own,asp:aspSigns(selP,own)};
}
function buildChart(g,asc,divisional,title){
  var items=[],i;
  for(i=0;i<12;i++)items.push([]);
  var sf=signFn(divisional),lagna=sf(asc);
  items[lagna].push(ab("As"));
  ORDER.forEach(function(k){items[sf(g[k].lon)].push({k:k,s:planetLabel(k,g[k])})});
  var hl=hlFor(g,divisional);
  return chartStyle==="north"?northChart(items,lagna,title,hl):southChart(items,lagna,title,title,hl);
}
function buildBhavaChalitaChart(c,title){
  var bc=computeBhavaChalita(c),lagna=signOf(c.asc),items=[],i;
  for(i=0;i<12;i++)items.push([]);
  items[lagna].push(ab("As"));
  ORDER.forEach(function(k){
    var bh=bc.planets[k].bhava;
    var sg=(lagna+bh-1)%12;
    var lbl=planetLabel(k,c.g[k])+(bc.planets[k].shifted?"*":"");
    items[sg].push({k:k,s:lbl});
  });
  var hl=null;
  if(selP){
    var own=(lagna+bc.planets[selP].bhava-1)%12;
    hl={own:own,asp:aspSigns(selP,own)};
  }
  return chartStyle==="north"?northChart(items,lagna,title,hl):southChart(items,lagna,title,title,hl);
}
function ord(n){
  if(lang==="kn")return n+"ನೇ";
  var v=n%100;if(v>=11&&v<=13)return n+"th";
  return n+(["th","st","nd","rd"][n%10]||"th");
}
function drishtiPanel(c,divisional,title){
  var g=c.g,sf=signFn(divisional),lagna=sf(c.asc),own=sf(g[selP].lon),h="";
  function hs(sg){return ((sg-lagna+12)%12)+1}
  function occ(sg){
    var a=[];
    if(sg===lagna)a.push(ab("As"));
    ORDER.forEach(function(k){if(k!==selP&&sf(g[k].lon)===sg)a.push(ab(k))});
    return a;
  }
  h+='<div><h3>'+esc(title)+'</h3><p style="margin:0 0 6px">'+t("dr_in",{p:'<b>'+gn(selP)+'</b>',r:'<b>'+rn(own)+'</b>',h:hs(own)})+'</p>';
  h+='<div class="muted" style="font-size:13px">'+t("dr_sees")+'</div><ul>';
  ASPN[selP].forEach(function(n){
    var sg=(own+n-1)%12,o=occ(sg);
    var axisNote=((selP==="Ra"||selP==="Ke")&&n===7)?' <span class="muted">('+K("180° axis","180° ಅಕ್ಷ")+')</span>':'';
    h+='<li><span class="k">'+ord(n)+'</span> → <b>'+rn(sg)+'</b> ('+t("dr_house")+' '+hs(sg)+')'+axisNote+' · <span class="muted">'+t("dr_there")+'</span> '+(o.length?o.join(", "):'<span class="muted">'+t("dr_empty")+'</span>')+'</li>';
  });
  h+='</ul>';
  var by=[];
  ORDER.forEach(function(k){if(k!==selP&&aspSigns(k,sf(g[k].lon)).indexOf(own)>-1)by.push(gn(k))});
  h+='<div style="font-size:14px"><span class="muted">'+t("dr_by")+'</span> '+(by.length?by.join(", "):t("dr_none"))+'</div></div>';
  return h;
}
function extraChartHtml(c){
  var g=c.g;
  if(selVarga==="bhava"){
    var tBhava=K("Bhāva Chalita (Śrīpati)","ಭಾವ ಚಲಿತ ಕುಂಡಲಿ (ಶ್ರೀಪತಿ)");
    return '<div><h3>'+tBhava+'</h3>'+buildBhavaChalitaChart(c,tBhava)+'</div>';
  }
  if(selVarga==="chandra"){
    var tCh=K("Chandra Kuṇḍali (Moon Chart)","ಚಂದ್ರ ಕುಂಡಲಿ");
    return '<div><h3>'+tCh+'</h3>'+buildChart(g,g.Mo.lon,1,tCh)+'</div>';
  }
  if(selVarga==="surya"){
    var tSu=K("Sūrya Kuṇḍali (Sun Chart)","ಸೂರ್ಯ ಕುಂಡಲಿ");
    return '<div><h3>'+tSu+'</h3>'+buildChart(g,g.Su.lon,1,tSu)+'</div>';
  }
  var D=+selVarga||60;
  var vo=VARGAS.filter(function(v){return v.d===D})[0]||{d:60,en:"Ṣaṣṭiaṁśa (D60)",kn:"ಷಷ್ಟಿಯಾಂಶ (D60)"};
  var vTitle=K(vo.en.split(" — ")[0],vo.kn.split(" — ")[0]);
  return '<div><h3>'+vTitle+'</h3>'+buildChart(g,c.asc,D,vTitle)+'</div>';
}
function allVargasGridHtml(c){
  if(!showAllVargas)return "";
  var g=c.g,h='<div class="varga-grid">';
  h+='<div class="varga-item"><h4>'+K("Bhāva Chalita (Śrīpati)","ಭಾವ ಚಲಿತ (ಶ್ರೀಪತಿ)")+'</h4>'+buildBhavaChalitaChart(c,K("Bhāva Chalita","ಭಾವ ಚಲಿತ"))+'</div>';
  h+='<div class="varga-item"><h4>'+K("Chandra Kuṇḍali (Moon)","ಚಂದ್ರ ಕುಂಡಲಿ")+'</h4>'+buildChart(g,g.Mo.lon,1,K("Chandra Kuṇḍali","ಚಂದ್ರ ಕುಂಡಲಿ"))+'</div>';
  VARGAS.forEach(function(v){
    var lbl=K(v.en,v.kn);
    h+='<div class="varga-item"><h4>'+esc(lbl)+'</h4>'+buildChart(g,c.asc,v.d,lbl)+'</div>';
  });
  return h+'</div>';
}
function chartsHtml(c){
  var g=c.g;
  var opts='<option value="bhava"'+(selVarga==="bhava"?' selected':'')+'>'+K("Bhāva Chalita (Śrīpati)","ಭಾವ ಚಲಿತ ಕುಂಡಲಿ (ಶ್ರೀಪತಿ)")+'</option>'+
    '<option value="chandra"'+(selVarga==="chandra"?' selected':'')+'>'+K("Chandra Kuṇḍali (Moon Chart)","ಚಂದ್ರ ಕುಂಡಲಿ")+'</option>'+
    '<option value="surya"'+(selVarga==="surya"?' selected':'')+'>'+K("Sūrya Kuṇḍali (Sun Chart)","ಸೂರ್ಯ ಕುಂಡಲಿ")+'</option>';
  VARGAS.forEach(function(v){
    if(v.d===1||v.d===9)return;
    opts+='<option value="'+v.d+'"'+(String(selVarga)===String(v.d)?' selected':'')+'>'+esc(K(v.en,v.kn))+'</option>';
  });
  var bar='<div class="varga-bar noprint"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><label style="margin:0;font-weight:600">'+K("3rd Chart (Varga / Bhāva):","3ನೇ ಕುಂಡಲಿ (ವರ್ಗ / ಭಾವ):")+'</label><select id="vargaSel">'+opts+'</select></div>'+
    '<button type="button" class="btn ghost sm" id="allVargasBtn">'+(showAllVargas?K("Hide All D1–D60 Charts","ಎಲ್ಲಾ D1–D60 ಕುಂಡಲಿ ಅಡಗಿಸಿ"):K("View All 16 Vargas (D1–D60) + Bhāva","ಎಲ್ಲಾ 16 ವರ್ಗ (D1–D60) + ಭಾವ ನೋಡಿ"))+'</button></div>';
  var main='<div class="charts"><div><h3>'+t("rashi_chart")+'</h3>'+buildChart(g,c.asc,false,t("rashi_chart"))+'</div><div><h3>'+t("nav_chart")+'</h3>'+buildChart(g,c.asc,true,t("nav_chart"))+'</div>'+extraChartHtml(c)+'</div>';
  return bar+main+allVargasGridHtml(c);
}
function drishtiHtml(c){
  var h='<div class="chips noprint">';
  ORDER.forEach(function(k){h+='<button class="chip'+(k===selP?' on':'')+'" data-p="'+k+'">'+(PLANET_MODE==="image"?planetIcon(k,18,gn(k))+' ':'')+gn(k)+'</button>'});
  h+='</div>';
  if(!selP)return h+'<p class="note" style="margin-top:4px">'+t("dr_hint")+'</p>';
  h+='<div class="drishti"><h3>'+t("dr_title",{p:gn(selP)})+'</h3>';
  h+='<p class="muted" style="font-size:13px;margin:0 0 8px"><span class="lg o"></span>'+t("dr_own")+' &nbsp; <span class="lg a"></span>'+t("dr_asp")+' &nbsp; <a href="#" id="drClear" class="noprint">'+t("dr_clear")+'</a></p>';
  h+='<div class="pair">'+drishtiPanel(c,false,t("rashi_chart"))+drishtiPanel(c,true,t("nav_chart"))+'</div>';
  h+='<p class="note">'+t("dr_note")+'</p></div>';
  return h;
}
function drawCharts(c){
  $("#chartsBox").innerHTML=chartsHtml(c);
  $("#drishtiBox").innerHTML=drishtiHtml(c);
  bindDrishti(c);
}
function pickPlanet(c,k){selP=(selP===k)?null:k;drawCharts(c)}
function bindDrishti(c){
  $$("#chartsBox [data-p]").forEach(function(el){el.onclick=function(){pickPlanet(c,el.getAttribute("data-p"))}});
  $$("#drishtiBox .chip").forEach(function(el){el.onclick=function(){pickPlanet(c,el.dataset.p)}});
  var cl=$("#drClear");if(cl)cl.onclick=function(e){e.preventDefault();selP=null;drawCharts(c)};
  var vs=$("#vargaSel");if(vs)vs.onchange=function(){selVarga=this.value;store("jd-varga",selVarga);drawCharts(c)};
  var av=$("#allVargasBtn");if(av)av.onclick=function(){showAllVargas=!showAllVargas;drawCharts(c)};
}

