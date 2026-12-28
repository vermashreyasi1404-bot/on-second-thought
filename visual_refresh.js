/* Applied after the original router. All original routes and evidence remain intact. */
(()=>{
const assets=__VISUAL_ASSETS__;
const create=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls});
const el=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let moodCache;
const md=()=>moodCache ??= rGallery('mood-leaf');
const mood=()=>md()[1]||md()[0];
const href=id=>'#/creative-work?section='+id;
const visualArt=(id)=>{
 if(id==='serenity')return `<div class="ost-tile-art serenity"><img src="${assets.serenity}" alt="Serenity DSC account artwork"><div><strong>Make room<br>to talk.</strong><small>150 members · 2 months</small></div></div>`;
 if(id==='engrow')return `<div class="ost-tile-art engrow"><img src="${assets.engrow}" alt="Official Engrow logo"></div>`;
 if(id==='newsletter')return `<div class="ost-tile-art newsletter"><img src="${assets.abm}" alt="Original illustration published in Demand Gen and ABM newsletter"></div>`;
 if(id==='moodleaf'){const [s,a]=mood();return `<div class="ost-tile-art mood"><img src="${s}" alt="${esc(a)}"></div>`;}
 return `<div class="ost-tile-art experiment"><strong>What if<br><em>the whole of India…</em></strong><span class="ost-play" aria-hidden="true">▶</span></div>`;
};
const visuals=()=>`<div class="ost-visual-index">${[['serenity','Community & social'],['engrow','B2B content'],['moodleaf','Brand & design'],['experiments','Creative experiments']].map(([id,label])=>`<a class="ost-visual-tile" href="${href(id)}">${visualArt(id)}<div class="ost-tile-copy"><span>${label}</span><span aria-hidden="true">↗</span></div></a>`).join('')}</div>`;
const oldHome=pages.home;
pages.home=()=>{const t=document.createElement('template');t.innerHTML=oldHome();
 const hero=t.content.querySelector('.r-hero'), scene=t.content.querySelector('.r-portrait-scene');
 if(scene){
  scene.prepend(el('<div class="ost-portrait-backdrop" aria-hidden="true"></div>'));
  const [s,a]=mood(); scene.append(el(`<a class="ost-portrait-note" href="#/creative-work?section=moodleaf"><img src="${s}" alt="${esc(a)}">Brand ideas ↗</a>`));
  const k=groundData.find(x=>x.id==='ground-kanyathon');
  if(k)scene.append(el(`<a class="ost-portrait-note second" href="#/ground-kanyathon"><img src="${k.art}" alt="${esc(k.alt)}">On the ground ↗</a>`));
 }
 if(hero){const actions=hero.querySelector('.r-actions');actions?.after(el('<a class="ost-more-link" href="#/creative-work">Explore my creative work <span aria-hidden="true">↘</span></a>'))}
 const cards=[...t.content.querySelectorAll('.ost-feature')];['engrow','serenity','moodleaf','newsletter'].forEach((id,i)=>{
  const c=cards[i];if(!c)return;const inner=create('div','ost-feature-inner');while(c.firstChild)inner.append(c.firstChild);c.append(el(visualArt(id)),inner);
 });
 return t.innerHTML;
};
const oldCreative=pages['creative-work'];
pages['creative-work']=()=>{
 const t=document.createElement('template');t.innerHTML=oldCreative();
 const intro=t.content.querySelector('.r-page-intro');
 if(intro){const p=[...intro.querySelectorAll('p')].map(x=>x.outerHTML).join('');intro.replaceWith(el(`<div class="ost-creative-hero"><div><h1>Things I’ve <em>made.</em></h1>${p}</div>${visuals()}</div>`))}
 const prepare=(id,art)=>{const section=t.content.querySelector('#'+id);if(!section)return null;
  const lead=create('div','ost-chapter-lead'),copy=create('div','ost-chapter-copy');
  const title=section.querySelector(':scope > h2'),prose=section.querySelector(':scope > .ost-prose');
  if(title)copy.append(title);if(prose)copy.append(prose);
  lead.append(copy,el(art));section.prepend(lead);return {section,prose,lead};
 };
 const serenity=prepare('serenity',`<div class="ost-metric-feature"><img src="${assets.serenity}" alt="Serenity DSC account artwork"><strong>150</strong><b>members in two months.</b><small>Embrace WhatsApp community · team result</small></div>`);
 if(serenity){
  const covers=['Mental health<br>vs. physical<br>fitness','VERVE<br><em>announcement</em>','Free Hugs<br>Drive','VERVE<br><em>recap</em>','Dear<br>Diary'];
  serenity.section.querySelectorAll('.ost-post').forEach((post,i)=>{post.prepend(el(`<div class="ost-post-cover" aria-hidden="true"><small>Serenity · Reel</small><div class="ost-cover-title">${covers[i]||''}</div></div>`))});
  const originalNote=serenity.section.querySelector('.ost-small');if(originalNote)originalNote.insertAdjacentHTML('beforebegin','<p class="ost-small">Editorial title cards link to the original reels; they are not screenshots of the published posts.</p>');
  // The figure has moved into the visual panel; keep its provenance there, not twice in the same row.
  const heads=[...serenity.prose.querySelectorAll('h3')];const h=heads.find(x=>x.textContent.includes('150 members'));if(h){h.nextElementSibling?.remove();h.remove()}
 }
 const engrow=prepare('engrow',`<div class="ost-chapter-brand"><img src="${assets.engrow}" alt="Engrow official brand logo"><strong>A name that stayed.</strong><small>Content marketing internship · October–December 2024</small></div>`);
 if(engrow){
  const links=[...engrow.prose.querySelectorAll('a')].filter(x=>/pulse\/|linkedin.com\/posts\//.test(x.href));
  const title=engrow.prose.querySelectorAll('h3');const sectionHeading=[...title].find(x=>x.textContent.includes('From research'));
  if(sectionHeading){sectionHeading.remove();const grid=create('div','ost-news-grid');
   const info=[['Demand Gen + ABM — The Perfect Blend for Your GTM','12 December 2024',`<img src="${assets.abm}" alt="Illustration published in the original newsletter">`],['How ABM Will Evolve in 2025','19 December 2024','<strong>ABM<br>in 2025.</strong>'],['8 Key ABM Metrics','5 November 2024','<strong>8 key<br>ABM metrics.</strong>']];
   links.forEach((a,i)=>{const [name,date,art]=info[i];grid.append(el(`<a class="ost-news-card" href="${esc(a.href)}" target="_blank" rel="noopener noreferrer"><div class="ost-news-art">${art}</div><div><span>${date} · LinkedIn</span><h3>${name}</h3><span>Read the original publication ↗</span></div></a>`));a.parentElement.remove()});
   engrow.section.append(el('<h3>From research to something people could read.</h3>'),grid,el('<p class="ost-small">Published under Debjit Sen’s name. My contributions were part of the wider content process. First card contains a published article illustration; the other covers are editorial treatments.</p>'));
  }
 }
 const [s,a]=mood();
 prepare('moodleaf',`<figure class="ost-chapter-mood"><img src="${s}" alt="${esc(a)}"><figcaption>Original Mood Leaf project artwork</figcaption></figure>`);
 return t.innerHTML;
};
const progress=create('div','ost-scroll-progress');progress.setAttribute('aria-hidden','true');document.body.append(progress);
const topButton=el('<button class="ost-scroll-top" aria-label="Scroll to top" type="button">↑</button>');document.body.append(topButton);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'}));
let frame=false;
const updateProgress=()=>{frame=false;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/max))+')';topButton.classList.toggle('show',scrollY>650)};
const schedule=()=>{if(!frame){frame=true;requestAnimationFrame(updateProgress)}};
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
let observer;
const animate=()=>{
 observer?.disconnect();
 if(!('IntersectionObserver' in window)||reduced.matches)return;
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ost-motion');observer.unobserve(e.target)}}),{threshold:.09});
 document.querySelectorAll('.ost-visual-tile,.ost-feature,.ost-chapter-lead,.ost-post,.ost-news-card,.ost-creative .r-artefacts figure,.ost-creative .ost-video,body[data-view=home] .r-project').forEach(x=>observer.observe(x));
};
const prev=render;render=function(scroll=true){prev(scroll);animate();schedule()};render(false);
})();
