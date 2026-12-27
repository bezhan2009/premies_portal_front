import {parse} from '@babel/parser';
import babel from '@babel/traverse';
import {createHash} from 'node:crypto';
import {mkdirSync,writeFileSync,readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';

const traverse=babel.default;
const hash=text=>createHash('sha256').update(text).digest('hex');
const framework=new Set(['BrowserRouter','Navigate','Outlet','Route','Routes']);
const eager=new Set(['MainLayout','RequireAuth','RequireRole','LoginPage','PageNotFound','RedirectDashboard','ProductLayout']);
const escapePattern=s=>s.replace(/[.*+?^$}{()|[\]\\]/g,'\\$&');

// One-time recovery only. Never overwrite an edited screen during a build.
export function extract(target,source,names,shared){
  const lib='modules/'+target;
  mkdirSync(lib,{recursive:true});
  const files=new Map();
  const ast=parse(source,{sourceType:'script'}).program.body.at(-1).expression.right;
  const body=ast.body.body;
  const code=n=>source.slice(n.start,n.end);
  const bindings=new Set(ast.params.map(n=>n.name));
  const definitions=new Map();
  const ui=names.filter(name=>!framework.has(name));
  const edits=[];
  for(const stat of body){
    for(const d of stat.declarations||[stat]){
      if(d.id?.type==='ObjectPattern'){
        for(const prop of d.id.properties){
          if(prop.value?.name)bindings.add(prop.value.name);
        }
      }
      if(!d.id?.name)continue;
      const name=d.id.name;
      bindings.add(name);
      if(!ui.includes(name))continue;
      const fn=d.init||d;
      assert(['FunctionDeclaration','ArrowFunctionExpression'].includes(fn.type),name);
      assert(!definitions.has(name),name);
      definitions.set(name,fn);
      if(d.init){
        edits.push([fn.start,fn.end,'dailyModules.'+name]);
      }else{
        edits.push([d.start,d.end,'']);
      }
    }
  }
  assert.equal(ui.length,definitions.size);
  const remaining=body.at(-1);
  assert.equal(remaining.type,'ReturnStatement');
  let support=source.slice(0,remaining.start);
  for(const [a,b,text] of edits.reverse())support=support.slice(0,a)+text+support.slice(b);
  const prelude=ui.filter(name=>definitions.get(name).type==='FunctionDeclaration');
  const prefix=source.slice(0,ast.body.start+1);
  const used=new Set();
  const manifest={};
  const env=new Set();
  const modules=[];
  for(const name of ui){
    const fn=definitions.get(name);
    const original=code(fn);
    let text=original;
    if(target==='test' && name==='LoginPage'){
      text=text.replace('        console.log("Logged in:", _);\n','')
               .replace('console.warn("getV2Token failed, using original tokens", D);',
                        'console.warn("getV2Token failed, using original tokens");');
    }
    if(target==='test' && name==='TransactionsQR'){
      text=text.replace('http://10.65.10.20:7575/merchants','http://10.65.10.19:7575/merchants');
    }
    const parsed=parse('('+text+')',{sourceType:'module'});
    let globals;
    traverse(parsed,{Program(path){globals=Object.keys(path.scope.globals).sort();path.stop();}});
    const deps=globals.filter(dep=>bindings.has(dep));
    globals.filter(g=>!bindings.has(g)).forEach(g=>env.add(g));
    deps.forEach(g=>used.add(g));
    const internal=new RegExp('(?<![\\w$])'+escapePattern(name)+'(?![\\w$])').test(support.replaceAll('dailyModules.'+name,''));
    const sync=internal||eager.has(name);
    const moduleText='// Recovered from the '+target+' release. Shared dependencies are bound once.\n'+
      'export default function bind'+name+'({\n  '+deps.join(',\n  ')+'\n}) {\n  return '+text+';\n}\n';
    // Three independently bundled extensions already provide their own CommonJS loader.
    const isolated=text.includes('module.exports');
    if(isolated){
      files.set(name+'.daily',moduleText.replace('export default function','module.exports = function'));
      files.set(name+'.js',"export {default} from './"+name+".daily';\n");
    }else files.set(name+'.js',moduleText);
    modules.push({name,sync});
    manifest[name]={bytes:Buffer.byteLength(original),sha256:hash(original),sync};
  }
  const services=[...used].sort();
  assert(![...env].some(id=>/^(RangePicker|TextArea|Dragger|Title|Text\$|Content$)/.test(id)),[...env].join(','));
  // References to component functions from shared code use the very same
  // components as the router. All outside references must be accounted for.
  const newPrelude=prefix.replace('DailyHeaderSearch){','DailyHeaderSearch,dailyModules){')+
    '\n  const {'+prelude.join(',')+'}=dailyModules;\n';
  assert(newPrelude.includes('DailyHeaderSearch,dailyModules'));
  support=newPrelude+support.slice(prefix.length)+'return {routes:{'+[...framework,...shared].join(',')+'}, services:{\n'+
    services.map(name=>'    get '+name+'(){return '+name+';}').join(',\n')+'\n  }};\n};\n';
  parse(support,{sourceType:'script'});
  files.set('services.daily',support);
  const sync=modules.filter(m=>m.sync),lazy=modules.filter(m=>!m.sync);
  const loader=[
    "import dynamic from 'next/dynamic';",
    "import {LoadingScreen} from '../../client/LoadingScreen';",
    ...sync.map(({name})=>"import bind"+name+" from './"+name+"';"),
    '',
    'export function createScreens(){',
    '  let services;', '  const bound={};',
    '  const screens={',
    ...sync.map(({name})=>'    '+name+'(...args){return bound.'+name+'(...args);},'),
    ...lazy.map(({name})=>"    "+name+": dynamic(()=>import('./"+name+"').then(m=>m.default(services)), {ssr:false,loading:LoadingScreen}),"),
    '  };',
    '  return {screens, initialize(context){',
    '    services=context;',
    ...sync.map(({name})=>'    bound.'+name+'=bind'+name+'(services);'),
    '  }};',
    '}',
    ''
  ].join('\n');
  files.set('index.js',loader);
  files.set('recovery.json',JSON.stringify(manifest,null,2)+'\n');
  console.log(target,ui.length,'components',sync.length,'eager',lazy.length,'async',services.length,'dependencies', [...env].join(','));
  for (const [file,s] of files){
    const path=lib+'/'+file;
    if(existsSync(path)&&readFileSync(path,'utf8')!==s)throw new Error('Edited file: '+path);
    writeFileSync(path,s);
  }
}
