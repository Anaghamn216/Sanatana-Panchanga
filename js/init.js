/* Sanatana Panchanga — Start-up: shared link / default profile, first render */
"use strict";
/* init (supports #p= shared URL hash or last active saved profile) */
(function(){
  if(location.hash&&location.hash.indexOf("#p=")===0){
    try{
      if(location.hash.length>4000)throw 0;
      var raw=decodeURIComponent(escape(atob(location.hash.slice(3))));
      var o=safeProfile(JSON.parse(raw));
      if(o&&typeof o.y==="number"&&typeof o.lat==="number"&&typeof o.lon==="number"){
        fillFields("",o);$("#ayan").value=o.ayan||"lahiri";
        render(compute(o));
        var tb=$('.tabs button[data-t="chart"]');if(tb)tb.click();
        return;
      }
    }catch(e){}
  }
  var dd=getDefault();if(dd){store("jd-active",pKey(dd));prefillMatch()}
  var k=store("jd-active")||"";if(!k)return;
  var l=profiles(),i;
  for(i=0;i<l.length;i++)if(pKey(l[i])===k){
    try{editingProfIdx=i;fillFields("",l[i]);$("#ayan").value=l[i].ayan||"lahiri";render(compute(l[i]))}catch(e){}
    return;
  }
})();
setLang(lang);


