const test = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const root = path.join(__dirname,'..');
const cache = new Map();
function load(file){
  if(cache.has(file))return cache.get(file).exports;
  const m={exports:{}};cache.set(file,m);
  const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  const resolve=(name)=>{
    if(name.endsWith('.css'))return {__esModule:true,default:{}};
    if(name==='@/components/siteLinks')return {withBasePath:x=>x};
    if(name==='@/components/analytics')return {trackEvent:()=>{}};
    if(name.startsWith('.')){
      const base=path.resolve(path.dirname(file),name);
      return load(fs.existsSync(base+'.ts')?base+'.ts':base+'.tsx');
    }
    return require(name);
  };
  new Function('require','module','exports',code)(resolve,m,m.exports);
  return m.exports;
}
test('all 54 obituary scenarios render with real diagnostic content and article links',()=>{
  const {problems,diagnose,evidenceOptions,impactOptions}=load(path.join(root,'app/library/diagnostic.ts'));
  const {obituary}=load(path.join(root,'app/audit/obituaryData.ts'));
  const {ObituaryCard}=load(path.join(root,'app/audit/Obituary.tsx'));
  const unique=new Set();
  for(const p of Object.keys(problems)) for(const [e] of evidenceOptions) for(const [i] of impactOptions){
    const result=obituary(p,e,i),d=diagnose(p,e,i);
    assert.ok(result.title.includes(d.title));
    assert.ok(result.cause.includes(d.action));
    assert.ok(result.prevention.includes(d.measure));
    assert.equal(result.firstStep,d.firstStep);assert.equal(result.gate,d.gate);
    assert.equal(result.article,d.article);
    assert.ok(fs.existsSync(path.join(root,'app/library',result.article,'page.tsx')));
    assert.doesNotMatch(result.text,/undefined|null|\.\./);
    const html=renderToStaticMarkup(React.createElement(ObituaryCard,{result,onRequest:()=>{},onCopy:()=>{}}));
    assert.match(html,/HYPOTHETICAL FAILURE SCENARIO/);
    assert.match(html,/Possible cause of failure/);
    assert.ok(html.includes('/library/'+d.article+'/'));
    assert.ok(html.includes('Copy result'));
    assert.ok(html.includes('#request-audit'));
    unique.add(result.text);
  }
  assert.equal(unique.size,54);
});
test('CLI quick start remains the README command, with static evidence disclosure',()=>{
  const {CLI_COMMAND}=load(path.join(root,'app/audit/obituaryData.ts'));
  assert.ok(CLI_COMMAND.startsWith('git clone https://github.com/uzairkhatri/production-ai-readiness\ncd production-ai-readiness\n'));
  assert.equal(CLI_COMMAND,'git clone https://github.com/uzairkhatri/production-ai-readiness\ncd production-ai-readiness\npython -m pip install -e .\nproduction-ai-readiness audit examples/sample-ai-app');
  assert.match(fs.readFileSync(path.join(root,'app/audit/Obituary.tsx'),'utf8'),/not a production-safety certification/);
});
