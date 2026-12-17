/* Sanatana Panchanga — Default profile and private-QR groundwork */
"use strict";
/* =====================================================================
   v14 — DEFAULT PROFILE + PRIVATE QR MATCHING
   ===================================================================== */
function newUid(){return "u"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function getDefault(){
  var l=profiles(),id=store("jd-default"),i;
  for(i=0;i<l.length;i++)if(l[i].uid&&l[i].uid===id)return l[i];
  if(!l.length)return null;
  ensureDefault(l);id=store("jd-default");
  for(i=0;i<l.length;i++)if(l[i].uid&&l[i].uid===id)return l[i];
  return null;
}
function ensureDefault(arr){
  var id=store("jd-default"),i;
  for(i=0;i<arr.length;i++)if(arr[i]&&arr[i].uid&&arr[i].uid===id)return;
  var c=null;for(i=0;i<arr.length;i++)if(arr[i]&&arr[i].uid){c=arr[i];break}
  store("jd-default",c?c.uid:"");
}
function roleOf(o){return o&&o.gender==="m"?"G":(o&&o.gender==="f"?"B":"")}
function roleLabel(r){return r==="G"?t("groom"):(r==="B"?t("bride"):"")}
function prefillMatch(){
  var d=getDefault();if(!d)return;
  try{fillFields(roleOf(d)==="B"?"b-":"g-",d)}catch(e){}
}
function setDefaultProfile(uid){
  store("jd-default",uid);
  var d=getDefault();
  if(d){prefillMatch();var l=profiles();for(var i=0;i<l.length;i++)if(l[i].uid===uid){editingProfIdx=i;break}
    store("jd-active",pKey(d));fillFields("",d);$("#ayan").value=d.ayan||"lahiri";dashaSel=null;render(compute(d))}
  drawProfiles();fillProfileSelects();drawQR();
  if(activeTab==="today")renderToday();
  if(sheetEl&&sheetEl.classList.contains("open"))drawSettings();
}

var AYC={lahiri:"l",raman:"r",none:"n"},AYR={l:"lahiri",r:"raman",n:"none"};
