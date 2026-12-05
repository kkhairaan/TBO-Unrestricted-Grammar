'use strict';
const PRESETS = {
  film:{name:bi("Tiket film · aⁿbⁿcⁿ","Film ticket · aⁿbⁿcⁿ"), target:"aabbcc",rules:"S → aSBC | D\naD → a\nCB → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc"},
  erase:{name:bi("Pasangan dengan penghapus","Pairs with an eraser"),target:"aabb",rules:"S → aSb | AB\nAB → ε"},
  multi:{name:bi("Dua posisi penanda","Two marker positions"),target:"aa",rules:"S → aDaD\naD → a"},
  finite:{name:bi("Dua tiket","Two tickets"),target:"ab",rules:"S → aA | bA\nA → b"},
  classic:{name:bi("Tiga blok tanpa penyusutan","Three blocks without shrinking"),target:"abc",rules:"S → aSBC | aBC\nCB → BC\naB → ab\nbB → bb\nbC → bc\ncC → cc"}
};
const shown = s => s || "ε";
function parseGrammar(raw) {
  const rules = [], errors = [];
  raw.split(/\r?\n/).forEach((source,i)=>{
    if (!source.trim()) return;
    const pair=source.replace(/\s+/g,"").split(/→|->/);
    let problem="";
    if(pair.length!==2) problem="arrow";
    else if(!/^[A-Za-z0-9]+$/.test(pair[0]) || !/[A-Z]/.test(pair[0])) problem="lhs";
    else if(pair[1].split("|").some(v=>!/^([A-Za-z0-9]+|ε)$/.test(v))) problem="rhs";
    else if(pair[0].length>16 || pair[1].split("|").some(v=>v.length>16)) problem="size";
    if(problem) {errors.push([i+1,problem]);return;}
    for(const v of pair[1].split("|")){
      const u=pair[0], rhs=v==="ε"?"":v;
      if(!rules.some(r=>r.u===u && r.v===rhs)) rules.push({u,v:rhs});
    }
  });
  if(!rules.length&&!errors.length) errors.push([0,"empty"]);
  if(rules.length>32) errors.push([0,"count"]);
  return {rules,errors};
}
const production = r => r.u+" → "+shown(r.v);
function ruleShape(r, rules){
  const cf=/^[A-Z]$/.test(r.u);
  const epsilonStart=r.u==="S" && r.v==="" && rules.every(x=>!x.v.includes("S"));
  return {
    cf, right:cf&&/^[a-z0-9]*[A-Z]?$/.test(r.v), left:cf&&/^[A-Z]?[a-z0-9]*$/.test(r.v),
    nc:r.v.length>=r.u.length,epsilonStart
  };
}
function grammarType(rules){
  const forms=rules.map(r=>ruleShape(r,rules));
  if(forms.every(f=>f.right)||forms.every(f=>f.left))return 3;
  if(forms.every(f=>f.cf))return 2;
  if(forms.every(f=>f.nc||f.epsilonStart))return 1;
  return 0;
}
function* rewrites(word,rules){
  for(const [i,r] of rules.entries()){
    let p=word.indexOf(r.u);
    while(p!==-1){
      yield {word:word.slice(0,p)+r.v+word.slice(p+r.u.length),i,p};
      p=word.indexOf(r.u,p+1);
    }
  }
}
function findTrace(rules,target,depth,capacity=1800,maxLength=32){
  const queue=[{word:"S",parent:-1,depth:0}], visited=new Set(["S"]);
  let cut=false;
  for(let k=0;k<queue.length;k++){
    const n=queue[k];
    if(n.word===target){
      const path=[];for(let j=k;j!==-1;j=queue[j].parent)path.push(queue[j]);
      return {status:"found",path:path.reverse(),count:k+1};
    }
    for(const child of rewrites(n.word,rules)){
      if(visited.has(child.word))continue;
      if(n.depth>=depth||child.word.length>maxLength||queue.length>=capacity){cut=true;continue;}
      visited.add(child.word);
      queue.push({...child,parent:k,depth:n.depth+1});
    }
  }
  return {status:cut?"unknown":"absent",path:[],count:queue.length};
}
// Each cell maps a read symbol to [next state, written symbol, direction].
const twoBlock={
  q0:{a:["q1","X",1],Y:["q3","Y",1]},
  q1:{a:["q1","a",1],Y:["q1","Y",1],b:["q2","Y",-1]},
  q2:{a:["q2","a",-1],Y:["q2","Y",-1],X:["q0","X",1]},
  q3:{Y:["q3","Y",1],"□":["acc","□",0]}
};
const threeBlock={
  q0:{a:["q1","X",1],Y:["q4","Y",1]},
  q1:{a:["q1","a",1],Y:["q1","Y",1],b:["qC","Y",1]},
  qC:{b:["qC","b",1],Z:["qC","Z",1],c:["q2","Z",-1]},
  q2:{a:["q2","a",-1],b:["q2","b",-1],Y:["q2","Y",-1],Z:["q2","Z",-1],X:["q0","X",1]},
  q4:{Y:["q4","Y",1],Z:["q5","Z",1]},q5:{Z:["q5","Z",1],"□":["acc","□",0]}
};
function machineStart(word){return {tape:[...word,"□"],head:0,state:"q0",steps:0,desc:""};}
function machineStep(s,table){
  if(["acc","rej"].includes(s.state))return s;
  const read=s.tape[s.head],move=table[s.state]?.[read];
  const next={...s,tape:s.tape.slice(),steps:s.steps+1};
  if(!move)return {...next,state:"rej",desc:"δ("+s.state+", "+read+") = ∅"};
  const [state,write,d]=move;
  next.tape[s.head]=write;next.head+=d;next.state=state;
  if(next.head<0){next.tape.unshift("□");next.head=0;}
  if(next.head===next.tape.length)next.tape.push("□");
  next.desc="δ("+s.state+", "+read+") = ("+state+", "+write+", "+(d<0?"L":d>0?"R":"·")+")";
  return next;
}
