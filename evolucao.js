'use strict';
// Um registro por nível. A importação e o desfazer repetem as mesmas regras da revisão.
const growth=(()=>{
 const tier=n=>n>=8?4:n>=5?3:n>=2?2:1;
 const milestone=n=>[2,5,8].includes(n);
 const cards=new Map(baralho.map(x=>[x.id,x]));
 const fixed=['lamina-vitalidade','graca-mestre-do-oficio'];
 const natural='valor-armadura-corporal';
 const ranges=['Corpo a Corpo','Muito Próximo','Próximo','Distante','Muito Distante'];
 const trainings=[1,1,3,1,3,3,1,3];
 const stages=['Fundamental','Especialização','Maestria'];
 const labels={
  traits:['Atributos','Some +1 a dois atributos desmarcados e marque ambos.',3],
  hp:['Pontos de Vida','Abra 1 espaço de Vida permanente.',2],
  stress:['Pontos de Fadiga','Abra 1 espaço de Fadiga permanente.',2],
  xp:['Experiências','Some +1 a duas Experiências diferentes.',1],
  card:['Carta adicional','Aprenda outra carta de um domínio disponível.',1],
  evasion:['Evasão','Receba +1 na Evasão permanentemente.',1],
  sub:['Aprimorar subclasse','Receba a próxima carta de subclasse e bloqueie a multiclasse desse patamar.',1],
  proficiency:['Proficiência','Some 1 dado ao dano das armas.',1],
  multi:['Multiclasse','Escolha outra classe, uma subclasse e um novo domínio. Impede a maestria.',1]
 };
 const cost=k=>['multi','proficiency'].includes(k)?2:1;
 const cap=t=>3*t-2;
 const ensure=(ok,msg='Escolha inválida.')=>{if(!ok)throw Error(msg)};
 const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const text=x=>typeof x==='string'&&x.trim()&&x.length<=100&&!/[\u0000-\u001f]/.test(x);
 const list=(v,max)=>{ensure(Array.isArray(v)&&v.length<=max);return v};
 function indices(v,n,min=2,max=2){
  list(v,max);
  ensure(v.length>=min&&new Set(v).size===v.length&&v.every(i=>Number.isInteger(i)&&i>=0&&i<n),'Confira as opções selecionadas.');
  return v.slice();
 }
 function newExp(arr,x){
  ensure(text(x),'Escreva uma Experiência.');
  ensure(!arr.some(e=>e.name.trim().toLowerCase()===x.trim().toLowerCase()),'Escolha uma Experiência diferente das anteriores.');
  arr.push({name:x.trim(),bonus:2});
 }
 function begin(old,p={}){
  ensure(old.level<10&&plain(p),'O personagem já atingiu o nível máximo.');
  const s=structuredClone(old);
  s.initial??=files.origin(old);
  s.level++;
  s.levels??=[];s.rank??=0;s.marked??=[];s.learned??=[];
  s.petTraining??=[];s.bonuses??={evasion:0,threshold:0,severe:0};
  if(s.companion)s.companion.stress??=3;
  const step={picks:[],learn:[],training:[]},t=tier(s.level);
  const ctx={s,step,t,spent:0,log:[],limits:[],petCount:s.companion?1:0,bonusCards:0};
  if(milestone(s.level)){
   s.stats.proficiency++;
   if(s.level>=5)s.marked=[];
   ctx.log.push('Proficiência +1'+(s.level>=5?' · Marcas de atributos removidas':''));
  }
  ctx.log.push('Limiares de dano +1');
  return ctx;
 }
 function experience(ctx,p){
  if(!milestone(ctx.s.level))return;
  newExp(ctx.s.experiences,p.exp);
  ctx.step.exp=p.exp.trim();
  ctx.log.push('Nova Experiência · '+ctx.step.exp+' +2');
 }
 function tracks(s){
  const a=[{job:s.mark,sub:s.initial.sub,rank:s.rank}];
  if(s.multi)a.push(s.multi);
  return a;
 }
 function slots(ctx,k,t){
  const {s,step,spent}=ctx;
  ensure(Object.hasOwn(labels,k)&&Number.isInteger(t)&&t>=2&&t<=ctx.t);
  const max=labels[k][2];
  const used=[...s.levels.flatMap(x=>x.picks),...step.picks].filter(a=>a.tier===t);
  const count=used.filter(a=>a.kind===k).length;
  let reason='';
  if(t===2&&['sub','multi','proficiency'].includes(k))reason='Use os espaços do 3º ou 4º patamar, a partir do nível 5.';
  else if(count>=max)reason='Sem espaços neste patamar.';
  else if(k==='multi'&&s.multi)reason='Você já tem uma multiclasse.';
  else if(k==='multi'&&used.some(x=>x.kind==='sub'))reason='Subclasse aprimorada neste patamar.';
  else if(k==='sub'&&used.some(x=>x.kind==='multi'))reason='Bloqueada pela multiclasse.';
  else if(k==='sub'&&tracks(s).every(a=>a.rank>=(s.multi?1:2)))reason='Limite de subclasse atingido.';
  else if(k==='traits'&&s.marked.length>=5)reason='Faltam dois atributos sem marca.';
  else if(['hp','stress'].includes(k)&&s.stats[k]>=12)reason='Limite de 12 espaços.';
  else if(cost(k)+spent>2)reason=cost(k)===2?'Precisa das duas escolhas.':'As duas escolhas já foram usadas.';
  return {count,max,reason};
 }
 function pick(ctx,a){
  ensure(plain(a));
  const {kind:k,tier:t}=a,{s,step,log}=ctx;
  const {reason}=slots(ctx,k,t);
  ensure(!reason,reason);
  const entry={kind:k,tier:t};
  let line=labels[k][0]+' +1';
  if(k==='traits'||k==='xp'){
   const attr=k==='traits',pair=indices(a.pair,attr?6:s.experiences.length);
   if(attr){
    ensure(pair.every(i=>!s.marked.includes(i)),'Atributo já marcado.');
    s.marked.push(...pair);
    for(const i of pair)s.baseTraits[i]++;
   }else for(const i of pair)s.experiences[i].bonus++;
   entry.pair=pair;
   line=pair.map(i=>(attr?traits[i]:s.experiences[i].name)+' +1').join(' e ');
  }else if(k==='card'){
   ctx.limits.push(Math.min(s.level,cap(t)));line='Carta adicional';
  }else if(k==='multi')line='Multiclasse';
  else if(k==='sub'){
   const target=tracks(s)[a.target];
   ensure([0,1].includes(a.target)&&target&&target.rank<(s.multi?1:2));
   entry.target=a.target;
   const next=target.rank+1;
   if(a.target)s.multi.rank=next;else s.rank=next;
   const powers=subclassPowers[target.job][target.sub][next-1];
   s.learned.push({job:target.job,rank:next,powers});
   line=classes[target.job].subs[target.sub].name+' · '+stages[next]+' · '+powers.map(x=>x.split(':')[0]).join(', ');
   if(target.job==='mago'&&!target.sub)ctx.bonusCards++;
   if(target.job==='patrulheiro'&&!target.sub)ctx.petCount+=next;
   if(target.job==='guardiao'&&!target.sub)s.bonuses.threshold+=next+1;
   if(target.job==='ladino'&&!target.sub&&next===2)s.bonuses.evasion++;
   if(target.job==='serafim'&&target.sub===1&&next===2)s.bonuses.severe+=4;
  }else if(k==='evasion')s.bonuses.evasion++;
  else s.stats[k]++;
  step.picks.push(entry);ctx.spent+=cost(k);
  log.push('Patamar '+t+' · '+line);
 }
 function specialize(ctx,m){
  const {s,step,log}=ctx;
  ensure(ctx.spent===2,'Use as duas escolhas para continuar.');
  if(step.picks.some(x=>x.kind==='multi')){
   ensure(plain(m)&&typeof m.job==='string'&&Object.hasOwn(classes,m.job)&&m.job!==s.mark,'Escolha uma segunda classe.');
   const c=classes[m.job];
   ensure([0,1].includes(m.sub),'Escolha a subclasse.');
   ensure(c.domains.includes(m.domain)&&!s.domains.includes(m.domain),'Escolha um domínio novo.');
   const extra={};
   for(const [k,label,opts] of specialFields(m)){
    ensure(text(m.extra?.[k])&&(!Array.isArray(opts)||opts.includes(m.extra[k])),'Preencha o campo “'+label+'”.');
    extra[k]=m.extra[k].trim();
   }
   step.multi={job:m.job,sub:m.sub,domain:m.domain,extra};
   s.multi={...step.multi,rank:0};
   s.domains.push(m.domain);
   log.push(c.name+' · '+c.subs[m.sub].name+' · '+m.domain);
   for(const [k,label] of specialFields(m))log.push(label+' · '+extra[k]);
   if(m.job==='mago'&&!m.sub)ctx.bonusCards++;
   if(m.job==='mago'&&m.sub)s.stats.hp=Math.min(12,s.stats.hp+1);
   if(m.job==='guardiao'&&m.sub)s.stats.stress=Math.min(12,s.stats.stress+1);
   if(m.job==='guardiao'&&!m.sub)s.bonuses.threshold++;
   if(companion(m)){
    s.companion={evasion:10,stress:3,attack:extra.attack,damage:'1d6',range:ranges[0],experiences:[extra.skill1,extra.skill2].map(name=>({name,bonus:2}))};
    ctx.petCount=1;
   }
  }
  ctx.limits.sort((a,b)=>a-b);
  for(let i=0;i<=ctx.bonusCards;i++)ctx.limits.push(s.level);
 }
 function lessons(ctx,swap){
  const {s,step,limits}=ctx;
  if(swap){
   const old=s.cards.find(x=>x.id===swap);
   ensure(old&&!fixed.includes(swap),'Essa carta não pode ser substituída.');
   step.swap=swap;
   limits.unshift(old.nivel);
   ctx.log.push('Substituída · '+old.nome);
  }
 }
 function pool(ctx){
  const {s,step,limits}=ctx,limit=limits[step.learn.length];
  return baralho.filter(c=>s.domains.includes(c.dominio)&&c.nivel<=limit&&
   (c.dominio!==s.multi?.domain||c.nivel<=Math.ceil(s.level/2))&&
   !s.cards.some(x=>x.id===c.id)&&!step.learn.includes(c.id));
 }
 function learn(ctx,id){
  const c=pool(ctx).find(c=>c.id===id);
  ensure(c,'Escolha uma carta disponível.');
  ctx.step.learn.push(id);
  ctx.log.push('Carta · '+c.nome+' · '+c.dominio);
 }
 function collect(ctx){
  const {s,step,limits}=ctx;
  ensure(step.learn.length===limits.length,'Escolha todas as cartas.');
  s.cards=s.cards.filter(c=>c.id!==step.swap).concat(step.learn.map(id=>cards.get(id)));
 }
 function permanent(ctx,p){
  const {s,step,log}=ctx;
  if(step.learn.includes(fixed[0])){
   step.vitality=indices(p.vitality,3);
   for(const i of step.vitality){
    if(i===2)s.bonuses.threshold+=2;
    else{const stat=i?'hp':'stress';s.stats[stat]=Math.min(12,s.stats[stat]+1)}
    log.push('Vitalidade · '+['Fadiga +1','Vida +1','Limiares +2'][i]);
   }
  }
  if(step.learn.includes(fixed[1])){
   step.craft=indices(p.craft,s.experiences.length,1);
   const bonus=step.craft.length===1?3:2;
   for(const i of step.craft){
    s.experiences[i].bonus+=bonus;log.push('Mestre do Ofício · '+s.experiences[i].name+' +'+bonus);
   }
  }
 }
 function hand(ctx,p){
  const {s,step}=ctx;
  const ids=s.cards.filter(c=>!fixed.includes(c.id)).map(c=>c.id);
  const chosen=list(p.hand,5);
  ensure(chosen.every(id=>ids.includes(id))&&new Set(chosen).size===chosen.length,'Confira as cartas da mão.');
  step.hand=s.hand=chosen.slice();
  ensure(typeof p.unarmored==='boolean'&&(!p.unarmored||s.hand.includes(natural)),'Confira a Armadura Corporal.');
  s.unarmored=step.unarmored=p.unarmored;
  if(s.hand.length<s.cards.length)ctx.log.push('Reserva · '+s.cards.filter(c=>!s.hand.includes(c.id)).map(c=>c.nome).join(', '));
  if(s.hand.includes(natural))ctx.log.push(s.unarmored?'Armadura corporal ativa':'Armadura equipada');
 }
 function petExperience(ctx,p){
  const {s,step}=ctx;
  if(!s.companion||!milestone(s.level))return;
  newExp(s.companion.experiences,p.petExp);
  step.petExp=p.petExp.trim();ctx.log.push('Companheiro · '+step.petExp+' +2');
 }
 function train(ctx,a){
  const {s,step,petCount}=ctx,pet=s.companion;
  ensure(pet&&plain(a)&&step.training.length<petCount);
  const i=a.index;
  ensure(Number.isInteger(i)&&s.petTraining.filter(x=>x===i).length<trainings[i]);
  const entry={index:i};
  let line=petPowers[i].split(':')[0];
  if(i===2)pet.evasion+=2;
  if(i===4){
   ensure(['damage','range'].includes(a.mode));entry.mode=a.mode;
   if(a.mode==='damage')pet.damage='1d'+(Number(pet.damage.split('d')[1])+2);
   else pet.range=ranges[ranges.indexOf(pet.range)+1];
   line+=' · '+pet[a.mode];
  }
  if(i===5){
   [entry.exp]=indices([a.exp],pet.experiences.length,1,1);
   pet.experiences[a.exp].bonus++;
   line+=' · '+pet.experiences[a.exp].name+' +1';
  }
  if(i===6)s.stats.maxHope++;
  if(i===7)pet.stress++;
  s.petTraining.push(i);
  step.training.push(entry);ctx.log.push('Companheiro · '+line);
 }
 function recalc(s){
  const st=s.stats,has=id=>s.hand.includes(id);
  const dom=(id,domain)=>has(id)&&s.cards.filter(c=>has(c.id)&&c.dominio===domain).length>=4;
  const d={...s.initial,traits:s.baseTraits.slice(),cards:s.hand,unarmored:s.unarmored,mixed:!!s.initial.second};
  if(dom('falange-dom-da-falange','Osso'))d.traits[0]++;
  const base=compute(d,s.cards.filter(x=>has(x.id)));
  const armorCard=s.unarmored;
  const limits=armorCard?[[9,19],[11,24],[13,31],[15,38]][tier(s.level)-1]:null;
  const worn=byName(armor,d.armor);
  s.equipment=[byName(primary,d.weapon),byName(secondary,d.off),!armorCard&&worn].filter(Boolean);
  s.inventory=[...baseItems,d.potion,d.item,...(armorCard?[d.armor]:[]),...(d.carrier?[d.carrier]:[]),...(d.community==='Nômade'?['Mochila nômade']:[])];
  st.attributes=base.attributes;
  st.evasion=base.evasion+s.bonuses.evasion;
  st.physicalBonus=[s.mark,s.multi?.job].includes('guerreiro')?s.level:0;
  st.defense=base.defense+Number(!armorCard&&has('valor-armeiro'))+Number(dom('valor-dom-do-bastiao','Valor'));
  const plus=s.level+s.bonuses.threshold+(d.first==='Galapa'?st.proficiency:0)+
   Number(d.job==='guardiao'&&!d.sub)+(!armorCard&&has('lamina-armadura-fortificada')?2:0);
  const severe=s.bonuses.severe+(dom('lamina-dom-da-lamina','Lâmina')?4:0)+(dom('esplendor-dom-do-esplendor','Esplendor')?3:0);
  s.armorLimits=limits||[worn.limiares_base.inferior,worn.limiares_base.superior];
  st.thresholds=[s.armorLimits[0]+plus,s.armorLimits[1]+plus+severe];
  if(s.companion)s.companion.damage=st.proficiency+'d'+s.companion.damage.split('d')[1];
 }
 function finish(ctx){
  const {s,step,log}=ctx;
  ensure(step.training.length===ctx.petCount,'Complete o treinamento do companheiro.');
  recalc(s);
  s.levels.push(step);s.journal??=[];s.journal.push(log);
  return s;
 }
 function apply(old,p){
  const ctx=begin(old,p);
  experience(ctx,p);
  list(p.picks,2).forEach(a=>pick(ctx,a));
  specialize(ctx,p.multi);
  lessons(ctx,p.swap);
  list(p.learn,5).forEach(id=>learn(ctx,id));
  collect(ctx);permanent(ctx,p);hand(ctx,p);
  petExperience(ctx,p);
  list(p.training,4).forEach(a=>train(ctx,a));
  return finish(ctx);
 }
 function replay(base,levels){
  return list(levels,9).reduce(apply,base);
 }
 return {begin,experience,slots,pick,specialize,lessons,learn,collect,permanent,hand,petExperience,train,apply,replay,
   pool,labels,tracks,stages,cards,tier,milestone,cap,cost,trainings,fixed,natural};
})();
