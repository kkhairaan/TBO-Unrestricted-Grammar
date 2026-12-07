'use strict';
// Praktik Tugas 2 (CFL). Setiap praktik: view() menggambar, act() menangani tombol, input() menangani isian.
const lb=(act,label,cls='btn sm',arg='',dis=false)=>`<button type="button" class="${cls}" data-la="${act}" data-arg="${esc(arg)}" ${dis?'disabled':''}>${esc(label)}</button>`;
const sel=(id,opts,val,aria)=>`<select data-lc="${id}" aria-label="${esc(aria)}">${opts.map(([v,n])=>`<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
const treeHTML=n=>`<li><span class="${n.k?'nt':'tm'}">${esc(n.s)}</span>${n.k?`<ul>${n.k.map(treeHTML).join('')}</ul>`:''}</li>`;
const ptree=n=>`<ul class="ptree">${treeHTML(n)}</ul>`;
const yieldOf=n=>n.k?n.k.map(yieldOf).join(''):n.s;
const bracket=n=>!n.k?n.s:n.k.length===3?'('+bracket(n.k[0])+n.k[1].s+bracket(n.k[2])+')':bracket(n.k[0]);

// ---------- 1. Klasifikator bahasa ----------
const CL_OPT=["Regular (Tipe 3)","CFL, bukan regular (Tipe 2)","CSL, bukan CFL (Tipe 1)"];
const CL_ITEMS=[
 ["(ab)*",0,"Pola berulang tetap tanpa menghitung. Finite automaton dengan satu putaran cukup."],
 ["aⁿbⁿ, n ≥ 0",1,"Jumlah a dan b harus sama: perlu stack, tetapi hanya dua bagian yang dijodohkan."],
 ["a*b*",0,"Sejumlah a lalu sejumlah b tanpa hubungan jumlah: regular."],
 ["wwᴿ, w ∈ {a,b}*",1,"Paruh kedua adalah kebalikan paruh pertama, cocok dengan urutan pop stack (LIFO)."],
 ["Tanda kurung seimbang",1,"Bahasa Dyck, contoh klasik CFL yang bukan regular."],
 ["aⁿbⁿcⁿ, n ≥ 1",2,"Tiga bagian harus sama banyak. Satu stack hanya bisa menjodohkan dua. Dibuktikan dengan pumping lemma CFL."],
 ["ww, w ∈ {a,b}*",2,"Paruh kedua harus identik, bukan terbalik. Itu urutan FIFO, bukan LIFO, sehingga bukan CFL."],
 ['String yang memuat substring "abb"',0,"Cukup state yang mengingat sebagian pola yang sudah terbaca: regular."]
];
CFL.labs.push({key:"classify",icon:"layers",name:I("Klasifikator bahasa"),desc:I("Tentukan tingkat setiap bahasa pada hierarki Chomsky, lalu periksa jawabanmu."),
 S:{a:Array(CL_ITEMS.length).fill(''),checked:false},
 view(){const S=this.S,score=S.a.filter((v,i)=>v!==''&&Number(v)===CL_ITEMS[i][1]).length;
  return `<p class="helper">Pilih tingkat terkecil pada hierarki yang masih mencakup bahasa tersebut. Setelah semua terisi, tekan Periksa.</p><div class="classlist">${CL_ITEMS.map(([n,ans,why],i)=>{const v=S.a[i],ok=S.checked&&v!==''&&Number(v)===ans;return `<div class="classrow ${S.checked?(ok?'ok':'no'):''}"><code>${esc(n)}</code>${sel('c'+i,[['','Pilih…'],...CL_OPT.map((o,j)=>[j,o])],v,n)}${S.checked?`<p>${ok?'Benar. ':'Belum tepat. '}${esc(why)}</p>`:''}</div>`}).join('')}</div>
  <div class="actionsline">${lb('check','Periksa jawaban','btn primary','',S.a.some(v=>v===''))}${lb('reset','Ulangi')}</div>${S.checked?`<div class="notice ${score===CL_ITEMS.length?'good':'bad'}" role="status"><strong>Skor ${score} / ${CL_ITEMS.length}.</strong> ${score===CL_ITEMS.length?'Semua tepat.':'Baca penjelasan pada baris yang belum tepat.'}</div>`:''}`},
 act(a){if(a==='check')this.S.checked=true;if(a==='reset')this.S={a:Array(CL_ITEMS.length).fill(''),checked:false};},
 input(id,v){const i=Number(id.slice(1));this.S.a[i]=v;this.S.checked=false;}});

// ---------- 2. Ambiguitas dan pohon penurunan ----------
const ambValid=tok=>tok.length%2===1&&tok.every((x,i)=>i%2===0?x==='a':x==='+'||x==='*');
function ambTrees(tok,i,j,cap){
 if(j-i===1)return [{s:'E',k:[{s:'a'}]}];
 const out=[];
 for(let k=i+1;k<j-1;k+=2){const L=ambTrees(tok,i,k,cap),R=ambTrees(tok,k+1,j,cap);
  for(const a of L)for(const b of R){out.push({s:'E',k:[a,{s:tok[k]},b]});if(out.length>=cap)return out;}}
 return out;}
function ambCount(tok,i,j,memo={}){
 if(j-i===1)return 1;const key=i+','+j;if(memo[key]!==undefined)return memo[key];
 let n=0;for(let k=i+1;k<j-1;k+=2)n+=ambCount(tok,i,k,memo)*ambCount(tok,k+1,j,memo);return memo[key]=n;}
function precTree(tok){let p=0;
 const F=()=>({s:'F',k:[{s:tok[p++]}]});
 const T=()=>{let n={s:'T',k:[F()]};while(tok[p]==='*'){p++;const f=F();n={s:'T',k:[n,{s:'*'},f]};}return n;};
 const E=()=>{let n={s:'E',k:[T()]};while(tok[p]==='+'){p++;const t2=T();n={s:'E',k:[n,{s:'+'},t2]};}return n;};
 return E();}
CFL.labs.push({key:"ambig",icon:"branch",name:I("Pohon & ambiguitas"),desc:I("Lihat pohon penurunan sebuah ekspresi dan bandingkan grammar ambigu dengan grammar berprioritas."),
 S:{g:'amb',s:'a+a*a'},
 view(){const S=this.S;return `<div class="fieldrow"><label class="field"><span>Grammar</span>${sel('g',[['amb','Ambigu: E → E+E | E*E | a'],['prec','Berprioritas: E → E+T | T ; T → T*F | F ; F → a']],S.g,'Grammar')}</label><label class="field"><span>String (huruf a, tanda + dan *)</span><input data-li="s" value="${esc(S.s)}" maxlength="13" spellcheck="false" autocomplete="off"></label></div><div class="ctas">${['a+a*a','a*a+a','a+a+a','a*a*a+a'].map(x=>lb('ex','Coba '+x,'btn sm quiet',x)).join('')}</div><div id="lres" aria-live="polite">${this.res()}</div>`},
 res(){const S=this.S,tok=[...S.s.replace(/\s/g,'')];
  if(!tok.length)return '<div class="notice">Ketik sebuah string.</div>';
  if(!ambValid(tok))return '<div class="notice bad" role="status">String tidak sah untuk grammar ini. Pola yang benar: a, lalu bergantian operator dan a, misalnya a+a*a.</div>';
  if(S.g==='prec'){const tr=precTree(tok);return `<div class="notice good"><strong>1 pohon penurunan.</strong> Grammar berprioritas selalu menghasilkan tepat satu pohon. Dibaca sebagai ${esc(bracket(tr))}.</div><div class="treerow"><figure>${ptree(tr)}<figcaption>${esc(bracket(tr))}</figcaption></figure></div><p class="helper">Karena * dibentuk oleh T yang lebih dalam, ia dikerjakan lebih dulu daripada +.</p>`;}
  if(tok.length>11)return '<div class="notice bad">Maksimum 6 huruf a agar jumlah pohon tetap terbaca.</div>';
  const n=ambCount(tok,0,tok.length),shown=ambTrees(tok,0,tok.length,4);
  return `<div class="notice ${n>1?'bad':'good'}" role="status"><strong>${n} pohon penurunan.</strong> ${n>1?'String ini ambigu: grammar memberi lebih dari satu struktur, jadi artinya bisa berbeda.':'Untuk string ini hanya ada satu struktur.'}</div><div class="treerow">${shown.map(t=>`<figure>${ptree(t)}<figcaption>${esc(bracket(t))}</figcaption></figure>`).join('')}</div>${n>shown.length?`<p class="helper">Menampilkan ${shown.length} dari ${n} pohon.</p>`:''}`},
 act(a,arg){if(a==='ex')this.S.s=arg;},input(id,v){this.S[id]=v;}});

// ---------- 3. Meja derivasi CFG ----------
const CF_PRE={
 anbn:{name:'aⁿbⁿ  ·  S → aSb | ε',start:'S',rules:{S:['aSb','']}},
 dyck:{name:'Kurung seimbang  ·  S → (S)S | ε',start:'S',rules:{S:['(S)S','']}},
 pal:{name:'Palindrom  ·  S → aSa | bSb | a | b | ε',start:'S',rules:{S:['aSa','bSb','a','b','']}},
 expr:{name:'Ekspresi  ·  E → E+T | T ; T → T*F | F ; F → a | (E)',start:'E',rules:{E:['E+T','T'],T:['T*F','F'],F:['a','(E)']}}
};
const cfNT=f=>f.search(/[A-Z]/);
CFL.labs.push({key:"derive",icon:"rewrite",name:I("Meja derivasi CFG"),desc:I("Turunkan sebuah string langkah demi langkah dengan menulis ulang nonterminal paling kiri."),
 S:{p:'anbn',f:'S',h:[]},
 view(){const S=this.S,G=CF_PRE[S.p],i=cfNT(S.f),done=i<0;
  const opts=done?[]:G.rules[S.f[i]].map(r=>({r,len:S.f.length-1+r.length}));
  return `<div class="fieldrow"><label class="field"><span>Grammar</span>${sel('p',Object.entries(CF_PRE).map(([k,v])=>[k,v.name]),S.p,'Grammar')}</label></div>
  <div class="stagebox"><div class="step-meta">Bentuk kalimat saat ini${done?' · hanya terminal':' · nonterminal paling kiri ditandai'}</div>${tileRow(S.f,i,1)}</div>
  ${done?`<div class="notice good" role="status"><strong>Selesai.</strong> String <code>${esc(S.f||'ε')}</code> berhasil diturunkan dalam ${S.h.length} langkah, jadi termasuk bahasa grammar ini.</div>`:`<div class="ctas">${opts.map(({r,len})=>lb('rule',S.f[i]+' → '+(r||'ε'),'btn sm primary',r,len>18)).join('')}</div><p class="helper">Aturan yang akan membuat bentuk lebih dari 18 simbol dinonaktifkan.</p>`}
  <div class="actionsline">${lb('undo','Batalkan langkah','btn sm','',!S.h.length)}${lb('reset','Mulai ulang')}</div>
  <ol class="derivlist"><li><code>${esc(G.start)}</code></li>${S.h.map(h=>`<li><code>${esc(h.f||'ε')}</code><small>${esc(h.rule)}</small></li>`).join('')}</ol>`},
 act(a,arg){const S=this.S,G=CF_PRE[S.p];
  if(a==='rule'){const i=cfNT(S.f);if(i<0)return;S.h.push({f:S.f.slice(0,i)+arg+S.f.slice(i+1),rule:S.f[i]+' → '+(arg||'ε')});S.f=S.h[S.h.length-1].f;}
  if(a==='undo'&&S.h.length){S.h.pop();S.f=S.h.length?S.h[S.h.length-1].f:G.start;}
  if(a==='reset'){S.h=[];S.f=G.start;}},
 input(id,v){if(id==='p'){this.S={p:v,f:CF_PRE[v].start,h:[]};}}});

// ---------- 4. Simulator PDA ----------
const PDAS={
 anbn:{name:'aⁿbⁿ (n ≥ 1)',acc:['q2'],ex:['aabb','aaabbb','aab','abb','ba'],tr:[['q0','a','Z','q0','AZ'],['q0','a','A','q0','AA'],['q0','b','A','q1',''],['q1','b','A','q1',''],['q1','','Z','q2','Z']]},
 dyck:{name:'Kurung seimbang',acc:['q1'],ex:['(()())','(()','())(','()()'],tr:[['q0','(','Z','q0','PZ'],['q0','(','P','q0','PP'],['q0',')','P','q0',''],['q0','','Z','q1','Z']]},
 wcw:{name:'w c wᴿ  (w ∈ {a,b}*)',acc:['q2'],ex:['abcba','abcab','c','aacaa'],tr:[['q0','a','Z','q0','AZ'],['q0','a','A','q0','AA'],['q0','a','B','q0','AB'],['q0','b','Z','q0','BZ'],['q0','b','A','q0','BA'],['q0','b','B','q0','BB'],['q0','c','Z','q1','Z'],['q0','c','A','q1','A'],['q0','c','B','q1','B'],['q1','a','A','q1',''],['q1','b','B','q1',''],['q1','','Z','q2','Z']]}
};
let PDA_TIMER=null;
const pdaFresh=(p,input)=>({p,input,q:'q0',pos:0,stack:'Z',last:-1,log:[],status:'ready'});
CFL.labs.push({key:"pda",icon:"stack",name:I("Simulator PDA"),desc:I("Jalankan pushdown automaton langkah demi langkah dan perhatikan isi stack."),
 S:Object.assign(pdaFresh('anbn','aabb'),{auto:false}),
 step(){const S=this.S,P=PDAS[S.p];if(S.status==='accept'||S.status==='reject')return false;
  const ch=S.input[S.pos]||'',top=S.stack[0]||'';
  let i=ch?P.tr.findIndex(r=>r[0]===S.q&&r[1]===ch&&r[2]===top):-1;
  if(i<0)i=P.tr.findIndex(r=>r[0]===S.q&&r[1]===''&&r[2]===top);
  if(i<0){S.status='reject';return false;}
  const r=P.tr[i];if(r[1]!=='')S.pos++;S.log.push(`(${S.q}, ${r[1]||'ε'}, ${r[2]}) → (${r[3]}, ${r[4]||'ε'})`);S.q=r[3];S.stack=r[4]+S.stack.slice(1);S.last=i;S.status='running';
  if(S.pos===S.input.length&&P.acc.includes(S.q))S.status='accept';return true;},
 stop(){clearInterval(PDA_TIMER);PDA_TIMER=null;this.S.auto=false;},
 view(){const S=this.S,P=PDAS[S.p],end=S.status==='accept'||S.status==='reject';
  return `<div class="fieldrow"><label class="field"><span>PDA</span>${sel('p',Object.entries(PDAS).map(([k,v])=>[k,v.name]),S.p,'PDA')}</label><label class="field"><span>Masukan</span><input data-li="input" value="${esc(S.input)}" maxlength="16" spellcheck="false" autocomplete="off"></label></div>
  <div class="ctas">${PDAS[S.p].ex.map(x=>lb('ex','Coba '+x,'btn sm quiet',x)).join('')}</div>
  <div class="pdaboard"><div><div class="step-meta">State · <b>${esc(S.q)}</b>${P.acc.includes(S.q)?' (penerima)':''}</div><div class="step-meta">Masukan</div>${tileRow(S.input,S.pos<S.input.length?S.pos:-1,1)}${S.pos>=S.input.length&&S.input?'<p class="helper">Seluruh masukan sudah terbaca.</p>':''}</div>
  <div><div class="step-meta">Stack (puncak di atas)</div><div class="stackcol">${[...S.stack].map((c,i)=>`<span class="cell ${i===0?'active':''}">${esc(c)}</span>`).join('')}</div></div></div>
  <div class="actionsline">${lb('step','Langkah berikutnya','btn sm primary','',end)}${lb('auto',S.auto?'Jeda':'Putar otomatis','btn sm','',end)}${lb('reset','Ulangi')}</div>
  <div id="lres" aria-live="polite">${this.res()}</div>
  <div class="tablewrap"><table><thead><tr><th>State</th><th>Masukan</th><th>Teratas</th><th>State baru</th><th>Push</th></tr></thead><tbody>${P.tr.map((r,i)=>`<tr class="${i===S.last?'hit':''}">${r.map(x=>`<td><code>${esc(x||'ε')}</code></td>`).join('')}</tr>`).join('')}</tbody></table></div>`},
 res(){const S=this.S;return `${S.status==='accept'?'<div class="notice good" role="status"><strong>Diterima.</strong> Masukan habis dan PDA berada di state penerima.</div>':S.status==='reject'?'<div class="notice bad" role="status"><strong>Ditolak.</strong> Tidak ada transisi yang berlaku, atau masukan tersisa di state penerima.</div>':''}${S.log.length?`<ol class="derivlist">${S.log.map(x=>`<li><code>${esc(x)}</code></li>`).join('')}</ol>`:''}`},
 act(a,arg){const S=this.S;
  if(a==='step')this.step();
  else if(a==='ex'){this.stop();this.S=Object.assign(pdaFresh(S.p,arg),{auto:false});}
  else if(a==='reset'){this.stop();this.S=Object.assign(pdaFresh(S.p,S.input),{auto:false});}
  else if(a==='auto'){if(S.auto){this.stop();}else{S.auto=true;PDA_TIMER=setInterval(()=>{const lab=this;if(!lab.step()){lab.stop();}redrawLab(lab);},650);}}},
 input(id,v){this.stop();if(id==='p')this.S=Object.assign(pdaFresh(v,PDAS[v].ex[0]),{auto:false});else this.S=Object.assign(pdaFresh(this.S.p,v),{auto:false});},
 live:true});

// ---------- 5. Tabel CYK ----------
const CNFS={
 anbn:{name:'aⁿbⁿ (n ≥ 1)  ·  S → AB | AC ; C → SB ; A → a ; B → b',bin:[['S','A','B'],['S','A','C'],['C','S','B']],term:[['A','a'],['B','b']],ex:['aabb','aaabbb','aab','ba']},
 abp:{name:'(ab)⁺  ·  S → AB | SS ; A → a ; B → b',bin:[['S','A','B'],['S','S','S']],term:[['A','a'],['B','b']],ex:['abab','ab','aba','abba']}
};
function cyk(w,G){const n=w.length,T=Array.from({length:n},()=>Array.from({length:n+1},()=>new Set()));
 for(let i=0;i<n;i++)G.term.forEach(([A,c])=>{if(w[i]===c)T[i][1].add(A);});
 for(let len=2;len<=n;len++)for(let i=0;i+len<=n;i++)for(let s=1;s<len;s++)G.bin.forEach(([A,B,C])=>{if(T[i][s].has(B)&&T[i+s][len-s].has(C))T[i][len].add(A);});
 return T;}
CFL.labs.push({key:"cyk",icon:"scan",name:I("Tabel CYK"),desc:I("Putuskan keanggotaan sebuah string dengan mengisi tabel CYK dari substring terpendek."),
 S:{g:'anbn',w:'aabb'},
 view(){const S=this.S;return `<div class="fieldrow"><label class="field"><span>Grammar (bentuk normal Chomsky)</span>${sel('g',Object.entries(CNFS).map(([k,v])=>[k,v.name]),S.g,'Grammar')}</label><label class="field"><span>String (huruf a dan b, maks. 10)</span><input data-li="w" value="${esc(S.w)}" maxlength="10" spellcheck="false" autocomplete="off"></label></div><div class="ctas">${CNFS[S.g].ex.map(x=>lb('ex','Coba '+x,'btn sm quiet',x)).join('')}</div><div id="lres" aria-live="polite">${this.res()}</div>`},
 res(){const S=this.S,G=CNFS[S.g],w=S.w.trim();
  if(!w)return '<div class="notice">Ketik sebuah string.</div>';
  if(!/^[ab]+$/.test(w))return '<div class="notice bad" role="status">Gunakan hanya huruf a dan b.</div>';
  const n=w.length,T=cyk(w,G),ok=T[0][n].has('S');
  const rows=[];for(let len=n;len>=1;len--){rows.push(`<tr><th>panjang ${len}</th>${Array.from({length:n},(_,i)=>i+len<=n?`<td class="${len===n&&ok?'goal':''}">${esc([...T[i][len]].join(', ')||'∅')}</td>`:'<td class="void"></td>').join('')}</tr>`);}
  return `<div class="notice ${ok?'good':'bad'}" role="status"><strong>${ok?'Diterima.':'Ditolak.'}</strong> ${ok?'Sel puncak memuat S, jadi':'Sel puncak tidak memuat S, jadi'} <code>${esc(w)}</code> ${ok?'termasuk':'tidak termasuk'} bahasa ini.</div><div class="tablewrap"><table class="cyk"><thead><tr><th></th>${[...w].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div><p class="helper">Sel pada baris panjang ℓ dan kolom i berisi nonterminal yang dapat menurunkan substring sepanjang ℓ yang dimulai di huruf ke-i. Baris atas harus memuat S.</p>`},
 act(a,arg){if(a==='ex')this.S.w=arg;},
 input(id,v){if(id==='g'){this.S.g=v;this.S.w=CNFS[v].ex[0];}else this.S[id]=v;}});
