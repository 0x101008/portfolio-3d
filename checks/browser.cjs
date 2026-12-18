'use strict';
const puppeteer = require('puppeteer-core');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const url = process.argv[2];
if (url === '--help' || !/^https?:\/\//i.test(url || '')) {
  console.log('Usage: node paper-team/verify/browser.cjs https://trusted-host/path/\nDesktop Chromium: door → corridor → map → About/Gallery/Contact/Studio → back after each. PNGs and report.json in verify/run-*. Only use trusted URLs (root Chromium has no sandbox).');
  process.exit(url === '--help' ? 0 : 2);
}
const dir = fs.mkdtempSync(path.join(__dirname, 'run-'));
const report = {dir, steps: [], errors: []};
const canvas = '.canvas-wrapper canvas', menu = '.hamburger-btn', back = '.back-btn';
const rooms = ['About', 'Gallery', 'Contact', 'Studio'];

// Probe the actual hit target: a map pin can cover a zone's center.
function point(selector) {
  const el = document.querySelector(selector);
  if (!el || el.disabled || !el.checkVisibility({opacityProperty:true, visibilityProperty:true})) return false;
  for (let p = el; p; p = p.parentElement) if (+getComputedStyle(p).opacity < .25) return false;
  const r = el.getBoundingClientRect();
  if (r.width < 8 || r.height < 8) return false;
  for (const u of [.5,.25,.75]) for (const v of [.5,.25,.75]) {
    const x = r.left + r.width*u, y = r.top + r.height*v;
    if (el.contains(document.elementFromPoint(x,y))) return {x,y};
  }
  return false;
}

// Use the composited PNG, not WebGL readPixels after the drawing buffer was discarded.
async function sample(base64) {
  const img = await createImageBitmap(new Blob([Uint8Array.from(atob(base64), c=>c.charCodeAt(0))], {type:'image/png'}));
  const ctx = new OffscreenCanvas(128,80).getContext('2d');
  ctx.drawImage(img,0,0,128,80);
  img.close();
  const data = ctx.getImageData(14,14,100,52).data;
  const pixels = [];
  for (let i=0; i<data.length; i+=4) pixels.push((data[i]+data[i+1]+data[i+2])/3);
  return pixels;
}

async function run() {
  let browser, page, previous;
  try {
    browser = await puppeteer.launch({executablePath:'/usr/bin/chromium', headless:true,
      args:['--use-angle=swiftshader','--enable-unsafe-swiftshader', ...(process.getuid()===0 ? ['--no-sandbox'] : [])]});
    page = await browser.newPage();
    await page.setViewport({width:896,height:560});
    page.setDefaultTimeout(125000);
    const error = message => report.errors.push({step:report.step,message});
    page.on('pageerror', e=>error(`JS ${e.stack || e}`));
    page.on('error', e=>error(`Chromium ${e}`));
    page.on('console', m=>{if(m.type()==='error') error(`console ${m.text()}`)});
    page.on('requestfailed', r=>error(`${r.failure()?.errorText} ${r.url()}`));
    page.on('response', r=>{if(r.status()>=400) error(`HTTP ${r.status()} ${r.url()}`)});
    await page.evaluateOnNewDocument(()=>{
      addEventListener('webglcontextlost',()=>console.error('WebGL context lost'),true);
      addEventListener('error',e=>{if(e.target instanceof Element) console.error('Asset load failed',e.target.currentSrc||e.target.src||e.target.href)},true);
    });
    const target = async selector => {
      report.waitingFor = selector;
      const handle = await page.waitForFunction(point, {}, selector);
      delete report.waitingFor;
      return handle.jsonValue();
    };
    const click = async selector => {
      const {x,y} = await target(selector);
      await page.mouse.click(x,y);
    };
    async function shot(name, room=null) {
      const map = name.startsWith('map-');
      report.step = name;
      report.waitingFor = 'scene, navigation and transition';
      await page.waitForFunction(({room,map,name})=>{
        const q = s=>document.querySelector(s);
        if (!q('#sr-main-nav') || [...document.querySelectorAll('.preloader')].some(el=>el.checkVisibility({opacityProperty:true}))) return false;
        if (name==='entrance') return !q('.hamburger-btn,.back-btn');
        if (!q(`.hamburger-btn[aria-expanded="${map}"]`) || !!q('.map-panel.open')!==map) return false;
        const label = {About:'关于', Gallery:'作品', Contact:'联系', Studio:'工作室'}[room] || '走廊';
        return q('#sr-main-nav p')?.textContent === '当前位置：'+label && (!!q('.back-btn:not(.exiting)') === !!room);
      },{}, {room,map,name});
      if (map) {
        await target('.map-panel.open .close-btn');
        await page.$eval('.map-image', img=>img.decode());
        await target('.zone-'+name.slice(4));
      } else {
        if (name!=='entrance') await target(menu);
        if (room) await target(back);
        await target(canvas);
        await delay(1500);
        await page.waitForFunction(()=>!document.querySelector('.map-panel')?.checkVisibility({opacityProperty:true}));
        assert(await page.evaluate(()=>{
          const c=document.querySelector('.canvas-wrapper canvas'), r=c.getBoundingClientRect();
          return r.width>=innerWidth*.9 && r.height>=innerHeight*.9 && c.width>0 && c.height>0 && document.elementFromPoint(innerWidth/2,innerHeight/2)===c;
        }), 'Scene canvas too small or obscured');
      }
      const png = await page.screenshot({path:path.join(dir,name+'.png'),encoding:'base64'});
      fs.writeFileSync(path.join(dir,name+'.png'),Buffer.from(png,'base64')); const pixels = await page.evaluate(sample,png);
      const mean = pixels.reduce((a,b)=>a+b,0)/pixels.length;
      const contrast = Math.sqrt(pixels.reduce((s,v)=>s+(v-mean)**2,0)/pixels.length);
      const changed = previous && pixels.filter((v,i)=>Math.abs(v-previous[i])>12).length/pixels.length;
      report.steps.push({name,contrast,changed});
      assert(contrast>3, `${name}: blank or low contrast`);
      if (previous) assert(changed>.025, `${name}: scene unchanged`);
      if (!map) previous=pixels; // Compare rooms to corridor, not to opaque map.
      console.error(name,dir);
    }
    report.step='load';
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
    await shot('entrance');
    report.step='click door';
    await page.mouse.click(427,298);
    await shot('corridor');
    for (const room of rooms) {
      const id=room.toLowerCase();
      await click(menu);
      await shot('map-'+id);
      await click('.zone-'+id);
      await shot(id,room);
      await click(back);
      await shot('return-'+id);
    }
    await page.evaluate(async()=>Promise.all([...document.images].map(i=>{ i.loading='eager'; return i.decode() })));
    const broken=await page.evaluate(()=>[...document.images].filter(i=>i.complete && !i.naturalWidth).map(i=>i.src));
    for (const src of broken) error('Broken image '+src);
  } catch(e) {
    report.failure=e.stack || String(e);
    await page?.screenshot({path:path.join(dir,'failure.png')}).catch(()=>{});
  } finally {
    await browser?.close();
    report.ok=!report.failure && !report.errors.length;
    const json=JSON.stringify(report,null,2);
    fs.writeFileSync(path.join(dir,'report.json'),json);
    console.log(json);
    if(!report.ok) process.exitCode=1;
  }
}
run();
