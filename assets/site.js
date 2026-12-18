(() => {
  'use strict';
  const menu = document.querySelector('.menu'), mobile = document.querySelector('.mobile-nav');
  if (menu && mobile) {
    const close=()=>{mobile.classList.remove('open');menu.setAttribute('aria-expanded','false')};
    menu.addEventListener('click',()=>{const isOpen=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen))});
    mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }
  document.querySelectorAll('[data-filter-group]').forEach(group=>{
    const controls=group.querySelectorAll('[data-filter]'), cards=group.querySelectorAll('[data-category]'), input=group.querySelector('[data-search]'), count=group.querySelector('[data-count]');
    let selected='all';
    function update(){
      let n=0;const q=(input?.value||'').toLowerCase().trim();
      cards.forEach(card=>{const show=(selected==='all'||card.dataset.category===selected)&&(!q||card.textContent.toLowerCase().includes(q));card.hidden=!show;if(show)n++});
      if(count) count.textContent=n+' of '+cards.length+' shown';
      const empty=group.querySelector('[data-empty]');if(empty)empty.hidden=n!==0;
    }
    controls.forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.filter;controls.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));update()}));
    if(input)input.addEventListener('input',update);update();
  });
  function revealHash(){
    const id=decodeURIComponent(location.hash.slice(1)); if(!id)return;
    const target=document.getElementById(id);if(target&&target.classList.contains('project')){
      target.hidden=false;const details=target.querySelector('details');if(details)details.open=true;
      target.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange',revealHash);revealHash();
  const dialog=document.getElementById('cert-dialog');
  if(dialog){
    const photo=dialog.querySelector('img'),title=dialog.querySelector('h2'),error=dialog.querySelector('[data-error]'),body=dialog.querySelector('.dialog-body'),full=dialog.querySelector('[data-full]'),zoom=dialog.querySelector('[data-zoom]');
    let trigger=null;
    document.querySelectorAll('[data-certificate]').forEach(a=>a.addEventListener('click',e=>{
      if(typeof dialog.showModal!=='function')return;
      e.preventDefault();trigger=a;photo.hidden=false;error.hidden=true;body.classList.remove('zoomed');zoom.textContent='Zoom';zoom.setAttribute('aria-pressed','false');
      title.textContent=a.dataset.title;full.href=a.href;photo.alt=a.dataset.title+' — document preview';photo.src=a.href;dialog.showModal();dialog.querySelector('[data-close]').focus();
    }));
    photo.addEventListener('error',()=>{photo.hidden=true;error.hidden=false});
    zoom.addEventListener('click',()=>{const yes=body.classList.toggle('zoomed');zoom.setAttribute('aria-pressed',String(yes));zoom.textContent=yes?'Fit to view':'Zoom'});
    dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
    dialog.addEventListener('close',()=>{photo.removeAttribute('src');if(trigger)trigger.focus()});
  }
  const form=document.getElementById('contact-form');
  if(form)form.addEventListener('submit',e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const d=new FormData(form),subject=String(d.get('subject')).trim(),body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('message');
    document.getElementById('contact-status').textContent='Opening your email application. Your message has not been sent yet.';
    location.href='mailto:atulsah@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
})();
