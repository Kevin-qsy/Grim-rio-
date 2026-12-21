const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({assert});
for(const f of ['baralho','regras','cartas']){
 const js=fs.readFileSync(__dirname+'/../'+f+'.js','utf8');
 vm.runInContext(js.replace(/^initLibrary\(\);$/m,''),ctx);
}
vm.runInContext(`
const groups=filterCards('','','','');
assert.equal(groups.length,9);
assert.equal(new Set(baralho.map(x=>x.id)).size,189);
for(const {cards} of groups){
 assert.equal(cards.length,21);
 assert.equal(new Set(cards.map(c=>c.nivel)).size,10);
 for(const c of cards){
  assert(c.descricao.trim());
  assert(!/undefined|NaN/.test(tile(c)+cardBody(c,'Fadiga')));
 }
}
assert.equal(filterCards('Códice','livro','1','Grimório')[0].cards.length,3);
assert.equal(filterCards('Valor','invencivel','10','Talento')[0].cards.length,1);
assert.equal(filterCards('Osso','falange','','')[0].cards.length,21);
assert.equal(filterCards('Arcano','zzz','','').length,0);
`,ctx);
console.log('189 cartas OK');
