/* Sanatana Panchanga — Matching UI */
"use strict";
/* ---------- matching UI ---------- */
var lastMatch=null;
var KEYS=["varna","vashya","tara","yoni","maitri","gana","bhakoot","nadi"];
function reasonOf(k,R){
  var x=R.k[k];
  switch(k){
    case "varna":return x.s?t("r_varna_ok",{g:K(VARNA_EN,VARNA_KN)[x.g-1],b:K(VARNA_EN,VARNA_KN)[x.b-1]}):t("r_varna_no",{g:K(VARNA_EN,VARNA_KN)[x.g-1],b:K(VARNA_EN,VARNA_KN)[x.b-1]});
    case "vashya":return t("r_vashya",{g:K(VASH_EN,VASH_KN)[x.g],b:K(VASH_EN,VASH_KN)[x.b],s:fnum(x.s)});
    case "tara":return t("r_tara",{c1:x.c1,c2:x.c2,t1:K(TARA_EN,TARA_KN)[x.r1],t2:K(TARA_EN,TARA_KN)[x.r2],a1:t(x.a1?"auspicious":"inauspicious"),a2:t(x.a2?"auspicious":"inauspicious"),s:fnum(x.s)});
    case "yoni":
      var yn=K(YONI_EN,YONI_KN);
      if(x.g===x.b)return t("r_yoni_same",{g:yn[x.g]});
      if(x.s===0)return t("r_yoni_enemy",{g:yn[x.g],b:yn[x.b]});
      return t("r_yoni",{g:yn[x.g],b:yn[x.b],s:fnum(x.s)});
    case "maitri":return t("r_maitri",{g:gn(x.gl),b:gn(x.bl),rel:t("mr_"+x.rel),s:fnum(x.s)});
    case "gana":return t("r_gana",{g:K(GANA_EN,GANA_KN)[x.g],b:K(GANA_EN,GANA_KN)[x.b],s:fnum(x.s)});
    case "bhakoot":return x.type?t("r_bhakoot_bad",{d1:x.d1,d2:x.d2,gs:rn(x.gs),bs:rn(x.bs),name:K(BK_EN,BK_KN)[x.type]}):t("r_bhakoot_ok",{d1:x.d1,d2:x.d2,gs:rn(x.gs),bs:rn(x.bs)});
    case "nadi":return x.s?t("r_nadi_ok",{g:K(NADI_EN,NADI_KN)[x.g],b:K(NADI_EN,NADI_KN)[x.b]}):t("r_nadi_bad",{g:K(NADI_EN,NADI_KN)[x.g],b:K(NADI_EN,NADI_KN)[x.b]});
  }
}
function personSummary(who,C,R,isGroom){
  var mo=C.g.Mo.lon,nk=mnak(mo),as=signOf(C.asc);
  return '<div class="fact"><span>'+who+(C.inp.name?' — '+esc(C.inp.name):'')+'</span><b>'+t("moon_in",{r:rn(signOf(mo)),n:nn(nk.n),p:nk.p})+'</b><div class="muted" style="font-size:13px">'+t("lagna_in",{r:rn(as)})+'</div></div>';
}
function renderMatch(M){
  lastMatch=M;
  var R=M.R,lvl=levelOf(R.total),effLvl=levelOf(R.effective);
  var h='<div class="card"><div class="score"><span class="muted">'+t("total")+'</span><big>'+fnum(R.total)+'<small style="font-size:22px;color:var(--muted)"> / 36</small></big><div class="lvl '+lvl+'">'+t("lvl_"+lvl)+'</div>';
  if(R.effective!==R.total)h+='<p class="muted" style="margin:8px 0 0">'+t("eff_score")+': <b>'+fnum(R.effective)+' / 36</b> — '+t("lvl_"+effLvl)+'</p>';
  h+='</div><div class="facts" style="margin-top:8px">'+personSummary(t("groom"),M.G,R,true)+personSummary(t("bride"),M.B,R,false)+'</div>';
  h+='<div class="btns noprint"><button class="btn ghost sm" data-print="1">'+ico("print")+"<span class=\"lb\">"+t("print")+"</span>"+'</button></div></div>';
  /* koota table */
  h+='<div class="card"><h2>'+t("match_title")+'</h2><div class="scroll"><table><tr><th>'+t("th_koota")+'</th><th>'+t("th_score")+'</th><th></th><th>'+t("th_reason")+'</th></tr>';
  KEYS.forEach(function(k){
    var x=R.k[k],pct=Math.round(100*x.s/x.max);
    h+='<tr><td><b>'+t("k_"+k)+'</b><div class="muted" style="font-size:12px">'+t("k_"+k+"_m")+'</div></td><td style="white-space:nowrap"><b>'+fnum(x.s)+'</b> / '+x.max+'</td><td><div class="bar"><i style="width:'+pct+'%"></i></div></td><td class="reason">'+reasonOf(k,R)+'</td></tr>';
  });
  h+='<tr><td><b>'+t("total")+'</b></td><td style="white-space:nowrap"><b>'+fnum(R.total)+'</b> / 36</td><td></td><td></td></tr></table></div></div>';
  /* doshas */
  h+='<div class="card"><h2>'+t("doshas_title")+'</h2>';
  var flagged=[],any=false;
  function doshaBlock(key,name,why){
    var d=R.dosha[key];
    if(!d.present)return "";
    any=true;
    var badge=d.cancel?'<span class="badge mid">'+t("d_cancelled")+'</span>':'<span class="badge bad">'+t("d_present")+'</span>';
    if(!d.cancel)flagged.push(name);
    var cancelTxt=d.cancel?(d.cancel==="lords"?t("c_lords"):t("c_"+d.cancel)):t("c_none");
    return '<div class="dosha"><b>'+name+' '+badge+'</b><span>'+why+'</span><br><span class="muted">'+cancelTxt+'</span></div>';
  }
  h+=doshaBlock("nadi",t("d_nadi"),t("d_nadi_why",{n:K(NADI_EN,NADI_KN)[R.k.nadi.g]}));
  h+=doshaBlock("bhakoot",t("d_bhakoot"),R.k.bhakoot.type?t("d_bhakoot_why",{name:K(BK_EN,BK_KN)[R.k.bhakoot.type]}):"");
  h+=doshaBlock("gana",t("d_gana"),t("d_gana_why",{g:K(GANA_EN,GANA_KN)[R.k.gana.g],b:K(GANA_EN,GANA_KN)[R.k.gana.b]}));
  if(!any)h+='<p><span class="badge ok">'+t("d_absent")+'</span> '+t("dosha_none")+'</p>';
  /* manglik */
  var mg=R.manglik;
  function mrow(who,m){
    var st=m.status===0?t("m_no"):(m.status===1?t("m_mild"):t("m_yes"));
    var cls=m.status===0?"ok":(m.status===1?"mid":"bad");
    return '<tr><td>'+t("m_row",{who:who,h1:m.h1,h2:m.h2})+'</td><td><span class="badge '+cls+'">'+st+'</span></td></tr>';
  }
  var gS=mg.g.status,bS=mg.b.status,msg,mcls;
  if(gS===0&&bS===0){msg=t("m_none");mcls="ok"}
  else if(gS>0&&bS>0){msg=t("m_both");mcls="ok"}
  else{
    var who=gS>0?t("g_groom"):t("g_bride"),st=gS>0?gS:bS;
    if(st===1){msg=t("m_one_mild",{who:who});mcls="mid"}
    else{msg=t("m_one",{who:who});mcls="bad";flagged.push(t("m_title"))}
  }
  h+='<h3 style="margin-top:18px">'+t("m_title")+'</h3><div class="scroll"><table>'+mrow(t("groom"),mg.g)+mrow(t("bride"),mg.b)+'</table></div>';
  h+='<div class="dosha"><span class="badge '+mcls+'">●</span> '+msg+'</div><p class="note">'+t("m_rule")+'</p></div>';
  h+=extraMatchHtml(M,flagged);
  h+=marriageLifeCard(M,flagged);
  /* overall */
  h+='<div class="card"><h2>'+t("overall")+'</h2><p>'+t("o_text",{s:fnum(R.total),l:t("lvl_"+lvl)})+(R.effective!==R.total?" "+t("o_eff",{s:fnum(R.effective),l:t("lvl_"+effLvl)}):"")+" "+(flagged.length?t("o_doshas",{list:flagged.join(", ")}):t("o_clear"))+'</p>'+precautionAdvisoryHtml()+'<p class="note">'+t("match_note")+'</p></div>';
  $("#matchOut").innerHTML=h;
}
$("#mform").onsubmit=function(e){
  e.preventDefault();$("#merr").textContent="";
  try{
    var g=readFields("g-","m-ayan"),b=readFields("b-","m-ayan");
    var G=compute(g),B=compute(b);G.gotra=$("#g-gotra").value;B.gotra=$("#b-gotra").value;
    renderMatch({G:G,B:B,R:matchCalc(G,B)});
  }catch(x){$("#merr").textContent=x.message}
};

