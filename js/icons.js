/* Sanatana Panchanga — one set of round inline SVG icons (v16.0).
   24x24 grid, 1.8 stroke, round caps and joins, colour = currentColor, so they follow every theme.
   Icons are decoration only: the visible text label stays, and the SVG is hidden from screen readers. */
"use strict";
var ICONS={
  today:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/>',
  chart:'<circle cx="12" cy="12" r="9.2"/><path d="M12 2.8 21.2 12 12 21.2 2.8 12Z"/><path d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5" opacity=".55"/>',
  purushartha:'<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="6.6" r="1.6"/><circle cx="17.4" cy="12" r="1.6"/><circle cx="12" cy="17.4" r="1.6"/><circle cx="6.6" cy="12" r="1.6"/><path d="M12 8.2v1.4M15.8 12h-1.4M12 15.8v-1.4M8.2 12h1.4"/>',
  match:'<circle cx="9" cy="12" r="5.6"/><circle cx="15" cy="12" r="5.6"/>',
  learn:'<path d="M12 6.2C10.2 4.9 7.6 4.4 4 4.6v13c3.6-.2 6.2.3 8 1.6 1.8-1.3 4.4-1.8 8-1.6v-13c-3.6-.2-6.2.3-8 1.6Z"/><path d="M12 6.2v13"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8"/>',
  print:'<path d="M7 9V3.8h10V9"/><rect x="3.8" y="9" width="16.4" height="8" rx="2.4"/><path d="M7 14.2h10v6.2H7Z"/>',
  save:'<path d="M12 3.6v11.2M7.6 10.6 12 15l4.4-4.4"/><path d="M4.4 15.6v2.2a2.2 2.2 0 0 0 2.2 2.2h10.8a2.2 2.2 0 0 0 2.2-2.2v-2.2"/>',
  reset:'<path d="M4.4 12a7.6 7.6 0 1 0 2.4-5.5"/><path d="M4.2 3.6v4h4"/>',
  calc:'<rect x="4.6" y="3.4" width="14.8" height="17.2" rx="3"/><path d="M8 8h8M8.6 12.4h.01M12 12.4h.01M15.4 12.4h.01M8.6 16.2h.01M12 16.2h.01M15.4 16.2h.01"/>',
  grahas:'<circle cx="12" cy="12" r="4.4"/><ellipse cx="12" cy="12" rx="9.4" ry="3.4" transform="rotate(-24 12 12)"/>',
  avakahada:'<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="3.2"/><path d="M3.8 9.4h16.4M3.8 14.6h16.4M9.4 3.8v16.4M14.6 3.8v16.4"/>',
  bhava:'<path d="M3.8 11 12 4l8.2 7"/><path d="M6 9.6v9.8h12V9.6"/><path d="M10 19.4v-5h4v5"/>',
  dasha:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4V12l3.8 2.4"/>',
  ashtakavarga:'<path d="M5 19.6V12M10 19.6V6.6M15 19.6v-9M20 19.6V4.8"/><path d="M3.4 19.6h17.6"/>',
  yogas:'<path d="M12 3.4l1.9 5.1 5.1 1.9-5.1 1.9L12 17.4l-1.9-5.1L5 10.4l5.1-1.9Z"/><path d="M18.6 16.4l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/>',
  predict:'<path d="M2.8 12S6.2 5.6 12 5.6 21.2 12 21.2 12 17.8 18.4 12 18.4 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  all:'<path d="M12 4 3.4 8.6 12 13.2l8.6-4.6Z"/><path d="M3.4 12.6 12 17.2l8.6-4.6"/><path d="M3.4 16.4 12 21l8.6-4.6"/>',
  dharma:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3v6.8M12 14.2V21M3 12h6.8M14.2 12H21M5.6 5.6l4.8 4.8M13.6 13.6l4.8 4.8M18.4 5.6l-4.8 4.8M10.4 13.6l-4.8 4.8" opacity=".7"/>',
  artha:'<circle cx="12" cy="12" r="9"/><path d="M8.4 8h7.2M8.4 11.4h7.2M10 8c4.6-.4 4.6 6.4-.4 7.2l5 3.4" /><path d="M8.4 8"/>',
  kama:'<path d="M12 20.2S3.6 15 3.6 9a4.6 4.6 0 0 1 8.4-2.6A4.6 4.6 0 0 1 20.4 9c0 6-8.4 11.2-8.4 11.2Z"/>',
  moksha:'<path d="M12 3.6c2.2 2.8 3.6 5.2 3.6 8.2A3.6 3.6 0 0 1 12 15.4a3.6 3.6 0 0 1-3.6-3.6c0-3 1.4-5.4 3.6-8.2Z"/><path d="M4.4 15.2c2.2.2 4 1.1 5.4 2.8M19.6 15.2c-2.2.2-4 1.1-5.4 2.8M9.4 20.4h5.2"/>',
  health:'<path d="M12 20.4S3.8 15.4 3.8 9.4a4.4 4.4 0 0 1 8.2-2.2 4.4 4.4 0 0 1 8.2 2.2c0 6-8.2 11-8.2 11Z"/><path d="M6.6 11.6h3l1.4-2.6 2 5 1.4-2.4h2" opacity=".85"/>',
  finance:'<rect x="3.6" y="6" width="16.8" height="12.6" rx="3"/><path d="M3.6 10h16.8"/><circle cx="16.4" cy="14.2" r="1.1"/>',
  edu:'<path d="M12 4.2 2.8 9l9.2 4.8L21.2 9Z"/><path d="M6.2 11.4v4.6c1.6 1.6 3.4 2.4 5.8 2.4s4.2-.8 5.8-2.4v-4.6"/><path d="M21.2 9v5.4"/>',
  exam:'<rect x="5" y="3.6" width="14" height="17.2" rx="2.8"/><path d="M8.6 9.2l1.6 1.6 3-3.2M8.6 15.4h6.8"/>',
  mentor:'<circle cx="9" cy="8.4" r="3.2"/><path d="M3.6 19.6c.4-3.4 2.6-5.4 5.4-5.4s5 2 5.4 5.4"/><path d="M16.4 5.6a3 3 0 0 1 0 5.6M18 14.6c1.6.7 2.6 2.3 2.8 5"/>',
  timeline:'<path d="M3.6 12h16.8"/><circle cx="6.4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="17.6" cy="12" r="2"/>',
  career:'<rect x="3.6" y="7.4" width="16.8" height="12" rx="3"/><path d="M9 7.4V5.8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.6M3.6 12.8h16.8"/>',
  jobs:'<rect x="3.6" y="4.6" width="16.8" height="14.8" rx="3"/><circle cx="9" cy="10.6" r="2"/><path d="M5.8 16c.4-1.6 1.6-2.4 3.2-2.4s2.8.8 3.2 2.4M14.6 9.6h3.2M14.6 13h3.2"/>',
  income:'<rect x="3.6" y="6" width="16.8" height="12.6" rx="3"/><path d="M3.6 10h16.8"/><circle cx="16.4" cy="14.2" r="1.1"/>',
  people:'<circle cx="9" cy="8.4" r="3.2"/><path d="M3.6 19.6c.4-3.4 2.6-5.4 5.4-5.4s5 2 5.4 5.4"/><circle cx="17" cy="9.6" r="2.4"/><path d="M16 14.4c2.4 0 4 1.6 4.4 4.6"/>',
  marriage:'<circle cx="8.8" cy="14.6" r="5"/><circle cx="15.2" cy="14.6" r="5"/><path d="M8 5.2l1.4-1.6h1.8l1.4 1.6-2.3 2.4Z"/>',
  family:'<path d="M3.8 11 12 4l8.2 7"/><path d="M6 9.6v9.8h12V9.6"/><circle cx="10" cy="13.6" r="1.4"/><circle cx="14.2" cy="14.4" r="1.1"/><path d="M8 18.6c.2-1.6 1-2.4 2-2.4s1.8.8 2 2.4M12.6 18.6c.1-1.1.7-1.7 1.6-1.7s1.5.6 1.6 1.7"/>',
  compass:'<circle cx="12" cy="12" r="9.2"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2Z"/>',
  sadhana:'<path d="M12 3.6c2.2 2.8 3.6 5.2 3.6 8.2A3.6 3.6 0 0 1 12 15.4a3.6 3.6 0 0 1-3.6-3.6c0-3 1.4-5.4 3.6-8.2Z"/><path d="M4.4 15.2c2.2.2 4 1.1 5.4 2.8M19.6 15.2c-2.2.2-4 1.1-5.4 2.8M9.4 20.4h5.2"/>',
  pilgrim:'<path d="M12 21s6.6-5.8 6.6-11A6.6 6.6 0 0 0 5.4 10c0 5.2 6.6 11 6.6 11Z"/><circle cx="12" cy="10" r="2.4"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
  info:'<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5.4M12 7.6h.01"/>',
  remedy:'<path d="M12 3.6c1.6 3 5.4 4.2 5.4 8.6a5.4 5.4 0 0 1-10.8 0C6.6 9.6 8 8.8 8.8 7c1 .8 1.4 1.8 1.4 2.8 1-1.4 1.4-3.6 1.8-6.2Z"/>',
  clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4V12l3.8 2.4"/>',
  calendar:'<rect x="3.8" y="5" width="16.4" height="15.2" rx="3"/><path d="M3.8 10h16.4M8.4 3.2v3.6M15.6 3.2v3.6"/>',
  install:'<rect x="6.2" y="2.8" width="11.6" height="18.4" rx="3"/><path d="M12 8v6M9.2 11.4 12 14.2l2.8-2.8M10.4 18h3.2"/>',
  widget:'<rect x="3.6" y="3.6" width="7.4" height="7.4" rx="2.2"/><rect x="13" y="3.6" width="7.4" height="7.4" rx="2.2"/><rect x="3.6" y="13" width="7.4" height="7.4" rx="2.2"/><path d="M16.7 13.6v6.2M13.6 16.7h6.2"/>'
};
function ico(name,cls){
  var p=ICONS[name];if(!p)return "";
  return '<svg class="ico'+(cls?" "+cls:"")+'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';
}
/* icon + label for a button; the label stays visible */
function icoLbl(name,label){return ico(name)+'<span class="lb">'+label+'</span>'}

/* v16: add the round icon set to static buttons. Labels stay visible; icon-only buttons get an aria-label. */
function v16Icons(){
  var tabs={today:"today",chart:"chart",health:"purushartha",match:"match",learn:"learn"};
  $$("#tabs button").forEach(function(b){
    var k=tabs[b.dataset.t];if(!k)return;
    b.innerHTML=ico(k)+'<span class="lb">'+b.textContent.replace(/\s+/g," ").trim()+'</span>';
  });
  var m={calculate:"calc",save_profile:"save",reset_btn:"reset"};
  $$("button[data-i]").forEach(function(b){
    var k=m[b.dataset.i];if(!k||b.querySelector(".ico"))return;
    b.innerHTML=ico(k)+'<span class="lb">'+b.textContent.replace(/\s+/g," ").trim()+'</span>';
  });
  var tb=$("#themeBtn");if(tb)tb.setAttribute("aria-label",(typeof K==="function"?K("Change theme","ಥೀಮ್ ಬದಲಿಸಿ"):"Change theme"));
  var pv=$("#tPrev"),nx=$("#tNext");
  if(pv)pv.setAttribute("aria-label",K("Previous day","ಹಿಂದಿನ ದಿನ"));
  if(nx)nx.setAttribute("aria-label",K("Next day","ಮುಂದಿನ ದಿನ"));
  var pb=$("#profBtn");if(pb)pb.setAttribute("aria-label",K("Profile and settings","ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್"));
}

/* ---------- v16.1: realistic planet images (inline SVG, no files, works offline) ----------
   Every image is drawn in a 22x22 box centred on 0,0. Gradient ids are made unique per drawing (uid) so that
   a chart inside a hidden tab never breaks another chart's gradients. */
var _pgN=0;
function planetUid(){_pgN=(_pgN+1)%100000;return "pg"+_pgN}
function planetDefs(u){
  function rg(id,cx,cy,r,st){return '<radialGradient id="'+u+id+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"'+(s[2]!==undefined?' stop-opacity="'+s[2]+'"':'')+'/>'}).join("")+'</radialGradient>'}
  function lg(id,st){return '<linearGradient id="'+u+id+'" x1="0" y1="0" x2="0" y2="1">'+st.map(function(s){return '<stop offset="'+s[0]+'" stop-color="'+s[1]+'"/>'}).join("")+'</linearGradient>'}
  return '<defs>'+
    rg("Su",".5",".5",".5",[[0,"#fffbd0"],[.5,"#ffc21a"],[1,"#f26a00"]])+
    rg("Sg",".5",".5",".5",[[.55,"#ffb000",.6],[1,"#ffb000",0]])+
    rg("Mo",".38",".34",".8",[[0,"#fbfaf4"],[.6,"#cfcec6"],[1,"#8e8d88"]])+
    rg("Ma",".38",".34",".8",[[0,"#f39a70"],[.55,"#bb4b2c"],[1,"#6a2412"]])+
    rg("Me",".38",".34",".8",[[0,"#dedbd3"],[.55,"#9d988f"],[1,"#5f5b55"]])+
    rg("Ve",".38",".34",".8",[[0,"#fff4d2"],[.55,"#e8c57e"],[1,"#b08a45"]])+
    lg("Ju",[[0,"#e9d5b6"],[.14,"#d2a877"],[.26,"#f2e4cb"],[.4,"#c98b55"],[.52,"#ecd9bb"],[.66,"#b9794a"],[.8,"#ead2aa"],[1,"#c7a17a"]])+
    lg("Sa",[[0,"#efe0b0"],[.3,"#d9bf82"],[.5,"#f0e3b9"],[.75,"#c9a864"],[1,"#b08f4e"]])+
    rg("Ra",".38",".32",".8",[[0,"#7a58ad"],[.55,"#34205f"],[1,"#0e0820"]])+
    rg("Ke",".38",".32",".8",[[0,"#a8977f"],[.55,"#54402f"],[1,"#1a120d"]])+
    rg("sh",".35",".3",".85",[[0,"#ffffff",.38],[.45,"#000000",0],[1,"#000000",.6]])+
  '</defs>';
}
function planetArt(k,u){
  var sh=function(r){return '<circle r="'+r+'" fill="url(#'+u+'sh)"/>'};
  var crat=function(a){return a.map(function(c){return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#3a3a36" opacity=".28"/>'}).join("")};
  switch(k){
    case "Su":return '<circle r="10.5" fill="url(#'+u+'Sg)"/><circle r="7.6" fill="url(#'+u+'Su)"/>';
    case "Mo":return '<circle r="9" fill="url(#'+u+'Mo)"/>'+crat([[-3,-2.2,1.7],[2.6,1.6,2.1],[-1,4.4,1.2],[4.4,-3.6,1.2],[-4.6,2.6,1]])+sh(9);
    case "Ma":return '<circle r="8.6" fill="url(#'+u+'Ma)"/><ellipse cy="-7" rx="3" ry="1.2" fill="#fff" opacity=".8"/><ellipse cx="-2.4" cy="1.2" rx="3.6" ry="1.7" fill="#5a1c0a" opacity=".35"/><ellipse cx="3.2" cy="3.4" rx="2.2" ry="1.1" fill="#5a1c0a" opacity=".25"/>'+sh(8.6);
    case "Me":return '<circle r="7.2" fill="url(#'+u+'Me)"/>'+crat([[-2.4,-1.8,1.4],[2.4,1.4,1.7],[-0.8,3.6,1],[3.4,-3,.9]])+sh(7.2);
    case "Ju":return '<clipPath id="'+u+'cJ"><circle r="9.6"/></clipPath><g clip-path="url(#'+u+'cJ)"><rect x="-10" y="-10" width="20" height="20" fill="url(#'+u+'Ju)"/><ellipse cx="3.2" cy="3.4" rx="2.3" ry="1.3" fill="#b5432a" opacity=".85"/></g>'+sh(9.6);
    case "Ve":return '<circle r="8.6" fill="url(#'+u+'Ve)"/><path d="M-6.5-2Q-2-5.4 2-2T7-1" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/><path d="M-7 2.6Q-2.5 0 1.5 3T7.4 3" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.1"/>'+sh(8.6);
    case "Sa":return '<g transform="rotate(-20)"><ellipse rx="10.6" ry="3.2" fill="none" stroke="#b39657" stroke-width="1.5"/></g><clipPath id="'+u+'cS"><circle r="6.4"/></clipPath><g clip-path="url(#'+u+'cS)"><rect x="-7" y="-7" width="14" height="14" fill="url(#'+u+'Sa)"/></g>'+sh(6.4)+'<g transform="rotate(-20)"><path d="M-10.6 0A10.6 3.2 0 0 0 10.6 0" fill="none" stroke="#e6cf94" stroke-width="1.6"/></g>';
    case "Ra":return '<circle r="8.6" fill="url(#'+u+'Ra)"/>'+sh(8.6)+'<g fill="none" stroke="#f3eaff" stroke-width="1.3" stroke-linecap="round"><path d="M-3.4 2.4V-.4A3.4 3.4 0 0 1 3.4-.4V2.4"/></g><circle cx="-3.4" cy="3.5" r="1.1" fill="#f3eaff"/><circle cx="3.4" cy="3.5" r="1.1" fill="#f3eaff"/>';
    case "Ke":return '<circle r="8.6" fill="url(#'+u+'Ke)"/>'+sh(8.6)+'<g fill="none" stroke="#f7ecd9" stroke-width="1.3" stroke-linecap="round"><path d="M-3.4-2.4V.4A3.4 3.4 0 0 0 3.4.4V-2.4"/></g><circle cx="-3.4" cy="-3.5" r="1.1" fill="#f7ecd9"/><circle cx="3.4" cy="-3.5" r="1.1" fill="#f7ecd9"/>';
  }
  return "";
}
/* standalone inline icon (tables, chips, Settings preview) */
function planetIcon(k,px,label){
  var u=planetUid();px=px||22;
  return '<svg class="pico" width="'+px+'" height="'+px+'" viewBox="-11 -11 22 22" role="img" aria-label="'+(label||k)+'" focusable="false">'+planetDefs(u)+planetArt(k,u)+'</svg>';
}
