'use strict';
// Kerangka multi-tugas: portal, menu, tab per tugas, halaman materi/praktik/evaluasi untuk Tugas 2 dan 3.
Object.assign(icons,{
 stack:'<path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5"/><path d="M3 17.500l9 5 9-5"/>',
 code:'<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 orbit:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.500" transform="rotate(-30 12 12)"/>'
});
CFL.labs.forEach(()=>{});
const TOPICS=[
 {id:'ug',n:1,base:'',icon:'tape',tag:bi('TIPE 0','TYPE 0'),name:bi('Unrestricted Grammar','Unrestricted Grammar'),
  h1:['Unrestricted','Grammar.'],
  sum:bi('Grammar Tipe 0 tanpa batasan bentuk aturan: apa itu, bedanya dengan tiga grammar Chomsky lain, cara aturan produksi bekerja, dan mesin Turing sebagai pengenalnya.','Type 0 grammars with no restriction on rule shape: what they are, how they differ from the other Chomsky grammars, how production rules work, and Turing machines as recognizers.')},
 {id:'cfl',n:2,base:'cfl/',icon:'stack',tag:bi('TIPE 2','TYPE 2'),name:bi('Context-Free Language','Context-Free Language'),data:CFL,
  h1:['Context-Free','Language.'],
  sum:bi('Bahasa dari grammar bebas-konteks: relasinya dengan klasifikasi Chomsky, mengapa penting, bagaimana derivasi bekerja, mesin logika pushdown automaton, dan contoh-contohnya.','Languages of context-free grammars: their place in the Chomsky classification, why they matter, how derivations work, the pushdown automaton, and examples.')},
 {id:'apl',n:3,base:'apl/',icon:'code',tag:bi('APLIKASI','APPLICATIONS'),name:bi('Pemanfaatan Teori Bahasa Formal & Automata','Applications of Formal Language & Automata Theory'),data:APL,
  h1:['Pemanfaatan','Teori & Automata.'],
  sum:bi('Dari kompiler dan regex sampai mesin status dan keamanan masukan: bagaimana pengetahuan teori bahasa formal dan automata dimanfaatkan di dunia nyata.','From compilers and regex to state machines and input security: how formal language and automata theory is used in the real world.')}
];
const DATA=tp=>tp.id==='ug'?{chapters,labs,questions}:tp.data;
const labList=tp=>tp.id==='ug'?labs.map(([key,icon,name,desc])=>({key,icon,name,desc})):tp.data.labs;
const cnt=tp=>({ch:DATA(tp).chapters.length,lab:labList(tp).length,q:DATA(tp).questions.length});
const hubHref=tp=>tp.id==='ug'?'#/ug':'#/'+tp.id;
function tabHref(tp,page,sub=''){if(page==='hub')return hubHref(tp);return (tp.id==='ug'?'#/':'#/'+tp.id+'/')+page+(sub?'/'+sub:'');}
function ctxOf(seg=current()){
 const f=seg[0]||'home';
 if(f==='cfl'||f==='apl')return {tp:TOPICS.find(x=>x.id===f),page:seg[1]||'hub',sub:seg[2]||''};
 if(f==='ug')return {tp:TOPICS[0],page:'hub',sub:seg[1]||''};
 if(['learn','studio','quiz'].includes(f))return {tp:TOPICS[0],page:f,sub:seg[1]||''};
 return {tp:null,page:f,sub:seg[1]||''};
}
function pageTitle(ctx){
 const {tp,page,sub}=ctx;
 if(!tp)return page==='home'?t(routes.home):page==='guide'?(sub==='about'?l('Tentang proyek','About the project'):t(routes.guide)):'404';
 const nm=t(tp.name),D=DATA(tp);
 if(page==='learn'&&sub){const c=D.chapters.find(x=>x.key===sub);if(c)return t(c.title)+' · '+nm;}
 if(page==='studio'&&sub){const L=labList(tp).find(x=>x.key===sub);if(L)return t(L.name)+' · '+nm;}
 return page==='hub'?nm:t(routes[page]||routes.home)+' · '+nm;
}
const langnote=()=>lang==='en'?'<div class="notice langnote">The lesson text, activities and questions of Tasks 2 and 3 are written in Indonesian. Only the interface switches to English.</div>':'';

// ---------- Navigasi ----------
function navHTML(ctx){
 const cur=ctx.tp?ctx.tp.id:null;
 const groups=TOPICS.map(tp=>{const c=cnt(tp);return `<div class="navgroup"><a class="navtop" ${cur===tp.id?'aria-current="page"':''} href="${hubHref(tp)}" aria-haspopup="true">${l('Tugas','Task')} ${tp.n}<span class="caret">${ico('chevron',12)}</span></a><div class="navmenu"><div class="navmenuhead"><small>${l('TUGAS','TASK')} ${tp.n} · ${esc(t(tp.tag))}</small><strong>${esc(t(tp.name))}</strong></div>
  <a href="${tabHref(tp,'learn')}">${ico('book',16)}<span>${l('Materi','Lessons')}<em>${c.ch} ${l('bab','chapters')}</em></span></a>
  <a href="${tabHref(tp,'studio')}">${ico('studio',16)}<span>${l('Studio praktik','Practice studio')}<em>${c.lab} ${l('praktik','activities')}</em></span></a>
  <a href="${tabHref(tp,'quiz')}">${ico('check',16)}<span>${l('Evaluasi','Assessment')}<em>${c.q} ${l('soal','questions')}</em></span></a>
  ${tp.id==='ug'?`<a href="#/ug/film">${ico('film',16)}<span>${l('Video tugas','Course film')}<em>9:40</em></span></a>`:''}</div></div>`;}).join('');
 return `<a ${!ctx.tp&&ctx.page==='home'?'aria-current="page"':''} href="#/home">${esc(t(routes.home))}</a>${groups}<a class="navabout" ${ctx.page==='guide'&&!ctx.tp?'aria-current="page"':''} href="#/guide/about">${l('Tentang','About')}</a>`;
}
function topicBar(ctx){
 const tp=ctx.tp;if(!tp)return '';
 const tabs=[['hub',l('Ringkasan','Overview')],['learn',l('Materi','Lessons')],['studio',l('Studio praktik','Practice studio')],['quiz',l('Evaluasi','Assessment')]];
 if(tp.id==='ug')tabs.push(['film',l('Video','Film')]);
 const isCur=p=>p==='film'?(ctx.page==='hub'&&ctx.sub==='film'):p==='hub'?(ctx.page==='hub'&&ctx.sub!=='film'):ctx.page===p;
 return `<div class="topicbar"><div class="container toprow"><div class="tbtitle"><span class="tbadge">${l('Tugas','Task')} ${tp.n}</span><strong>${esc(t(tp.name))}</strong></div><nav class="tabs" aria-label="${l('Bagian tugas','Task sections')}">${tabs.map(([p,n])=>`<a ${isCur(p)?'aria-current="page"':''} href="${p==='film'?'#/ug/film':tabHref(tp,p)}">${esc(n)}</a>`).join('')}</nav></div></div>`;
}

// ---------- Ilustrasi kartu ----------
const ART={
 cfl0:'<rect x="62" y="22" width="156" height="56" rx="9" fill="var(--c2)" stroke="var(--ink-art)"/><circle cx="92" cy="50" r="15" fill="var(--c3)" stroke="var(--ink-art)"/><g fill="var(--ink-art)" font-family="Georgia" text-anchor="middle" font-size="24"><text x="92" y="58">A</text><text x="164" y="58">→ α</text></g>',
 cfl1:'<rect x="112" y="18" width="56" height="64" rx="8" fill="var(--c3)" stroke="var(--ink-art)"/><g fill="var(--ink-art)" font-family="Georgia" text-anchor="middle" font-size="54"><text x="70" y="68">(</text><text x="112" y="68">(</text><text x="168" y="68">)</text><text x="210" y="68">)</text></g>',
 cfl2:'<g stroke="var(--ink-art)" stroke-width="2" fill="none"><path d="M140 28 92 66M140 28l48 38M92 66 70 88M92 66l22 22"/></g><g stroke="var(--ink-art)" fill="var(--c2)"><circle cx="140" cy="24" r="14" fill="var(--c3)"/><circle cx="92" cy="66" r="13"/><circle cx="188" cy="66" r="13"/></g><g fill="var(--ink-art)" font-family="Georgia" text-anchor="middle" font-size="16"><text x="140" y="30">S</text><text x="92" y="72">A</text><text x="188" y="72">a</text></g>',
 cfl3:'<g stroke="var(--ink-art)"><rect x="100" y="12" width="80" height="22" rx="4" fill="var(--c3)"/><rect x="100" y="38" width="80" height="22" rx="4" fill="var(--c2)"/><rect x="100" y="64" width="80" height="22" rx="4" fill="var(--c1)"/></g><g fill="var(--ink-art)" font-family="monospace" text-anchor="middle" font-size="16"><text x="140" y="28">A</text><text x="140" y="54">A</text><text x="140" y="80">Z</text></g><path d="M214 50h-22m6-6-6 6 6 6" stroke="var(--ink-art)" stroke-width="2" fill="none"/>',
 cfl4:'<g stroke="var(--ink-art)"><rect x="40" y="30" width="38" height="40" rx="5" fill="var(--c2)"/><rect x="82" y="30" width="38" height="40" rx="5" fill="var(--c1)"/><rect x="124" y="30" width="38" height="40" rx="5" fill="var(--c3)"/><rect x="166" y="30" width="38" height="40" rx="5" fill="var(--c1)"/><rect x="208" y="30" width="38" height="40" rx="5" fill="var(--c2)"/></g><g fill="var(--ink-art)" font-family="monospace" text-anchor="middle" font-size="22"><text x="59" y="58">a</text><text x="101" y="58">b</text><text x="143" y="58">c</text><text x="185" y="58">b</text><text x="227" y="58">a</text></g>',
 apl0:'<g stroke="var(--ink-art)" stroke-width="2" fill="none"><path d="M96 50h26M170 50h26"/></g><g stroke="var(--ink-art)"><circle cx="74" cy="50" r="24" fill="var(--c2)"/><circle cx="146" cy="50" r="24" fill="var(--c3)"/><circle cx="218" cy="50" r="24" fill="var(--c1)"/></g><g fill="var(--ink-art)" font-family="monospace" text-anchor="middle" font-size="15"><text x="74" y="55">REG</text><text x="146" y="55">CFL</text><text x="218" y="55">TM</text></g>',
 apl1:'<g stroke="var(--ink-art)"><rect x="24" y="30" width="62" height="40" rx="6" fill="var(--c2)"/><rect x="109" y="30" width="62" height="40" rx="6" fill="var(--c3)"/><rect x="194" y="30" width="62" height="40" rx="6" fill="var(--c1)"/></g><g stroke="var(--ink-art)" stroke-width="2" fill="none"><path d="M88 50h19m-6-5 6 5-6 5M173 50h19m-6-5 6 5-6 5"/></g><g fill="var(--ink-art)" font-family="monospace" text-anchor="middle" font-size="13"><text x="55" y="55">kode</text><text x="140" y="55">token</text><text x="225" y="55">pohon</text></g>',
 apl2:'<rect x="30" y="28" width="220" height="44" rx="8" fill="var(--c2)" stroke="var(--ink-art)"/><rect x="104" y="34" width="86" height="32" rx="5" fill="var(--c3)"/><text x="140" y="57" text-anchor="middle" fill="var(--ink-art)" font-family="monospace" font-size="20">^D\\d{9}$</text>',
 apl3:'<g stroke="var(--ink-art)" stroke-width="2" fill="none"><path d="M96 38q44-26 88 0M184 62q-44 26-88 0"/></g><g stroke="var(--ink-art)"><circle cx="70" cy="50" r="24" fill="var(--c2)"/><circle cx="210" cy="50" r="24" fill="var(--c3)"/></g><g fill="var(--ink-art)" font-family="monospace" text-anchor="middle" font-size="14"><text x="70" y="55">q0</text><text x="210" y="55">q1</text></g>'
};
const artT=(tp,i)=>'<div class="art art'+(i%4)+'"><svg class="ill" viewBox="0 0 280 100" aria-hidden="true" focusable="false">'+(ART[tp.id+i]||'')+'</svg></div>';
const doneList=tp=>{const v=read('done_'+tp.id,[]);return Array.isArray(v)?v.filter(k=>DATA(tp).chapters.some(c=>c.key===k)):[];};

// ---------- Portal (Beranda) ----------
function portal(){
 const st=TOPICS.map(cnt),tot=k=>st.reduce((a,s)=>a+s[k],0);
 const rows=TOPICS.map((tp,i)=>`<li><a href="${hubHref(tp)}"><span class="tn">0${tp.n}</span><span class="tt"><b>${esc(t(tp.name))}</b><small>${esc(t(tp.tag))} · ${st[i].ch} ${l('bab','chapters')} · ${st[i].lab} ${l('praktik','activities')} · ${st[i].q} ${l('soal','questions')}</small></span>${ico('next',16)}</a></li>`).join('');
 const cards=TOPICS.map((tp,i)=>{const c=st[i],D=DATA(tp);return `<article class="taskcard"><header><span class="tnum">0${tp.n}</span><span class="ttag">${esc(t(tp.tag))}</span></header><h3>${esc(t(tp.name))}</h3><p>${esc(t(tp.sum))}</p>
  <ul class="tstats"><li><b>${c.ch}</b> ${l('bab materi','lessons')}</li><li><b>${c.lab}</b> ${l('praktik','activities')}</li><li><b>${c.q}</b> ${l('soal','questions')}</li></ul>
  <div class="tactions"><a class="btn primary" href="${tabHref(tp,'learn')}">${ico('book',16)}${l('Buka materi','Open lessons')}</a><a class="btn" href="${tabHref(tp,'studio')}">${ico('studio',16)}${l('Studio praktik','Practice studio')}</a><a class="btn" href="${tabHref(tp,'quiz')}">${ico('check',16)}${l('Evaluasi','Assessment')}</a>${tp.id==='ug'?`<a class="btn" href="#/ug/film">${ico('film',16)}${l('Video','Film')}</a>`:''}</div>
  <div class="step-meta">${l('Langsung ke bab','Jump to a chapter')}</div><ol class="tchap">${D.chapters.map((ch,j)=>`<li><a href="${tabHref(tp,'learn',ch.key)}"><span>${two(j)}</span>${esc(t(ch.name))}</a></li>`).join('')}</ol><a class="text-link" href="${hubHref(tp)}">${l('Ringkasan tugas','Task overview')} →</a></article>`;}).join('');
 return `<section class="heroband"><div class="container hero"><div class="herocopy"><div class="kicker"><i></i>${l('TEORI BAHASA FORMAL & AUTOMATA · 3 TUGAS','FORMAL LANGUAGES & AUTOMATA · 3 TASKS')}</div><h1>${l('Tiga tugas.<br><em>Satu website.</em>','Three tasks.<br><em>One website.</em>')}</h1><p>${l('Pilih tugas yang ingin dipelajari. Setiap tugas punya materi bab demi bab, studio praktik interaktif, dan evaluasi dengan pembahasan.','Pick a task to study. Each one has chapter-by-chapter lessons, an interactive practice studio, and an assessment with explanations.')}</p><div class="ctas"><a class="btn primary" href="#/home/tugas">${ico('book',17)}${l('Pilih tugas','Choose a task')}</a><a class="btn quiet" href="#/ug/film">${ico('film',17)}${l('Video Tugas 1','Task 1 film')}</a></div></div>
  <div><div class="taskpanel"><div class="tphead"><span>${l('Tiga tugas','Three tasks')}</span><span>${tot('ch')} ${l('bab','chapters')} · ${tot('lab')} ${l('praktik','activities')} · ${tot('q')} ${l('soal','questions')}</span></div><ol>${rows}</ol></div></div></div>
  <aside class="hud" aria-label="${l('Ringkasan','Summary')}"><div class="container hudgrid"><a href="#/guide/about"><span class="hudlabel"><i class="live"></i>${l('Mata kuliah','Course')}</span><b>${l('Teori Bahasa Formal & Automata','Formal Language & Automata Theory')}</b></a><a href="#/home/tugas"><span class="hudlabel">${l('Bab materi','Lessons')}</span><b>${tot('ch')}</b></a><a href="#/home/tugas"><span class="hudlabel">${l('Studio praktik','Practice labs')}</span><b>${tot('lab')}</b></a><a href="#/home/tugas"><span class="hudlabel">${l('Soal evaluasi','Quiz questions')}</span><b>${tot('q')}</b></a></div></aside></section>
  <section class="container content tasksec" id="tugas"><div class="sectionhead"><div><div class="kicker"><i></i>${l('PILIH TUGAS','CHOOSE A TASK')}</div><h2>${l('Mulai dari tugas mana?','Which task first?')}</h2></div></div>${langnote()}<div class="taskgrid">${cards}</div></section>`;
}

// ---------- Halaman tugas 2 dan 3 ----------
function tCards(tp){const D=DATA(tp),d=doneList(tp);return '<div class="chaptergrid">'+D.chapters.map((c,i)=>`<a class="chaptercard" href="${tabHref(tp,'learn',c.key)}">${artT(tp,i)}<div class="cardbody"><div class="cardmeta"><span>${l('Bab','Chapter')} ${two(i)}</span><span>${c.time} min</span></div><h3>${esc(t(c.name))}</h3><div class="formline">${esc(c.formula)} ${ico(d.includes(c.key)?'check':'next',16)}</div></div></a>`).join('')+'</div>';}
function labTiles(tp){return '<div class="labgrid">'+labList(tp).map((L,i)=>`<a class="labtile" href="${tabHref(tp,'studio',L.key)}"><span class="labicon li${i}">${ico(L.icon,26)}</span><h2>${esc(t(L.name))}</h2><p>${esc(t(L.desc))}</p><span class="text-link">${l('Buka praktik','Open activity')}</span></a>`).join('')+'</div>';}
function nestVisual(){return `<div class="nest" role="img" aria-label="REG ⊂ CFL ⊂ CSL ⊂ RE"><div class="nbox"><b>Tipe 0</b><span>Recursively enumerable</span><div class="nbox"><b>Tipe 1</b><span>Context-sensitive</span><div class="nbox hl"><b>Tipe 2</b><span>Context-free · ${l('topik ini','this topic')}</span><div class="nbox"><b>Tipe 3</b><span>Regular</span></div></div></div></div></div>`;}
function aplSide(){const rows=[['REG','Regex · lexer · validasi'],['CFL','Parser · dokumen bersarang'],['FSM','Perangkat · protokol'],['TM','Batas komputasi']];return `<div class="taskpanel"><div class="tphead"><span>${l('Alat dari teori','Tools from the theory')}</span><span>${l('dipakai di dunia nyata','used in the real world')}</span></div><ol>${rows.map(([a,b])=>`<li><div class="rowstat"><span class="tn">${a}</span><span class="tt"><b>${esc(b)}</b></span></div></li>`).join('')}</ol></div>`;}
function hubPage(tp){
 const c=cnt(tp),D=DATA(tp);
 return `<section class="heroband"><div class="container hero small"><div class="herocopy"><div class="kicker"><i></i>${l('TUGAS','TASK')} ${tp.n} · ${esc(t(tp.tag))}</div><h1>${esc(tp.h1[0])}<br><em>${esc(tp.h1[1])}</em></h1><p>${esc(t(tp.sum))}</p><div class="ctas"><a class="btn primary" href="${tabHref(tp,'learn',D.chapters[0].key)}">${ico('book',17)}${l('Mulai dari bab 1','Start with chapter 1')}</a><a class="btn quiet" href="${tabHref(tp,'studio')}">${ico('studio',17)}${l('Buka studio','Open studio')}</a></div></div><div>${tp.id==='cfl'?nestVisual():aplSide()}</div></div>
 <aside class="hud"><div class="container hudgrid"><a href="${tabHref(tp,'learn')}"><span class="hudlabel"><i class="live"></i>${l('Tugas','Task')} ${tp.n}</span><b>${esc(t(tp.name))}</b></a><a href="${tabHref(tp,'learn')}"><span class="hudlabel">${l('Bab materi','Lessons')}</span><b>${c.ch}</b></a><a href="${tabHref(tp,'studio')}"><span class="hudlabel">${l('Studio praktik','Practice labs')}</span><b>${c.lab}</b></a><a href="${tabHref(tp,'quiz')}"><span class="hudlabel">${l('Soal evaluasi','Quiz questions')}</span><b>${c.q}</b></a></div></aside></section>
 <section class="container content pathway">${langnote()}<div class="sectionhead"><div><div class="kicker"><i></i>${l('MATERI','LESSONS')}</div><h2>${l('Bab demi bab','Chapter by chapter')}</h2></div>${`<a class="text-link" href="${tabHref(tp,'learn')}">${l('Lihat semua materi','All lessons')}</a>`}</div>${tCards(tp)}
 <div class="sectionhead sep"><div><div class="kicker"><i></i>${l('STUDIO PRAKTIK','PRACTICE STUDIO')}</div><h2>${l('Coba sendiri','Try it yourself')}</h2></div><a class="text-link" href="${tabHref(tp,'studio')}">${l('Lihat semua praktik','All activities')}</a></div>${labTiles(tp)}
 <div class="ctas hubcta"><a class="btn primary" href="${tabHref(tp,'quiz')}">${ico('check',17)}${l('Kerjakan evaluasi','Take the assessment')} · ${c.q} ${l('soal','questions')}</a></div></section>`;
}
function tLearn(tp,key){
 const D=DATA(tp),c=D.chapters.find(x=>x.key===key);
 if(!c)return `<section class="container content">${chead(l('Materi','Lessons'),t(tp.name),l('Pilih bab untuk dibaca. Setiap bab memuat penjelasan, contoh, dan satu praktik terkait.','Choose a chapter. Each includes an explanation, examples and a related activity.'))}${langnote()}<div class="readingprogress">${ico('book')} ${doneList(tp).length} / ${D.chapters.length} ${l('bab ditandai selesai','chapters marked complete')}</div>${tCards(tp)}</section>`;
 const i=D.chapters.indexOf(c),d=doneList(tp).includes(key),lab=labList(tp).find(x=>x.key===c.lab),last=i===D.chapters.length-1;
 const tbl=c.table?`<section><div class="tablewrap"><table><thead><tr>${c.table.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.table.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`:'';
 return `<article class="container content"><div class="breadcrumb"><a class="text-link" href="${tabHref(tp,'learn')}">${esc(t(routes.learn))}</a> / ${l('Bab','Chapter')} ${two(i)}</div>${chead(l('Bab','Chapter')+' '+two(i)+' · '+c.time+' min',t(c.title),t(c.lead))}${langnote()}
 <div class="reader"><aside class="sidepanel">${label(esc(t(tp.name)))}${D.chapters.map((x,j)=>`<a class="${x===c?'selected':''}" href="${tabHref(tp,'learn',x.key)}"><span>${two(j)}</span>${esc(t(x.name))}</a>`).join('')}</aside>
 <div class="paper"><div class="articleart">${artT(tp,i)}<code>${esc(c.formula)}</code></div>${c.parts.map(([h,p,f])=>`<section><h2>${esc(t(h))}</h2><p>${esc(t(p))}</p><div class="equation">${esc(f)}</div></section>`).join('')}${tbl}
 <details class="reflection"><summary>${l('Cek pemahaman','Check your understanding')}</summary><p><strong>${esc(t(c.check))}</strong></p><p>${esc(t(c.answer))}</p></details>
 <div class="ctas"><a class="btn primary" href="${tabHref(tp,'studio',c.lab)}">${ico(lab.icon,17)}${esc(t(lab.name))}</a><button class="btn" data-tdone="${tp.id}:${c.key}" aria-pressed="${d}">${ico(d?'check':'book',16)}${d?l('Bab selesai','Chapter complete'):l('Tandai selesai','Mark complete')}</button></div>
 <div class="nextlesson"><a class="text-link" href="${last?tabHref(tp,'quiz'):tabHref(tp,'learn',D.chapters[i+1].key)}">${last?esc(t(routes.quiz)):l('Bab berikutnya · ','Next chapter · ')+esc(t(D.chapters[i+1].name))}</a></div></div></div></article>`;
}
function tStudio(tp,key){
 const L=labList(tp),item=L.find(x=>x.key===key);
 if(!item)return `<section class="container content">${chead(l('Ruang eksperimen','Experiment room'),t(routes.studio),l('Pilih satu praktik. Setiap praktik bisa diulang sebanyak yang kamu mau.','Pick an activity. You can repeat each one as often as you like.'))}${langnote()}${labTiles(tp)}</section>`;
 return `<section class="container content"><div class="breadcrumb"><a class="text-link" href="${tabHref(tp,'studio')}">${esc(t(routes.studio))}</a> / ${esc(t(item.name))}</div>${chead(l('Studio praktik','Practice studio'),t(item.name),t(item.desc))}<div class="worklayout"><aside class="sidepanel">${label(l('Eksperimen','Experiments'))}${L.map(x=>`<a class="${x.key===key?'selected':''}" href="${tabHref(tp,'studio',x.key)}">${ico(x.icon,16)}${esc(t(x.name))}</a>`).join('')}</aside><div id="tlab" class="labbox"></div></div></section>`;
}
const TQ={};
function tq(tp){if(!TQ[tp.id]){const qs=DATA(tp).questions;let s=read('answers_'+tp.id,[]);if(!Array.isArray(s))s=[];s=qs.map((q,i)=>Number.isInteger(s[i])&&s[i]>=0&&s[i]<q.options.length?s[i]:null);TQ[tp.id]={scores:s,i:Math.max(0,s.findIndex(x=>x===null))};}return TQ[tp.id];}
const qb=(act,txt,dis=false,cls='btn sm',v='')=>`<button type="button" class="${cls}" data-tq="${act}" data-v="${v}" ${dis?'disabled':''}>${esc(txt)}</button>`;
function tQuiz(tp){
 const D=DATA(tp),qs=D.questions,S=tq(tp),qi=S.i,total=qs.length,sc=S.scores,answered=sc.filter(x=>x!==null).length,right=qs.filter((x,i)=>x.answer===sc[i]).length,summary=qi===total,q=qs[Math.min(qi,total-1)];
 const side=`<div class="quizside"><div class="label">${l('Kemajuan Anda','Your progress')}</div><strong>${answered} / ${total}</strong><p>${l('soal dijawab','questions answered')}</p><progress value="${answered}" max="${total}"></progress><div class="dots">${qs.map((_,i)=>`<button type="button" data-tq="go" data-v="${i}" aria-label="${l('Soal ','Question ')}${i+1}" ${i===qi?'aria-current="step"':''} class="${sc[i]===null?'':sc[i]===qs[i].answer?'rightdot':'wrongdot'}">${i+1}</button>`).join('')}</div>${answered===total?qb('summary',l('Lihat rekap','View summary')):''}</div>`;
 let panel;
 if(summary)panel=`<h2>${l('Hasil evaluasi','Assessment results')}</h2><strong class="bigscore">${right} / ${total}</strong><div class="breakdown">${D.chapters.map((c,i)=>{const n=qs.filter(x=>x.chapter===i).length;return `<div><span>${esc(t(c.name))}</span><b>${qs.filter((x,j)=>x.chapter===i&&x.answer===sc[j]).length} / ${n}</b></div>`;}).join('')}</div>${qb('reset',l('Kerjakan ulang','Retake assessment'),false,'btn primary')}`;
 else{const done=sc[qi]!==null;
  panel=`${label(l('Soal ','Question ')+two(qi)+' / '+total+' · '+t(D.chapters[q.chapter].name))}<h2>${esc(t(q.prompt))}</h2><div class="answers">${q.options.map((o,i)=>`<button type="button" class="opt ${done&&i===q.answer?'isright':done&&i===sc[qi]?'iswrong':''}" data-tq="answer" data-v="${i}" ${done?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${esc(t(o))}${done&&i===q.answer?ico('check',17):''}</button>`).join('')}</div>`;
  if(done)panel+=`<div class="notice ${sc[qi]===q.answer?'good':'bad'}" role="status"><strong>${sc[qi]===q.answer?l('Benar.','Correct.'):l('Jawaban yang tepat adalah ','The correct answer is ')+String.fromCharCode(65+q.answer)+'.'}</strong> ${esc(t(q.explain))}</div>`;
  panel+=`<div class="actionsline">${qb('prev',l('Sebelumnya','Previous'),qi===0)}${qb('next',qi<total-1?l('Berikutnya','Next'):answered===total?l('Lihat hasil','See results'):l('Ke soal kosong','Next unanswered'),!done,'btn sm primary')}</div>`;}
 return `<section class="container content">${chead(l('Evaluasi','Assessment'),l('Uji pemahaman','Check your understanding'),summary?l('Lihat hasil per bab dan buka kembali pembahasan setiap soal.','See your results by chapter and revisit the explanation for any question.'):l('Jawab soal satu per satu. Setiap pilihan mendapat pembahasan dan tersimpan di browser ini.','Answer one question at a time. Each response includes an explanation and is saved in this browser.'))}${langnote()}<div class="quizlayout">${side}<article class="quizbox">${panel}</article></div></section>`;
}
function quizAct(tp,act,v){
 const S=tq(tp),n=DATA(tp).questions.length;
 if(act==='answer'&&S.scores[S.i]===null){S.scores[S.i]=Number(v);save('answers_'+tp.id,S.scores);}
 else if(act==='go')S.i=Number(v);
 else if(act==='prev')S.i=Math.max(0,S.i-1);
 else if(act==='next'){const k=S.scores.findIndex(x=>x===null);S.i=S.i===n-1&&k>=0?k:Math.min(n,S.i+1);}
 else if(act==='summary')S.i=n;
 else if(act==='reset'){S.scores=S.scores.map(()=>null);save('answers_'+tp.id,S.scores);S.i=0;}
 else return;
 $('#main').innerHTML=tQuiz(tp);$('.quizbox button:not(:disabled)')?.focus({preventScroll:true});
}
function tPage(ctx){
 const {tp,page,sub}=ctx;
 if(page==='learn')return tLearn(tp,sub);
 if(page==='studio')return tStudio(tp,sub);
 if(page==='quiz')return tQuiz(tp);
 return hubPage(tp);
}
function activeLab(){const c=ctxOf();if(!c.tp||c.tp.id==='ug'||c.page!=='studio'||!c.sub)return null;return c.tp.data.labs.find(x=>x.key===c.sub)||null;}
function drawT(){const lab=activeLab(),m=document.getElementById('tlab');if(lab&&m)m.innerHTML=lab.view();}
function redrawLab(lab,fsel){
 const m=document.getElementById('tlab');if(!m)return;
 const a=document.activeElement,li=a&&a.dataset&&a.dataset.li,lc=a&&a.dataset&&a.dataset.lc,pos=li&&a.selectionStart!==undefined?a.selectionStart:null;
 m.innerHTML=lab.view();
 const target=li?m.querySelector(`[data-li="${li}"]`):lc?m.querySelector(`[data-lc="${lc}"]`):fsel?m.querySelector(fsel):null;
 if(target){target.focus({preventScroll:true});if(pos!==null&&target.setSelectionRange){try{target.setSelectionRange(pos,pos);}catch{}}}
}
function stopLabs(){[...CFL.labs,...APL.labs].forEach(L=>{if(L.stop)L.stop();});}
document.addEventListener('click',e=>{
 const dn=e.target.closest('[data-tdone]');
 if(dn){const [id,key]=dn.dataset.tdone.split(':'),k='done_'+id,all=read(k,[]);save(k,all.includes(key)?all.filter(x=>x!==key):[...all,key]);route();document.querySelector('[data-tdone]')?.focus({preventScroll:true});return;}
 const qa=e.target.closest('[data-tq]');
 if(qa){const c=ctxOf();if(c.tp&&c.tp.id!=='ug'&&c.page==='quiz')quizAct(c.tp,qa.dataset.tq,qa.dataset.v);return;}
 const la=e.target.closest('[data-la]');
 if(la){const lab=activeLab();if(!lab)return;lab.act(la.dataset.la,la.dataset.arg,la);redrawLab(lab,`[data-la="${la.dataset.la}"][data-arg="${la.dataset.arg}"]`);}
});
document.addEventListener('input',e=>{const el=e.target.closest('[data-li]');if(!el)return;const lab=activeLab();if(!lab)return;lab.input(el.dataset.li,el.value);redrawLab(lab);});
document.addEventListener('change',e=>{const el=e.target.closest('[data-lc]');if(!el)return;const lab=activeLab();if(!lab)return;lab.input(el.dataset.lc,el.value);redrawLab(lab);});

function topicSearch(){
 const out=[];
 out.push({path:'ug',title:t(TOPICS[0].name),section:l('Tugas 1','Task 1'),terms:t(TOPICS[0].sum)});
 TOPICS.filter(x=>x.id!=='ug').forEach(tp=>{const D=DATA(tp),nm=t(tp.name);
  out.push({path:tp.id,title:nm,section:l('Tugas ','Task ')+tp.n,terms:t(tp.sum)});
  D.chapters.forEach(c=>out.push({path:tp.id+'/learn/'+c.key,title:t(c.title),section:nm+' · '+t(routes.learn),terms:[t(c.name),...c.parts.flatMap(([h,p,f])=>[t(h),t(p),f])].join(' ')}));
  D.labs.forEach(L=>out.push({path:tp.id+'/studio/'+L.key,title:t(L.name),section:nm+' · '+t(routes.studio),terms:t(L.name)+' '+t(L.desc)}));
  D.questions.forEach(q=>out.push({path:tp.id+'/quiz',title:t(q.prompt),section:nm+' · '+t(routes.quiz),terms:t(q.explain)}));});
 return out;
}
glossary.push(
 ["CFG",I("Grammar bebas-konteks"),I("Grammar yang setiap aturannya berbentuk A → α dengan sisi kiri tepat satu nonterminal.")],
 ["CFL",I("Bahasa bebas-konteks"),I("Bahasa yang dapat dihasilkan oleh sebuah CFG atau dikenali oleh sebuah PDA nondeterministik (Tipe 2).")],
 ["PDA",I("Pushdown automaton"),I("Finite automaton yang ditambah satu stack. Versi nondeterministiknya mengenali tepat kelas CFL.")],
 ["CNF",I("Bentuk normal Chomsky"),I("Bentuk CFG yang semua aturannya A → BC atau A → a. Dasar algoritma CYK.")],
 ["⊢",I("Langkah konfigurasi"),I("Notasi satu langkah perpindahan konfigurasi mesin, misalnya pada PDA: (q, aw, Xβ) ⊢ (p, w, γβ).")],
 ["Regex",I("Ekspresi reguler"),I("Notasi pola untuk bahasa regular. Setara dengan finite automaton.")],
 ["FSM",I("Finite state machine"),I("Model dengan sejumlah state berhingga yang berpindah state menurut masukan, dipakai untuk perangkat dan protokol.")]
);
