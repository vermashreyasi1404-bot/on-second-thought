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
// Extend the visual language across the other text-heavy routes without replacing the evidence.
const transformPage=(id,fn)=>{
 const old=pages[id];if(typeof old!=='function')return;
 pages[id]=function(...args){const t=document.createElement('template');t.innerHTML=old.apply(this,args);fn(t.content);return t.innerHTML};
};
const artLink=(url,src,alt,label)=>`<a class="ost-edit-photo" href="${url}"><img src="${src}" alt="${esc(alt)}" loading="lazy"><span>${label}<b aria-hidden="true">↗</b></span></a>`;
const projectArt=(id,label)=>{const p=reviewProjects.find(x=>x.id===id);return artLink('#/'+id,rProjectImage(id), 'Original '+p.title+' project visual',label||p.title)};
const groundArt=(id,label)=>{const g=groundData.find(x=>x.id===id);return artLink('#/'+id,g.art,g.alt,label)};
let noteNovel;
function getNovel(){
 if(noteNovel)return noteNovel;
 const t=document.createElement('template');t.innerHTML=notes();
 const item=[...t.content.querySelectorAll('.ns-object')].find(x=>x.textContent.includes('A novel'));
 return noteNovel=item?.querySelector('img')?.getAttribute('src')||'';
}
function skillsArt(root){
 const specs=[['hope','Customer research'],['oiftech','Business decisions'],['mood-leaf','Brand communication'],['ground-kanyathon','Sales & coordination']];
 root.querySelectorAll('.r-skill').forEach((card,i)=>{
   if(card.querySelector('.ost-skill-art')||!specs[i])return;
   const [id,label]=specs[i];
   const a=id.startsWith('ground-')?groundArt(id,label):projectArt(id,label);
   card.prepend(el('<div class="ost-skill-art">'+a+'</div>'));
 });
}
function editorialIntro(root,media,style){
 const intro=root.querySelector('.r-page-intro');if(!intro)return;
 const h=create('div','ost-editorial-intro '+style);const content=create('div','ost-editorial-copy');
 intro.replaceWith(h);while(intro.firstChild)content.append(intro.firstChild);
 h.append(content,el(media));return h;
}
function makeTimeline(aside){
 if(!aside)return null;
 const label=aside.querySelector('.r-label');const heading=aside.querySelector('h3');
 const milestones=[...aside.querySelectorAll('p')];
 const result=create('section','ost-route-timeline');
 const header=create('div','ost-timeline-head');
 if(label)header.append(label);if(heading)header.append(heading);
 result.append(header);
 const rows=create('div','ost-timeline-rows');
 const novel=getNovel(),m=mood(),k=groundData.find(g=>g.id==='ground-kanyathon');
 const arts=[
 novel?`<div class="ost-route-art ost-route-book"><img src="${novel}" alt="Book illustration from the original Notes page"></div>`:'<div class="ost-route-art ost-route-type">Words<br><em>&amp; why.</em></div>',
 `<div class="ost-route-art ost-route-mood"><img src="${m[0]}" alt="${esc(m[1])}"></div>`,
 `<div class="ost-route-art ost-route-field"><img src="${k.art}" alt="${esc(k.alt)}"></div>`
 ];
 milestones.forEach((p,i)=>{
  const chapter=create('article','ost-route-chapter');
  chapter.append(el(arts[i]||'<div class="ost-route-art ost-route-type">Learn.</div>'));
  const copy=create('div','ost-route-copy');copy.append(p);chapter.append(copy);rows.append(chapter);
 });
 result.append(rows);return result;
}
transformPage('about',root=>{
 const intro=editorialIntro(root,`<div class="ost-about-portrait"><div class="ost-about-arch"></div><img class="ost-about-avatar" src="${avatarURLs.observing}" alt="Shreyasi’s existing portfolio portrait"><div class="ost-about-caption"><span>Shreyasi Verma</span><small>From English Literature to Marketing</small></div><a class="ost-about-book" href="#/notes" aria-label="Explore my Notes">${getNovel()?`<img src="${getNovel()}" alt="Book illustration">`:''}<span>Still curious ↗</span></a></div>`,'ost-about-hero');
 if(intro)intro.classList.add('ost-editorial-dark');
 const about=root.querySelector('.r-about-block');
 if(about){
   const copy=about.querySelector('div');const aside=about.querySelector('aside.r-learning');
   const timeline=makeTimeline(aside);
   if(copy){
    const heading=copy.querySelector('h2');
    if(heading){const q=create('div','ost-about-statement');q.append(heading);about.before(q);}
    const paras=[...copy.querySelectorAll('p')];const story=create('div','ost-about-story');
    const first=create('div','ost-about-story-copy'),second=create('div','ost-about-story-copy');
    paras.forEach((p,i)=>(i<2?first:second).append(p));
    const links=[...copy.querySelectorAll('a')];links.forEach(a=>second.append(a));
    if(first.childNodes.length)story.append(first);
    if(second.childNodes.length)story.append(second);
    const visual=create('div','ost-about-workstrip');
    visual.append(el(artLink('#/creative-work?section=serenity',assets.serenity,'Serenity DSC account artwork','Serenity')),el(artLink('#/creative-work?section=engrow',assets.engrow,'Engrow brand logo','Engrow')),el(projectArt('mood-leaf','The Mood Leaf')));
    copy.replaceChildren(story,visual);
   }
   if(timeline&&aside){aside.remove();about.after(timeline);}
   about.classList.add('ost-about-story-section');
 }
 skillsArt(root);
});
transformPage('home',skillsArt);
transformPage('capabilities',root=>{
 editorialIntro(root,`<div class="ost-work-montage ost-cap-montage">${projectArt('hope','Research')}${projectArt('mood-leaf','Communication')}${groundArt('ground-kanyathon','Execution')}</div>`,'ost-cap-hero');
 skillsArt(root);
 const list=root.querySelector('.r-exp-list');if(list)list.classList.add('ost-toolkit');
});
transformPage('work',root=>{
 editorialIntro(root,`<div class="ost-work-montage">${projectArt('mood-leaf')}${projectArt('hope')}${projectArt('fretbox')}</div>`,'ost-work-hero');
 root.querySelector('.r-project-grid')?.classList.add('ost-work-editorial-grid');
});
transformPage('ground',root=>{
 editorialIntro(root,`<div class="ost-ground-montage">${groundArt('ground-kanyathon','Kanyathon · On the ground')}${groundArt('ground-amazon','Amazon BLR8')}${groundArt('ground-ikea','IKEA')}</div>`,'ost-ground-hero');
 root.querySelector('.r-experience-feature')?.classList.add('ost-ground-feature');
 root.querySelector('.r-project-grid')?.classList.add('ost-field-grid');
});
const caseColors={'oiftech':'#273c49','hope':'#715342','fretbox':'#41483e','mood-leaf':'#4e5540','kenvue':'#563645','ground-kanyathon':'#432b2b','ground-amazon':'#34454a','ground-ikea':'#5a5040','ground-railway':'#52424b'};
[...reviewProjects.map(p=>p.id),...groundData.map(g=>g.id)].forEach(id=>transformPage(id,root=>{
 const top=root.querySelector('.r-case-top');if(top){top.classList.add('ost-case-editorial');top.style.setProperty('--case-color',caseColors[id]||'#472b2b')}
 const hero=root.querySelector('.r-case-hero');if(hero)hero.classList.add('ost-case-hero');
 const summary=root.querySelector('.r-case-summary');if(summary)summary.classList.add('ost-case-brief');
 const metrics=root.querySelectorAll('.r-case-metrics');metrics.forEach(m=>m.classList.add('ost-case-statline'));
 const g=root.querySelector('.r-artefacts');if(g)g.classList.add('ost-case-artifacts');
 const aside=root.querySelector('.r-learning');if(aside)aside.classList.add('ost-field-reflection');
 const next=root.querySelector('.r-next');if(next)next.classList.add('ost-next-editorial');
}));
transformPage('notes',root=>{
 const header=root.querySelector('.notes-studio > header');if(!header)return;
 const novel=getNovel();if(novel)header.append(el(`<div class="ost-notes-book" aria-hidden="true"><img src="${novel}" alt=""></div>`));
 header.classList.add('ost-notes-header');
});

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
 document.querySelectorAll('.ost-visual-tile,.ost-feature,.ost-chapter-lead,.ost-post,.ost-news-card,.ost-creative .r-artefacts figure,.ost-creative .ost-video,body[data-view=home] .r-project,.ost-editorial-intro,.ost-about-statement,.ost-route-chapter,.ost-skill-art,.ost-work-editorial-grid .r-project,.ost-field-grid .r-project,.ost-case-statline,.ost-case-artifacts figure,.ost-ground-feature').forEach(x=>observer.observe(x));
};
const prev=render;render=function(scroll=true){prev(scroll);animate();schedule()};render(false);
})();
