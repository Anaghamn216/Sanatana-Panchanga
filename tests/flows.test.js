/* End-to-end tests (Playwright). Run:  node tests/flows.test.js
   Optional: OLD_DIR=/path/to/v15.5-tree node tests/flows.test.js   (enables the update-from-v15.5 test)
   Needs: npm i playwright  (or set PLAYWRIGHT=/path/to/playwright). Uses a local static server only; the app itself makes no network calls. */
const http=require("http"),fs=require("fs"),path=require("path"),cp=require("child_process");
let pw;try{pw=require(process.env.PLAYWRIGHT||"playwright")}catch(e){pw=require("/opt/npm-tools/node_modules/playwright")}
const NEW=path.join(__dirname,"..");let ROOT=NEW;
const MIME={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webmanifest":"application/manifest+json",".png":"image/png",".svg":"image/svg+xml",".md":"text/markdown",".txt":"text/plain"};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u.endsWith("/"))u+="index.html";const f=path.join(ROOT,u);
  if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{"Content-Type":MIME[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});fs.createReadStream(f).pipe(r)});
let pass=0,fail=0,skip=[];const res=[];
function ok(n,c,i){res.push([c?"PASS":"FAIL",n,c?"":i||""]);c?pass++:fail++;console.log(c?"PASS":"FAIL",n,c?"":(i||""))}
async function boot(b,o){const ctx=await b.newContext(Object.assign({serviceWorkers:"block"},o));const p=await ctx.newPage();p.errs=[];
  p.on("pageerror",e=>p.errs.push(e.message));p.on("console",m=>{if(m.type()==="error"&&!/Failed to load resource/.test(m.text()))p.errs.push(m.text())});return {ctx,p}}
async function open(p,url,lang,consent){await p.goto(url);await p.waitForTimeout(300);await p.click("#welcome").catch(()=>{});await p.waitForTimeout(1100);
  if(consent!==undefined){for(const bt of await p.$$("#consent button")){const t=await bt.innerText();if((consent?/ಒಪ್ಪುತ್ತೇನೆ|agree/i:/ಬೇಡ|No thanks/i).test(t)&&await bt.isVisible()){await bt.click();break}}}
  await p.click(`#langsw button[data-l="${lang}"]`)}
async function calc(p,date,time){await p.click('#tabs button[data-t="chart"]');await p.fill("#date",date);if(time!==null)await p.fill("#time",time);await p.click('button[data-i="calculate"]');await p.waitForTimeout(400)}
const overflow=p=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
(async()=>{
await new Promise(r=>srv.listen(0,r));const URL="http://127.0.0.1:"+srv.address().port+"/index.html";
const b=await pw.chromium.launch();
/* 1. new-profile defaults and unknown birth time */
{const {ctx,p}=await boot(b,{viewport:{width:1000,height:900}});await open(p,URL,"en",false);await p.click('#tabs button[data-t="chart"]');
 ok("time field is empty by default (no 06:00)",(await p.inputValue("#time"))==="");
 ok("unknown-time checkbox exists",!!await p.$("#timeUnk"));
 await calc(p,"1990-05-14",null);
 ok("unknown time shows warning card",!!await p.$("#result .tuCard"));
 ok("unknown time hides Lagna-based sub-tabs",(await p.$$eval("#jSubTabs button",a=>a.map(x=>x.dataset.jt))).every(k=>!/bhava|ashtakavarga|yogas|predict/.test(k)));
 await p.click('#tabs button[data-t="health"]');await p.waitForTimeout(300);
 ok("Purushartha shows unknown-time notice, not readings",!!await p.$("#puRoot .tuCard")&&!await p.$("#puBody"));
 await p.click('#tabs button[data-t="chart"]');await p.fill("#time","06:30");await p.click('button[data-i="calculate"]');await p.waitForTimeout(400);
 ok("entering a time restores all sub-tabs",(await p.$$("#jSubTabs button")).length===8);
 ok("no JS errors (unknown time flow)",p.errs.length===0,p.errs.join("|"));await ctx.close()}
/* 2. DST warning */
{const {ctx,p}=await boot(b,{viewport:{width:1000,height:900}});await open(p,URL,"en",false);await p.click('#tabs button[data-t="chart"]');
 const vis=()=>p.$eval("#dstNote",e=>!e.hidden);const before=await vis();await p.fill("#tz","-4");await p.dispatchEvent("#tz","input");
 ok("DST note hidden by default, shown after manual UTC offset",!before&&await vis());await ctx.close()}
/* 3. print with privacy notice open must not repeat it */
{const {ctx,p}=await boot(b,{viewport:{width:900,height:900}});await p.goto(URL);await p.waitForTimeout(300);await p.click("#welcome").catch(()=>{});await p.waitForTimeout(1100);
 ok("consent dialog is open for the test",!!await p.$("#consent"));
 await p.emulateMedia({media:"print"});const d=await p.$eval("#consent",e=>getComputedStyle(e).display);
 ok("consent dialog is hidden in print",d==="none",d);
 await p.pdf({path:path.join(__dirname,"_tmp.pdf"),format:"A4"});
 let txt="";try{txt=cp.execSync("pdftotext "+path.join(__dirname,"_tmp.pdf")+" -").toString()}catch(e){skip.push("pdftotext not installed: PDF text check skipped")}
 if(txt){const m=/Notice under the Digital Personal Data|Your privacy & data|ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಮತ್ತು ಮಾಹಿತಿ/.exec(txt);ok("printed PDF has no privacy-notice text",!m,m&&m[0])}
 await p.emulateMedia({media:"screen"});fs.rmSync(path.join(__dirname,"_tmp.pdf"),{force:true});await ctx.close()}
/* 4. Purushartha: every pillar and sub-tab, EN/KN, light/dark, 360 and 1100 */
for(const [w,h] of [[360,740],[1100,800]])for(const lang of ["en","kn"])for(const th of ["light","dark"]){
 const {ctx,p}=await boot(b,{viewport:{width:w,height:h}});await open(p,URL,lang,false);await p.evaluate(t=>setTheme(t),th);await calc(p,"1990-05-15","08:30");
 await p.click('#tabs button[data-t="health"]');await p.waitForTimeout(300);let n=0,bad=[];
 for(const pl of await p.$$eval(".puPillars button",a=>a.map(x=>x.dataset.pp))){await p.click(`.puPillars button[data-pp=${pl}]`);
  const subs=await p.$$eval(".puSubs button",a=>a.map(x=>x.dataset.ps));
  for(const s of subs.length?subs:[null]){if(s)await p.click(`.puSubs button[data-ps=${s}]`);n++;
   if(await overflow(p))bad.push("overflow "+pl+"/"+s);
   if(pl!=="hf"){const t=await p.innerText("#puBody");if(t.trim().length<200)bad.push("empty "+pl+"/"+s);if(/\d+\s?%/.test(t))bad.push("percent "+pl+"/"+s)}}}
 ok(`Purushartha ${n} views ${lang} ${th} ${w}px: no overflow/empty/percent/errors`,bad.length===0&&p.errs.length===0,bad.concat(p.errs).join("|"));await ctx.close()}
/* 5. main tabs: 44px targets, labels, no overflow at 360 */
{const {ctx,p}=await boot(b,{viewport:{width:360,height:740}});await open(p,URL,"en",false);await calc(p,"1990-05-15","08:30");
 for(const t of ["today","chart","health","match","learn"]){await p.click(`#tabs button[data-t="${t}"]`);await p.waitForTimeout(250);
  if(await overflow(p))ok("no horizontal scroll on tab "+t,false);}
 ok("no horizontal scroll on all 5 tabs at 360px",true);
 const sz=await p.$$eval("#tabs button,#themeBtn,#profBtn,#langsw button,#tPrev,#tNext",a=>a.map(x=>{const r=x.getBoundingClientRect();return [x.id||x.dataset.t||x.dataset.l,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]>0));
 ok("tabs and header buttons are at least 44px",sz.every(s=>s[1]>=44&&s[2]>=44),JSON.stringify(sz));
 ok("every tab has an icon and a visible label",await p.$$eval("#tabs button",a=>a.every(x=>x.querySelector("svg.ico")&&x.textContent.trim().length>2)));
 ok("icon-only buttons have aria-label",await p.$$eval("#themeBtn,#tPrev,#tNext,#profBtn",a=>a.every(x=>x.getAttribute("aria-label"))));
 ok("no JS errors (tabs)",p.errs.length===0,p.errs.join("|"));await ctx.close()}
/* 6. Purushartha print builds a full document and cleans up */
{const {ctx,p}=await boot(b,{viewport:{width:900,height:900}});await open(p,URL,"en",false);await calc(p,"1990-05-15","08:30");await p.click('#tabs button[data-t="health"]');
 await p.evaluate(()=>{window.print=function(){window.__pr=1}});await p.click("#puPrint");await p.waitForTimeout(300);
 const info=await p.evaluate(()=>{const d=document.getElementById("purPrint");return d?{h:d.querySelectorAll(".puPrintH2").length,t:d.innerText}:null});
 ok("print document contains all 5 pillars",info&&info.h===5);
 ok("print header has birth details, ayanamsa and disclaimer",info&&/Birth:/.test(info.t)&&/Ayan/.test(info.t)&&/Disclaimer/.test(info.t));
 await p.emulateMedia({media:"print"});const pdf=path.join(__dirname,"_pu.pdf");await p.pdf({path:pdf,preferCSSPageSize:true,printBackground:true});await p.emulateMedia({media:"screen"});
 try{const inf=cp.execSync("pdfinfo "+pdf).toString();ok("PDF is A4",/A4/.test(inf),inf.split("\n").filter(l=>/Page size/.test(l)).join());
  const txt=cp.execSync("pdftotext "+pdf+" -").toString();ok("PDF has no privacy-notice text",!/Notice under the Digital Personal Data/.test(txt));
  ok("PDF is not absurdly long (<=80 pages)",+/Pages:\s+(\d+)/.exec(inf)[1]<=80,inf)}catch(e){skip.push("pdfinfo/pdftotext not installed: PDF page checks skipped")}
 fs.rmSync(pdf,{force:true});await p.evaluate(()=>dispatchEvent(new Event("afterprint")));
 ok("print overlay removed after printing",await p.evaluate(()=>!document.getElementById("purPrint")&&!document.body.classList.contains("pp-mode")));
 ok("no JS errors (print)",p.errs.length===0,p.errs.join("|"));await ctx.close()}
/* 7. consent: declined = nothing saved; accepted = profile saved */
{const {ctx,p}=await boot(b,{viewport:{width:900,height:900}});await open(p,URL,"en",false);await calc(p,"1990-05-15","08:30");
 await p.click("#saveBtn").catch(()=>{});await p.waitForTimeout(300);
 ok("declined consent: no profiles stored",await p.evaluate(()=>localStorage.getItem("jd-profiles")===null));await ctx.close()}
{const {ctx,p}=await boot(b,{viewport:{width:900,height:900}});await open(p,URL,"en",true);await calc(p,"1990-05-15","08:30");
 await p.click("#saveBtn");await p.waitForTimeout(400);
 ok("accepted consent: profile stored",await p.evaluate(()=>{try{return JSON.parse(localStorage.getItem("jd-profiles")).length>=1}catch(e){return false}}));
 await p.evaluate(()=>localStorage.setItem("jd-wplace","{}"));await p.evaluate(()=>pvEraseData());
 ok("Erase also clears the widget place",await p.evaluate(()=>localStorage.getItem("jd-wplace")===null&&localStorage.getItem("jd-profiles")===null));await ctx.close()}
/* 8. fresh install works offline */
{const ctx=await b.newContext({viewport:{width:900,height:900}});const p=await ctx.newPage();p.errs=[];p.on("pageerror",e=>p.errs.push(e.message));
 await p.goto(URL);await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>1));await p.waitForTimeout(1500);
 const keys=await p.evaluate(()=>caches.keys());ok("service worker cache created: "+keys.join(","),keys.some(k=>k==="sanatana-panchanga-v16.1.0"),keys.join());
 const assets=await p.evaluate(async()=>{const c=await caches.open("sanatana-panchanga-v16.1.0");return (await c.keys()).map(r=>new URL(r.url).pathname)});
 ok("new v16 files are cached",["/css/v16.css","/js/icons.js","/js/pu-data.js","/js/purushartha.js","/js/home-settings.js"].every(f=>assets.includes(f)),assets.length+"");
 await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
 ok("app loads offline",await p.evaluate(()=>!!document.getElementById("tabs")));
 await p.click("#welcome").catch(()=>{});await p.waitForTimeout(1000);
 await p.evaluate(()=>{const b=[...document.querySelectorAll("#consent button")].find(x=>/ಬೇಡ|No thanks/.test(x.innerText));if(b)b.click()});
 await p.click('#tabs button[data-t="chart"]');await p.fill("#date","1990-05-15");await p.fill("#time","08:30");await p.click('button[data-i="calculate"]');await p.waitForTimeout(400);
 await p.click('#tabs button[data-t="health"]');await p.waitForTimeout(300);
 ok("Purushartha works offline",!!await p.$("#puBody"));ok("no JS errors offline",p.errs.length===0,p.errs.join("|"));await ctx.close()}
/* 9. update from v15.5 with saved profiles (same origin, same browser profile) */
if(process.env.OLD_DIR&&fs.existsSync(process.env.OLD_DIR)){
 const ud=fs.mkdtempSync("/tmp/pwupd-");ROOT=process.env.OLD_DIR;
 let ctx=await pw.chromium.launchPersistentContext(ud,{viewport:{width:900,height:900}});let p=ctx.pages()[0]||await ctx.newPage();
 await p.goto(URL);await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>1));await p.waitForTimeout(1200);
 const oldv=await p.evaluate(()=>caches.keys());
 const prof=[{name:"Old Profile",gender:"M",y:1985,mo:3,d:9,hh:7,mm:15,ss:0,tz:5.5,lat:12.97,lon:77.59,city:0,place:"Bengaluru"}];
 await p.evaluate(x=>{localStorage.setItem("jd-consent","yes");localStorage.setItem("jd-profiles",JSON.stringify(x));localStorage.setItem("jd-active","0")},prof);
 ok("v15.5 installed first: "+oldv.join(","),oldv.some(k=>/v15\.5/.test(k)),oldv.join());await ctx.close();
 ROOT=NEW;ctx=await pw.chromium.launchPersistentContext(ud,{viewport:{width:900,height:900}});p=ctx.pages()[0]||await ctx.newPage();p.errs=[];p.on("pageerror",e=>p.errs.push(e.message));
 await p.goto(URL);await p.waitForTimeout(2500);await p.reload();await p.waitForTimeout(1200);
 const nk=await p.evaluate(()=>caches.keys());ok("after update the v16.1.0 cache is active and the old one removed: "+nk.join(","),nk.length===1&&nk[0]==="sanatana-panchanga-v16.1.0",nk.join());
 await p.click("#welcome").catch(()=>{});await p.waitForTimeout(900);
 ok("saved profile survives the update",await p.evaluate(()=>{try{return JSON.parse(localStorage.getItem("jd-profiles"))[0].name==="Old Profile"}catch(e){return false}}));
 await p.click("#langsw button[data-l=en]");await p.click('#tabs button[data-t="health"]');await p.waitForTimeout(500);
 ok("Purushartha lists the old profile and renders",await p.evaluate(()=>/Old Profile/.test(document.querySelector("#puProf")?.innerText||""))&&!!await p.$("#puBody"));
 ok("no JS errors after update",p.errs.length===0,p.errs.join("|"));await ctx.close();fs.rmSync(ud,{recursive:true,force:true});
}else skip.push("update-from-v15.5 test skipped (set OLD_DIR to a v15.5 tree)");
/* 10. v16.1: planet display, widget switch, add to home screen, demo */
for(const lang of ["en","kn"]){
 const {ctx,p}=await boot(b,{viewport:{width:390,height:844}});await open(p,URL,lang,false);await calc(p,"1990-05-15","08:30");
 await p.click("#profBtn");await p.waitForTimeout(500);
 ok("Settings has planet display options ("+lang+")",(await p.$$("[data-pm]")).length===3);
 for(const m of ["full","abbr","image"]){await p.click(`[data-pm="${m}"]`);await p.waitForTimeout(250);
  ok(`planet mode ${m} saved (${lang})`,await p.evaluate(x=>localStorage.getItem("jd-planet")===x&&PLANET_MODE===x,m))}
 await p.click('[data-pm="image"]');await p.click("#shClose");await p.click('#tabs button[data-t="chart"]');await p.waitForTimeout(400);
 const nImg=await p.$$eval("#chartsBox svg.chart .pimg",a=>a.length);
 ok(`image mode draws planet images in the chart (${lang})`,nImg>=9,nImg);
 ok("image mode: gradients defined inside each chart",await p.$$eval("#chartsBox svg.chart",a=>a.every(x=>x.querySelector("radialGradient"))));
 await p.click('#chartsBox .pimg[data-p="Ju"]');ok("tapping a planet image selects it",await p.evaluate(()=>selP==="Ju"));
 ok("no horizontal scroll in image mode",!await overflow(p));
 await p.click("#profBtn");await p.click('[data-pm="full"]');await p.click("#shClose");await p.waitForTimeout(300);
 ok("full-name mode shows full names",await p.$$eval("#chartsBox svg.chart text.pfull",a=>a.length>0&&a.some(t=>t.textContent.length>3)));
 ok("no horizontal scroll in full-name mode",!await overflow(p));
 await p.click("#profBtn");await p.click('[data-pm="abbr"]');
 ok("widget switch and Add buttons exist",!!await p.$('[data-wg="on"]')&&!!await p.$('[data-a2="app"]')&&!!await p.$('[data-a2="widget"]'));
 await p.click('[data-wg="off"]');await p.waitForTimeout(300);
 ok("widget off: stored and Add widget disabled",await p.evaluate(()=>localStorage.getItem("jd-widget")==="off")&&!await p.$('[data-a2="widget"]')&&!!await p.$(".a2btns button[disabled]"));
 ok("Add app shows steps when no install prompt",await (async()=>{await p.click('[data-a2="app"]');await p.waitForTimeout(400);return p.$eval("#a2Det",e=>e.open)})());
 const wp=await ctx.newPage();await wp.goto(URL.replace("index.html","widget.html"));await wp.waitForTimeout(500);
 await wp.evaluate(()=>localStorage.setItem("jd-lang","en"));await wp.reload();await wp.waitForTimeout(500);
 ok(`widget page shows the off note when switched off (${lang})`,!!await wp.$(".wff")&&!await wp.$("#wNow *"));
 await p.click('[data-wg="on"]');await p.waitForTimeout(300);await wp.reload();await wp.waitForTimeout(800);
 ok("widget page renders when switched on",!!await wp.$("#wNow *")&&!await wp.$(".wff"));
 await wp.goto(URL.replace("index.html","widget.html")+"?add=1");await wp.waitForTimeout(600);
 ok("widget page shows add-to-home-screen steps with ?add=1",!!await wp.$(".wadd li"));
 ok("Add-now button stays hidden when the browser offers no install prompt",await wp.$eval("#wAddBtn",e=>getComputedStyle(e).display==="none"));
 ok(`no JS errors (v16.1 settings, ${lang})`,p.errs.length===0&&(wp.errs||[]).length===0,p.errs.join("|"));await ctx.close()}
{const {ctx,p}=await boot(b,{viewport:{width:390,height:844}});await open(p,URL,"en",false);
 await p.click("#profBtn");await p.click('[data-demo="on"]');let steps=0,bad=0;
 const total=await p.evaluate(()=>DEMO_STEPS.length);
 for(let i=0;i<total;i++){await p.evaluate(i=>renderDemoStep(i),i);await p.waitForTimeout(400);
  const t=await p.$eval(".demo-title",e=>e.textContent).catch(()=>"");if(t)steps++;else bad++}
 ok(`demo: all ${total} steps render (14 expected)`,total===14&&bad===0&&steps===total,total+" "+bad);
 ok("demo mentions Purushartha, planet display and widget/home screen",await p.evaluate(()=>DEMO_STEPS.map(s=>s.en.join(" ")).join(" ")).then(t=>/Purushartha/.test(t)&&/Planet Display/.test(t)&&/Add to Home Screen/.test(t)));
 ok("no JS errors (demo)",p.errs.length===0,p.errs.join("|"));await ctx.close()}
await b.close();srv.close();
console.log(`\n${pass} passed, ${fail} failed`);skip.forEach(s=>console.log("SKIPPED:",s));process.exit(fail?1:0)})();
