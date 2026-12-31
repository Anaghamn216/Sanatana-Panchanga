/* Sanatana Panchanga — Forms and saved-profile management */
"use strict";
/* ---------- forms ---------- */
function readFields(p,ayanId){
  var d=$("#"+p+"date").value.split("-"),tv=$("#"+p+"time").value,tm=tv.split(":");
  var ck=$("#"+p+"timeUnk"),noTime=!tv&&!!ck;           /* only the main form may leave the time empty */
  if(d.length<3||(!noTime&&tm.length<2))throw new Error(t("err_dt"));
  if(noTime)tm=["12","00","00"];                         /* unknown time: calculated for 12:00 noon, Lagna/houses hidden */
  var o={name:$("#"+p+"name").value.trim(),y:+d[0],mo:+d[1],d:+d[2],hh:+tm[0],mm:+tm[1],ss:tm[2]?+tm[2]:0,
    lat:parseFloat($("#"+p+"lat").value),lon:parseFloat($("#"+p+"lon").value),tz:parseFloat($("#"+p+"tz").value),ayan:$("#"+ayanId).value,
    gender:($("#"+p+"gender")||{value:""}).value,cat:($("#"+p+"pcat")||{value:"family"}).value};
  if(ck){if(noTime)o.tu=1;else if(ck.checked)o.ta=1}
  if([o.lat,o.lon,o.tz].some(isNaN))throw new Error(t("err_coords"));
  if(o.y<1900||o.y>2150)throw new Error(t("err_year"));
  if(Math.abs(o.lat)>66)throw new Error(t("err_lat"));
  return o;
}
function fillFields(p,o){
  function z(n){return n<10?"0"+n:n}
  $("#"+p+"name").value=o.name||"";
  $("#"+p+"date").value=o.y+"-"+z(o.mo)+"-"+z(o.d);
  $("#"+p+"time").value=o.tu?"":z(o.hh)+":"+z(o.mm)+(o.ss?":"+z(o.ss):"");
  var ck=$("#"+p+"timeUnk");if(ck){ck.checked=!!(o.tu||o.ta);tuSync()}
  if(!ck&&$("#"+p+"time")){
    var tn=$("#"+p+"tuNote2"),row=$("#"+p+"time").closest(".row2");
    if(!tn&&row){tn=document.createElement("p");tn.id=p+"tuNote2";tn.className="note tuNote";row.parentNode.insertBefore(tn,row.nextSibling)}
    if(o.tu||o.ta){$("#"+p+"time").value="12:00"}
    if(tn){tn.hidden=!(o.tu||o.ta);tn.textContent=(o.tu||o.ta)?K("This profile has no reliable birth time: 12:00 noon is used. Moon-based points (the 36 guṇas) are usually fine, but Lagna-based checks such as Manglik from Lagna are approximate.","ಈ ಪ್ರೊಫೈಲ್‌ಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಜನ್ಮ ಸಮಯ ಇಲ್ಲ: ಮಧ್ಯಾಹ್ನ 12:00 ಬಳಸಲಾಗಿದೆ. ಚಂದ್ರ ಆಧಾರಿತ ಅಂಶಗಳು (36 ಗುಣ) ಸಾಮಾನ್ಯವಾಗಿ ಸರಿ; ಆದರೆ ಲಗ್ನದಿಂದ ಮಂಗಳ ದೋಷದಂತಹ ಲಗ್ನ ಆಧಾರಿತ ಪರಿಶೀಲನೆಗಳು ಅಂದಾಜು."):""}
  }
  $("#"+p+"lat").value=o.lat;$("#"+p+"lon").value=o.lon;$("#"+p+"tz").value=o.tz;
  var ge=$("#"+p+"gender");if(ge)ge.value=o.gender||"";
  var ct=$("#"+p+"pcat");if(ct)ct.value=o.cat||"family";
  syncCity(p);
}
$("#form").onsubmit=function(e){
  e.preventDefault();$("#err").textContent="";
  try{dashaSel=null;render(compute(readFields("","ayan")))}catch(x){$("#err").textContent=x.message}
};

/* ---------- Advanced Profile Management & Saved Profiles ---------- */
var PROF_CATS=[
  ["all","All","ಎಲ್ಲಾ"],
  ["pin","★ Pinned","★ ಮೆಚ್ಚಿನ"],
  ["self","Self","ನನ್ನದು"],
  ["family","Family","ಕುಟುಂಬ"],
  ["match","Match","ಹೊಂದಾಣಿಕೆ"],
  ["client","Client","ಕ್ಲೈಂಟ್"],
  ["other","Other","ಇತರೆ"]
];
var profFilterCat="all",profSearchQ="",editingProfIdx=-1,_lastDeleted=null,_undoTimer=null;
function catLabel(c){
  var f=PROF_CATS.filter(function(x){return x[0]===c})[0];
  return f?K(f[1],f[2]):K("Family","ಕುಟುಂಬ");
}
function enrichProfile(o){
  try{
    var c=compute(o),nk=nakOf(c.g.Mo.lon);
    o.meta={ms:signOf(c.g.Mo.lon),nn:nk.n,np:nk.p,as:signOf(c.asc)};
  }catch(e){}
  var matched=null;
  for(var ci=0;ci<CITIES.length-1;ci++){
    var cc=CITIES[ci];
    if(Math.abs(cc[2]-o.lat)<1e-3&&Math.abs(cc[3]-o.lon)<1e-3&&cc[4]===o.tz){matched=cc;break}
  }
  if(matched){o.placeEn=matched[0];o.placeKn=matched[1]}
  else{delete o.placeEn;delete o.placeKn}
  if(!o.updatedAt)o.updatedAt=Date.now();
  if(!o.uid)o.uid=newUid();
  return o;
}
function profiles(){
  try{
    var arr=JSON.parse(store("jd-profiles")||"[]");
    if(!Array.isArray(arr))return [];
    arr=safeProfileList(arr);
    var _ch=false;arr.forEach(function(p){if(p&&!p.uid){p.uid=newUid();_ch=true}});
    if(_ch)store("jd-profiles",JSON.stringify(arr));
    /* Keep pinned profiles first while preserving relative order */
    var pinned=[],rest=[];
    arr.forEach(function(p){if(p&&p.pin)pinned.push(p);else if(p)rest.push(p)});
    return pinned.concat(rest);
  }catch(e){return[]}
}
function saveProfilesList(arr){
  store("jd-profiles",JSON.stringify(arr));
  ensureDefault(arr);
  drawProfiles();fillProfileSelects();drawQR();
  if(sheetEl&&sheetEl.classList.contains("open"))drawSettings();
}
function showUndoToast(msg,onUndo){
  var el=$("#pmUndoToast");
  if(!el){el=document.createElement("div");el.id="pmUndoToast";el.className="ptoast";document.body.appendChild(el)}
  el.innerHTML='<span>'+esc(msg)+'</span>'+(onUndo?'<button type="button" id="pmUndoBtn">'+K("Undo","ಹಿಂಪಡೆಯಿರಿ")+'</button>':'');
  el.classList.add("on");
  clearTimeout(_undoTimer);
  _undoTimer=setTimeout(function(){el.classList.remove("on")},4800);
  var ub=$("#pmUndoBtn");
  if(ub&&onUndo)ub.onclick=function(){clearTimeout(_undoTimer);el.classList.remove("on");onUndo()};
}
function syncSaveBtnLabel(){
  var sb=$("#saveBtn");if(!sb)return;
  var l=profiles();
  if(editingProfIdx>=0&&l[editingProfIdx]){
    sb.textContent=K("Update profile","ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಿ");
  }else{
    sb.textContent=t("save_profile");
  }
}
function drawProfiles(){
  updateProfBadge();
  var l=profiles(),box=$("#profiles")||$("#shProfList"),cnt=$("#profCount"),tools=$("#pmTools"),qm=$("#pmQuickMatch");
  if(cnt)cnt.textContent=l.length;
  var pcl=$("#pcatLbl");if(pcl)pcl.textContent=K("Group / Tag","ಗುಂಪು / ಸಂಬಂಧ");
  var ioBtn=$("#ioDrawerBtn");if(ioBtn)ioBtn.textContent=K("⇄ Backup / Share","⇄ ಬ್ಯಾಕಪ್ / ಹಂಚಿಕೆ");
  if(tools)tools.style.display=l.length>=2?"grid":"none";
  var ps=$("#profSearch");
  if(ps)ps.placeholder=K("Search name, rāśi, nakshatra, place…","ಹೆಸರು, ರಾಶಿ, ನಕ್ಷತ್ರ, ಸ್ಥಳ ಹುಡುಕಿ…");

  /* Category filter pills */
  var catBar=$("#profCatBar");
  if(catBar&&l.length>=2){
    catBar.innerHTML=PROF_CATS.map(function(c){
      return '<button type="button" data-pcatf="'+c[0]+'" class="'+(profFilterCat===c[0]?'on':'')+'">'+K(c[1],c[2])+'</button>';
    }).join("");
    $$("[data-pcatf]",catBar).forEach(function(b){
      b.onclick=function(){profFilterCat=b.dataset.pcatf;drawProfiles()};
    });
  }

  /* Filter list */
  var q=profSearchQ.trim().toLowerCase();
  var activeK=current?pKey(current.inp):(store("jd-active")||"");
  var filtered=l.map(function(p,idx){return {p:p,idx:idx}}).filter(function(item){
    var p=item.p;
    if(profFilterCat==="pin"&&!p.pin)return false;
    if(profFilterCat!=="all"&&profFilterCat!=="pin"&&(p.cat||"family")!==profFilterCat)return false;
    if(!q)return true;
    var m=p.meta||{};
    var hay=[p.name||"",p.y,p.note||"",p.placeEn||"",p.placeKn||"",
      m.ms!==undefined?RA_EN[m.ms]+" "+RA_KN[m.ms]:"",
      m.nn!==undefined?NK_EN[m.nn]+" "+NK_KN[m.nn]:""].join(" ").toLowerCase();
    return hay.indexOf(q)>-1;
  });

  if(box&&!l.length){
    box.innerHTML='<p class="muted">'+t("none_saved")+'</p>';
  }else if(box&&!filtered.length){
    box.innerHTML='<p class="muted" style="font-size:13px">'+K("No matching profiles found.","ಹೊಂದುವ ಪ್ರೊಫೈಲ್ ಕಂಡುಬಂದಿಲ್ಲ.")+'</p>';
  }else if(box){
    box.innerHTML=filtered.map(function(item){
      var p=item.p,i=item.idx,isAct=(pKey(p)===activeK);
      if(!p.meta)enrichProfile(p);
      var m=p.meta,ini=firstGlyph(p.name||"?").toUpperCase();
      var z=function(n){return n<10?"0"+n:n};
      var dtStr=z(p.d)+"-"+z(p.mo)+"-"+p.y+" · "+(p.tu?K("time unknown","ಸಮಯ ಗೊತ್ತಿಲ್ಲ"):z(p.hh)+":"+z(p.mm)+(p.ta?K(" (approx.)"," (ಅಂದಾಜು)"):""));
      var plName=K(p.placeEn||"",p.placeKn||"");
      var isDef=!!(p.uid&&p.uid===store("jd-default"));
      var badges=(isDef?'<span class="pbadge dflt">⌂ '+t("is_default")+'</span>':'')+'<span class="pbadge cat">'+esc(catLabel(p.cat||"family"))+'</span>';
      if(m&&m.ms!==undefined)badges+='<span class="pbadge">'+rn(m.ms)+' · '+nn(m.nn)+' '+m.np+'</span>';
      if(plName)badges+='<span class="pbadge">'+esc(plName)+'</span>';
      if(p.note)badges+='<span class="pbadge" title="'+esc(p.note)+'">📝 '+esc(p.note.slice(0,18))+(p.note.length>18?'…':'')+'</span>';
      return '<div class="pcard'+(isAct?' act':'')+(isDef?' isdef':'')+'">'+
        '<div class="pav" data-open="'+i+'" title="'+K("Load horoscope","ಜಾತಕ ತೆರೆಯಿರಿ")+'">'+esc(ini)+'</div>'+
        '<div class="pinfo" data-open="'+i+'">'+
          '<div class="pname">'+(p.pin?'<span style="color:var(--accent)">★</span> ':'')+esc(p.name||t("unnamed"))+'</div>'+
          '<div class="pmeta">'+dtStr+'</div>'+
          '<div class="pbadges">'+badges+'</div>'+
        '</div>'+
        '<div class="pacts">'+
          '<button type="button" class="picon def'+(isDef?' on':'')+'" data-def="'+(p.uid||"")+'" title="'+esc(t("set_default"))+'">⌂</button>'+
          '<button type="button" class="picon pin'+(p.pin?' on':'')+'" data-pin="'+i+'" title="'+K("Pin / Favorite","ಮೆಚ್ಚಿನದಕ್ಕೆ ಸೇರಿಸಿ")+'">★</button>'+
          '<button type="button" class="picon" data-edit="'+i+'" title="'+K("Edit / Rename / Notes","ಸಂಪಾದಿಸಿ / ಟಿಪ್ಪಣಿ")+'">✎</button>'+
          '<button type="button" class="picon del" data-del="'+i+'" title="'+K("Delete","ಅಳಿಸಿ")+'">✕</button>'+
        '</div>'+
      '</div>';
    }).join("");
  }


  /* Quick 2-Profile Match Bar when 2+ profiles exist */
  if(qm){
    if(l.length>=2){
      var opts=l.map(function(p,i){return '<option value="'+i+'">'+esc(p.name||t("unnamed"))+'</option>'}).join("");
      qm.innerHTML='<div class="pm-drawer" style="margin-top:8px;padding:10px 12px"><div style="font-size:12.5px;font-weight:700;color:var(--accent);margin-bottom:4px">'+K("⚡ Quick Match Saved Profiles","⚡ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳ ತ್ವರಿತ ಹೊಂದಾಣಿಕೆ")+'</div>'+
        '<div class="pm-qmatch"><select id="qmG" aria-label="Groom">'+opts+'</select><select id="qmB" aria-label="Bride">'+opts+'</select>'+
        '<button type="button" class="btn sm" id="qmGo">'+K("Match","ಹೊಂದಿಸಿ")+'</button></div></div>';
      if(l.length>1)$("#qmB").value="1";
      $("#qmGo").onclick=function(){
        var gi=+$("#qmG").value,bi=+$("#qmB").value,go=l[gi],bo=l[bi];
        if(!go||!bo)return;
        fillFields("g-",go);fillFields("b-",bo);
        var tb=$('.tabs button[data-t="match"]');if(tb)tb.click();
        $("#mform").dispatchEvent(new Event("submit",{cancelable:true}));
      };
    }else qm.innerHTML="";
  }

  /* Bind card actions */
  if(box)$$("[data-open]",box).forEach(function(el){
    el.onclick=function(){
      var idx=+el.dataset.open,o=profiles()[idx];if(!o)return;
      editingProfIdx=idx;
      store("jd-active",pKey(o));
      fillFields("",o);$("#ayan").value=o.ayan||"lahiri";dashaSel=null;
      render(compute(o));
      drawProfiles();
    };
  });
  if(box)$$("[data-def]",box).forEach(function(b){
    b.onclick=function(e){e.stopPropagation();if(b.dataset.def)setDefaultProfile(b.dataset.def)};
  });
  if(box)$$("[data-pin]",box).forEach(function(b){
    b.onclick=function(e){
      e.stopPropagation();
      var arr=profiles(),idx=+b.dataset.pin;if(!arr[idx])return;
      arr[idx].pin=!arr[idx].pin;
      saveProfilesList(arr);
    };
  });
  if(box)$$("[data-edit]",box).forEach(function(b){
    b.onclick=function(e){
      e.stopPropagation();
      var arr=profiles(),idx=+b.dataset.edit,p=arr[idx];if(!p)return;
      var io=$("#pmIoBox")||$("#shProfIo");
      io.style.display="block";
      io.innerHTML='<div class="pm-drawer"><h3>'+K("Edit Saved Profile","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ")+'</h3>'+
        '<label>'+t("name")+'</label><input id="edName" type="text" value="'+esc(p.name||"")+'">'+
        '<label>'+K("Group / Tag","ಗುಂಪು / ಸಂಬಂಧ")+'</label><select id="edCat">'+
        PROF_CATS.slice(2).map(function(c){return '<option value="'+c[0]+'"'+((p.cat||"family")===c[0]?' selected':'')+'>'+K(c[1],c[2])+'</option>'}).join("")+'</select>'+
        '<label>'+K("Personal Note (e.g. Nakshatra, Gotra, Relation)","ವೈಯಕ್ತಿಕ ಟಿಪ್ಪಣಿ (ಉದಾ: ಗೋತ್ರ, ಸಂಬಂಧ)")+'</label><input id="edNote" type="text" value="'+esc(p.note||"")+'" placeholder="'+K("Optional note…","ಐಚ್ಛಿಕ ಟಿಪ್ಪಣಿ…")+'">'+
        '<div class="btns" style="margin-top:10px">'+
          '<button type="button" class="btn sm" id="edSave">'+K("Save Changes","ಉಳಿಸಿ")+'</button>'+
          '<button type="button" class="btn ghost sm" id="edDup">'+K("Duplicate","ನಕಲು ಮಾಡಿ")+'</button>'+
          '<button type="button" class="btn ghost sm" id="edCancel">'+K("Cancel","ರದ್ದು")+'</button>'+
        '</div></div>';
      $("#edSave").onclick=function(){
        p.name=$("#edName").value.trim()||t("unnamed");
        p.cat=$("#edCat").value;
        p.note=$("#edNote").value.trim();
        p.updatedAt=Date.now();
        io.style.display="none";
        saveProfilesList(arr);
      };
      $("#edDup").onclick=function(){
        var copy=JSON.parse(JSON.stringify(p));
        copy.name=(copy.name||t("unnamed"))+" (Copy)";
        copy.pin=false;copy.uid=newUid();
        arr.splice(idx+1,0,copy);
        io.style.display="none";
        saveProfilesList(arr);
      };
      $("#edCancel").onclick=function(){io.style.display="none"};
    };
  });
  if(box)$$("[data-del]",box).forEach(function(b){
    b.onclick=function(e){
      e.stopPropagation();
      var arr=profiles(),idx=+b.dataset.del,removed=arr[idx];if(!removed)return;
      _lastDeleted={item:removed,idx:idx};
      arr.splice(idx,1);
      if(editingProfIdx===idx)editingProfIdx=-1;
      saveProfilesList(arr);
      showUndoToast(K("Deleted “"+(removed.name||"Profile")+"”","“"+(removed.name||"ಪ್ರೊಫೈಲ್")+"” ಅಳಿಸಲಾಗಿದೆ"),function(){
        if(!_lastDeleted)return;
        var cur=profiles();
        cur.splice(Math.min(_lastDeleted.idx,cur.length),0,_lastDeleted.item);
        _lastDeleted=null;
        saveProfilesList(cur);
      });
    };
  });
  syncSaveBtnLabel();
}
if($("#profSearch"))$("#profSearch").addEventListener("input",function(){profSearchQ=this.value;drawProfiles()});

function fillProfileSelects(){
  var l=profiles(),opts='<option value="">'+t("choose")+'</option>'+l.map(function(p,i){
    var m=p.meta;
    return '<option value="'+i+'">'+(p.pin?'★ ':'')+esc(p.name||t("unnamed"))+' ('+p.y+'-'+p.mo+'-'+p.d+(m&&m.ms!==undefined?' · '+rn(m.ms):'')+')</option>';
  }).join("");
  ["g-","b-"].forEach(function(p){$("#"+p+"load").innerHTML=opts});
  var js=$("#j-prof-sel");
  if(js){
    var jpl=$("#jProfLbl");if(jpl)jpl.textContent=K("Saved profile","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್");
    var ai=activeIndex();
    js.innerHTML=opts;
    js.value=(ai>=0)?String(ai):"";
    js.onchange=function(){
      if(this.value==="")return;
      var idx=+this.value,o=profiles()[idx];
      if(o){editingProfIdx=idx;store("jd-active",pKey(o));fillFields("",o);$("#ayan").value=o.ayan||"lahiri";dashaSel=null;render(compute(o));drawProfiles()}
    };
  }
}
["g-","b-"].forEach(function(p){
  $("#"+p+"load").onchange=function(){
    if(this.value==="")return;
    var o=profiles()[+this.value];if(o)fillFields(p,o);
  };
});
$("#saveBtn").onclick=function(){
  $("#err").textContent="";
  try{
    var o=readFields("","ayan");
    if(!o.name)o.name=t("profile_n",{n:profiles().length+1});
    enrichProfile(o);
    var l=profiles();
    if(editingProfIdx>=0&&l[editingProfIdx]){
      o.pin=!!l[editingProfIdx].pin;
      o.note=l[editingProfIdx].note||"";o.uid=l[editingProfIdx].uid||o.uid;
      l[editingProfIdx]=o;
      showUndoToast(K("Updated “"+o.name+"”","“"+o.name+"” ನವೀಕರಿಸಲಾಗಿದೆ"));
    }else{
      /* Deduplicate if exact same name+birth details already exist */
      var k=pKey(o),exIdx=-1;
      l.forEach(function(x,i){if(pKey(x)===k)exIdx=i});
      if(exIdx>=0){o.pin=!!l[exIdx].pin;o.note=l[exIdx].note||"";o.uid=l[exIdx].uid||o.uid;l[exIdx]=o;editingProfIdx=exIdx}
      else{l.unshift(o);editingProfIdx=0}
      showUndoToast(K("Saved “"+o.name+"”","“"+o.name+"” ಉಳಿಸಲಾಗಿದೆ"));
    }
    store("jd-active",pKey(o));
    saveProfilesList(l);prefillMatch();
  }catch(x){$("#err").textContent=x.message}
};
function exportProfiles(){
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(profiles(),null,2)],{type:"application/json"}));a.download="jyotisha-profiles.json";a.click();
}
function triggerImportProfiles(){
  var inp=document.createElement("input");inp.type="file";inp.accept="application/json";
  inp.onchange=function(){
    var f=this.files[0];if(!f)return;
    var r=new FileReader();
    r.onload=function(){
      try{
        var arr=JSON.parse(r.result);
        if(!Array.isArray(arr))throw 0;arr=safeProfileList(arr);
        arr=arr.map(enrichProfile);
        var seen={},merged=[];
        arr.concat(profiles()).forEach(function(o){var k=pKey(o);if(!seen[k]){seen[k]=1;merged.push(o)}});
        saveProfilesList(merged);
        if(sheetEl&&sheetEl.classList.contains("open"))drawSettings();
        showUndoToast(K("Imported "+arr.length+" profile(s)","ಆಮದು ಮಾಡಲಾಗಿದೆ: "+arr.length));
      }catch(e){var er=$("#err");if(er)er.textContent=t("err_file");showUndoToast(t("err_file"))}
    };
    r.readAsText(f);
  };
  inp.click();
}
if($("#expBtn"))$("#expBtn").onclick=exportProfiles;
if($("#impBtn"))$("#impBtn").onclick=triggerImportProfiles;
if($("#ioDrawerBtn"))$("#ioDrawerBtn").onclick=function(){
  var io=$("#pmIoBox")||$("#shProfIo");
  if(io.style.display==="block"){io.style.display="none";return}
  var jsonStr=JSON.stringify(profiles());
  var shareUrl="";
  try{
    var curObj=current?current.inp:readFields("","ayan");
    var b64=btoa(unescape(encodeURIComponent(JSON.stringify(curObj))));
    shareUrl=location.href.split("#")[0]+"#p="+b64;
  }catch(e){}
  io.style.display="block";
  io.innerHTML='<div class="pm-drawer"><h3>'+K("Clipboard Backup & Offline Share Link","ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಬ್ಯಾಕಪ್ ಮತ್ತು ಹಂಚಿಕೆ ಲಿಂಕ್")+'</h3>'+
    (shareUrl?'<label>'+K("Shareable Link for Active Chart (works offline when opened)","ಪ್ರಸ್ತುತ ಜಾತಕದ ಹಂಚಿಕೆ ಲಿಂಕ್")+'</label><input id="pmShareUrl" type="text" readonly value="'+esc(shareUrl)+'">':'')+
    '<label>'+K("All Saved Profiles (JSON — copy or paste to restore)","ಎಲ್ಲಾ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗಳು (JSON)")+'</label><textarea id="pmJsonArea">'+esc(jsonStr)+'</textarea>'+
    '<div class="btns" style="margin-top:8px">'+
      (shareUrl?'<button type="button" class="btn sm" id="pmCopyLink">'+K("Copy Chart Link","ಲಿಂಕ್ ನಕಲಿಸಿ")+'</button>':'')+
      '<button type="button" class="btn ghost sm" id="pmCopyJson">'+K("Copy JSON","JSON ನಕಲಿಸಿ")+'</button>'+
      '<button type="button" class="btn ghost sm" id="pmRestoreJson">'+K("Restore from Text","ಪಠ್ಯದಿಂದ ಮರುಸ್ಥಾಪಿಸಿ")+'</button>'+
      '<button type="button" class="btn ghost sm" id="pmCloseIo">✕</button>'+
    '</div></div>';
  if($("#pmCopyLink"))$("#pmCopyLink").onclick=function(){
    var inp=$("#pmShareUrl");inp.select();
    try{navigator.clipboard.writeText(inp.value)}catch(e){document.execCommand("copy")}
    showUndoToast(K("Chart link copied!","ಜಾತಕ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ!"));
  };
  $("#pmCopyJson").onclick=function(){
    var ta=$("#pmJsonArea");ta.select();
    try{navigator.clipboard.writeText(ta.value)}catch(e){document.execCommand("copy")}
    showUndoToast(K("Profiles JSON copied!","ಪ್ರೊಫೈಲ್ JSON ನಕಲಿಸಲಾಗಿದೆ!"));
  };
  $("#pmRestoreJson").onclick=function(){
    try{
      var arr=JSON.parse($("#pmJsonArea").value);
      if(!Array.isArray(arr))throw 0;arr=safeProfileList(arr);
      arr=arr.map(enrichProfile);
      var seen={},merged=[];
      arr.concat(profiles()).forEach(function(o){var k=pKey(o);if(!seen[k]){seen[k]=1;merged.push(o)}});
      saveProfilesList(merged);
      io.style.display="none";
      showUndoToast(K("Restored "+arr.length+" profile(s)","ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ: "+arr.length));
    }catch(e){$("#err").textContent=t("err_file")}
  };
  $("#pmCloseIo").onclick=function(){io.style.display="none"};
};

