/* Sanatana Panchanga — Input validation, crash guard, print handler */
"use strict";
/* ---------- input hardening, crash guard, gestures ---------- */
var SP_BAD={"__proto__":1,"constructor":1,"prototype":1};
function spVal(v,d){
  if(typeof v==="number")return isFinite(v)?v:undefined;
  if(typeof v==="string")return v.length>600?v.slice(0,600):v;
  if(typeof v==="boolean")return v;
  if(v&&typeof v==="object"&&!Array.isArray(v)&&d<2){
    var m={};Object.keys(v).slice(0,40).forEach(function(k){if(SP_BAD[k])return;var x=spVal(v[k],d+1);if(x!==undefined)m[k]=x});return m;
  }
  return undefined;
}
function safeProfile(o){
  if(!o||typeof o!=="object"||Array.isArray(o))return null;
  var r={};
  Object.keys(o).slice(0,60).forEach(function(k){if(SP_BAD[k]||k.length>40)return;var x=spVal(o[k],0);if(x!==undefined)r[k]=x});
  function rng(k,lo,hi,def){var v=r[k];if(v===undefined&&def!==undefined){r[k]=def;return true}if(typeof v!=="number"||v<lo||v>hi)return false;return true}
  if(!rng("y",1900,2150)||!rng("mo",1,12)||!rng("d",1,31)||!rng("hh",0,23)||!rng("mm",0,59)||!rng("ss",0,59,0)||!rng("lat",-66,66)||!rng("lon",-180,180)||!rng("tz",-14,14))return null;
  ["y","mo","d","hh","mm","ss"].forEach(function(k){r[k]=Math.floor(r[k])});
  r.name=typeof r.name==="string"?r.name.trim().slice(0,80):"";
  var ays=$$("#ayan option").map(function(x){return x.value});
  if(ays.indexOf(r.ayan)<0)r.ayan="lahiri";
  if(["m","f","o",""].indexOf(r.gender)<0)r.gender="";
  if(typeof r.cat!=="string"||r.cat.length>20)r.cat="family";
  return r;
}
function safeProfileList(arr){return arr.slice(0,500).map(safeProfile).filter(Boolean)}
(function(){
  /* crash guard: never leave the person on a blank / frozen screen */
  var last=0;
  function oops(){var n=Date.now();if(n-last<4000)return;last=n;try{showUndoToast(K("Something went wrong — your data is safe. Please try again.","ಏನೋ ತೊಂದರೆಯಾಯಿತು — ನಿಮ್ಮ ಮಾಹಿತಿ ಸುರಕ್ಷಿತ. ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ."))}catch(e){}}
  addEventListener("error",oops);addEventListener("unhandledrejection",oops);
  /* anti clickjacking: do not run inside someone else's frame */
  try{if(window.top!==window.self){document.documentElement.style.display="none"}}catch(e){document.documentElement.style.display="none"}
})();

/* print buttons (no inline handlers, so the page can run with a strict script policy) */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-print]");if(b)window.print()});

