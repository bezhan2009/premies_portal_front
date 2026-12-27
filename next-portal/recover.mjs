import {parse} from '@babel/parser';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const target=process.argv[2];
const digest={
  test:'0e81125d63bbd6637eec41a2b1e42755fef0f2c65d2c2215360a10ae2de9f2f9',
  production:'ce0bc71d0d16884fb9ed821d786694bb4fa789b45cb66f4ba4928006ffa13102',
};
assert(Object.hasOwn(digest,target));
const source=readFileSync('private/'+target+'.js','utf8');
assert.equal(createHash('sha256').update(source).digest('hex'),digest[target],'Unreviewed release input');
const program=parse(source,{sourceType:'module'}).program.body;
const body=program.at(-1).expression.callee.body.body;
const code=n=>source.slice(n.start,n.end);
const groups=new Map();
for(const statement of body){
  if(statement.type!=='VariableDeclaration')continue;
  for(const item of statement.declarations){
    if(/Routes$/.test(item.id.name)&&item.init&&code(item.init).startsWith('jsxRuntimeExports.jsx')){
      groups.set(item.id.name,item.init);
    }
  }
}
assert.equal(groups.size,target==='test'?8:9);
const router=body.find(n=>n.id?.name==='AppRouter');
const app=body.find(n=>n.id?.name==='App');
const refs=new Set();
let count=0;
function jsx(n,pad=''){
  if(n.type==='Identifier' && groups.has(n.name))return jsx(groups.get(n.name),pad);
  if(n.type==='ArrayExpression')return n.elements.map(child=>jsx(child,pad)).join('\n');
  assert(n.type==='CallExpression'&&/^jsxRuntimeExports\.jsxs?$/.test(code(n.callee)),code(n).slice(0,110));
  const [tag,props,key]=n.arguments;
  let name=code(tag);
  if(name==='Route')count++;
  if(name==='jsxRuntimeExports.Fragment')name='Fragment';
  else if(tag.type==='StringLiteral'){name=tag.value;assert.match(name,/^[a-z][a-z-]+$/);}
  else {
    assert.match(name,/^[A-Z][\w$]*$/);
    refs.add(name);
  }
  const attrs=[];
  let children;
  if(key)attrs.push('key={'+literal(key)+'}');
  function literal(v){
    if(v.type==='ArrayExpression')return '['+v.elements.map(literal).join(', ')+']';
    if(v.type==='CallExpression')return jsx(v).replaceAll('\n','\n'+pad);
    if(v.type==='ConditionalExpression' && code(v).includes('mass-issuance'))return code(v);
    if(v.type==='Identifier'){refs.add(v.name);return v.name;}
    assert(['StringLiteral','NumericLiteral','BooleanLiteral','NullLiteral'].includes(v.type),code(v).slice(0,140));
    return JSON.stringify(v.value??null);
  }
  for(const prop of props.properties){
    if(prop.key.name==='children')children=prop.value;
    else attrs.push(prop.key.name+'={'+literal(prop.value)+'}');
  }
  const start=pad+'<'+[name,...attrs].join(' ');
  return children?start+'>\n'+jsx(children,pad+'  ')+'\n'+pad+'</'+name+'>':start+' />';
}
const template=jsx(router.body.body[0].argument,'    ');
assert.equal(count,target==='test'?140:167);
const routes="import {Fragment} from 'react';\n\nexport default function DailyRoutes({screens}) {\n  const {\n    "+[...refs].sort().join(',\n    ')+"\n  } = screens;\n  return (\n"+template+"\n  );\n}\n";
mkdirSync('routes',{recursive:true});
const routeFile='routes/'+target+'.jsx';
if(process.argv[3]==='--recover-routes')writeFileSync(routeFile,routes);
else assert.equal(readFileSync(routeFile,'utf8').replaceAll('\r\n','\n'),routes,'Recovered routes have changed. Review before updating baseline.');
// Retain the reviewed feature implementations in their original lexical scope.
// Next supplies React, JSX and ReactDOM. Drop the old preload, renderer and bootstrap.
const shared=['ThemeManager','GlobalNativeTableEnhancer','ClientReadRequestModal','MotionConfig','Lt'];
if(target==='production')shared.push('AppearanceProvider','InlineAppearanceAdapter','GlobalTableScrollRails','startSessionActivity','clearAuthSession');
// Keep each environment's existing results, permissions, search scopes and navigation.
const center=source.indexOf('className: "header-center"');
const start=source.indexOf('children: [',center);
const end=source.indexOf('\n          }),\n          jsxRuntimeExports.jsxs("div", {\n            className: "header-right"',start);
assert(center>0&&start>center&&end>start);
const placeholder=source.slice(start,end).match(/placeholder: ("[^"]+")/)[1];
const searchProps=target==='production'
  ? 'value:f,setValue:p,open:m,setOpen:h,results:O,select:M'
  : 'value:u,setValue:d,open:f,setOpen:p,results:M,select:T';
const changes=[
  [start,end,'children: jsxRuntimeExports.jsx(DailyHeaderSearch,{'+searchProps+',SearchIcon:Search$1,ClearIcon:X$1,AnimatePresence,MotionDiv,placeholder:'+placeholder+'})'],
  [source.indexOf('(async () => {'),body[0].start,''],
  [source.indexOf('  (function() {\n    const u = document.createElement("link").relList;'),source.indexOf('  var commonjsGlobal ='),''],
  [source.indexOf('  var jsxRuntime = {'),source.indexOf('  const React = getDefaultExportFromCjs(reactExports)'), '  const requireReact=()=>reactExports, requireReactDom=()=>reactDomExports;\n'],
  [source.indexOf('  var client = {'),source.indexOf('  var classnames = {'),''],
  [source.indexOf('  var reactDomExports = requireReactDom();'),source.indexOf('  const ReactDOM = getDefaultExportFromCjs(reactDomExports)'),''],
  ...[...groups.values()].map(n=>[n.start,n.end,'null']),
  [router.start,router.end,''],
  [app.start,source.length,'return {'+[...refs,...shared].join(',')+'};\n};\n'],
];
let result=source,limit=source.length;
for(const [from,to,replacement] of changes.sort((a,b)=>b[0]-a[0])){
  assert(from>=0&&from<to&&to<=limit,[from,to,limit].join(' '));
  result=result.slice(0,from)+replacement+result.slice(to);
  limit=from;
}
if(target==='production'){
  const photo=readFileSync('client/compressPhoto.js','utf8').replaceAll('\r\n','\n');
  const anchor='import { compressPhoto as __activPhotoCompress } from "./activ-photo-a2951b4ca1a97a.js";';
  assert(result.includes(anchor));
  result=result.replace(anchor,()=> 'const __activPhotoCompress=(()=>{\n'+photo.replace('export async function','async function')+'\nreturn compressPhoto;\n})();');
}
assert(!result.includes('ReactDOM$2.createRoot'));
parse('async function loadDaily(reactExports,reactDomExports,jsxRuntimeExports,DailyHeaderSearch){\n'+result,{sourceType:'script'});
mkdirSync('generated',{recursive:true});
writeFileSync('generated/screens.daily','"use strict";\nmodule.exports=async function loadDaily(reactExports,reactDomExports,jsxRuntimeExports,DailyHeaderSearch){\n'+result);
writeFileSync('generated/routes.jsx',"export {default} from '../routes/"+target+"';\n");
if(process.argv.includes('--extract')){
  const {extract}=await import('./extract-screens.mjs');
  extract(target,readFileSync('generated/screens.daily','utf8'),[...refs],shared);
}
console.log(target,count,'routes,',refs.size,'bindings');
