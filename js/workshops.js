'use strict';
const work={
 preset:"film",raw:PRESETS.film.rules,target:"aabbcc",hist:[{word:"S"}],hint:false,
 depth:12,query:null,model:"pair",input:"aabb",tm:[machineStart("aabb")],timer:null,matches:["","","",""],graded:false
};
const tinyButton=(action,txt,disabled=false,cls="btn sm")=>'<button type="button" class="'+cls+'" data-act="'+action+'" '+(disabled?"disabled":"")+'>'+esc(txt)+'</button>';
const tileRow=(word,at=-1,n=0,head=-1)=>'<div class="tiles" aria-label="'+esc(shown(word))+'">'+[...(word||"ε")].map((c,i)=>'<span class="cell '+(/[A-Z]/.test(c)?'nt ':'')+(i>=at&&i<at+n?'mark ':'')+(i===head?'active':'')+'">'+esc(c)+'</span>').join('')+'</div>';
const presetSelect=()=>'<label class="field"><span>'+l("Grammar aktif","Active grammar")+'</span><select id="preset">'+Object.entries(PRESETS).map(([k,v])=>'<option value="'+k+'" '+(work.preset===k?'selected':'')+'>'+esc(t(v.name))+'</option>').join('')+'<option value="custom" '+(work.preset==="custom"?'selected':'')+'>'+l("Grammar sendiri","Custom grammar")+'</option></select></label>';
const errNames={
 arrow:bi("Gunakan satu tanda → atau -> per baris.","Use one → or -> per line."),
 lhs:bi("Sisi kiri harus memuat huruf kapital dan hanya memakai A–Z, a–z, atau 0–9.","The left side must contain an uppercase letter and use only A–Z, a–z or 0–9."),
 rhs:bi("Sisi kanan memakai A–Z, a–z, 0–9, atau ε tersendiri. Isi setiap alternatif.","Use A–Z, a–z, 0–9, or a standalone ε on the right. Fill every alternative."),
 size:bi("Maksimum 16 simbol per sisi.","Use at most 16 symbols per side."),
 count:bi("Maksimum 32 produksi setelah alternatif dipisahkan.","Use up to 32 productions after expanding alternatives."),
 empty:bi("Masukkan sekurangnya satu produksi.","Enter at least one production.")
};
function grErrors(g){return '<div class="notice bad" role="status">'+g.errors.map(([n,k])=>'<div>'+(n?l("Baris ","Line ")+n+' · ':'')+esc(t(errNames[k]))+'</div>').join('')+'</div>';}
const targetOkay=s=>/^(?:[a-z0-9]{0,16}|ε)$/.test(s);
const rawTarget=s=>s==="ε"?"":s;
const errTarget=()=>'<div class="notice bad">'+l("Target menerima a–z atau 0–9 (maks. 16 simbol). Masukkan ε atau kosongkan untuk string kosong.","Use a–z or 0–9 for the target (up to 16 symbols). Enter ε or leave it empty for the empty string.")+'</div>';
const types=["Unrestricted","Context-sensitive","Context-free","Regular"];
function studio(key){
 const item=labs.find(x=>x[0]===key);
 if(!item)return '<section class="container content">'+chead(l("Ruang eksperimen","Experiment room"),t(routes.studio),l("Mulai dari tiket film, ubah aturannya, lalu lihat pengaruh satu keputusan terhadap hasil akhirnya.","Start with the film ticket, change its rules and see how a single decision affects the outcome."))+'<div class="labgrid">'+labs.map(([k,icon,name,desc],i)=>'<a class="labtile" href="#/studio/'+k+'"><span class="labicon li'+i+'">'+ico(icon,26)+'</span><h2>'+esc(t(name))+'</h2><p>'+esc(t(desc))+'</p><span class="text-link">'+l("Buka praktik","Open activity")+'</span></a>').join('')+'</div></section>';
 return '<section class="container content"><div class="breadcrumb">'+link('studio',t(routes.studio),'text-link')+' / '+esc(t(item[2]))+'</div>'+chead(l("Studio praktik","Practice studio"),t(item[2]),t(item[3]))+'<div class="worklayout"><aside class="sidepanel">'+label(l("Eksperimen","Experiments"))+labs.map(([k,ic,n])=>'<a class="'+(key===k?'selected':'')+'" href="#/studio/'+k+'">'+ico(ic,16)+esc(t(n))+'</a>').join('')+'</aside><div id="labmount" class="labbox"></div></div></section>';
}
function upperControls(){return '<div class="fieldrow">'+presetSelect()+'</div>';}
function inspectResult(){
 const g=parseGrammar(work.raw);
 if(g.errors.length)return grErrors(g);
 const type=grammarType(g.rules);
 return '<div class="notice good"><strong>'+l("Bentuk grammar","Grammar form")+' · '+l("Tipe ","Type ")+type+' / '+types[type]+'</strong><div>'+l("Hasil menunjukkan bentuk paling ketat menurut konvensi di bawah. Bahasa yang dihasilkan bisa lebih sederhana.","This is the tightest syntactic form under the conventions below. The generated language may be simpler.")+'</div></div><div class="tablewrap"><table><thead><tr><th>'+l("Aturan","Rule")+'</th><th>|u| → |v|</th><th>'+l("Bentuk sisi kiri","Left-side form")+'</th><th>'+l("Perubahan panjang","Length change")+'</th></tr></thead><tbody>'+g.rules.map(r=>{const f=ruleShape(r,g.rules);return '<tr><td><code>'+esc(production(r))+'</code></td><td>'+r.u.length+' → '+r.v.length+'</td><td>'+(f.cf?l("Satu nonterminal","One nonterminal"):l("Beberapa simbol","Multiple symbols"))+'</td><td>'+(r.v.length===r.u.length?l("Tetap","Unchanged"):f.nc?l("Bertambah","Grows"):f.epsilonStart?l("Menyusut · pengecualian awal","Shrinks · start exception"):l("Menyusut","Shrinks"))+'</td></tr>';}).join('')+'</tbody></table></div><div class="ctas">'+link("studio/derive",l("Coba derivasi","Try rewriting"),"btn","rewrite")+link("studio/find",l("Cari target","Search for a target"),"btn","branch")+'</div>';
}
function inspect(){return upperControls()+'<label class="field"><span>'+l("Produksi","Productions")+'</span><textarea id="grammar" rows="7" maxlength="1500" spellcheck="false">'+esc(work.raw)+'</textarea></label><p class="helper">'+l("Awal S. Huruf besar adalah nonterminal, huruf kecil dan angka adalah terminal. Satu aturan per baris. Gunakan | untuk alternatif dan ε untuk menghapus.","Start at S. Uppercase letters are nonterminals. Lowercase letters and digits are terminals. Write one rule per line. Use | for alternatives and ε to erase.")+'</p><div id="analysis" aria-live="polite">'+inspectResult()+'</div><details class="reflection"><summary>'+l("Konvensi klasifikasi","Classification conventions")+'</summary><p>'+l("Regular memakai orientasi kiri atau kanan yang konsisten, dengan blok terminal (termasuk ε) dan paling banyak satu nonterminal di ujung yang sesuai. Context-free meminta tepat satu nonterminal di kiri. Tipe 1 diuji dalam bentuk non-contracting, dengan pengecualian S → ε jika S tidak pernah muncul di kanan. Semua aturan sah di studio memenuhi syarat Tipe 0.","Regular rules use one consistent left or right orientation, terminal blocks (including ε), and at most one nonterminal at the corresponding end. A context-free rule has one nonterminal on the left. Type 1 is tested in noncontracting form, allowing S → ε if S never appears on the right. Every valid studio rule meets the Type 0 convention.")+'</p></details>';}
function rulesList(g){return '<details class="reflection"><summary>'+l("Lihat semua produksi","View all productions")+'</summary><div class="equation">'+g.rules.map(r=>esc(production(r))).join('<br>')+'</div></details>';}
function targetInput(){return '<label class="field"><span>'+l("Target terminal","Target word")+'</span><input id="target" maxlength="16" spellcheck="false" value="'+esc(work.target)+'" placeholder="ε"></label>';}
function derive(){
 const g=parseGrammar(work.raw);
 const last=work.hist.at(-1),word=last.word,opts=g.errors.length?[]:[...rewrites(word,g.rules)],atGoal=targetOkay(work.target)&&word===rawTarget(work.target),terminal=!/[A-Z]/.test(word),bounded=word.length>=48||work.hist.length>=65;
 const control='<div class="fieldrow">'+presetSelect()+targetInput()+'</div>';
 if(g.errors.length)return control+grErrors(g)+link("studio/inspect",l("Perbaiki grammar","Edit the grammar"));
 let hint="";
 if(work.hint&&targetOkay(work.target)&&!atGoal){
  const route=findTrace(g.rules,rawTarget(work.target),14);
  const j=route.path.findIndex(x=>x.word===word),next=j>=0?route.path[j+1]:null;
  hint='<div class="notice">'+(next?l("Salah satu langkah menuju target","One step toward the target")+' · <code>'+esc(production(g.rules[next.i]))+'</code> @'+(next.p+1):l("Belum ada petunjuk dari posisi ini. Coba mundur satu langkah atau gunakan Pencari Jejak.","No hint from this position. Undo a step or use the Trace Finder."))+'</div>';
 }
 const message=atGoal?l("Target tercapai. Jejak di bawah adalah bukti derivasi Anda.","Target reached. Your trace below is a derivation witness."):terminal?l("Hasil ini sudah terminal. Bandingkan dengan target atau coba jalur lain.","This result is terminal. Compare it to the target or try another path."):!opts.length?l("Cabang buntu. Masih ada nonterminal, tetapi tidak ada aturan yang cocok.","Dead end. A nonterminal remains, but no rule matches."):bounded?l("Batas sesi tercapai. Mundur atau mulai ulang.","Session limit reached. Undo a step or restart."):l("Pilih satu aturan dan posisi yang cocok. Posisi mulai dari 1.","Choose a matching rule and position. Positions start at 1.");
 return control+'<div class="board"><div class="step-meta">'+l("Bentuk saat ini","Current form")+' · '+l("langkah ","step ")+(work.hist.length-1)+'</div>'+tileRow(word,last.p??-1,last.i!==undefined?g.rules[last.i].v.length:0)+'</div><p class="notice '+(atGoal?'good':'')+'" role="status">'+message+'</p>'+(!targetOkay(work.target)?errTarget():'')+
 (!bounded&&opts.length?'<div class="rulechoices">'+opts.map((o,i)=>'<button class="rulechoice" data-move="'+i+'"><code>'+esc(production(g.rules[o.i]))+'</code><span>'+l("posisi ","position ")+(o.p+1)+'</span></button>').join('')+'</div>':'')+
 '<div class="actionsline">'+tinyButton("undo",l("Mundur","Undo"),work.hist.length<2)+tinyButton("restart",l("Ulang dari S","Restart from S"))+tinyButton("hint",l("Petunjuk","Hint"),atGoal)+'</div>'+hint+rulesList(g)+
 '<details class="reflection" open><summary>'+l("Jejak derivasi","Derivation trace")+' ('+(work.hist.length-1)+')</summary>'+traceList(work.hist,g.rules)+'</details>';
}
function traceList(list,rules){return '<ol class="trace">'+list.map((x,i)=>'<li class="traceitem"><span class="num">'+pad(i)+'</span><code>'+esc(shown(x.word))+'</code><small>'+(x.i===undefined?l("Awal","Start"):esc(production(rules[x.i]))+' @'+(x.p+1))+'</small></li>').join('')+'</ol>';}
function finder(){
 const g=parseGrammar(work.raw);
 const result=work.query;
 return '<div class="fieldrow">'+presetSelect()+targetInput()+'</div><label class="field range"><span>'+l("Batas kedalaman","Depth limit")+' <output id="depthout">'+work.depth+'</output></span><input type="range" value="'+work.depth+'" min="1" max="20" id="depth"></label><p class="helper">'+l("Pencarian melebar (BFS) dimulai dari S. Satu sesi memeriksa maksimal 1.800 bentuk berbeda, panjang maksimal 32 simbol. Jalur yang terpotong menghasilkan status belum diketahui.","Breadth-first search (BFS) starts at S. A run explores at most 1,800 distinct forms of length up to 32. A cut-off path makes the result unknown unless a witness is found.")+'</p>'+tinyButton("find",l("Telusuri derivasi","Search derivations"),g.errors.length>0,"btn primary")+(g.errors.length?grErrors(g):'')+'<div id="findresult" aria-live="polite">'+(!result?'':result.invalid?errTarget():'<div class="notice '+(result.status==="found"?"good":"")+'"><strong>'+({found:l("Ditemukan · ada saksi derivasi","Found · a derivation witness exists"),absent:l("Ditolak · seluruh ruang terjangkau habis","Rejected · the reachable space is exhausted"),unknown:l("Belum diketahui · batas pencarian tercapai","Unknown · a search bound was reached")}[result.status])+'</strong><div>'+result.count+' '+l("bentuk diperiksa","forms examined")+'</div></div>'+ (result.path.length?traceList(result.path,g.rules):''))+'</div>'+rulesList(g);
}
function stopTM(){if(work.timer)clearInterval(work.timer);work.timer=null;}
function tmStatus(k){return ({q0:l("Pilih a berikutnya","Select the next a"),q1:l("Cari b","Find b"),qC:l("Cari c","Find c"),q2:l("Kembali ke tanda X","Return to the X marker"),q3:l("Periksa sisa Y","Check remaining Y markers"),q4:l("Periksa sisa Y dan Z","Check remaining Y and Z"),q5:l("Periksa sisa Z","Check remaining Z markers"),acc:l("Diterima","Accepted"),rej:l("Ditolak","Rejected")})[k];}
function turing(){
 const s=work.tm.at(-1),halt=["acc","rej"].includes(s.state),valid=(work.model==="pair"?/^[ab]*$/:/^[abc]*$/).test(work.input);
 const table=work.model==="pair"?twoBlock:threeBlock;
 return '<div class="fieldrow"><label class="field"><span>'+l("Bahasa mesin","Machine language")+'</span><select id="tm-model"><option value="pair" '+(work.model==="pair"?"selected":"")+'>aⁿbⁿ · n ≥ 1</option><option value="triple" '+(work.model==="triple"?"selected":"")+'>aⁿbⁿcⁿ · n ≥ 1</option></select></label><label class="field"><span>'+l("Input pita","Tape input")+'</span><input id="tm-input" maxlength="16" spellcheck="false" value="'+esc(work.input)+'" placeholder="ε"></label></div>'+
 '<div class="board"><div class="step-meta">'+l("Pita kerja","Working tape")+' · '+l("sel ","cell ")+(s.head+1)+'</div>'+tileRow(s.tape.join(""),s.head,1,s.head)+'<span class="state">'+esc(s.desc||l("Siap membaca","Ready to read"))+'</span></div><p class="notice '+(!valid||s.state==="rej"?'bad':s.state==="acc"?'good':'')+'" role="status">'+(!valid?l("Gunakan alfabet input mesin","Use the machine’s input alphabet")+' · '+(work.model==="pair"?"a, b":"a, b, c"):esc(s.state)+' · '+tmStatus(s.state)+' · '+s.steps+' '+l("langkah",s.steps===1?"step":"steps"))+'</p><div class="actionsline">'+tinyButton("tm-step",l("Satu langkah","Step"),!valid||halt||!!work.timer,"btn primary")+tinyButton("tm-run",work.timer?l("Jeda","Pause"):l("Jalankan","Run"),!valid||halt)+tinyButton("tm-back",l("Mundur","Back"),work.tm.length<2)+tinyButton("tm-reset",l("Mulai ulang","Reset"))+'</div><p class="helper">'+l("Sel berbingkai menunjukkan kepala. X, Y, dan Z adalah penanda kerja. □ adalah sel kosong. Transisi yang tidak tersedia membuat mesin ini menolak. Input kosong dapat diuji dengan mengosongkan kolom.","The outlined cell holds the head. X, Y and Z are working markers. □ is a blank. A missing transition rejects the input in this machine. Clear the input to test the empty string.")+'</p><details class="reflection"><summary>'+l("Tabel transisi","Transition table")+'</summary><div class="tablewrap"><table><thead><tr><th>q</th><th>'+l("Baca","Read")+'</th><th>q′</th><th>'+l("Tulis","Write")+'</th><th>'+l("Gerak","Move")+'</th></tr></thead><tbody>'+Object.entries(table).flatMap(([state,entries])=>Object.entries(entries).map(([r,[n,w,d]])=>'<tr class="'+(s.state===state&&s.tape[s.head]===r?'currentrow':'')+'"><td>'+state+'</td><td>'+r+'</td><td>'+n+'</td><td>'+w+'</td><td>'+(d<0?'L':d>0?'R':'·')+'</td></tr>')).join('')+'</tbody></table></div></details>';
}
function matching(){
 const modelKeys=["FA","NPDA","NLBA","TM"],families=["Regular","Context-free","Context-sensitive","Unrestricted"],memory=[bi("Kontrol berhingga","Finite control"),bi("Satu stack","One stack"),bi("Pita terbatas linear","Linearly bounded tape"),bi("Pita kerja tak terbatas","Unbounded work tape")];
 return '<h2>'+l("Empat mesin, empat memori","Four machines, four memories")+'</h2><p class="helper">'+l("Pilih mesin yang kelas bahasanya tepat sama dengan keluarga di setiap baris. Periksa jawaban untuk melihat alasan di balik setiap pasangan.","Choose the machine that recognizes exactly the language family on each row. Check your answers to see the reason for each match.")+'</p>'+families.map((f,i)=>'<div class="matchrow"><label for="match'+i+'"><span class="cardtag">'+l("Tipe ","Type ")+(3-i)+'</span><strong>'+f+'</strong></label><select id="match'+i+'" data-match="'+i+'"><option value="">'+l("Pilih mesin","Select a machine")+'</option>'+["NLBA","TM","FA","NPDA"].map(k=>'<option '+(work.matches[i]===k?"selected":"")+'>'+k+'</option>').join('')+'</select>'+(work.graded?'<small class="'+(work.matches[i]===modelKeys[i]?'correct':'incorrect')+'">'+(work.matches[i]===modelKeys[i]?'✓ ':'✕ ')+modelKeys[i]+' · '+esc(t(memory[i]))+'</small>':'')+'</div>').join('')+'<div class="actionsline">'+tinyButton("grade-match",l("Periksa pasangan","Check matches"),!work.matches.every(Boolean),"btn primary")+tinyButton("clear-match",l("Coba lagi","Try again"))+'</div>'+(work.graded?'<p class="notice" role="status">'+work.matches.filter((k,i)=>k===modelKeys[i]).length+' / 4 '+l("pasangan benar","correct matches")+'</p>':'');
}
const painters={derive,inspect,turing,find:finder,match:matching};
function drawLab(){const k=current()[1];if($('#labmount')&&painters[k])$('#labmount').innerHTML=painters[k]();}
function resetGrammar(){work.hist=[{word:"S"}];work.hint=false;work.query=null;}
function tmTick(){const s=machineStep(work.tm.at(-1),work.model==="pair"?twoBlock:threeBlock);work.tm.push(s);if(["acc","rej"].includes(s.state))stopTM();drawLab();}
function labClick(e){
 const b=e.target.closest("button");if(!b||!$('#labmount')?.contains(b))return;
 const k=b.dataset.act;
 if(b.hasAttribute("data-move")){
  const x=[...rewrites(work.hist.at(-1).word,parseGrammar(work.raw).rules)][Number(b.dataset.move)];if(x){work.hist.push(x);work.hint=false;}
 }else if(k==="undo"&&work.hist.length>1)work.hist.pop();
 else if(k==="restart")resetGrammar();
 else if(k==="hint")work.hint=!work.hint;
 else if(k==="find")work.query=targetOkay(work.target)?findTrace(parseGrammar(work.raw).rules,rawTarget(work.target),work.depth):{invalid:true};
 else if(k==="tm-step"){tmTick();return;}
 else if(k==="tm-run"){if(work.timer)stopTM();else work.timer=setInterval(tmTick,330);}
 else if(k==="tm-back"){stopTM();if(work.tm.length>1)work.tm.pop();}
 else if(k==="tm-reset"){stopTM();work.tm=[machineStart(work.input)];}
 else if(k==="grade-match")work.graded=true;
 else if(k==="clear-match"){work.graded=false;work.matches=["","","",""];}
 else return;
 drawLab();
}
document.addEventListener("input",e=>{
 const el=e.target;
 if(el.id==="grammar"){work.raw=el.value;work.preset="custom";$('#preset').value="custom";resetGrammar();$('#analysis').innerHTML=inspectResult();}
 if(el.id==="depth"){work.depth=Number(el.value);work.query=null;$('#depthout').textContent=work.depth;$('#findresult').innerHTML="";}
 if(el.id==="target"){work.target=el.value;work.hint=false;work.query=null;if($('#findresult'))$('#findresult').innerHTML="";else refreshInput("target");}
 if(el.id==="tm-input"){stopTM();work.input=el.value;work.tm=[machineStart(work.input)];refreshInput("tm-input");}
});
function refreshInput(id){const el=document.getElementById(id),start=el.selectionStart,end=el.selectionEnd;drawLab();const n=document.getElementById(id);n.focus({preventScroll:true});n.setSelectionRange(start,end);}
document.addEventListener("change",e=>{
 const el=e.target;
 if(el.id==="preset"){work.preset=el.value;if(PRESETS[el.value]){work.raw=PRESETS[el.value].rules;work.target=PRESETS[el.value].target;resetGrammar();}else{location.hash="/studio/inspect";}drawLab();}
 if(el.id==="tm-model"){stopTM();work.model=el.value;work.input=el.value==="pair"?"aabb":"aabbcc";work.tm=[machineStart(work.input)];drawLab();}
 if(el.hasAttribute("data-match")){work.matches[Number(el.dataset.match)]=el.value;work.graded=false;drawLab();document.getElementById(el.id)?.focus({preventScroll:true});}
});
document.addEventListener("click",labClick);
// Each case names one occurrence. The answer is derived by the rewrite engine.
labs.push(["predict","scan",bi("Detektif langkah","Step detective"),bi("Prediksi hasil dari satu aturan pada posisi tertentu.","Predict the result of a rule at a given position.")]);
const predictions=[
 {word:"aDaD",rule:"aD → a",pos:2,wrong:["aaD","aa","aDD"]},
 {word:"ABB",rule:"AB → ε",pos:0,wrong:["AB","BB","ε"]},
 {word:"aaBCBC",rule:"CB → BC",pos:3,wrong:["aaBCBC","aaCCBB","aabbcc"]},
 {word:"aaaSbb",rule:"S → aSb",pos:3,wrong:["aaaSbbb","aaaabb","aaSaab"]},
 {word:"ababC",rule:"bC → bc",pos:3,wrong:["ababcC","abC","abacb"]},
 {word:"SSS",rule:"SS → A",pos:1,wrong:["AS","AA","A"]}
];
let prediction={i:0,answers:[]};
function predict(){
 const {i,answers}=prediction;
 if(i===predictions.length)return '<div class="notice good"><strong>'+l("Tantangan selesai","Challenge complete")+'</strong><p>'+answers.filter(a=>a.ok).length+' / '+predictions.length+' '+l("prediksi benar","correct predictions")+'</p></div>'+tinyButton("new-predict",l("Ulangi tantangan","Replay challenge"));
 const p=predictions[i],rules=parseGrammar(p.rule).rules,c=[...rewrites(p.word,rules)].find(x=>x.p===p.pos),right=shown(c.word);
 const opts=p.wrong.slice();opts.splice((i*3+1)%4,0,right);
 const done=answers[i];
 return label(l("Prediksi ","Prediction ")+(i+1)+" / "+predictions.length)+'<h2>'+l("Apa bentuk berikutnya?","What is the next form?")+'</h2><p>'+l("Ganti bagian yang disorot dengan sisi kanan aturan.","Replace the highlighted span with the right side of the rule.")+'</p><div class="board"><div class="step-meta">'+esc(p.rule)+' · '+l("posisi ","position ")+(p.pos+1)+'</div>'+tileRow(p.word,p.pos,rules[0].u.length)+'</div><div class="answers">'+opts.map(x=>'<button class="opt '+(done&&x===right?'isright':done&&done.pick===x?'iswrong':'')+'" '+(done?'disabled':'')+' data-predict="'+esc(x)+'"><code>'+esc(x)+'</code></button>').join('')+'</div>'+(done?'<div class="notice '+(done.ok?'good':'bad')+'" role="status">'+(done.ok?l("Benar. ","Correct. "):l("Belum tepat. ","Not quite. "))+esc(p.word)+' ⇒ '+esc(right)+'. '+l("Bagian sebelum dan sesudah kecocokan tetap.","The prefix and suffix stay unchanged.")+'</div>'+tinyButton("next-predict",i===predictions.length-1?l("Lihat hasil","See results"):l("Prediksi berikutnya","Next prediction")):'');
}
painters.predict=predict;
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||current().join("/")!=="studio/predict")return;
 if(b.hasAttribute("data-predict")&&!prediction.answers[prediction.i]){
  const p=predictions[prediction.i],correct=[...rewrites(p.word,parseGrammar(p.rule).rules)].find(x=>x.p===p.pos).word;
  prediction.answers.push({pick:b.dataset.predict,ok:b.dataset.predict===shown(correct)});
 }else if(b.dataset.act==="next-predict")prediction.i++;
 else if(b.dataset.act==="new-predict")prediction={i:0,answers:[]};
 else return;drawLab();
});
