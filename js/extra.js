'use strict';
// Tambahan: jam WITA, progress scroll, dan unggah foto profil.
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

  // Foto profil: potong persegi, perkecil ke 480 px, simpan di browser ini.
  document.addEventListener('change',e=>{
    if(e.target.id!=='photo')return;
    const file=e.target.files&&e.target.files[0];if(!file)return;
    if(!/^image\//.test(file.type)){alert(l('Pilih file gambar (JPG, PNG, atau WebP).','Choose an image file (JPG, PNG or WebP).'));return;}
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{
      const size=Math.min(img.naturalWidth,img.naturalHeight),out=480,c=document.createElement('canvas');
      c.width=c.height=out;
      c.getContext('2d').drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,0,0,out,out);
      URL.revokeObjectURL(url);
      try{localStorage.setItem('pita.photo',c.toDataURL('image/jpeg',.88));}
      catch{alert(l('Foto tidak dapat disimpan di browser ini.','The photo could not be stored in this browser.'));return;}
      route();
    };
    img.onerror=()=>{URL.revokeObjectURL(url);alert(l('Foto tidak dapat dibaca. Coba file lain.','The photo could not be read. Try another file.'));};
    img.src=url;
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-photo-clear]');if(!b)return;
    try{localStorage.removeItem('pita.photo');}catch{}
    route();
  });
})();
