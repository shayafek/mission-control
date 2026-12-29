// Run: node tests/example.cjs. Loads the page with reference/example.json and with an empty database. Needs Playwright.
const {chromium}=require('playwright'),fs=require('fs'),A=require('assert'),K=__dirname+'/../skills/mission-control/';
const html=fs.readFileSync(K+'assets/page.html','utf8'),X=JSON.parse(fs.readFileSync(K+'reference/example.json'));
(async()=>{const b=await chromium.launch();
const go=async d=>{const p=await b.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.clock.setFixedTime(new Date('2026-12-28T10:00:00Z'));
 await p.addInitScript(d=>{window.claude={use:async n=>n==='desktop'?null:({doc:()=>({get:async()=>({exists:false,data:()=>undefined}),set:async()=>{}}),collection:c=>({onSnapshot:ok=>setTimeout(()=>ok({docs:Object.entries(d).filter(([k])=>k.startsWith(c+'/')).map(([k,v])=>({id:k.split('/')[1],data:()=>v}))}),5)})})}},d);
 await p.route('**/*',r=>r.request().url()==='https://t/'?r.fulfill({contentType:'text/html',body:html}):r.abort());await p.goto('https://t/');await p.waitForTimeout(200);return p};
let p=await go(X);A.equal(await p.locator('.m').count(),2);A.equal(await p.locator('.msg').count(),0);A.match(await p.textContent('#top nav'),/For you 1.*Quiet 0.*Pull requests 1/);A.match(await p.textContent('.m >> nth=0'),/6 of 9 steps finished/);A.match(await p.textContent('.m >> nth=0'),/118\. New checkout page/);A.deepEqual(p.errs,[]);
p=await go({});A.match(await p.textContent('main'),/No projects yet/);A.deepEqual(p.errs,[]);
console.log('example and empty page passed');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
