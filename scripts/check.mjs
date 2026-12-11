import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFile(path.join(root,p),'utf8');
const projects=JSON.parse(await read('content/projects.json')).filter(p=>p.status==='published');
assert.equal(projects.length,7,'Preserve all seven documented projects');
assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length,'Unique project slugs');
const files=['index.html',...projects.map(p=>`projects/${p.slug}/index.html`)];
let links=0;
for(const file of files){
 const html=await read(file);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${file}: one main heading`);
 assert.match(html,/<meta name="description" content="[^"]+"/);
 assert.match(html,/<link rel="canonical"/);
 for(const tag of html.matchAll(/<img\b[^>]*>/g)){
  assert.match(tag[0],/\balt="[^"]*"/,`${file}: image alt`);
  assert.match(tag[0],/\bwidth="\d+"|<img alt="">/,`${file}: image dimensions or empty lightbox`);
 }
 for(const match of html.matchAll(/\b(?:src|href|poster)="([^"\s]+)"/g)){
  const url=match[1];if(/^(https?:|mailto:|data:)/.test(url))continue;
  if(url==='#')continue;
  const [pathname,hash]=url.split('#');
  let target=pathname?path.resolve(path.dirname(path.join(root,file)),pathname.startsWith('/')?root+pathname:pathname):path.join(root,file);
  let info;try{info=await stat(target);}catch{assert.fail(`${file}: missing ${url}`);}
  if(info.isDirectory())target=path.join(target,'index.html');
  if(hash){const dest=await readFile(target,'utf8');assert.ok(dest.includes(`id="${hash}"`),`${file}: missing anchor ${url}`);}
  links++;
 }
 assert.ok(!html.includes('modal__body'),'No modal-dependent project content');
}
const home=await read('index.html');
for(const p of projects){assert.ok(home.includes(`/projects/${p.slug}/`));const page=await read(`projects/${p.slug}/index.html`);for(const v of p.videos)assert.ok(page.includes(v),`${p.slug}: preserve video`);}
console.log(`PASS: ${files.length} pages, ${links} local references, metadata, images, videos and project inventory.`);
