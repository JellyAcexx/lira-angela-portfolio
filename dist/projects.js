(() => {
  const projects = window.portfolioProjects || [];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const icons = {
    Python:'python/python-original', Flask:'flask/flask-original', HTML:'html5/html5-original', CSS:'css3/css3-original',
    JavaScript:'javascript/javascript-original', SQLite:'sqlite/sqlite-original', OpenCV:'opencv/opencv-original',
    Jinja:'jinja/jinja-original', 'Tailwind CSS':'tailwindcss/tailwindcss-original', NumPy:'numpy/numpy-original',
    Docker:'docker/docker-original', Supabase:'supabase/supabase-original', 'Socket.IO':'socketio/socketio-original',
    WebRTC:'webrtc/webrtc-original', Gunicorn:'gunicorn/gunicorn-original',
    React:'react/react-original', 'React 19':'react/react-original', 'Next.js':'nextjs/nextjs-original', 'Next.js 16':'nextjs/nextjs-original',
    'Next.js API Routes':'nextjs/nextjs-original', TypeScript:'typescript/typescript-original', PostgreSQL:'postgresql/postgresql-original', Jinja2:'jinja/jinja-original',
    Prisma:'prisma/prisma-original', 'Prisma ORM':'prisma/prisma-original', 'CSS Modules':'css3/css3-original',
    Jest:'jest/jest-plain', 'React Testing Library':'testinglibrary/testinglibrary-plain', Playwright:'playwright/playwright-original', 'Docker Compose':'docker/docker-original'
  };
  const tech = names => names.map(name => {
    const icon = icons[name];
    return `<span class="project-tech">${icon ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg" alt="" loading="lazy" onerror="this.hidden=true">` : '<span class="tech-fallback" aria-hidden="true">&bull;</span>'}<span>${escape(name)}</span></span>`;
  }).join('');
  const glyph = name => `<span class="project-glyph"><i data-lucide="${escape(name)}" aria-hidden="true">&#9671;</i></span>`;
  const track = document.querySelector('#project-list');
  if (track) {
    const featuredOrder = ['eggsort', 'bdas', 'semcds'];
    const ordered = projects.map((project,index)=>({project,index})).sort((a,b)=>{
      const rank = id => { const i=featuredOrder.indexOf(id); return i<0 ? featuredOrder.length : i; };
      return rank(a.project.id)-rank(b.project.id) || a.index-b.index;
    }).map(entry=>entry.project);
    track.innerHTML = ordered.map(p => `<article class="project-card"><div class="project-cover"><img src="${escape(p.screenshots[0].src)}" alt="${escape(p.title)}: ${escape(p.screenshots[0].label)}" loading="lazy"></div><div class="project-card-body"><p class="projects-kicker">${escape(p.category)}</p><h3>${escape(p.title)}</h3><p class="project-summary">${escape(p.description)}</p><div class="project-tech-list">${tech(p.technologies)}</div><a class="project-action" href="project.html?id=${encodeURIComponent(p.id)}">View Project</a></div></article>`).join('');
    const previous = document.querySelector('.project-prev'), next = document.querySelector('.project-next');
    const updateButtons = () => { previous.disabled = track.scrollLeft <= 1; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1; };
    const move = direction => { const card = track.querySelector('.project-card'); if (card) track.scrollBy({left: direction * (card.getBoundingClientRect().width + 24), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); };
    previous.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', updateButtons, {passive:true}); window.addEventListener('resize', updateButtons); updateButtons();
  }
  const detail = document.querySelector('#project-detail');
  if (!detail) return;
  const selected = new URLSearchParams(location.search).get('id');
  const p = selected ? projects.find(project => project.id === selected) : projects[0];
  if (!p) { detail.innerHTML = '<p>Project not found. <a href="index.html#projects">Back to Projects</a></p>'; return; }
  document.title = `${p.title} | Lira Angela`;
  const status = p.information.find(([label]) => label === 'Status');
  const features = p.featureGroups || [
    {name:'Instructor / Admin features',items:p.instructorFeatures},
    {name:'Student features',items:p.studentFeatures.map((f,i)=>({...f,icon:['key-round','calendar-days','timer','shield-check','video','clipboard-check'][i] || 'check'}))}
  ];
  detail.innerHTML = `<div class="detail-intro detail-reveal"><p class="projects-kicker">${escape(p.category)}${status ? ` &middot; ${escape(status[1])}` : ''}</p><h1>${escape(p.title)}</h1><p>${escape(p.description)}</p></div>
  <section class="detail-block detail-reveal" aria-labelledby="screens-heading"><div class="detail-section-heading"><h2 id="screens-heading">A look inside</h2></div><button type="button" class="screenshot-preview" aria-label="Enlarge ${escape(p.screenshots[0].label)} screenshot"><img src="${escape(p.screenshots[0].src)}" alt="${escape(p.screenshots[0].label)} screenshot"><span>View larger</span></button><div class="screenshot-thumbs" aria-label="Select screenshot">${p.screenshots.map((s,i)=>`<button type="button" class="screenshot-thumb${i===0?' active':''}" data-shot="${i}" aria-pressed="${i===0}"><img src="${escape(s.src)}" alt=""><span>${escape(s.label)}</span></button>`).join('')}</div></section>
  <section class="detail-block detail-reveal" aria-labelledby="info-heading"><h2 id="info-heading">Project information</h2><dl class="info-grid">${p.information.map(([k,v])=>`<div><dt>${escape(k)}</dt><dd>${escape(v)}</dd></div>${k === 'Project Type' && p.position ? `<div><dt>Position</dt><dd>${escape(p.position)}</dd></div>` : ''}`).join('')}</dl></section>
  <section class="detail-block detail-reveal"><h2>System overview</h2><div class="detail-prose">${p.overview.map(v=>`<p>${escape(v)}</p>`).join('')}</div></section>
  <section class="detail-block detail-reveal"><h2>User roles</h2><div class="detail-card-grid">${p.roles.map(r=>`<article class="detail-card">${glyph(r.icon)}<h3>${escape(r.name)}</h3><p>${escape(r.description)}</p></article>`).join('')}</div></section>
  <section class="detail-block detail-reveal"><h2>Technologies used</h2><div class="technology-groups">${p.technologyGroups.map(g=>`<div class="technology-group"><h3>${escape(g.name)}</h3><div><div class="project-tech-list">${tech(g.items)}</div>${g.description ? `<p class="technology-description">${escape(g.description)}</p>` : ''}</div></div>`).join('')}</div></section>
  ${p.integrations ? `<section class="detail-block detail-reveal"><h2>System integrations</h2><div class="integration-list">${p.integrations.map(item=>`<span>${escape(item)}</span>`).join('')}</div></section>` : ''}
  ${features.map(group=>`<section class="detail-block detail-reveal"><h2>${escape(group.name)}</h2><div class="detail-card-grid feature-grid">${group.items.map(f=>`<article class="detail-card">${glyph(f.icon)}<h3>${escape(f.title)}</h3>${f.description ? `<p>${escape(f.description)}</p>` : ''}</article>`).join('')}</div></section>`).join('')}
  ${p.workflow ? `<section class="detail-block detail-reveal"><h2>System workflow</h2><ol class="project-workflow">${p.workflow.map((step,i)=>`<li><span>${i+1}</span><strong>${escape(step)}</strong></li>`).join('')}</ol></section>` : ''}
  ${p.availability ? `<section class="availability detail-reveal"><h2>Project availability</h2><p>${escape(p.availability)}</p></section>` : ''}`;
  const theme = document.querySelector('.theme-toggle');
  const setTheme = value => { document.documentElement.dataset.theme = value; theme.textContent = value === 'dark' ? '☼' : '☾'; theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); try { localStorage.setItem('archive-theme',value); } catch {} };
  let saved; try { saved = localStorage.getItem('archive-theme'); } catch {} setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme === 'dark' ? 'light':'dark'));
  let current = 0; const preview = detail.querySelector('.screenshot-preview'), previewImage = preview.querySelector('img');
  const dialog = document.querySelector('.project-lightbox'), dialogImage = dialog.querySelector('img');
  detail.querySelectorAll('.screenshot-thumb').forEach(button => button.addEventListener('click', () => {
    current = Number(button.dataset.shot); const shot = p.screenshots[current]; previewImage.src = shot.src; previewImage.alt = `${shot.label} screenshot`; preview.setAttribute('aria-label', `Enlarge ${shot.label} screenshot`);
    detail.querySelectorAll('.screenshot-thumb').forEach((item,i)=>{item.classList.toggle('active',i===current);item.setAttribute('aria-pressed',i===current);});
  }));
  preview.addEventListener('click', () => { const shot = p.screenshots[current]; dialogImage.src = shot.src; dialogImage.alt = `${shot.label} screenshot`; dialog.querySelector('.lightbox-caption').textContent = shot.label; dialog.showModal(); });
  dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  if (window.lucide) window.lucide.createIcons();
  if (window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    detail.querySelectorAll('.detail-reveal').forEach(element=>window.gsap.from(element,{opacity:0,y:18,duration:.7,ease:'power2.out',clearProps:'all',scrollTrigger:{trigger:element,start:'top 90%',once:true}}));
  }
})();
