'use strict';
let scores=read("answers",[]);
if(!Array.isArray(scores))scores=[];
scores=questions.map((q,i)=>Number.isInteger(scores[i])&&scores[i]>=0&&scores[i]<q.options.length?scores[i]:null);
let quizIndex=Math.max(0,scores.findIndex(x=>x===null));
let miniState=null;
const titleFor=(page,sub)=>page==="learn"&&sub?t(chapters.find(c=>c.key===sub)?.title||routes.learn):page==="studio"&&sub?t(labs.find(x=>x[0]===sub)?.[2]||routes.studio):page==="home"?"Unrestricted Grammar":t(routes[page]||routes.home);
function quiz(){
 const qi=quizIndex,total=questions.length,answered=scores.filter(x=>x!==null).length,totalRight=questions.filter((x,i)=>x.answer===scores[i]).length;
 const q=questions[Math.min(qi,total-1)];
 const summary=qi===total;
 const text=summary?l("Lihat hasil per bab dan buka kembali pembahasan setiap soal.","See your results by chapter and revisit the explanation for any question."):l("Kerjakan empat soal per bab. Setiap pilihan mendapat pembahasan dan tersimpan di browser ini.","Answer four questions per chapter. Each response includes an explanation and is saved in this browser.");
 const scorePanel='<div class="quizside"><div class="label">'+l("Kemajuan Anda","Your progress")+'</div><strong>'+answered+' / '+total+'</strong><p>'+l("soal dijawab","questions answered")+'</p><progress value="'+answered+'" max="'+total+'"></progress><div class="dots">'+questions.map((_,i)=>'<button data-qgo="'+i+'" aria-label="'+l("Soal ","Question ")+(i+1)+'" '+(i===qi?'aria-current="step"':'')+' class="'+(scores[i]===null?'':scores[i]===questions[i].answer?'rightdot':'wrongdot')+'">'+(i+1)+'</button>').join('')+'</div>'+(answered===total?tinyButton("summary",l("Lihat rekap","View summary")):'')+'</div>';
 let panel;
 if(summary){
 panel='<h2>'+l("Hasil evaluasi","Assessment results")+'</h2><strong class="bigscore">'+totalRight+' / '+total+'</strong><div class="breakdown">'+chapters.map((c,i)=>'<div><span>'+esc(t(c.name))+'</span><b>'+questions.filter((x,j)=>x.chapter===i&&x.answer===scores[j]).length+' / 4</b></div>').join('')+'</div>'+tinyButton("reset-quiz",l("Kerjakan ulang","Retake assessment"),false,"btn primary");
 }else{
 const done=scores[qi]!==null;
 panel=label(l("Soal ","Question ")+two(qi)+" / "+total+" · "+t(chapters[q.chapter].name))+'<h2>'+esc(t(q.prompt))+'</h2><div class="answers">'+q.options.map((o,i)=>'<button class="opt '+(done&&i===q.answer?'isright':done&&i===scores[qi]?'iswrong':'')+'" data-a="'+i+'" '+(done?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span>'+esc(t(o))+(done&&i===q.answer?ico("check",17):'')+'</button>').join('')+'</div>';
 if(done)panel+='<div class="notice '+(scores[qi]===q.answer?'good':'bad')+'" role="status"><strong>'+(scores[qi]===q.answer?l("Benar.","Correct."):l("Jawaban yang tepat adalah ","The correct answer is ")+String.fromCharCode(65+q.answer)+'.')+'</strong> '+esc(t(q.explain))+'</div>';
 panel+='<div class="actionsline">'+tinyButton("qprev",l("Sebelumnya","Previous"),qi===0)+tinyButton("qnext",qi<total-1?l("Berikutnya","Next"):answered===total?l("Lihat hasil","See results"):l("Ke soal kosong","Next unanswered"),!done,"btn primary")+'</div>';
 }
 return '<section class="container content">'+chead(l("Evaluasi","Assessment"),l("Uji pemahaman","Check your understanding"),text)+'<div class="quizlayout">'+scorePanel+'<article class="quizbox">'+panel+'</article></div></section>';
}
function mini(){
 const el=$('#mini');if(!el)return;
 const word=miniState===null?"aDaD":miniState===0?"aaD":"aDa";
 el.innerHTML='<div class="step-meta">'+l("Aturan","Rule")+' · aD → a</div>'+tileRow(word,miniState===null?-1:miniState,miniState===null?0:1)+'<div aria-live="polite">'+(miniState===null?'<button data-mini="0">'+l("Posisi 1","Position 1")+'</button><button data-mini="2">'+l("Posisi 3","Position 3")+'</button>':'<span><code>aDaD ⇒ '+esc(word)+'</code></span> <button data-mini="reset">'+l("Ulangi","Reset")+'</button>')+'</div>';
}
function youtubeID(value){
 const s=String(value||"").trim();if(/^[\w-]{11}$/.test(s))return s;
 try{const u=new URL(s),host=u.hostname.toLowerCase(),parts=u.pathname.split("/").filter(Boolean);
 const id=host==="youtu.be"?parts[0]:["youtube.com","www.youtube.com","m.youtube.com","www.youtube-nocookie.com"].includes(host)?u.searchParams.get("v")||(["shorts","embed","live"].includes(parts[0])?parts[1]:null):null;return /^[\w-]{11}$/.test(id||"")?id:null;
 }catch{return null;}
}
function playFilm(at=0,start=true){
 const box=$('#screen');if(!box)return;
 const already=$('video',box);
 if(already){if(Number.isFinite(at))already.currentTime=at;if(start)already.play().catch(()=>{});return;}
 if(FILM.provider==="youtube"){
  const id=youtubeID(FILM.youtube);if(!id){box.innerHTML='<p class="mediaerror">'+l("Tautan YouTube belum valid. Periksa config.js.","Invalid YouTube link. Check config.js.")+'</p>';return;}
  const frame=document.createElement("iframe");frame.title=t(FILM.title);frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.allowFullscreen=true;frame.referrerPolicy="strict-origin-when-cross-origin";frame.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&start="+Math.floor(at);box.replaceChildren(frame);return;
 }
 const v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.setAttribute("aria-label",t(FILM.title));v.src=FILM.src;
 if(isOriginal()&&window.VTTCue){for(const [k,name] of [["id","Bahasa Indonesia"],["en","English"]]){const track=v.addTextTrack("captions",name,k);track.mode="hidden";captions.forEach(([a,b,cap])=>track.addCue(new VTTCue(a,b,cap[k])));track.mode=k===lang?"showing":"disabled";}}
 v.addEventListener("loadedmetadata",()=>{if(at>0)v.currentTime=at;},{once:true});
 v.addEventListener("error",()=>{box.innerHTML='<p class="mediaerror">'+l("Video gagal dibuka. ","Playback failed. ")+'<a href="'+esc(FILM.src)+'">'+l("Buka file MP4","Open the MP4 file")+'</a></p>';},{once:true});
 box.replaceChildren(v);if(start)v.play().catch(()=>{});
}
function showScenes(){const a=$('#scenearea');if(!a)return;if(a.hidden){scenePanel();a.hidden=false;a.scrollIntoView({block:"start"});a.querySelector("summary")?.focus({preventScroll:true});}else{a.hidden=true;$('.filmcard [data-scenes]')?.focus();}}
function searchData(){
 const out=[];
 const put=(path,title,section,terms)=>out.push({path,title,section,terms});
 put("ug/film",t(FILM.title),l("Film","Film"),"video animation animasi youtube mp4 bengkel bahasa film "+scenes.map(x=>t(x.name)).join(" "));
 chapters.forEach(c=>put("learn/"+c.key,t(c.title),t(routes.learn),[c.name.id,c.name.en,...c.parts.flatMap(([h,p,f])=>[h.id,h.en,p.id,p.en,f])].join(" ")));
 labs.forEach(([k,_,n,d])=>put("studio/"+k,t(n),t(routes.studio),n.id+" "+n.en+" "+d.id+" "+d.en+" "+({find:"BFS membership keanggotaan",turing:"TM tape pita mesin",inspect:"type klasifikasi produksi analyzer",derive:"derivasi rewrite trace",match:"FA NPDA NLBA TM",predict:"prediksi langkah"}[k])));
 glossary.forEach(([s,n,v],i)=>put("guide/g"+i,t(n)+" · "+s,t(routes.guide),[s,n.id,n.en,v.id,v.en].join(" ")));
 questions.forEach((q,i)=>put("quiz/"+(i+1),t(q.prompt),t(routes.quiz),q.prompt.id+" "+q.prompt.en+" "+q.explain[lang]));
 put("guide/about",l("Tentang penulis","About the author"),l("Proyek","Project"),"Muh Khairaan Khaalish S D121251041 Universitas Hasanuddin");
 topicSearch().forEach(x=>out.push(x));
 return out;
}
let searchIndex=[];
function results(){
 const query=$('#searchinput').value.trim().toLowerCase();
 const words=query.split(/\s+/).filter(Boolean);
 const hits=searchIndex.map(row=>{const title=row.title.toLowerCase(),all=(title+" "+row.section+" "+row.terms).toLowerCase();return {row,score:words.every(v=>all.includes(v))?words.reduce((n,v)=>n+(title.includes(v)?10:1),0):-1};}).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score);
 $('#searchstatus').textContent=query?hits.length+' '+l("hasil ditemukan",hits.length===1?"result found":"results found"):l("Mulai dari film, materi, atau studio.","Start with the film, a lesson, or a studio activity.");
 $('#resultlist').innerHTML=hits.slice(0,query?32:7).map(({row})=>'<a href="#/'+row.path+'" data-result><span>'+esc(row.title)+'</span><small>'+esc(row.section)+'</small></a>').join('');
}
function openSearch(){
 const d=$('#search-dialog');searchIndex=searchData();d.innerHTML='<div class="sectionhead"><h2 id="search-title">'+l("Cari di website","Search this site")+'</h2><button class="icon" data-close aria-label="'+l("Tutup","Close")+'">'+ico("close")+'</button></div><label class="searchfield">'+ico("search")+'<input id="searchinput" aria-label="'+l("Kata pencarian","Search terms")+'" type="search" placeholder="'+l("Coba ‘penyusut’, ‘pita’, atau ‘BFS’","Try ‘shrinking’, ‘tape’, or ‘BFS’")+'"></label><p class="helper" id="searchstatus" role="status"></p><div id="resultlist"></div>';d.showModal();$('#searchinput').focus();results();
}
function route(focus=false){
 const seg=current();
 if(seg[0]==="home"&&seg[1]==="film"){location.replace("#/ug/film");return;}
 if(legacy[seg[0]]){location.replace("#/"+legacy[seg[0]]);return;}
 stopTM();stopLabs();
 const ctx=ctxOf(seg),{tp,page,sub}=ctx;
 shell();document.title=pageTitle(ctx)+" · Muh Khairaan";
 if(tp&&tp.id==="ug"&&page==="quiz"&&/^\d+$/.test(sub))quizIndex=Math.min(questions.length-1,Math.max(0,Number(sub)-1));
 const root=$('#main');
 if(!tp&&page==="home")root.innerHTML=portal();
 else if(tp&&tp.id!=="ug"){root.innerHTML=tPage(ctx);if(page==="studio"&&sub)drawT();}
 else if(tp&&page==="hub")root.innerHTML=home();
 else if(page==="learn")root.innerHTML=learn(sub);
 else if(page==="studio"){root.innerHTML=studio(sub);drawLab();}
 else if(page==="quiz")root.innerHTML=quiz();
 else if(page==="guide"){
  root.innerHTML=guide(sub==="about");
  $$(".gloss article").forEach((el,i)=>{el.id="g"+i;el.tabIndex=-1;});
 }else root.innerHTML='<section class="container content">'+chead("404",l("Halaman tidak ditemukan","Page not found"),l("Kembali ke beranda untuk melanjutkan.","Return home to continue."))+link("home",t(routes.home),"btn primary")+'</section>';
 mini();
 if(focus){root.focus({preventScroll:true});window.scrollTo(0,0);}
 if(tp&&tp.id==="ug"&&page==="hub"&&sub==="film"&&focus)$('[data-play]')?.focus({preventScroll:true});
 if(!tp&&page==="home"&&sub==="tugas")document.getElementById("tugas")?.scrollIntoView();
 if(page==="guide"&&/^g\d+$/.test(sub)){const el=document.getElementById(sub);el?.scrollIntoView();el?.focus({preventScroll:true});}
}
function quizRedraw(){if(current()[1])history.replaceState(null,"","#/quiz");$('#main').innerHTML=quiz();}
document.addEventListener("click",e=>{
 const b=e.target.closest("button, a");if(!b)return;
 if(b.hasAttribute("data-search"))openSearch();
 else if(b.hasAttribute("data-close"))$('#search-dialog').close();
 else if(b.hasAttribute("data-result")){$('#search-dialog').close();if(b.hash===location.hash)route(true);}
 else if(b.hasAttribute("data-menu")){const nav=$('#mainnav'),s=nav.classList.toggle("open");b.setAttribute("aria-expanded",s);}
 else if(b.closest('#mainnav')){$('#mainnav').classList.remove('open');$('[data-menu]').setAttribute('aria-expanded','false');}
 else if(b.hasAttribute("data-theme-switch")){const v=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=v;try{localStorage.setItem("pita.theme",v);}catch{}shell();$('[data-theme-switch]').focus({preventScroll:true});}
 else if(b.hasAttribute("data-scenes"))showScenes();
 else if(b.hasAttribute("data-play")){playFilm(Number(b.dataset.play));if(b.closest("#scenearea")){$('#screen').scrollIntoView({block:"center"});$('#screen video')?.focus({preventScroll:true});}}
 else if(b.hasAttribute("data-mini")){miniState=b.dataset.mini==="reset"?null:Number(b.dataset.mini);mini();$('#mini button')?.focus({preventScroll:true});}
 else if(b.hasAttribute("data-done")){const k=b.dataset.done,all=understood();save("done",all.includes(k)?all.filter(x=>x!==k):[...all,k]);route();$('[data-done]').focus({preventScroll:true});}
 else if(current()[0]==="quiz"){
  if(b.hasAttribute("data-a")&&scores[quizIndex]===null){scores[quizIndex]=Number(b.dataset.a);save("answers",scores);}
  else if(b.hasAttribute("data-qgo"))quizIndex=Number(b.dataset.qgo);
  else if(b.dataset.act==="qprev")quizIndex=Math.max(0,quizIndex-1);
  else if(b.dataset.act==="qnext"){const n=scores.findIndex(x=>x===null);quizIndex=quizIndex===questions.length-1&&n>=0?n:Math.min(questions.length,quizIndex+1);}
  else if(b.dataset.act==="summary")quizIndex=questions.length;
  else if(b.dataset.act==="reset-quiz"){scores=questions.map(()=>null);save("answers",scores);quizIndex=0;}
  else return;quizRedraw();$('.quizbox button:not(:disabled)')?.focus({preventScroll:true});
 }
});
document.addEventListener("change",e=>{if(e.target.id!=="language")return;const v=$('#screen video'),on=!!v,time=v?.currentTime||0,play=on&&!v.paused,scenesOpen=$('#scenearea')&&!$('#scenearea').hidden;
 lang=e.target.value==="en"?"en":"id";save("lang",lang);route();if(on)playFilm(time,play);if(scenesOpen&&$('#scenearea')){scenePanel();$('#scenearea').hidden=false;}$('#language').focus({preventScroll:true});});
document.addEventListener("input",e=>{if(e.target.id==="searchinput")results();});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if($('#search-dialog').open)$('#search-dialog').close();else openSearch();}if(e.key==="Escape"&&$('#mainnav.open')){$('#mainnav').classList.remove("open");$('[data-menu]').setAttribute("aria-expanded","false");}});
$('#skip').addEventListener("click",e=>{e.preventDefault();$('#main').focus();});
$('#search-dialog').addEventListener("click",e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close();}});
window.addEventListener("hashchange",()=>route(true));
route();
