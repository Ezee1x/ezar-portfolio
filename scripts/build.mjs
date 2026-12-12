import { renderSections, specs, externalLinks } from './sections.mjs';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFile(path.join(root,p),'utf8');
const write = (p,s) => writeFile(path.join(root,p),s);
const exists = async p => {try{await access(path.join(root,p.replace(/^\//,'')));return true;}catch{return false;}};
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projects=JSON.parse(await read('content/projects.json')).filter(p=>p.status==='published');
const art=JSON.parse(await read('illustrations/config.json'));
const assets={};for(const [key,value] of Object.entries(art)){if(key==='heroVideo')continue;assets[key]=await exists(value.preferred)?value.preferred:value.fallback;}
assets.heroVideo=art.heroVideo.enabled && await exists(art.heroVideo.src) ? {src:art.heroVideo.src,poster:await exists(art.heroVideo.poster)?art.heroVideo.poster:assets.hero}:null;
await write('illustrations/resolved.js',`window.WORKSHOP_ASSETS = ${JSON.stringify(assets)};\n`);
const nav=`<a class="skip-link" href="#main">Skip to content</a><header class="site-header"><a class="brand" href="/" aria-label="Ezar Sadeque — home"><img src="${assets.logo}" data-art="logo" width="43" height="43" alt=""><span>ezar sadeque</span></a><nav class="site-nav" aria-label="Main navigation"><a href="/#projects">Work</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav></header>`;
const footer=`<footer class="site-footer"><p>© ${new Date().getFullYear()} Ezar Sadeque</p><p class="footer-note">Made with curiosity. Always in progress.</p><a href="#top">Back to top</a></footer>`;
const layout=(title,description,url,body,image='/static/optimized/SLight-base.webp')=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#F8F6F0"><link rel="canonical" href="https://ezarsadeque.com${url}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:type" content="website"><meta property="og:url" content="https://ezarsadeque.com${url}"><meta property="og:image" content="https://ezarsadeque.com${image}"><link rel="icon" href="/static/favicon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"><script src="/illustrations/resolved.js" defer></script><script src="/script.js" defer></script></head><body>${nav}<main id="main">${body}</main>${footer}</body></html>\n`;
const cards=projects.map((p,i)=>`<article class="project-card" data-category="${p.category}" data-categories="${p.categories.join(' ')}" style="--order:${i}"><a href="/projects/${p.slug}/"><div class="project-print"><img src="${p.thumbnail}" alt="${escape(p.title)} — project photograph or technical preview" width="640" height="672" loading="lazy" decoding="async"><div class="print-caption" aria-hidden="true"><span>ES / WORKSHOP</span><span>${String(i+1).padStart(2,'0')}</span></div></div><div class="project-meta"><span class="project-number">${String(i+1).padStart(2,'0')} / ${p.year||'PROJECT NOTES'}</span><h3>${escape(p.title)}</h3><p class="project-discipline">${escape(p.discipline)}</p><p class="project-description">${escape(p.shortDescription)}</p></div></a></article>`).join('\n');
const filters=['All','Hardware','Software','Robotics','Product','Design'].map((f,i)=>`<button type="button" data-filter="${f}" aria-pressed="${i===0}">${f}</button>`).join('');
let home=(await read('src/index.html')).replace('{{PROJECTS}}',cards).replace('{{FILTERS}}',filters).replace('{{WORKSHOP_SVG}}',await read('illustrations/workshop-hero.svg'));
// Resolve optional artwork at build time, so absent files never produce broken images or requests.
for(const [key,src] of Object.entries(assets)){if(typeof src!=='string')continue;const fallback=art[key]?.fallback;if(fallback)home=home.replaceAll(fallback,src);}
await write('index.html',layout('Ezar Sadeque — Welcome to my workshop','Brooklyn-raised engineering student building across hardware, software and product design. Explore solar lighting, competition robots and geospatial tools.','/',home));
for(let i=0;i<projects.length;i++){
 const p=projects[i];const prev=projects[(i+projects.length-1)%projects.length],next=projects[(i+1)%projects.length];
 const sections=await renderSections(p.sections,read);
 const body=`<div id="top" class="section-wrap"><header class="case-header"><a class="back-link" href="/#projects">All projects</a><p class="eyebrow">${String(i+1).padStart(2,'0')} / ${escape(p.discipline)}</p><h1>${escape(p.title)}</h1><p class="case-summary">${escape(p.shortDescription)}</p><div class="case-meta">${[p.year,p.role,p.category].filter(Boolean).map(x=>`<span>${escape(x)}</span>`).join('')}</div></header><figure class="case-hero"><img src="${p.heroMedia}" alt="${escape(p.title)}" width="1200" height="800" fetchpriority="high"></figure><article class="case-content" aria-label="Project case study">${sections}${p.technicalSpecifications.length ? specs(p.technicalSpecifications) : ''}${externalLinks(p.externalLinks)}</article><nav class="case-nav" aria-label="More projects"><a href="/projects/${prev.slug}/"><span>PREVIOUS PROJECT</span><strong>${escape(prev.title)}</strong></a><a href="/projects/${next.slug}/"><span>NEXT PROJECT</span><strong>${escape(next.title)}</strong></a></nav></div><dialog class="lightbox" aria-label="Enlarged project image"><div class="lightbox-bar"><a data-original href="#">Open original image</a><button type="button" data-close-lightbox autofocus>Close image</button></div><img alt=""></dialog>`;
 await mkdir(path.join(root,'projects',p.slug),{recursive:true});
 await write(`projects/${p.slug}/index.html`,layout(`${p.title} | Ezar Sadeque`,p.shortDescription,`/projects/${p.slug}/`,body,p.heroMedia));
}
await write('content/legacy-routes.js',`window.LEGACY_PROJECT_ROUTES = ${JSON.stringify(Object.fromEntries(projects.map(p=>[p.legacyHash,`/projects/${p.slug}/`])))};\n`);
// Load the tiny compatibility map before application code on the homepage.
await write('index.html',(await read('index.html')).replace('<script src="/script.js"','<script src="/content/legacy-routes.js" defer></script><script src="/script.js"'));
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...projects.map(p=>`/projects/${p.slug}/`)].map(url=>`<url><loc>https://ezarsadeque.com${url}</loc></url>`).join('')}</urlset>\n`);
console.log(`Built homepage and ${projects.length} static case studies. No runtime dependencies.`);
