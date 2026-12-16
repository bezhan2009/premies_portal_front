import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(process.env.ESBUILD_FROM||import.meta.url);
const esbuild=require('esbuild');
const root=process.argv[2]||'src';
const r=await esbuild.build({stdin:{contents:`export {default as RepayModal} from './${root}/components/dashboard/dashboard_frontovik/RepayModal.jsx';export {createLoanRepayment} from './${root}/api/ABS_frotavik/loanRepayment.js';`,resolveDir:process.cwd(),loader:'js'},bundle:true,format:'cjs',write:false,jsx:'transform',loader:{'.js':'jsx'},external:['react'],plugins:[{name:'api',setup(b){b.onResolve({filter:/utils\/apiClient\.js$/},()=>({path:'__daily_api_client',external:true}))}}],logLevel:'error'});
fs.writeFileSync(process.argv[3]||'out.js',r.outputFiles[0].text);
