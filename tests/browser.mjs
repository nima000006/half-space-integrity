import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
console.log('Chromium',browser.version());
const context=await browser.newContext({offline:true});
const p=await context.newPage(),errors=[],requests=[];
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
await p.goto(pathToFileURL(resolve('dist/half-space-integrity.html')).href);
const fixture=p.locator('#fixture'), input=p.locator('#text'),json=p.locator('#json');
const save=()=>p.getByRole('button',{name:'1. Save JSON snapshot'}).click(),load=()=>p.getByRole('button',{name:'2. Reopen JSON'}).click();
for (const id of ['verb','plural','mixed','none']){await fixture.selectOption(id);await save();await load();assert.match(await p.getByRole('status').innerText(),/^PASS/)}
console.log('4 fixture passes');
await input.fill('آزمایش می‌روم English 🚀');await save(); await load();assert.match(await p.getByRole('status').innerText(),/^PASS/);
assert.equal(JSON.parse(await json.inputValue()).text,'آزمایش می‌روم English 🚀');
await p.getByRole('checkbox').check();await save();await load();assert.match(await p.getByRole('status').innerText(),/^FAIL/);assert.equal(JSON.parse(await json.inputValue()).text,'آزمایش میروم English 🚀');console.log('Custom editing and injected loss caught');
await p.getByRole('checkbox').uncheck();await save();await json.fill(JSON.stringify({text:'آزمایش می‌روم Changed 🚀'}));await load();assert.match(await p.getByRole('status').innerText(),/^FAIL/);
await json.fill('bad-json');await load();assert.ok(await p.getByRole('alert').count());console.log('Non-ZWNJ mutation and invalid JSON caught');
await p.getByRole('button',{name:'Direction: RTL'}).click();assert.equal(await input.getAttribute('dir'),'ltr');
await fixture.selectOption('mixed');await save();await load();for(const width of [1440,768,390,320]){await p.setViewportSize({width,height:900});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);console.log('No overflow',width)}
assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log('No browser console/page errors or HTTP requests (offline file://)');
await p.screenshot({path:'dist/mobile.png',fullPage:true});
await browser.close();
