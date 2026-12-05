'use strict';
// Tambahan: jam WITA, progress scroll, dan tombol "Tonton video".
(function(){
  const setClock=()=>{const t=makassarTime();document.querySelectorAll('[data-clock]').forEach(el=>{el.textContent=t;});};
  setInterval(setClock,15000);

  let ticking=false;
  const setProgress=()=>{
    const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    h.style.setProperty('--sp',max>0?Math.min(1,Math.max(0,h.scrollTop/max)).toFixed(4):'0');
    ticking=false;
  };
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(setProgress);}},{passive:true});
  addEventListener('hashchange',setProgress);
  addEventListener('resize',setProgress);
  setProgress();

  // Semua tombol/tautan "Tonton video": gulir ke pemutar lalu putar film.
  const watch=()=>{
    const screen=document.querySelector('#screen');if(!screen)return;
    screen.scrollIntoView({behavior:'smooth',block:'center'});
    const v=screen.querySelector('video');
    if(v)v.play().catch(()=>{});else playFilm(0,true);
  };
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href="#/home/film"]');if(!a)return;
    e.preventDefault();
    const menu=document.querySelector('#mainnav.open');if(menu)menu.classList.remove('open');
    if(current()[0]==='home')watch();
    else{location.hash='#/home';setTimeout(watch,150);}
  });
})();
