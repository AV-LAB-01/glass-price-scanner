const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
function loadPage(file, name, stored = {}) {
  const nodes = new Map();
  const element = () => ({style:{}, clientWidth:316, textContent:'', innerHTML:'', children:[], listeners:{},
    classList:{add(){}, remove(){}}, setAttribute(){}, appendChild(child){this.children.push(child)},
    addEventListener(type, fn){this.listeners[type]=fn}, getAttribute(){return null}});
  const document = {documentElement:{}, head:element(), getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},
    querySelectorAll(){return []}, createElement:element, createElementNS:element,
    addEventListener(type, fn){if(type==='DOMContentLoaded')this.ready=fn}};
  const context = vm.createContext({document, navigator:{language:'en'}, console:{warn(){}},
    localStorage:{getItem(k){return stored[k] ?? null},setItem(k,v){stored[k]=v}},
    setTimeout(){}, fetch:async()=>{throw Error('Network disabled')}, window:{PriceUtils:require('../price-utils.js'),addEventListener(){}}});
  const html = fs.readFileSync(path.join(root,file),'utf8');
  for(const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new vm.Script(match[1]).runInContext(context);
  return {app:vm.runInContext(name,context), document, context, stored};
}
test('phone demo starts and all simulated inputs work without camera or mic', () => {
  const {app,document} = loadPage('demo.html','Demo');
  document.ready();
  assert.equal(document.getElementById('hud').style.transform,'scale('+316/600+')');
  const click = id => document.getElementById(id).listeners.click();
  click('btn-voice-add');
  click('btn-scan');
  assert.equal(app.scanCount,1);
  assert.ok(app.currentProduct);
  click('btn-voice-add'); assert.equal(app.currentProduct,null);
  click('btn-scan'); click('btn-gesture-dismiss'); assert.equal(app.currentProduct,null);
  click('btn-temple-menu'); assert.equal(app.badgeHighlighted,true);
  document.getElementById('scan-badge').style.color='rgb(245, 158, 11)';
  click('btn-temple-menu'); assert.equal(app.badgeHighlighted,false);
  for(let i=0;i<12;i++)click('btn-scan');
  assert.equal(app.scanCount,10);
  assert.equal(document.getElementById('scan-badge').textContent,'0 / 10');
});
test('demo camera absence falls back without rejection', async () => {
  const {app,document}=loadPage('demo.html','Demo');
  await app.tryCamera();
  assert.match(document.getElementById('camera-note').textContent,/unavailable/);
});
test('app tolerates malformed saved state and preserves valid items', () => {
  const {app}=loadPage('index.html','App', {gps_scans:'null',gps_cart:'{}',gps_scan_count:'bad'});
  app.loadState(); app.updateUI();
  assert.equal(app.scanCount,0); assert.equal(app.cart.length,0); assert.equal(app.scans.length,0);
  const valid={name:'Coffee',price:2.99};
  const second=loadPage('index.html','App',{gps_cart:JSON.stringify([null,{name:'bad',price:'2'},valid]),gps_scan_count:'-1'}).app;
  second.loadState(); assert.equal(second.cart.length,1); assert.equal(second.cart[0].price,2.99); assert.equal(second.scanCount,0);
});
test('storage write failures do not interrupt cart actions', () => {
  const {app,context}=loadPage('index.html','App');
  context.localStorage.setItem=()=>{throw Error('QuotaExceededError')};
  app.currentProduct={name:'Coffee',price:2.99};
  app.addToCart(); assert.equal(app.cart.length,1); assert.equal(app.currentProduct,null);
  app.setCookieConsent(false);
});
test('account button opens the existing settings panel', () => {
  const {app,document}=loadPage('index.html','App');
  app.bindEvents(); app.user={}; let opened;
  app.openPanel=id=>{opened=id};
  document.getElementById('btn-auth').listeners.click();
  assert.equal(opened,'panel-settings');
});
test('list rendering escapes external image attributes', () => {
  const {app,document}=loadPage('index.html','App');
  app.cart=[{name:'Coffee',price:2.99,image:'x" onload="bad()',cartId:1}];
  app.renderCart();
  assert.ok(document.getElementById('cart-list').children[0].innerHTML.includes('x&quot; onload=&quot;bad()'));
});
test('PWA manifest and worker assets stay within a sub-path', async () => {
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json')));
  const base='https://example.invalid/apps/scanner/';
  for(const p of [manifest.scope,manifest.start_url,...manifest.icons.map(i=>i.src)])assert.ok(new URL(p,base).href.startsWith(base));
  const handlers={}; let assets;
  vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),{
    self:{registration:{scope:base},location:{origin:'https://example.invalid'},addEventListener(type,fn){handlers[type]=fn},skipWaiting(){},clients:{claim(){}}},
    caches:{open:async()=>({addAll:async list=>{assets=list}})}, URL
  });
  let installed; handlers.install({waitUntil(p){installed=p}}); await installed;
  assert.ok(assets.includes('./price-utils.js')); assert.ok(assets.includes('./demo.html'));
  for(const p of assets){assert.ok(new URL(p,base).href.startsWith(base));assert.ok(fs.existsSync(path.join(root,p)));}
});
test('formatPrice never displays infinite prices', () => {
  const PU=require('../price-utils.js');
  assert.equal(PU.formatPrice(Infinity),'$0.00'); assert.equal(PU.formatPrice(-Infinity),'$0.00');
});

test('repeated barcode callbacks count one pending scan', async () => {
  const {app,context}=loadPage('index.html','App');
  let finish;
  context.fetch=()=>new Promise(resolve=>{finish=resolve});
  app.onBarcode('123'); app.onBarcode('123');
  assert.equal(app.scanCount,1);
  finish({json:async()=>({status:0})});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(app.scanPending,false);
  app.currentProduct={name:'Coffee',price:2.99}; app.onBarcode('123');
  assert.equal(app.scanCount,1);
});
test('static server refuses traversal without reading outside dist', async () => {
  let handler; let status; let body; let read=false;
  let source=fs.readFileSync(path.join(root,'scripts/serve.mjs'),'utf8');
  source=source.replace(/^import .*;$/gm,'').replace(/const root = .*;/,'const root = '+JSON.stringify(path.join(root,'dist'))+';');
  vm.runInNewContext(source,{createServer(fn){handler=fn;return {listen(){}}},process:{env:{}},
    decodeURIComponent,join:path.join,relative:path.relative,isAbsolute:path.isAbsolute,extname:path.extname,
    stat:async()=>{read=true;return {isDirectory:()=>false}},readFile:async()=>{read=true;return ''}});
  await handler({url:'/../index.html'},{writeHead(code){status=code},end(value){body=value}});
  assert.equal(status,403); assert.equal(read,false); assert.equal(body,'Forbidden');
});
