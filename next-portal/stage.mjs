import {staticPaths} from './static-paths.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const target=process.argv[2];
if (!['test','production'].includes(target)) throw Error("Specify test or production");
// One target per export. The other environment must never enter the dependency graph.
mkdirSync('generated',{recursive:true});
writeFileSync('generated/screens.js',[
  "export {createScreens} from '../modules/"+target+"/index.js';",
  "export {default as loadServices} from '../modules/"+target+"/services.js';",
  ''
].join('\n'));
writeFileSync('generated/routes.jsx',"export {default} from '../routes/"+target+"';\n");
writeFileSync('generated/branding.js',"export * from '../modules/"+target+"/branding.js';\n");
const read=file=>readFileSync(file,'utf8');
const config=JSON.parse(read('assets/'+target+'.json'));
if (![...config.styles,...config.scripts].every(path=>/^\/assets\/[\w.-]+\.(css|js)$/.test(path))) throw Error('Invalid asset path');
config.scripts=config.scripts.filter(src=>!src.startsWith('/assets/index-'));
config.sessionOrigin=target==='production'?'http://10.65.10.20:7575':null;
config.authOrigin=config.sessionOrigin||'http://10.65.10.19:7575';
mkdirSync('public',{recursive:true});
// The SMS code screens are always in the TEST build. The production build gets them
// with DAILY_LOGIN_CODE=1: that is the package that turns the code on there.
writeFileSync('generated/login-code.js',target==='test'||process.env.DAILY_LOGIN_CODE==='1'
  ?"export {CodeStep,PhoneStep} from '../client/LoginCode';\n"
  :"export const CodeStep=null;\nexport const PhoneStep=null;\n");
function stage(name,ext,source){
  const hash=createHash('sha256').update(source).digest('hex').slice(0,16);
  const filename=name+'-'+hash+'.'+ext;
  writeFileSync('public/'+filename,source);
  return '/'+filename;
}
config.styles.push(stage('daily-controls','css',read('assets/winter.css')+'\n'+read('../src/styles/daily-controls.css')));
const defaults=target==='test'?'window.ACTIV_WINTER_DEFAULTS={enabled:false};\n':'';
config.scripts.push(stage('winter','js',defaults+read('assets/winter.js')));
writeFileSync('generated.json',JSON.stringify(config,null,2)+'\n');

writeFileSync('generated/paths.json',JSON.stringify(staticPaths(read('routes/'+target+'.jsx'))));
