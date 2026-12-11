// Static case-study components; content remains readable without JavaScript.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const image=m=>`<figure><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.width||1200}" height="${m.height||800}" loading="lazy" decoding="async">${m.caption?`<figcaption>${esc(m.caption)}</figcaption>`:''}</figure>`;
export function specs(items){return `<dl class="technical-specs">${items.map(s=>`<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('')}</dl>`;}
export async function renderSections(sections,read){return (await Promise.all(sections.map(async(s,i)=>{
 if(s.source)return read(s.source);
 const heading=s.title?`<h2>${esc(s.title)}</h2>`:'';
 if(s.type==='text')return `<section>${heading}${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`;
 if(s.type==='image'||s.type==='diagram')return `${heading}${image(s)}`;
 if(s.type==='text-image')return `<section>${heading}<div class="text-image"><div>${s.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>${image(s.image)}</div></section>`;
 if(s.type==='gallery')return `<section>${heading}<div class="media-grid">${s.images.map(image).join('')}</div></section>`;
 if(s.type==='carousel')return `<section>${heading}<div class="carousel" id="gallery-${i}" tabindex="0" aria-label="${esc(s.title||'Project image gallery')}" role="region">${s.images.map(image).join('')}</div><div class="carousel-controls"><button type="button" data-gallery="gallery-${i}" data-direction="-1">Previous image</button><button type="button" data-gallery="gallery-${i}" data-direction="1">Next image</button></div></section>`;
 if(s.type==='specifications')return `${heading}${specs(s.items)}`;
 if(s.type==='video')return `<section>${heading}<figure><video controls playsinline preload="none" poster="${esc(s.poster)}"><source src="${esc(s.src)}" type="video/mp4"></video><figcaption>${esc(s.caption)} <a href="${esc(s.src)}">Open video file</a></figcaption></figure></section>`;
 throw new Error(`Unknown section type: ${s.type}`);
}))).join('\n');}
export function externalLinks(links){return links.length?`<section><h2>Explore the project</h2><ul>${links.map(l=>`<li><a href="${esc(l.url)}" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul></section>`:'';}
