'use strict';
// Praktik Tugas 3 (Pemanfaatan).

// ---------- 1. Pemindai token (lexer) ----------
const TOK=[['KW',/^(?:if|else|while|return)\b/,'if | else | while | return'],['ID',/^[A-Za-z_]\w*/,'[A-Za-z_][A-Za-z0-9_]*'],['NUM',/^\d+(?:\.\d+)?/,'[0-9]+(\\.[0-9]+)?'],['OP',/^(?:==|<=|>=|[+\-*/=<>])/,'== | <= | >= | + - * / = < >'],['LP',/^\(/,'('],['RP',/^\)/,')'],['SEP',/^[;,]/,'; ,']];
function lexAll(src){const out=[];let p=0;
 while(p<src.length){if(/\s/.test(src[p])){p++;continue;}
  const rest=src.slice(p);let hit=null;
  for(const [t,re] of TOK){const m=re.exec(rest);if(m){hit={t,v:m[0]};break;}}
  if(!hit)hit={t:'ERR',v:src[p]};
  out.push({t:hit.t,v:hit.v,pos:p});p+=hit.v.length;}
 return out;}
APL.labs.push({key:"lexer",icon:"scan",name:I("Pemindai token"),desc:I("Lihat bagaimana lexer memecah kode menjadi token memakai pola regular."),
 S:{s:'total = 3 + 42 * (rate - 1);'},
 view(){return `<label class="field"><span>Kode sumber (maks. 80 karakter)</span><input data-li="s" value="${esc(this.S.s)}" maxlength="80" spellcheck="false" autocomplete="off"></label><div class="ctas">${['x = 10 + y','if (a >= 3) return a;','while (n > 0) n = n - 1;','p = 3 $ 4'].map(x=>lb('ex','Coba '+x,'btn sm quiet',x)).join('')}</div><div id="lres" aria-live="polite">${this.res()}</div><details class="reflection"><summary>Pola setiap jenis token</summary><div class="tablewrap"><table><thead><tr><th>Jenis</th><th>Pola regex</th></tr></thead><tbody>${TOK.map(([t,,p])=>`<tr><td><code>${t}</code></td><td><code>${esc(p)}</code></td></tr>`).join('')}</tbody></table></div></details>`},
 res(){const tk=lexAll(this.S.s);if(!tk.length)return '<div class="notice">Ketik sebuah kode.</div>';const err=tk.filter(x=>x.t==='ERR').length;
  return `<div class="notice ${err?'bad':'good'}" role="status"><strong>${tk.length} token.</strong> ${err?`${err} karakter tidak dikenali oleh pola mana pun (jenis ERR). Pada kompiler sungguhan, ini menjadi galat leksikal.`:'Semua karakter dikenali oleh salah satu pola regular.'}</div><div class="tokstrip">${tk.map(x=>`<span class="tok t-${x.t}" title="posisi ${x.pos+1}"><b>${esc(x.t)}</b>${esc(x.v)}</span>`).join('')}</div>`},
 act(a,arg){if(a==='ex')this.S.s=arg;},input(id,v){this.S[id]=v;}});

// ---------- 2. Parser ekspresi ----------
function parseCalc(src){
 const tk=lexAll(src);
 for(const x of tk){if(!['NUM','OP','LP','RP'].includes(x.t)||(x.t==='OP'&&!'+-*/'.includes(x.v)))return {err:`Token "${x.v}" pada posisi ${x.pos+1} tidak didukung parser ekspresi ini.`};}
 if(!tk.length)return {err:'Ketik sebuah ekspresi.'};
 let p=0;
 const isOp=s=>tk[p]&&tk[p].t==='OP'&&s.includes(tk[p].v);
 function F(){const x=tk[p];
  if(!x)throw new Error('Operan diharapkan di akhir ekspresi.');
  if(x.t==='NUM'){p++;return {s:'F',k:[{s:x.v}],v:parseFloat(x.v)};}
  if(x.t==='LP'){p++;const e=E();if(!tk[p]||tk[p].t!=='RP')throw new Error(`Tanda kurung ( pada posisi ${x.pos+1} belum ditutup.`);p++;return {s:'F',k:[{s:'('},e,{s:')'}],v:e.v};}
  throw new Error(`Operan diharapkan pada posisi ${x.pos+1}, tetapi ditemukan "${x.v}".`);}
 function T(){let f=F(),n={s:'T',k:[f],v:f.v};while(isOp('*/')){const op=tk[p++].v,g=F();n={s:'T',k:[n,{s:op},g],v:op==='*'?n.v*g.v:n.v/g.v};}return n;}
 function E(){let t=T(),n={s:'E',k:[t],v:t.v};while(isOp('+-')){const op=tk[p++].v,g=T();n={s:'E',k:[n,{s:op},g],v:op==='+'?n.v+g.v:n.v-g.v};}return n;}
 try{const e=E();if(p<tk.length)throw new Error(`Token berlebih "${tk[p].v}" pada posisi ${tk[p].pos+1}.`);return {tree:e,value:e.v};}catch(err){return {err:err.message};}
}
APL.labs.push({key:"parser",icon:"branch",name:I("Parser ekspresi"),desc:I("Uraikan ekspresi aritmetika menjadi pohon sintaks dan hitung nilainya."),
 S:{s:'2 + 3 * (4 - 1)'},
 view(){return `<label class="field"><span>Ekspresi (angka, + − * /, dan kurung)</span><input data-li="s" value="${esc(this.S.s)}" maxlength="40" spellcheck="false" autocomplete="off"></label><div class="ctas">${['2 + 3 * (4 - 1)','(1 + 2) * 3','(1 + 2','3 + * 4','8 / 2 / 2'].map(x=>lb('ex','Coba '+x,'btn sm quiet',x)).join('')}</div><div id="lres" aria-live="polite">${this.res()}</div><div class="equation">E → E + T | E − T | T ;  T → T * F | T / F | F ;  F → angka | ( E )</div>`},
 res(){const r=parseCalc(this.S.s);if(r.err)return `<div class="notice bad" role="status"><strong>Galat sintaks.</strong> ${esc(r.err)}</div>`;
  const v=Number.isFinite(r.value)?String(Math.round(r.value*1e6)/1e6):'tak hingga (pembagian dengan nol)';
  return `<div class="notice good" role="status"><strong>Sintaks sah.</strong> Nilai ekspresi: <code>${esc(v)}</code></div><div class="treerow"><figure>${ptree(r.tree)}<figcaption>Pohon sintaks (E, T, F)</figcaption></figure></div>`},
 act(a,arg){if(a==='ex')this.S.s=arg;},input(id,v){this.S[id]=v;}});

// ---------- 3. Penguji regex ----------
const RGX={
 nim:{name:'NIM Unhas',src:'^D\\d{9}$',re:/^D\d{9}$/,note:'Huruf D diikuti tepat sembilan angka.',ex:['D121251041','d121251041','D12125104','D1212510412']},
 hp:{name:'Nomor HP Indonesia',src:'^(\\+62|0)8\\d{8,11}$',re:/^(\+62|0)8\d{8,11}$/,note:'Diawali +62 atau 0, lalu angka 8, lalu 8 sampai 11 angka.',ex:['081234567890','+6281234567890','0712345678','08123']},
 kode:{name:'Kode produk',src:'^[A-Z]{2}-\\d{4}$',re:/^[A-Z]{2}-\d{4}$/,note:'Dua huruf kapital, tanda minus, empat angka.',ex:['AB-1234','ab-1234','AB-12345','A-1234']},
 mail:{name:'Email sederhana',src:'^[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+$',re:/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/,note:'Nama, tanda @, domain dengan satu titik atau lebih.',ex:['khairaan@unhas.ac.id','khairaan@unhas','@unhas.ac.id','a.b@c.co']},
 kurung:{name:'Upaya regex untuk kurung seimbang',src:'^(\\(\\))*$',re:/^(\(\))*$/,note:'Pola ini hanya menerima () berulang. Kurung bersarang seperti (()) tetap ditolak walau seimbang: bukti bahwa regex tidak cukup.',ex:['()()','(())','()(()','']}
};
APL.labs.push({key:"regex",icon:"scan",name:I("Penguji regex"),desc:I("Uji pola regex untuk validasi format dan temukan batas kemampuannya."),
 S:{p:'nim',s:'D121251041'},
 view(){const R=RGX[this.S.p];return `<div class="fieldrow"><label class="field"><span>Pola</span>${sel('p',Object.entries(RGX).map(([k,v])=>[k,v.name]),this.S.p,'Pola')}</label><label class="field"><span>Masukan uji</span><input data-li="s" value="${esc(this.S.s)}" maxlength="40" spellcheck="false" autocomplete="off"></label></div><div class="equation">${esc(R.src)}</div><p class="helper">${esc(R.note)}</p><div id="lres" aria-live="polite">${this.res()}</div><div class="step-meta">Contoh uji (klik untuk mencoba)</div><div class="ctas">${R.ex.map(x=>lb('ex',(x||'(kosong)')+(R.re.test(x)?'  ✓':'  ✗'),'btn sm quiet',x)).join('')}</div>`},
 res(){const R=RGX[this.S.p],ok=R.re.test(this.S.s);return `<div class="notice ${ok?'good':'bad'}" role="status"><strong>${ok?'Diterima.':'Ditolak.'}</strong> <code>${esc(this.S.s||'(kosong)')}</code> ${ok?'cocok':'tidak cocok'} dengan pola.</div>`},
 act(a,arg){if(a==='ex')this.S.s=arg;},
 input(id,v){if(id==='p'){this.S={p:v,s:RGX[v].ex[0]};}else this.S[id]=v;}});

// ---------- 4. Simulator mesin status ----------
const FSMS={
 vend:{name:'Mesin minuman',start:'S0',acc:['S2'],states:{S0:'Rp0',S1:'Rp1000',S2:'Siap (Rp2000)'},inputs:{k1:'Koin 1000',k2:'Koin 2000',batal:'Batal',ambil:'Ambil minuman'},
  tr:{S0:{k1:'S1',k2:'S2',batal:'S0',ambil:'S0'},S1:{k1:'S2',k2:'S2',batal:'S0',ambil:'S1'},S2:{k1:'S2',k2:'S2',batal:'S0',ambil:'S0'}},
  msg:{S2:'Minuman siap dikeluarkan.'}},
 lock:{name:'Kunci kode 1-2-3',start:'L0',acc:['L3'],states:{L0:'Terkunci (0 benar)',L1:'1 benar',L2:'2 benar',L3:'TERBUKA'},inputs:{b1:'Tombol 1',b2:'Tombol 2',b3:'Tombol 3',reset:'Reset'},
  tr:{L0:{b1:'L1',b2:'L0',b3:'L0',reset:'L0'},L1:{b1:'L1',b2:'L2',b3:'L0',reset:'L0'},L2:{b1:'L1',b2:'L0',b3:'L3',reset:'L0'},L3:{b1:'L3',b2:'L3',b3:'L3',reset:'L0'}},
  msg:{L3:'Pintu terbuka.'}},
 light:{name:'Lampu lalu lintas',start:'R',acc:['G'],states:{R:'Merah',G:'Hijau',Y:'Kuning'},inputs:{timer:'Timer habis',darurat:'Darurat'},
  tr:{R:{timer:'G',darurat:'R'},G:{timer:'Y',darurat:'R'},Y:{timer:'R',darurat:'R'}},
  msg:{G:'Kendaraan boleh jalan.'}}
};
const fsmFresh=p=>({p,q:FSMS[p].start,path:[FSMS[p].start]});
APL.labs.push({key:"fsm",icon:"tape",name:I("Simulator mesin status"),desc:I("Gerakkan mesin minuman, kunci kode, atau lampu lalu lintas dengan memberi masukan."),
 S:fsmFresh('vend'),
 view(){const S=this.S,M=FSMS[S.p],here=M.tr[S.q];
  return `<div class="fieldrow"><label class="field"><span>Sistem</span>${sel('p',Object.entries(FSMS).map(([k,v])=>[k,v.name]),S.p,'Sistem')}</label></div>
  <div class="fsmstate ${M.acc.includes(S.q)?'acc':''}"><span class="step-meta">State saat ini</span><strong>${esc(M.states[S.q])}</strong>${M.msg[S.q]?`<small>${esc(M.msg[S.q])}</small>`:''}</div>
  <div class="ctas">${Object.entries(M.inputs).map(([k,n])=>lb('in',n,'btn sm primary',k)).join('')}${lb('reset','Mulai ulang')}</div>
  <p class="helper">Jejak: ${S.path.map(x=>`<code>${esc(M.states[x])}</code>`).join(' → ')}</p>
  <div class="tablewrap"><table><thead><tr><th>State</th>${Object.values(M.inputs).map(n=>`<th>${esc(n)}</th>`).join('')}</tr></thead><tbody>${Object.entries(M.tr).map(([s,row])=>`<tr class="${s===S.q?'hit':''}"><td><code>${esc(M.states[s])}</code>${M.acc.includes(s)?' ✓':''}</td>${Object.keys(M.inputs).map(k=>`<td>${esc(M.states[row[k]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="helper">Tanda ✓ menandai state penerima. Baris yang sedang aktif disorot.</p>`},
 act(a,arg){const S=this.S,M=FSMS[S.p];if(a==='in'){S.q=M.tr[S.q][arg];S.path.push(S.q);if(S.path.length>14)S.path.shift();}if(a==='reset')this.S=fsmFresh(S.p);},
 input(id,v){if(id==='p')this.S=fsmFresh(v);}});

// ---------- 5. Pasangkan masalah dengan alat ----------
const MT_OPT=["Regex / finite automaton","CFG / pushdown automaton","Mesin Turing (batas komputasi)"];
const MT_ITEMS=[
 ["Memvalidasi format nomor HP",0,"Format tetap tanpa struktur bersarang: bahasa regular."],
 ["Memeriksa tag HTML yang bersarang tertutup dengan benar",1,"Kedalaman bersarang tak terbatas membutuhkan stack."],
 ["Memecah kode program menjadi token",0,"Setiap jenis token adalah bahasa regular, tugas lexer."],
 ["Menguraikan kalimat menjadi struktur subjek-predikat-objek",1,"Struktur frasa bersarang dideskripsikan CFG."],
 ["Menentukan apakah sebarang program pasti berhenti",2,"Masalah berhenti tidak dapat diputuskan algoritma umum (teori mesin Turing)."],
 ["Mengatur urutan lampu lalu lintas",0,"Finite state machine dengan state berhingga."],
 ["Memeriksa tanda kurung bersarang pada ekspresi",1,"Bahasa Dyck: CFL yang bukan regular."]
];
APL.labs.push({key:"match",icon:"orbit",name:I("Pasangkan masalah & alat"),desc:I("Pilih alat dari teori yang paling tepat untuk setiap masalah."),
 S:{a:Array(MT_ITEMS.length).fill(''),checked:false},
 view(){const S=this.S,score=S.a.filter((v,i)=>v!==''&&Number(v)===MT_ITEMS[i][1]).length;
  return `<p class="helper">Pilih alat paling sederhana yang cukup untuk setiap masalah, lalu tekan Periksa.</p><div class="classlist">${MT_ITEMS.map(([n,ans,why],i)=>{const v=S.a[i],ok=S.checked&&v!==''&&Number(v)===ans;return `<div class="classrow ${S.checked?(ok?'ok':'no'):''}"><span>${esc(n)}</span>${sel('m'+i,[['','Pilih…'],...MT_OPT.map((o,j)=>[j,o])],v,n)}${S.checked?`<p>${ok?'Benar. ':'Belum tepat. '}${esc(why)}</p>`:''}</div>`}).join('')}</div><div class="actionsline">${lb('check','Periksa jawaban','btn primary','',S.a.some(v=>v===''))}${lb('reset','Ulangi')}</div>${S.checked?`<div class="notice ${score===MT_ITEMS.length?'good':'bad'}" role="status"><strong>Skor ${score} / ${MT_ITEMS.length}.</strong></div>`:''}`},
 act(a){if(a==='check')this.S.checked=true;if(a==='reset')this.S={a:Array(MT_ITEMS.length).fill(''),checked:false};},
 input(id,v){this.S.a[Number(id.slice(1))]=v;this.S.checked=false;}});
