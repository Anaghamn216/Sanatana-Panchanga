/* Sanatana Panchanga — Matching reset, profile-avatar swipe, welcome screen */
"use strict";
/* ---------- matching reset ---------- */
if($("#mResetBtn"))$("#mResetBtn").onclick=function(){
  ["g-","b-"].forEach(function(p){
    $("#"+p+"load").value="";$("#"+p+"name").value="";$("#"+p+"date").value="";$("#"+p+"time").value="06:00";
    $("#"+p+"city").value=0;applyCityTo(p);$("#"+p+"gotra").value="";
  });
  $("#m-ayan").value="lahiri";$("#merr").textContent="";$("#matchOut").innerHTML="";lastMatch=null;
};

/* ---------- swipe on the profile avatar: switch saved profiles one by one ---------- */
(function(){
  var b=$("#profBtn"),sx=0,sy=0,st=0,down=false,swiped=false,toast=null,tt=null;
  function say(msg){
    if(!toast){toast=document.createElement("div");toast.className="ptoast";document.body.appendChild(toast)}
    toast.textContent=msg;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove("on")},1600);
  }
  function cycle(dir){
    var l=profiles(),n=l.length;
    if(!n){say(K("No saved profiles yet","ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಇಲ್ಲ"));return}
    var N0=todayNatal(),k=N0?pKey(N0.inp):"",i=-1,j;
    for(j=0;j<n;j++)if(pKey(l[j])===k)i=j;
    var ni=i<0?(dir>0?0:n-1):(i+dir+n)%n;
    activateProfile(ni);updateProfBadge();
    if(activeTab==="today")renderToday();
    var o=l[ni];say((o.name||t("unnamed"))+"  ("+(ni+1)+"/"+n+")");
  }
  function start(x,y){sx=x;sy=y;st=Date.now();down=true;swiped=false}
  function end(x,y){
    if(!down)return;down=false;
    var dx=x-sx,dy=y-sy;
    if(Math.abs(dx)>=28&&Math.abs(dx)>Math.abs(dy)*1.3&&Date.now()-st<900){swiped=true;cycle(dx<0?1:-1)}
  }
  b.addEventListener("touchstart",function(e){var p=e.touches[0];start(p.clientX,p.clientY)},{passive:true});
  b.addEventListener("touchend",function(e){var p=e.changedTouches[0];end(p.clientX,p.clientY)},{passive:true});
  b.addEventListener("mousedown",function(e){start(e.clientX,e.clientY)});
  addEventListener("mouseup",function(e){end(e.clientX,e.clientY)});
  /* a swipe must not also open Settings */
  b.addEventListener("click",function(e){if(swiped){swiped=false;e.stopImmediatePropagation();e.preventDefault()}},true);
})();

/* ---------- welcome screen ---------- */
(function(){
  var w=$("#welcome");if(!w)return;
  function hide(){if(!w||w.dataset.hidden)return;w.dataset.hidden="1";w.classList.add("out");setTimeout(function(){if(w)w.style.display="none"},700)}
  w.addEventListener("click",hide);
  w.addEventListener("touchend",function(e){e.preventDefault();hide()},{passive:false});
  addEventListener("keydown",hide,{once:true});
  setTimeout(hide,3200);
})();


