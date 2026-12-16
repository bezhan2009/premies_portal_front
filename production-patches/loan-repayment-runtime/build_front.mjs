// Patch the live frontend bundle: replace only the embedded loan-repayment
// runtime module (RepayModal + loanRepayment API) with the card-enabled build.
// Every other byte of production-main.js is asserted unchanged.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const esbuild = createRequire(process.env.ESBUILD_FROM || import.meta.url)('esbuild');
const out = path.dirname(fileURLToPath(import.meta.url)) + '/';
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const original = await fs.readFile(out + 'production-main.js', 'utf8');
const html = await fs.readFile(out + 'production-index.html', 'utf8');
assert.equal(sha(original), '83987108171d5fc9a49c146b101e8ae5ed275ff794927e5bad81472a345967c3', 'live bundle changed since the release was prepared');
const baseline = await fs.readFile(out + 'frontend/runtime-baseline.js', 'utf8');
const candidate = await fs.readFile(out + 'frontend/runtime-card.js', 'utf8');
const prologue = "const runtime=(function(React,dailyApiClient){const module={exports:{}};const exports=module.exports;const require=name=>{if(name==='react')return React;if(name==='__daily_api_client')return {apiClient:dailyApiClient};throw Error('Unexpected dependency '+name);};\n";
const epilogue = 'return module.exports;})(reactExports,apiClient);';
assert.equal(original.split(prologue).length, 2);
const start = original.indexOf(prologue) + prologue.length;
const end = original.indexOf(epilogue, start);
assert.ok(end > start);
// The rebuilt baseline must equal the live module, so the sources are exact.
assert.equal(original.slice(start, end), baseline + '\n', 'baseline sources do not reproduce the live module');
const main = original.slice(0, start) + candidate + '\n' + original.slice(end);
assert.equal(main.slice(0, start), original.slice(0, start));
assert.equal(main.slice(start + candidate.length + 1), original.slice(end));
await esbuild.transform(main, {loader: 'js', format: 'esm', logLevel: 'silent'}); // whole-bundle syntax check
const name = 'index-card-repayment-' + sha(main).slice(0, 12) + '.js';
const old = html.match(/type="module" crossorigin src="\/assets\/([^"]+)"/)[1];
assert.equal(old, 'index-mass-multicurrency-83987108171d.js');
assert.equal(html.split(old).length, 2);
const next = html.replace(old, name);
await fs.mkdir(out + 'dist/assets', {recursive: true});
await fs.writeFile(out + 'dist/assets/' + name, main);
await fs.writeFile(out + 'dist/index.html', next);
await fs.writeFile(out + 'dist/index.html.gz', zlib.gzipSync(next));
const manifest = {main: name, assets: [name], old_main: old, before_html_sha256: sha(html), before_main_sha256: sha(original), html_sha256: sha(next), main_sha256: sha(main), changed_span: {start, end_before: end, end_after: start + candidate.length + 1}, changed_module: 'loan-repayment runtime (RepayModal.jsx, loanRepayment.js)', unrelated_code_preserved: true, files: {}};
for (const file of ['index.html', 'index.html.gz', 'assets/' + name]) manifest.files[file] = sha(await fs.readFile(out + 'dist/' + file));
await fs.writeFile(out + 'frontend-manifest.json', JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(manifest));
