const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
let raw;
const localStorage={getItem:()=>raw,setItem(k,v){raw=v}};
const scope=vm.createContext({assert,crypto,localStorage});
for(const file of ['catalogo','classes','modelo','exemplos','transferencia']){
 vm.runInContext(fs.readFileSync(__dirname+'/../'+file+'.js','utf8'),scope);
}
vm.runInContext(`
function roundtrip(s){
 const [copy]=files.decode(files.encode([s]));
 assert.notEqual(copy.id,s.id);
 assert.deepEqual(JSON.parse(JSON.stringify({...copy,id:s.id})),JSON.parse(JSON.stringify(s)));
}
let n=0;
for(const c of Object.values(classes))for(const i of [0,1])for(const first of Object.keys(ancestries))for(const community of Object.keys(communities)){
 const [weapon,off,armor]=c.gear;
 const d={...emptyDraft(),name:'N',job:c.id,sub:i,first,community,weapon,off,armor,item:c.items[0],potion:potions[0],exp0:'abc',exp1:'xyz',traits:c.traits,bonus:'1',carrier:'Tomo'};
 for(const [k,,o] of [...specialFields(d),...heritageFields(d)])d[k]=Array.isArray(o)?o[0]:' teste ';
 d.cards=deck(d).slice(0,cardLimit(d)).map(x=>x.id);
 roundtrip(assemble(d));n++;
}
assert.equal(n,2916);
const d={...emptyDraft(),name:'Luz',job:'guardiao',sub:0,first:'Clank',mixed:true,second:'Drakona',breath:'Gelo',community:'Erudita',item:classes.guardiao.items[0],potion:potions[1],exp0:'abc',exp1:'xyz',traits:classes.guardiao.traits,bonus:'0',cards:['valor-armadura-corporal','lamina-turbilhao'],unarmored:true};
[d.weapon,d.off,d.armor]=classes.guardiao.gear;
roundtrip(assemble(d));
const [a,b,c]=files.decode(files.encode(examples.map(sampleSheet)));
const initial={draft:{name:'inacabado',revision:'xyz'},sheets:[a,b,c]};
localStorage.setItem('',JSON.stringify(initial));
files.change(b);
assert.equal(files.read().sheets[1].archived,true);
assert.throws(()=>files.change(b,true),/stale/);
const backup=files.encode(files.read().sheets,true);
const incoming=files.decode(backup);
assert(incoming[1].archived);
assert(!files.decode(files.encode([incoming[1]]))[0].archived);
const plan=files.preview(incoming,files.read().sheets);
assert.equal(plan[0].name,'Elara (cópia)');
files.save(incoming,plan);
assert.throws(()=>files.save(incoming,plan),/stale/);
assert.equal(files.preview(incoming,files.read().sheets)[0].name,'Elara (cópia 2)');
files.change(files.read().sheets[1]);
assert(!files.read().sheets[1].archived);
files.change(a,true);
assert.equal(files.read().sheets.length,5);
assert.deepEqual(files.read().draft,initial.draft);
assert.equal(files.read().sheets[0].id,b.id);
const snapshot=localStorage.getItem();
for(const patch of [{job:'constructor'},{community:'__proto__'},{first:'toString'},{name:123},{cards:[]},{sub:-1},{traits:[1]},{weapon:'inexistente'}]){
 const v=JSON.parse(backup);
 Object.assign(v.characters[1],patch);
 assert.throws(()=>files.decode(JSON.stringify(v)));
}
for(const text of ['','{}','[]','null','{','{"format":"grimorio.v2","version":9}'])assert.throws(()=>files.decode(text));
assert.equal(localStorage.getItem(),snapshot);
localStorage.setItem=()=>{throw Error('quota')};
assert.throws(()=>files.change(b,true),/quota/);
assert.equal(localStorage.getItem(),snapshot);
`,scope);
console.log('2916 transferências, herança mista, cópias, arquivamento, restauração, exclusão e erros OK');
