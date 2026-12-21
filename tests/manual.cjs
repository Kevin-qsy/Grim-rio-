const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const ctx=vm.createContext({assert,console});
for(const file of ['regras','manual','consulta']){
 vm.runInContext(fs.readFileSync(__dirname+'/../'+file+'.js','utf8').replace(/^initGuide\(\);$/m,''),ctx);
}
vm.runInContext(`
assert.equal(byId.size,topics.length);
for(const [id] of quick)assert(byId.has(id));
for(const t of topics){
 assert(t.page && t.summary && Array.isArray(t.body));
 assert(!/undefined|NaN/.test(content(t)),t.id);
 for(const table of t.body.filter(Array.isArray))assert(table.every(r=>r.split('|').length===table[0].split('|').length));
 assert(matches(t.name).includes(t));
}
for(const term of ['tag team','ataques em conjunto','ataque em dupla','teste em dupla'])assert.equal(matches(term)[0].id,'dupla');
console.log(topics.length,'tópicos OK');
`,ctx);
