const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const db={sheets:[]};
const scope=vm.createContext({assert,crypto,db,localStorage:{getItem:()=>JSON.stringify(db)}});
for(const f of ['classes','catalogo','modelo','regras','exemplos','ficha']){
 const source=fs.readFileSync(__dirname+'/../'+f+'.js','utf8');
 vm.runInContext(source.replace(/^initViewer\(\);$/m,''),scope);
}
vm.runInContext(String.raw`
for(const ex of examples){
 const s=loadSheet('exemplo-'+ex.mark);
 assert.equal(s.level,ex.level);
 assert(sheetHTML(s).includes(ex.name));
 assert.equal(s.example,true);
}
assert.equal(db.sheets.length,0);
assert.equal(loadSheet('missing'),undefined);
let count=0;
for(const c of Object.values(classes))for(const i of [0,1])for(const first of Object.keys(ancestries))for(const community of Object.keys(communities)){
 const [weapon,off,armor]=c.gear;
 const d={...emptyDraft(),name:'<img src=x>',job:c.id,sub:i,first,community,weapon,off,armor,item:c.items[0],potion:potions[0],exp0:'<script>',exp1:'xyz',traits:c.traits,bonus:'1',carrier:'Tomo'};
 for(const [k,,o] of [...specialFields(d),...heritageFields(d)])d[k]=Array.isArray(o)?o[0]:'<img>';
 d.cards=deck(d).slice(0,cardLimit(d)).map(x=>x.id);
 db.sheets=[assemble(d)];
 const s=loadSheet(d.id);
 const html=sheetHTML(s);
 assert(!/undefined|NaN|<script>|<img|<input|<select/.test(html));
 assert(html.includes('&lt;img src=x&gt;'));
 assert.equal(html.split('data-trait=').length,7);
 assert.equal(html.split('data-card=').length,1+s.cards.length);
 for(const t of s.features.flatMap(t=>t.split('\n\n')))assert(html.includes(esc(splitPower(t)[0])));
 assert.equal(html.includes('<h3>Companheiro animal</h3>'),companion(d));
 assert.equal(JSON.stringify(s),JSON.stringify(db.sheets[0]));
 count++;
}
const test=sampleSheet(examples[1]);
test.ancestry=['Galapa','Drakona'];
test.extra.breath='Gelo';
assert(sheetHTML(test).includes('Carapaça')&&sheetHTML(test).includes('Sopro Elemental')&&sheetHTML(test).includes('Gelo'));
test.unarmored=true;
test.equipment=test.equipment.filter(x=>x.dano);
assert(sheetHTML(test).includes('Sem armadura equipada'));
assert.equal(count,2916);
`,scope);
console.log('2916 fichas, exemplos, herança mista e armadura corporal OK');
