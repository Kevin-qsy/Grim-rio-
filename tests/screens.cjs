const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert');
const dom={addEventListener(){},getElementById(){return this},focus(){},scrollTo(){},querySelector(){return null}};
const scope=vm.createContext({assert,document:dom,window:dom,crypto});
for(const f of ['classes','catalogo','modelo','regras','criar'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f+'.js','utf8'),scope);
vm.runInContext(`
for(const c of Object.values(classes)){
 const [weapon,off,armor]=c.gear;
 for(const i of [0,1]){
 d={...emptyDraft(),name:'Luz',job:c.id,sub:i,first:'Anão',community:'Erudita',weapon,off,armor,item:c.items[0],potion:potions[0],exp0:'a',exp1:'b',traits:c.traits,carrier:'Tomo'};
 for(const [k,,o] of specialFields(d))d[k]=Array.isArray(o)?o[0]:'teste';
 d.cards=deck(d).slice(0,cardLimit(d)).map(x=>x.id);
 for(const fn of screens)assert(!fn().includes('undefined'),c.id+' '+fn.name);
 assert(!review().split('Recursos e defesa')[1].split('Editar Equipamentos')[0].includes('Esperança'));
 for(const k of ['first','community'])assert(heritageOptions(k).includes('data-option'));
 for(const k of ['weapon','armor','off'])assert(gearTable(k).includes('<tbody'));
 for(const x of deck(d))assert(cardBody(x).includes('sigil'));
 }
}`,scope);
console.log('18 subclasses OK');
