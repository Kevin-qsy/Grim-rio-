const fs=require("node:fs");const vm=require("node:vm");for(const file of ["catalogo","classes","modelo"])vm.runInThisContext(fs.readFileSync(__dirname+"/../"+file+".js","utf8"));
const assert=require('node:assert/strict');
let count=0;
for(const c of Object.values(classes)){
 for(let i=0;i<2;i++)for(const first of Object.keys(ancestries))for(const community of Object.keys(communities)){
 const [weapon,off,armor]=c.gear;
 const d={...emptyDraft(),name:'N',job:c.id,sub:i,first,community,weapon,off,armor,item:c.items[0],potion:potions[0],exp0:'abc',exp1:'xyz',traits:c.traits,bonus:'1',carrier:'Tomo'};
 for(const [k,,o] of [...specialFields(d),...heritageFields(d)])d[k]=Array.isArray(o)?o[0]:'teste';
 assert.equal(deck(d).length,6);
 assert.equal(firstInvalid(d),7,JSON.stringify([c.id,first,community,pending(d,firstInvalid(d))]));
 d.cards=deck(d).slice(0,cardLimit(d)).map(x=>x.id);
 const s=assemble(d);
 assert(s.stats.hp>=5&&s.stats.defense>=3&&s.stats.evasion>0&&s.stats.thresholds.every(Number.isFinite));
 assert.equal(s.experiences[1].bonus,first==='Clank'?3:2);
 assert.equal(s.stats.hp,c.hp+Number(first==='Gigante')+Number(c.id==='mago'&&i===1));
 assert.equal(s.stats.stress,6+Number(first==='Humano')+Number(c.id==='guardiao'&&i===1));
 count++;
 }}
assert.equal(cardLimit({job:'mago',sub:0}),3);
assert(!mayOff({job:'guardiao',weapon:'Machado de batalha'}));
assert(mayOff({job:'guerreiro',weapon:'Machado de batalha'}));
assert(!weapons({job:'guerreiro'}).some(x=>x.requer_atributo_de_conjuracao));
console.log(count+' combinations OK');
const test={...emptyDraft(),job:'guardiao',sub:0,first:'Galapa',traits:[1,2,-1,0,1,0],armor:'Armadura de placas',cards:['valor-armadura-corporal'],unarmored:true};
assert.equal(compute(test).defense,5);
assert.deepEqual(compute(test).thresholds,[12,22]);
assert.equal(compute(test).attributes.Agilidade,1);
test.unarmored=false;
assert.equal(compute(test).attributes.Agilidade,0);
assert(!validTraits({...test,traits:[2,2,2,2,2,2]}));
assert.equal(compute({...test,first:'Gigante',mixed:true,second:'Símio'}).hp,8);
assert.equal(compute({...test,first:'Gigante',mixed:true,second:'Símio'}).evasion,8);

for(const c of Object.values(classes)){
 assert.equal(new Set(c.examples).size,12);
 assert(c.hope.includes('3 Pontos de Esperança'));
 for(const t of [c.hope,...c.features,...c.subs.flatMap(s=>s.power.split('\n\n'))]){
  assert.match(t,/^[^:]+: .+/);
 }
}
for(const name of [...Object.keys(ancestries),...Object.keys(communities)])assert(origins[name]);
assert.equal(catalogo.cartas.length,27);
assert.equal(compute(test).hope,2);
