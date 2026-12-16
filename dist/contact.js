(() => {
  const settings = window.contactSettings || {};
  const section = document.querySelector('#contact');
  if (!section) return;
  const get = key => String(settings[key] || '').trim();
  const activate = (key, href, label) => {
    const link = section.querySelector(`[data-contact="${key}"]`);
    if (!link || !href) return;
    link.href = href;
    link.removeAttribute('aria-disabled');
    if (label) link.textContent = label;
    if (['facebook','resume'].includes(key)) {link.target='_blank';link.rel='noopener noreferrer';}
  };
  const email = get('email');
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) activate('email',`mailto:${email}`,email);
  const phone = get('phone');
  if (phone && /^[+\d\s().-]+$/.test(phone)) activate('phone',`tel:${phone.replace(/[^+\d]/g,'')}`,phone);
  ['facebook'].forEach(key => {
    try {const url=new URL(get(key));if (['https:','http:'].includes(url.protocol)) activate(key,url.href);} catch {}
  });
  const resume=get('resume');
  if (resume && !/^(?:javascript|data):/i.test(resume)) activate('resume',resume);

  const status=section.querySelector('.contact-copy-status');
  section.querySelectorAll('[data-copy]').forEach(button=>{
    const key=button.dataset.copy;
    if(!get(key)){button.disabled=true;return;}
    button.addEventListener('click',async()=>{
      try{
        if(navigator.clipboard && navigator.clipboard.writeText){
          await navigator.clipboard.writeText(get(key));
        }else{
          const input=document.createElement('textarea');
          input.value=get(key);input.setAttribute('readonly','');
          input.style.cssText='position:fixed;left:-9999px;top:0';
          document.body.appendChild(input);input.select();
          const copied=document.execCommand('copy');input.remove();button.focus();
          if(!copied)throw new Error('Copy failed');
        }
        status.textContent=key==='email'?'Email address copied.':'Phone number copied.';
      }catch{
        status.textContent='Unable to copy automatically. Please select the text and copy it.';
      }
    });
  });

  if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    section.querySelectorAll('.contact-detail').forEach(card=>{
      card.addEventListener('pointermove',event=>{
        const rect=card.getBoundingClientRect();
        card.style.setProperty('--spot-x',`${event.clientX-rect.left}px`);
        card.style.setProperty('--spot-y',`${event.clientY-rect.top}px`);
        card.classList.add('spotlight-active');
      },{passive:true});
      card.addEventListener('pointerleave',()=>card.classList.remove('spotlight-active'));
    });
  }
})();
