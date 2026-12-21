'use strict';
// Os arquivos carregam só as escolhas. Textos de regras, brasões e números
// derivados são reconstruídos pelo mesmo modelo usado no criador.
const files = (() => {
 const key='grimorio.v2.data';
 function requireValid(ok){
  if(!ok)throw Error('invalid');
 }
 function read(){
  const raw=localStorage.getItem(key);
  const db=raw===null?{sheets:[]}:JSON.parse(raw);
  if(!Array.isArray(db?.sheets))throw Error('storage');
  return db;
 }
 function change(before,remove=false){
  const db=read();
  const i=db.sheets.findIndex(s=>s.id===before.id);
  if(i<0||JSON.stringify(db.sheets[i])!==JSON.stringify(before))throw Error('stale');
  if(remove)db.sheets.splice(i,1);
  else if(before.archived)delete db.sheets[i].archived;
  else db.sheets[i].archived=true;
  localStorage.setItem(key,JSON.stringify(db));
 }
 function toRecord(s,backup){
  if(s.level>1){
   requireValid(s.initial&&s.levels?.length===s.level-1);
   return {...s.initial,name:s.name,archived:backup&&!!s.archived,levels:s.levels};
  }
  requireValid(s.version===1&&s.level===1);
  const n=baseItems.length;
  const subIndex=classes[s.mark].subs.findIndex(x=>x.name===s.subclass);
  const d={
   name:s.name,job:s.mark,sub:subIndex,first:s.ancestry[0],second:s.ancestry[1]||'',
   community:s.community,traits:s.baseTraits,weapon:s.equipment[0].nome,
   off:s.equipment[1]?.dano?s.equipment[1].nome:'',
   armor:s.unarmored?s.inventory[n+2]:s.equipment.at(-1).nome,unarmored:s.unarmored,
   potion:s.inventory[n],item:s.inventory[n+1],exp0:s.experiences[0].name,
   exp1:s.experiences[1].name,cards:s.cards.map(card=>card.id),
   extra:s.extra,archived:backup&&!!s.archived
  };
  if(carries(d))d.carrier=s.inventory[n+2+Number(s.unarmored)];
  if(d.first==='Clank')d.bonus=String(s.experiences.findIndex(x=>x.bonus===3));
  // O criador guarda os nomes do companheiro sem retirar espaços internos.
  if(s.companion)d.extra={...d.extra,attack:s.companion.attack,
    skill1:s.companion.experiences[0].name,skill2:s.companion.experiences[1].name};
  return d;
 }
 function fromRecord(r){
  const validText=(v,max=150)=>typeof v==='string'&&v.length<=max&&!/[\u0000-\u001f]/.test(v);
  requireValid(r&&validText(r.name,50)&&Number.isInteger(r.sub)&&[0,1].includes(r.sub));
  const d=emptyDraft();
  for(const k of ['name','job','first','second','community','weapon','off','armor','potion','item','exp0','exp1']){
   requireValid(validText(r[k]));d[k]=r[k];
  }
  requireValid(Object.hasOwn(classes,d.job)&&Object.hasOwn(communities,d.community)
   &&Object.hasOwn(ancestries,d.first)&&(!d.second||Object.hasOwn(ancestries,d.second)));
  d.sub=r.sub;d.mixed=!!d.second;
  requireValid(Array.isArray(r.traits)&&r.traits.length===6&&r.traits.every(Number.isInteger));
  requireValid(Array.isArray(r.cards)&&r.cards.length===cardLimit(d)&&r.cards.every(x=>validText(x)));
  d.traits=r.traits;d.cards=r.cards;
  requireValid(typeof r.unarmored==='boolean'&&(!r.unarmored||hasBodyArmor(d))&&typeof r.archived==='boolean');
  d.unarmored=r.unarmored;
  if(carries(d)){requireValid(validText(r.carrier));d.carrier=r.carrier}
  if(d.first==='Clank'){requireValid(['0','1'].includes(r.bonus));d.bonus=r.bonus}
  for(const [k] of [...specialFields(d),...heritageFields(d)]){
   requireValid(validText(r.extra?.[k]));d[k]=r.extra[k];
  }
  requireValid(firstInvalid(d)===8);
  const s=assemble(d);
  if(r.archived)s.archived=true;
  if(r.levels!==undefined){
   try{return growth.replay(s,r.levels)}catch{throw Error('invalid')}
  }
  return s;
 }
 function project(s,levels){
  const initial=s.initial||toRecord(s,false);
  const base=fromRecord({...initial,name:s.name,archived:!!s.archived});
  if(!s.example)base.id=s.id;
  return growth.replay(base,levels);
 }
 function commit(before,levels){
  const db=read();
  let after=project(before,levels);
  if(before.example){
   [after]=preview([after],db.sheets);
   db.sheets.push(after);
  }else{
   const i=db.sheets.findIndex(s=>s.id===before.id);
   if(i<0||JSON.stringify(db.sheets[i])!==JSON.stringify(before))throw Error('stale');
   db.sheets[i]=after;
  }
  localStorage.setItem(key,JSON.stringify(db));
  return after;
 }
 function encode(sheets,backup=false){
  const characters=sheets.map(s=>toRecord(s,backup));
  characters.forEach(fromRecord);
  return JSON.stringify({format:'grimorio.v2',version:characters.some(c=>c.levels)?2:1,characters},null,2);
 }
 function decode(text){
  let data;
  try{data=JSON.parse(text.replace(/^\uFEFF/,''))}catch{throw Error('invalid')}
  requireValid(data?.format==='grimorio.v2');
  if(![1,2].includes(data.version))throw Error('version');
  requireValid(Array.isArray(data.characters)&&data.characters.length>0&&data.characters.length<=1000);
  return data.characters.map(fromRecord);
 }
 function preview(incoming,existing){
  const keyOf=name=>name.trim().normalize('NFC').toLocaleLowerCase('pt-BR');
  const names=new Set(existing.map(s=>keyOf(s.name)));
  return incoming.map(s=>{
   let name=s.name;
   for(let i=1;names.has(keyOf(name));i++){
    const suffix=i===1?' (cópia)':' (cópia '+i+')';
    name=s.name.slice(0,50-suffix.length).replace(/[\uD800-\uDBFF]$/,'').trimEnd()+suffix;
   }
   names.add(keyOf(name));
   return {...s,name};
  });
 }
 function save(incoming,plan){
  const db=read();
  const additions=preview(incoming,db.sheets);
  if(additions.some((s,i)=>s.name!==plan[i].name||s.id===db.draft?.id||db.sheets.some(old=>old.id===s.id)))throw Error('stale');
  db.sheets.push(...additions);
  localStorage.setItem(key,JSON.stringify(db));
 }
 return {read,change,encode,decode,preview,save,project,commit,origin:s=>toRecord(s,false)};
})();
