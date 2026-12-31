/* Sanatana Panchanga — Private QR match key, QR drawing/scanning and private result */
"use strict";
/* ---------- match key (QR payload) ----------
   JDM2: the full Kundali of the default profile (9 grahas + Lagna, to 1 arc-minute),
   scrambled so that ordinary QR readers show no readable details.
   Scrambling is NOT encryption: the app's source is public. No birth date, time or place
   is stored, but planet positions could let a skilled person work them out. */
function crc16(s){var c=0xFFFF,i,j;for(i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(j=0;j<8;j++)c=(c&0x8000)?(((c<<1)^0x1021)&0xFFFF):((c<<1)&0xFFFF)}return ("000"+c.toString(16)).slice(-4)}

var QR_GRAHAS=["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra","Ke"];
function scramble(s){
  var x=0x5A17,o="",i;
  for(i=0;i<s.length;i++){x=(x*25173+13849)&0xFFFF;o+=String.fromCharCode(s.charCodeAt(i)^(x>>8))}
  return o;
}
function packBody(body){return "JDM2:"+btoa(scramble(body)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unpackBody(str){
  try{return scramble(atob(str.slice(5).replace(/-/g,"+").replace(/_/g,"/")))}catch(e){return ""}
}
/* floor to the arc-minute: sign, nakshatra, pada and navamsa borders are whole minutes */
function toMin(lon){return Math.floor((((lon%360)+360)%360)*60)%21600}

function tokenOf(C,role,showName){
  var retro=0,pos=QR_GRAHAS.map(function(k,i){if(C.g[k].retro)retro|=1<<i;return toMin(C.g[k].lon).toString(36)});
  pos.push(toMin(C.asc).toString(36));
  var nm=(showName&&C.inp.name)?encodeURIComponent(Array.from(C.inp.name).slice(0,12).join("")):"";
  var body=[role||"-",AYC[C.inp.ayan]||"l",pos.join("."),retro.toString(36),nm].join(";");
  return packBody(body+";"+crc16(body));
}
function parseToken(str){
  if(typeof str!=="string"||str.length>600)return null;
  str=str.trim();
  if(str.indexOf("JDM1;")===0)return parseOldToken(str);
  if(str.indexOf("JDM2:")!==0)return null;
  var a=unpackBody(str).split(";");
  if(a.length!==6||crc16(a.slice(0,5).join(";"))!==a[5])return null;
  var role=a[0],ay=AYR[a[1]],nm="",retro=parseInt(a[3],36);
  var pos=a[2].split(".").map(function(v){return /^[0-9a-z]{1,3}$/.test(v)?parseInt(v,36):-1});
  if(["G","B","-"].indexOf(role)<0||!ay||pos.length!==10||!(retro>=0&&retro<512))return null;
  if(!pos.every(function(m){return m>=0&&m<21600}))return null;
  try{nm=decodeURIComponent(a[4])}catch(e){nm=""}
  return {full:true,role:role==="-"?"":role,pos:pos,retro:retro,ay:ay,name:nm.slice(0,12)};
}
/* older v14 codes (Moon, Mars and Lagna only) still scan */
function parseOldToken(str){
  var a=str.split(";");
  if(a.length!==9||crc16(a.slice(0,8).join(";"))!==a[8].toLowerCase())return null;
  var role=a[1],p=+a[2],h=+a[3],ms=+a[4],as=+a[5],ay=a[6],nm="";
  if(["G","B","-"].indexOf(role)<0)return null;
  if(!(Number.isInteger(p)&&p>=0&&p<108&&(h===0||h===1)&&Number.isInteger(ms)&&ms>=0&&ms<12&&Number.isInteger(as)&&as>=0&&as<12&&AYR[ay]))return null;
  try{nm=decodeURIComponent(a[7])}catch(e){nm=""}
  return {role:role==="-"?"":role,p:p,h:h,ms:ms,as:as,ay:AYR[ay],name:nm.slice(0,12)};
}
/* rebuild the chart for matching; it is held in memory only and never displayed */
function synthChart(tk){
  if(tk.full){
    var g={};
    QR_GRAHAS.forEach(function(k,i){g[k]={lon:(tk.pos[i]+0.5)/60,retro:!!(tk.retro&(1<<i))}});
    return {g:g,asc:(tk.pos[9]+0.5)/60};
  }
  var sp=360/108,sg=Math.floor(tk.p/9),k=tk.p%9,lo=k*sp,hi=(k+1)*sp;
  if(lo<15&&hi>15){if(tk.h)hi=15;else lo=15}
  return {g:{Mo:{lon:sg*30+(lo+hi)/2},Ma:{lon:tk.ms*30+15}},asc:tk.as*30+15};
}

/* further full-Kundali checks, reported as verdicts only: no signs, planets or houses */
function privateChecks(G,B,R){
  function harmony(a,b){var d=((a-b+12)%12)+1,r=d>6?13-d:d;return d===1||d===7||r===3||r===4||r===5}
  function papa(C){var as=msign(C.asc);return ["Su","Ma","Sa","Ra","Ke"].filter(function(k){return [1,2,4,7,8,12].indexOf(((msign(C.g[k].lon)-as+12)%12)+1)>-1}).length}
  var gL=msign(G.asc),bL=msign(B.asc);
  return [
    [K("Rajju","ರಜ್ಜು"),RAJJU_OF[R.gN.n]!==RAJJU_OF[R.bN.n]],
    [K("Vedha","ವೇಧ"),!isVedha(R.gN.n,R.bN.n)],
    [K("Lagna harmony","ಲಗ್ನ ಹೊಂದಾಣಿಕೆ"),harmony(gL,bL)],
    [K("7th house lords","7ನೇ ಭಾವಾಧಿಪತಿಗಳು"),maitri(SIGN_LORD[(gL+6)%12],SIGN_LORD[(bL+6)%12]).s>=4],
    [K("Navāṁśa (D9) harmony","ನವಾಂಶ (D9) ಹೊಂದಾಣಿಕೆ"),harmony(navSign(G.g.Mo.lon),navSign(B.g.Mo.lon))],
    [K("Upapada Lagna","ಉಪಪದ ಲಗ್ನ"),harmony(jaiminiInfo(G).ul,jaiminiInfo(B).ul)],
    [K("Pāpa-sāmya (balance)","ಪಾಪ ಸಾಮ್ಯ"),Math.abs(papa(G)-papa(B))<=1]
  ];
}

/* ---------- QR drawing / camera / image decoding ---------- */
var shareName=store("jd-sharename")==="1",camStream=null,camRAF=0,lastPriv=null;
function drawQrCanvas(cv,text){
  var qr=qrcode(0,"M");qr.addData(text);qr.make();
  var n=qr.getModuleCount(),sc=8,qz=4,size=(n+qz*2)*sc,cx=cv.getContext("2d"),r,c;
  cv.width=cv.height=size;cx.fillStyle="#fff";cx.fillRect(0,0,size,size);cx.fillStyle="#000";
  for(r=0;r<n;r++)for(c=0;c<n;c++)if(qr.isDark(r,c))cx.fillRect((c+qz)*sc,(r+qz)*sc,sc,sc);
}
function stopCam(){
  if(camRAF){cancelAnimationFrame(camRAF);camRAF=0}
  if(camStream){camStream.getTracks().forEach(function(tr){tr.stop()});camStream=null}
  var b=$("#camBox");if(b)b.style.display="none";
}
function startCam(){
  var err=$("#scanErr");err.textContent="";
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){err.textContent=t("q_err_cam");return}
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}).then(function(st){
    camStream=st;
    var v=$("#camVideo"),cv=$("#camCanvas"),cx=cv.getContext("2d",{willReadFrequently:true});
    v.srcObject=st;v.setAttribute("playsinline","");v.muted=true;
    var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
    $("#camBox").style.display="block";$("#camMsg").textContent=t("q_cam_help");
    function tick(){
      if(!camStream)return;
      if(v.readyState>=2&&v.videoWidth){
        var sc=Math.min(1,640/v.videoWidth);
        cv.width=Math.round(v.videoWidth*sc);cv.height=Math.round(v.videoHeight*sc);
        cx.drawImage(v,0,0,cv.width,cv.height);
        var im=cx.getImageData(0,0,cv.width,cv.height),r=jsQR(im.data,im.width,im.height,{inversionAttempts:"dontInvert"});
        if(r&&r.data&&handleCode(r.data)){stopCam();return}
      }
      camRAF=requestAnimationFrame(tick);
    }
    camRAF=requestAnimationFrame(tick);
  }).catch(function(){err.textContent=t("q_err_cam")});
}
function decodeFile(file){
  var img=new Image(),url=URL.createObjectURL(file);
  img.onload=function(){
    var found=null,dims=[1000,640,1600,400],i,w,h,sc,cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true});
    for(i=0;i<dims.length&&!found;i++){
      sc=Math.min(1,dims[i]/Math.max(img.width,img.height));
      w=Math.max(1,Math.round(img.width*sc));h=Math.max(1,Math.round(img.height*sc));
      cv.width=w;cv.height=h;cx.fillStyle="#fff";cx.fillRect(0,0,w,h);cx.drawImage(img,0,0,w,h);
      found=jsQR(cx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:"attemptBoth"});
    }
    URL.revokeObjectURL(url);
    if(!found){$("#scanErr").textContent=t("q_err_noimg");return}
    handleCode(found.data);
  };
  img.onerror=function(){URL.revokeObjectURL(url);$("#scanErr").textContent=t("q_err_noimg")};
  img.src=url;
}

/* ---------- QR card ---------- */
function recents(){try{var a=JSON.parse(store("jd-recent")||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function drawQR(){
  stopCam();
  var box=$("#qrBox");if(!box)return;
  var d=getDefault(),h="",tk="";
  h+='<div class="card noprint"><h2>'+t("q_title")+' <span class="badge mid">BETA</span></h2><p class="muted" style="margin:0">'+t("q_intro")+'</p></div>';
  h+='<div class="card noprint"><h2>'+t("q_mine")+'</h2>';
  if(d&&!tuOf(d)){try{tk=tokenOf(compute(d),roleOf(d),shareName)}catch(e){tk=""}}
  if(d&&tuOf(d)){
    h+='<p class="err">'+K("The default profile has no reliable birth time. The match QR carries the Lagna, so it cannot be made until the time is added.","ಡೀಫಾಲ್ಟ್ ಪ್ರೊಫೈಲ್‌ಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಜನ್ಮ ಸಮಯವಿಲ್ಲ. ಹೊಂದಾಣಿಕೆ QR ನಲ್ಲಿ ಲಗ್ನ ಇರುತ್ತದೆ; ಸಮಯ ಸೇರಿಸುವವರೆಗೆ ಅದನ್ನು ಮಾಡಲಾಗುವುದಿಲ್ಲ.")+'</p><div class="btns"><button class="btn sm" id="qrGo">'+t("q_goprofile")+'</button></div>';
  }else if(!d||!tk){
    h+='<p class="muted">'+t("q_nodefault")+'</p><div class="btns"><button class="btn sm" id="qrGo">'+t("q_goprofile")+'</button></div>';
  }else{
    h+='<div class="qrwrap"><canvas id="qrCanvas" class="qrcanvas" role="img" aria-label="QR"></canvas><div>'+
      '<p style="margin:0 0 6px"><b>'+esc(d.name||t("unnamed"))+'</b> <span class="badge ok">'+t("is_default")+'</span>'+(roleOf(d)?' <span class="badge mid">'+roleLabel(roleOf(d))+'</span>':'')+'</p>'+
      (roleOf(d)?'':'<p class="err" style="margin:4px 0">'+t("q_role_warn")+'</p>')+
      '<label class="chk"><input type="checkbox" id="shareName"'+(shareName?' checked':'')+'> '+t("q_share_name")+'</label>'+
      '<ul class="tips"><li>🔒 '+t("q_shares")+'</li><li>✖ '+t("q_noshares")+'</li></ul>'+
      '<div class="btns"><button class="btn sm" id="qrDl">'+t("q_download")+'</button><button class="btn ghost sm" id="qrCp">'+t("q_copy")+'</button></div>'+
      '<input id="qrText" class="codebox" readonly value="'+esc(tk)+'" style="margin-top:10px"></div></div>';
  }
  h+='</div>';
  h+='<div class="card noprint"><h2>'+t("q_scan_title")+'</h2>'+
    '<div class="btns" style="margin-top:0"><button class="btn" id="scanCam">'+t("q_scan_cam")+'</button><button class="btn ghost" id="scanImg">'+t("q_scan_img")+'</button><button class="btn ghost" id="scanReset" type="button">↺ '+t("reset_btn")+'</button><input type="file" id="scanFile" accept="image/*" style="display:none"></div>'+
    '<div class="camBox" id="camBox" style="display:none"><video id="camVideo" playsinline muted></video><canvas id="camCanvas" style="display:none"></canvas><p class="muted" id="camMsg" style="margin:6px 0"></p><button class="btn ghost sm" id="camStop">'+t("q_stop")+'</button></div>'+
    '<label>'+t("q_scan_paste")+'</label><div style="display:grid;grid-template-columns:1fr auto;gap:8px"><input id="pasteCode" class="codebox" placeholder="'+esc(t("q_paste_ph"))+'"><button class="btn sm" id="pasteGo">'+t("q_paste_go")+'</button></div>'+
    '<div class="err" id="scanErr"></div></div>';
  var rc=recents();
  if(rc.length){
    h+='<div class="card noprint"><h2>'+t("recent")+'</h2>'+rc.map(function(x){
      var dt=new Date(x.t);return '<div class="hist"><span>'+esc(x.n||t("q_anon"))+' · '+dt.toLocaleDateString()+'</span><b>'+fnum(x.s)+' / 36</b></div>';
    }).join("")+'<div class="btns"><button class="btn ghost sm" id="recClear">'+t("clear")+'</button></div></div>';
  }
  box.innerHTML=h;
  var cv=$("#qrCanvas");if(cv&&tk)drawQrCanvas(cv,tk);
  var g=$("#qrGo");if(g)g.onclick=function(){var tb=$('.tabs button[data-t="chart"]');if(tb)tb.click()};
  var sn=$("#shareName");if(sn)sn.onchange=function(){shareName=sn.checked;store("jd-sharename",shareName?"1":"0");drawQR()};
  var dl=$("#qrDl");if(dl)dl.onclick=function(){
    $("#qrCanvas").toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="jyotisha-match-qr.png";a.click()});
  };
  var cp=$("#qrCp");if(cp)cp.onclick=function(){
    var inp=$("#qrText");inp.select();
    var done=function(){cp.textContent=t("q_copied");setTimeout(function(){cp.textContent=t("q_copy")},1500)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(inp.value).then(done,function(){try{document.execCommand("copy");done()}catch(e){}});
    else{try{document.execCommand("copy");done()}catch(e){}}
  };
  $("#scanCam").onclick=startCam;
  $("#camStop").onclick=stopCam;
  $("#scanImg").onclick=function(){$("#scanFile").click()};
  $("#scanReset").onclick=function(){
    stopCam();lastPriv=null;
    var po=$("#privOut");if(po)po.innerHTML="";
    var pc=$("#pasteCode");if(pc)pc.value="";
    $("#scanErr").textContent="";
    var mr=$("#mResetBtn");if(mr)mr.click();
    try{prefillMatch()}catch(e){}
    showUndoToast(K("QR matching reset","QR ಹೊಂದಾಣಿಕೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ"));
  };
  $("#scanFile").onchange=function(){var f=this.files[0];this.value="";if(f)decodeFile(f)};
  $("#pasteGo").onclick=function(){handleCode($("#pasteCode").value)};
  var rcl=$("#recClear");if(rcl)rcl.onclick=function(){store("jd-recent","[]");drawQR()};
}

/* ---------- scanned code → private result ---------- */
function handleCode(text){
  $("#scanErr").textContent="";
  var tk=parseToken(text);
  if(!tk){$("#scanErr").textContent=t("q_err_bad");return false}
  var d=getDefault();
  if(!d){$("#scanErr").textContent=t("q_err_nodef");return false}
  var mine=roleOf(d),theirs=tk.role;
  if((mine==="G"&&theirs==="B")||(mine==="B"&&theirs==="G")){showPrivate(tk,theirs,true)}
  else askRole(tk,mine);
  return true;
}
function askRole(tk,mine){
  var pre=mine==="G"?"B":(mine==="B"?"G":"");
  lastPriv=null;
  $("#privOut").innerHTML='<div class="card priv noprint"><h2>'+t("r_title")+' <span class="badge mid">BETA</span></h2><p>'+t("q_role_note")+'</p><div class="rolepick">'+
    '<button class="btn'+(pre==="G"?'':' ghost')+'" data-r="G">'+t("q_is_groom")+'</button><button class="btn'+(pre==="B"?'':' ghost')+'" data-r="B">'+t("q_is_bride")+'</button></div></div>';
  $$("#privOut [data-r]").forEach(function(b){b.onclick=function(){showPrivate(tk,b.dataset.r,true)}});
  $("#privOut").scrollIntoView({behavior:"smooth",block:"start"});
}
var MAHENDRA=[4,7,10,13,16,19,22,25];
function showPrivate(tk,theirRole,isNew){
  var d=getDefault();if(!d)return;
  var C=compute(d),O=synthChart(tk);
  var G=theirRole==="G"?O:C,B=theirRole==="G"?C:O,R=matchCalc(G,B);
  lastPriv={tk:tk,role:theirRole};
  var flagged=privateDoshas(R);
  $("#privOut").innerHTML=privateHtml(R,tk,d,flagged,tk.full?privateChecks(G,B,R):null);
  if(isNew){
    var rc=recents();rc.unshift({t:Date.now(),n:tk.name,s:R.effective});
    store("jd-recent",JSON.stringify(rc.slice(0,10)));
    drawQR();
    $("#privOut").scrollIntoView({behavior:"smooth",block:"start"});
  }
}
function manState(R){
  var g=R.manglik.g.status,b=R.manglik.b.status;
  if(g===0&&b===0)return "none";
  if(g>0&&b>0)return "both";
  return (g>0?g:b)===1?"mild":"one";
}
function privateDoshas(R){
  var f=[];
  ["nadi","bhakoot","gana"].forEach(function(k){var x=R.dosha[k];if(x.present&&!x.cancel)f.push(k)});
  var m=manState(R);if(m==="one"||m==="mild")f.push("manglik");
  return f;
}
function privateYogas(R){
  var y=[],k=R.k,c=k.tara.c1;
  if(k.nadi.s===8)y.push("y_nadi");
  if(k.bhakoot.s===7)y.push("y_bhakoot");
  if(k.gana.s===6)y.push("y_gana");
  if(k.maitri.s===5)y.push("y_maitri");
  if(k.yoni.s===4)y.push("y_yoni");
  if(k.vashya.s===2)y.push("y_vashya");
  if(k.tara.s===3)y.push("y_tara");
  if(MAHENDRA.indexOf(c)>-1)y.push("y_mahendra");
  if(c>=13)y.push("y_stree");
  var m=manState(R);
  if(m==="none")y.push("y_kuja0");else if(m==="both")y.push("y_kuja2");
  return y;
}
function privateHtml(R,tk,d,flagged,checks){
  var lvl=levelOf(R.total),effLvl=levelOf(R.effective),h="";
  h+='<div class="card priv"><h2>'+t("r_title")+' <span class="badge mid">BETA</span></h2>'+
    '<p class="lockline"><span>🔒</span><span>'+t("r_private_note")+'</span></p>'+
    '<p style="margin:0"><b>'+t("r_with",{n:esc(tk.name||t("q_anon"))})+'</b></p>';
  if(tk.ay!==d.ayan)h+='<p class="err">'+t("ay_warn")+'</p>';
  h+='<div class="score"><span class="muted">'+t("total")+'</span><big>'+fnum(R.total)+'<small style="font-size:22px;color:var(--muted)"> / 36</small></big><div class="lvl '+lvl+'">'+t("lvl_"+lvl)+'</div>';
  if(R.effective!==R.total)h+='<p class="muted" style="margin:8px 0 0">'+t("eff_score")+': <b>'+fnum(R.effective)+' / 36</b> — '+t("lvl_"+effLvl)+'</p>';
  h+='</div><div class="btns noprint"><button class="btn ghost sm" data-print="1">'+ico("print")+"<span class=\"lb\">"+t("print")+"</span>"+'</button></div></div>';
  /* ashtakoota score */
  h+='<div class="card priv"><h2>'+t("r_koota")+'</h2><div class="scroll"><table><tr><th>'+t("th_koota")+'</th><th>'+t("th_score")+'</th><th></th></tr>';
  KEYS.forEach(function(k){
    var x=R.k[k],pct=Math.round(100*x.s/x.max);
    h+='<tr><td><b>'+t("k_"+k)+'</b><div class="muted" style="font-size:12px">'+t("k_"+k+"_m")+'</div></td><td style="white-space:nowrap"><b>'+fnum(x.s)+'</b> / '+x.max+'</td><td style="width:40%"><div class="bar"><i style="width:'+pct+'%"></i></div></td></tr>';
  });
  h+='<tr><td><b>'+t("total")+'</b></td><td style="white-space:nowrap"><b>'+fnum(R.total)+'</b> / 36</td><td></td></tr></table></div></div>';
  /* yogas */
  var ys=privateYogas(R);
  h+='<div class="card priv"><h2>'+t("r_yoga")+'</h2>'+(ys.length?'<ul class="yg">'+ys.map(function(k){return '<li>✔ '+t(k)+'</li>'}).join("")+'</ul>':'<p class="muted">'+t("r_yoga_none")+'</p>')+'</div>';
  /* doshas */
  h+='<div class="card priv"><h2>'+t("r_dosha")+'</h2>';
  [["nadi","d_nadi","dg_nadi"],["bhakoot","d_bhakoot","dg_bhakoot"],["gana","d_gana","dg_gana"]].forEach(function(e){
    var x=R.dosha[e[0]],badge,extra="";
    if(!x.present)badge='<span class="badge ok">'+t("d_absent")+'</span>';
    else if(x.cancel){badge='<span class="badge mid">'+t("d_cancelled")+'</span>';extra='<br><span class="muted">'+t("r_cancelled")+'</span>'}
    else badge='<span class="badge bad">'+t("d_present")+'</span>';
    h+='<div class="dosha"><b>'+t(e[1])+' '+badge+'</b><span class="muted">'+t(e[2])+'</span>'+extra+'</div>';
  });
  var ms=manState(R),mb={none:"ok",both:"ok",mild:"mid",one:"bad"}[ms];
  h+='<div class="dosha"><b>'+t("m_title")+' <span class="badge '+mb+'">'+(ms==="none"?t("d_absent"):(ms==="both"?t("m_both").split(" — ")[0]:t("d_present")))+'</span></b><span class="muted">'+t("dg_man")+'</span><br>'+t("mp_"+ms)+'</div></div>';
  /* full-Kundali checks */
  if(checks){
    h+='<div class="card priv"><h2>'+K("Full Kundali checks","ಪೂರ್ಣ ಕುಂಡಲಿ ಪರಿಶೀಲನೆ")+'</h2>'+checks.map(function(c){
      return '<div class="hist"><span>'+c[0]+'</span><span class="badge '+(c[1]?"ok":"mid")+'">'+(c[1]?K("Favourable","ಅನುಕೂಲ"):K("Check","ಪರಿಶೀಲಿಸಿ"))+'</span></div>';
    }).join("")+'</div>';
  }
  /* precautions */
  var pr=[];
  flagged.forEach(function(k){pr.push(t("p_"+k))});
  if(R.effective<18)pr.push(t("p_low"));
  h+='<div class="card priv"><h2>'+t("r_prec")+'</h2>'+(pr.length?pr.map(function(x){
    var i=x.indexOf(":");return '<div class="prec"><b>'+esc(i>0&&i<40?x.slice(0,i):"")+'</b>'+esc(i>0&&i<40?x.slice(i+1).trim():x)+'</div>';
  }).join(""):'<p>'+t("r_none_prec")+'</p>')+'<p class="note">'+t("r_pending")+' '+t("match_note")+'</p></div>';
  return h;
}


/* hardening */
