const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');
test('search-engine favicons exist at multiples of 48px and are linked',()=>{
  for(const f of ['favicon-48x48.png','favicon-96x96.png','android-chrome-192x192.png']){
    const b=fs.readFileSync(path.join(root,'public',f));
    assert.strictEqual(b.readUInt32BE(16)%48,0,f+' width'); assert.strictEqual(b.readUInt32BE(16),b.readUInt32BE(20),f+' square');
  }
  const layout=fs.readFileSync(path.join(root,'app/layout.tsx'),'utf8');
  for(const u of ['/favicon-48x48.png','/favicon-96x96.png','/android-chrome-192x192.png']) assert.ok(layout.includes(u),u);
});
test('web manifest icons resolve and use the public title',()=>{
  const m=JSON.parse(fs.readFileSync(path.join(root,'public/site.webmanifest'),'utf8'));
  for(const i of m.icons) assert.ok(fs.existsSync(path.join(root,'public',i.src)),i.src);
  assert.match(m.name,/AI Solutions Architect/);
});
