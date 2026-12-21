const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let raw;
const localStorage={getItem:()=>raw,setItem(k,v){raw=v}};
const scope=vm.createContext({assert,console,crypto,structuredClone,localStorage});
for(const file of ['catalogo','classes','modelo','baralho','aprimoramentos','evolucao','transferencia','exemplos','regras','upar','ficha']){
 vm.runInContext(fs.readFileSync(__dirname+'/../'+file+'.js','utf8').replace(/^initViewer\(\);$/m,''),scope);
}
vm.runInContext(`
const g=growth;
function base(job,sub=0){
 const c=classes[job],[weapon,off,armor]=c.gear;
 const d={...emptyDraft(),name:'Luz',job,sub,first:'Galapa',community:'Erudita',weapon,off,armor,item:c.items[0],potion:potions[0],exp0:'abc',exp1:'xyz',traits:c.traits,carrier:'Tomo'};
 for(const [k,,o] of specialFields(d))d[k]=Array.isArray(o)?o[0]:k;
 d.cards=deck(d).slice(0,cardLimit(d)).map(x=>x.id);
 return assemble(d);
}
const sequence=[[],[],['traits','hp'],['stress','evasion'],['xp','card'],['sub','traits'],['proficiency'],['card','xp'],['sub','traits'],['proficiency'],['evasion','xp']];
function plan(s,kinds=sequence[s.level+1],multi,swap,prefer){
 const n=s.level+1,t=g.tier(n),p={exp:'XP '+n,petExp:'Pet '+n,multi,swap,learn:[],training:[],unarmored:false};
 p.picks=kinds.map(k=>typeof k==='string'?{kind:k,tier:t,pair:[0,1],target:0}:k);
 const c=g.begin(s,p);g.experience(c,p);p.picks.forEach(a=>g.pick(c,a));g.specialize(c,multi);g.lessons(c,swap);
 for(const limit of c.limits){
  const pool=g.pool(c);
  const card=pool.find(x=>x.id===prefer)||pool.filter(x=>!g.fixed.includes(x.id)).sort((a,b)=>b.nivel-a.nivel)[0];
  assert(card);g.learn(c,card.id);p.learn.push(card.id);
 }
 g.collect(c);
 p.hand=c.s.cards.filter(x=>!g.fixed.includes(x.id)).slice(-5).map(x=>x.id);
 for(let j=0;j<c.petCount;j++){
  const i=[2,4,7,5,0,1,6,3].find(i=>c.s.petTraining.filter(k=>k===i).length<g.trainings[i]);
  const a={index:i,mode:'damage',exp:0};
  g.train(c,a);p.training.push(a);
 }
 return p;
}
const stable=s=>JSON.parse(JSON.stringify(s));
const same=(a,b)=>assert.deepEqual(stable(a),stable(b));
for(const job of Object.keys(classes))for(const i of [0,1]){
 let s=base(job,i);
 while(s.level<10){
  const before=stable(s);
  const p=plan(s),next=g.apply(s,p);
  same(s,before);
  assert.equal(next.level,s.level+1);
  assert.equal(next.stats.proficiency,[0,1,2,2,2,3,4,4,5,6,6][next.level]);
  assert.equal(next.stats.hp,s.stats.hp+Number(s.level===1));
  assert.equal(next.experiences.length,g.tier(next.level)+1);
  assert.equal(next.marked.length,2);
  const view=sheetHTML(next);
  assert(!/undefined|NaN/.test(view),job+' '+next.level);
  assert.equal(view.includes('Upar personagem'),next.level<10);
  assert(view.includes('Histórico de evolução'));
  assert(next.hand.length<=5);
  assert(next.cards.every(x=>x.nivel<=next.level));
  const imported=files.decode(files.encode([next]))[0];
  same({...imported,id:s.id},next);
  same(files.project(next,next.levels.slice(0,-1)),s);
  s=next;
 }
 assert.throws(()=>g.begin(s));
 assert.equal(s.rank,2);
 assert.equal(s.learned.length,2);
 if(s.companion){
  assert.equal(s.companion.experiences.length,5);
  assert.equal(s.companion.damage,'6d12');
  assert.equal(s.petTraining.length,12);
 }
}
let s=base('guerreiro');
const first=plan(s);
for(const patch of [{learn:['bogus']},{exp:'abc'},{picks:[]},{picks:[{kind:'multi',tier:2}]},{hand:['oops']},{picks:[{kind:'traits',pair:[0,0],tier:2},first.picks[1]]}])assert.throws(()=>g.apply(s,{...first,...patch}));
const tierTwo=g.apply(s,first);
assert.throws(()=>plan(tierTwo,['traits','hp']));
assert.throws(()=>plan(tierTwo,['hp','hp']));
s=tierTwo;
while(s.level<4)s=g.apply(s,plan(s));
const multi={job:'mago',sub:0,domain:'Códice',extra:{pattern:'5'}};
const mp=plan(s,['multi'],multi);
assert.equal(mp.learn.length,2);
assert.throws(()=>g.apply(s,{...mp,learn:[baralho.find(x=>x.dominio==='Códice'&&x.nivel===4).id,mp.learn[1]]}));
let mixed=g.apply(s,mp);
assert.equal(mixed.domains.length,3);
assert.throws(()=>plan(mixed,['sub','hp']));
assert.throws(()=>plan(mixed,['multi'],multi));
assert.throws(()=>plan(mixed,['hp','proficiency']));
assert.equal(mixed.stats.physicalBonus,5);
while(mixed.level<7)mixed=g.apply(mixed,plan(mixed));
mixed=g.apply(mixed,plan(mixed,[{kind:'sub',tier:4,target:1},'evasion']));
assert.equal(mixed.multi.rank,1);
assert(sheetHTML(mixed).includes('Talentoso'));
same({...files.decode(files.encode([mixed]))[0],id:mixed.id},mixed);
let swap=plan(s,['card','evasion'],null,s.cards[0].id);
assert.equal(g.cards.get(swap.learn[0]).nivel,1);
const swapped=g.apply(s,swap);
assert(!swapped.cards.some(x=>x.id===swap.swap));
const backup=files.encode([swapped]);
let obj=JSON.parse(backup);obj.characters[0].levels[0].picks=[];
assert.throws(()=>files.decode(JSON.stringify(obj)));
localStorage.setItem('',JSON.stringify({sheets:[s],draft:{name:'teste'}}));
files.commit(s,mixed.levels);
assert.throws(()=>files.commit(s,mixed.levels),/stale/);
assert.equal(files.read().draft.name,'teste');
files.commit(files.read().sheets[0],s.levels);
same(files.read().sheets[0],s);

// As duas melhorias de subclasse podem usar espaços de patamares diferentes.
let ranger=base('patrulheiro');
for(let j=2;j<=7;j++)ranger=g.apply(ranger,plan(ranger,j===5?['hp','traits']:sequence[j]));
const both=plan(ranger,[{kind:'sub',target:0,tier:3},{kind:'sub',target:0,tier:4}]);
assert.equal(both.training.length,4);
const master=g.apply(ranger,both);
assert.equal(master.rank,2);
same(files.project(master,master.levels.slice(0,-1)),ranger);
const vital=plan(s,['hp','evasion'],null,null,'lamina-vitalidade');
vital.vitality=[0,2];
const healthy=g.apply(s,vital);
assert.equal(healthy.stats.stress,s.stats.stress+1);
assert(!healthy.hand.includes('lamina-vitalidade'));
assert.throws(()=>g.apply(s,{...vital,hand:['lamina-vitalidade']}));
assert.throws(()=>plan(healthy,['proficiency'],null,'lamina-vitalidade'));
const newPaladin={job:'serafim',sub:1,domain:'Valor'};
const bodyPlan=plan(s,['multi'],newPaladin,null,g.natural);
bodyPlan.unarmored=true;
const unarmored=g.apply(s,bodyPlan);
same(unarmored.armorLimits,[13,31]);
assert(unarmored.inventory.includes(s.equipment.at(-1).nome));
same(files.project(unarmored,unarmored.levels.slice(0,-1)),s);
let bard=base('bardo');
while(bard.level<8)bard=g.apply(bard,plan(bard));
const craft=plan(bard,['proficiency'],null,null,'graca-mestre-do-oficio');
craft.craft=[0];
const talented=g.apply(bard,craft);
assert.equal(talented.experiences[0].bonus,bard.experiences[0].bonus+3);
assert(!talented.hand.includes('graca-mestre-do-oficio'));
const saved=files.decode(files.encode([talented,master,unarmored,healthy],true));
assert.deepEqual(saved.map(x=>x.level),[9,8,5,5]);
console.log('18 subclasses do nível 1 ao 10, validação, histórico, multiclasse e transferências OK');
`,scope);
