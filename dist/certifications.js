(() => {
  const section = document.querySelector('#certifications');
  if (!section) return;
  const slides = [
    {src:'images/certifications/CERT1.png',title:'CCNA: Enterprise Networking, Security, and Automation',date:'February 3, 2026'},
    {src:'images/certifications/CERT2.png',title:'CCNA: Switching, Routing, and Wireless Essentials',date:'June 2, 2025'},
    {src:'images/certifications/CERT3.png',title:'Data Analytics Essentials',date:'February 14, 2025'},
    {src:null,title:'Cybersecurity Essentials',status:'Upcoming - certificate processing'}
  ];
  const carousel = section.querySelector('.certificate-carousel');
  const cards = [...carousel.querySelectorAll('.cisco-image')];
  const title = section.querySelector('#cisco-title');
  const date = section.querySelector('#cisco-date');
  const dots = [...section.querySelectorAll('.certificate-dot')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if(window.gsap) carousel.classList.add('gsap-powered');
  let current = 0;
  function render(animate = true) {
    title.textContent = slides[current].title;
    date.textContent = slides[current].status || `Completed: ${slides[current].date}`;
    dots.forEach((dot,i)=>{dot.classList.toggle('active',i===current);dot.setAttribute('aria-pressed',String(i===current));});
    cards.forEach((card,i)=>{
      const distance=(i-current+slides.length)%slides.length;
      const position=distance===0?'active':distance===1?'next':distance===slides.length-1?'previous':'hidden';
      card.dataset.position=position;
      card.setAttribute('aria-label',position==='active' ? (slides[i].src ? `Enlarge ${slides[i].title} certificate` : `${slides[i].title}: upcoming, certificate processing`) : `Show ${slides[i].title}`);
      card.tabIndex=position==='hidden'?-1:0;
      if(window.gsap){
        const xPercent=position==='active'||position==='hidden'?0:position==='previous'?-23:23;
        const rotationY=position==='active'?0:position==='previous'?14:-14;
        window.gsap.to(card,{x:0,xPercent,rotationY,scale:position==='active'?1:.84,opacity:position==='hidden'?0:position==='active'?1:.8,duration:animate&&!reduceMotion.matches?.55:0,ease:'power2.out',overwrite:true});
      } else card.style.setProperty('--drag-offset','0px');
    });
  }
  const goTo=index=>{current=(index+slides.length)%slides.length;render();};
  section.querySelector('.certificate-previous').addEventListener('click',()=>goTo(current-1));
  section.querySelector('.certificate-next').addEventListener('click',()=>goTo(current+1));
  dots.forEach(dot=>dot.addEventListener('click',()=>goTo(Number(dot.dataset.slide))));
  carousel.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();goTo(current+(event.key==='ArrowRight'?1:-1));}
  });
  let drag=null,suppressClick=false;
  carousel.addEventListener('pointerdown',event=>{
    if(event.button!==0) return;
    drag={x:event.clientX,y:event.clientY,moved:false,id:event.pointerId};
  });
  carousel.addEventListener('pointermove',event=>{
    if(!drag||drag.id!==event.pointerId)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(!drag.moved&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)){
      drag.moved=true;carousel.classList.add('is-dragging');carousel.setPointerCapture(event.pointerId);
    }
    if(drag.moved){
      event.preventDefault();
      cards.forEach(card=>{if(window.gsap)window.gsap.set(card,{x:dx*.2});else card.style.setProperty('--drag-offset',`${dx*.2}px`);});
    }
  });
  const finishDrag=event=>{
    if(!drag||drag.id!==event.pointerId)return;
    const moved=drag.moved,distance=event.clientX-drag.x;
    drag=null;carousel.classList.remove('is-dragging');
    if(moved){suppressClick=true;if(Math.abs(distance)>50)goTo(current+(distance<0?1:-1));else render();window.setTimeout(()=>{suppressClick=false;},250);}
  };
  carousel.addEventListener('pointerup',finishDrag);
  carousel.addEventListener('pointercancel',finishDrag);
  carousel.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}},true);
  const dialog=section.querySelector('.certificate-lightbox');
  const dialogImage=dialog.querySelector('img');
  section.querySelectorAll('[data-certificate]').forEach(button=>button.addEventListener('click',()=>{
    const isFeatured=button.dataset.certificate==='featured';
    const index=Number(button.dataset.index);
    if(!isFeatured&&index!==current){goTo(index);return;}
    const item=isFeatured?{src:'images/certifications/CERTIPORT.png',title:'IT Specialist - Device Configuration and Management'}:slides[current];
    if(!item.src) return;
    dialogImage.src=item.src;dialogImage.alt=`${item.title} certificate`;
    dialog.querySelector('.certificate-caption').textContent=item.title;dialog.showModal();
  }));
  dialog.querySelector('.certificate-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  render(false);
})();
