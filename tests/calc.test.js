/* Calculation tests: run with  node tests/calc.test.js  (no network, no dependencies).
   Reference values are independent: Meeus-style astronomy and well-known Lahiri ayanamsa. */
const fs=require("fs"),vm=require("vm"),path=require("path");
const root=path.join(__dirname,"..");
const ctx={Math,console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,"js/engine.js"),"utf8")+";this.__e={jdFromLocal,computeChart,ayanamsa,panchanga,matchCalc,norm}",ctx);
const E=ctx.__e;let pass=0,fail=0;
function ok(n,c,i){if(c){pass++;console.log("PASS",n)}else{fail++;console.log("FAIL",n,i||"")}}
function near(n,a,b,tol){ok(n,Math.abs(a-b)<=tol,"got "+a+" expected "+b+" ±"+tol)}
/* Julian day: 2000-01-01 12:00 UT = JD 2451545.0 ; 1990-05-15 08:30 IST = 03:00 UT */
near("JD J2000",E.jdFromLocal(2000,1,1,12,0,0,0),2451545.0,1e-6);
near("JD IST",E.jdFromLocal(1990,5,15,8,30,5.5,0),2448026.625,1e-4);
/* Lahiri ayanamsa: ~23.85° at J2000, ~24.2° in 2026 (annual precession ~50.3") */
near("Lahiri J2000",E.ayanamsa(0,"lahiri"),23.857,0.03);
near("Lahiri 2026",E.ayanamsa(0.2630,"lahiri"),24.21,0.06);
/* chart for 1990-05-15 08:30 IST Bengaluru: Sun is in sidereal Mesha/Vrishabha boundary (about 1°-2° Taurus = 31-32°), Moon in Dhanu */
const jd=E.jdFromLocal(1990,5,15,8,30,5.5,0);
const c=E.computeChart(jd,12.9716,77.5946,"lahiri");
const lon=k=>c.g?c.g[k].lon:c[k].lon;
near("Sun sidereal longitude",lon("Su"),31.0,1.5);
ok("Moon in Sagittarius (240-270)",lon("Mo")>=240&&lon("Mo")<270,lon("Mo"));
near("Rahu/Ketu opposite",E.norm(lon("Ra")-lon("Ke")),180,0.01);
ok("9 grahas present",["Su","Mo","Ma","Me","Ju","Ve","Sa","Ra","Ke"].every(k=>isFinite(lon(k))));
ok("Lagna in range",c.asc>=0&&c.asc<360,c.asc);
/* determinism: same input twice gives identical output */
const c2=E.computeChart(jd,12.9716,77.5946,"lahiri");
ok("deterministic",JSON.stringify(c)===JSON.stringify(c2));
/* different time of day moves the Lagna (time dependence) */
const c3=E.computeChart(jd+0.25,12.9716,77.5946,"lahiri");
ok("Lagna depends on time",Math.abs(c3.asc-c.asc)>30);
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);
