const primary=catalogo.armas_principais, secondary=catalogo.armas_secundarias, armor=catalogo.armaduras;
const byName=(items,name)=>items.find(x=>x.nome===name);
const signed=x=>x>0?'+'+x:String(x);
const values=[2,1,1,0,0,-1];
const emptyDraft=()=>({id:crypto.randomUUID(),step:0,name:'',job:'',sub:null,first:'',second:'',mixed:false,community:'',traits:Array(6).fill(null),weapon:'',off:'',armor:'',potion:'',item:'',exp0:'',exp1:'',cards:[]});
const job=d=>classes[d.job];
const sub=d=>job(d)?.subs[d.sub];
const lineage=d=>d.mixed?d.second:d.first;
const knowledge=d=>d.job==='mago'&&d.sub===0;
const cardLimit=d=>knowledge(d)?3:2;
const deck=d=>catalogo.cartas.filter(card=>job(d)?.domains.includes(card.dominio));
const choices=d=>deck(d).filter(card=>d.cards.includes(card.id));
const weapons=d=>primary.filter(w=>!w.requer_atributo_de_conjuracao||job(d)?.spell);
const mayOff=d=>!!d.weapon&&(d.job==='guerreiro'||byName(primary,d.weapon)?.maos===1);
const needOff=d=>byName(primary,d.weapon)?.maos===1;
const validTraits=d=>d.traits.length===6&&values.every(v=>d.traits.filter(x=>x===v).length===values.filter(x=>x===v).length);
const companion=d=>d.job==='patrulheiro'&&d.sub===0;
const carries=d=>['bardo','mago'].includes(d.job);
function specialFields(d){
 const a=[];
 if(d.job==='mago')a.push(['pattern','Número de Padrões estranhos',Array.from({length:12},(_,i)=>String(i+1))]);
 if(d.job==='feiticeiro'&&d.sub===0)a.push(['element','Elemento de origem',['Ar','Água','Fogo','Relâmpago','Terra']]);
 if(companion(d))a.push(['animal','Animal','Lobo'],['pet','Nome do companheiro','Bruma'],['attack','Ataque do companheiro','Mordida'],['skill1','Experiência do companheiro · +2','Seguir rastros'],['skill2','Outra experiência · +2','Guarda noturna']);
 return a;
}
function heritageFields(d){
 const a=[];
 if(lineage(d)==='Drakona')a.push(['breath','Elemento do sopro','Gelo']);
 if(d.community==='Disciplinada')for(let i=1;i<=3;i++)a.push(['value'+i,'Princípio '+i,['Lealdade','Disciplina','Coragem'][i-1]]);
 return a;
}
function checkFields(d,fields){
 const missing=fields.find(([key,,opts])=>Array.isArray(opts)?!opts.includes(d[key]):!d[key]?.trim());
 return missing?'Preencha o campo “'+missing[1]+'”.':'';
}
function pending(d,n){
 switch(n){
 case 0:return d.name.trim()?'':'Digite o nome do personagem.';
 case 1:return job(d)?'':'Escolha uma classe para continuar.';
 case 2:return sub(d)?checkFields(d,specialFields(d)):'Escolha uma subclasse.';
 case 3:
 if(!ancestries[d.first]||!ancestries[lineage(d)]||(d.mixed&&d.first===d.second))return 'Complete sua ancestralidade.';
 if(!communities[d.community])return 'Escolha uma comunidade.';
 return checkFields(d,heritageFields(d));
 case 4:return validTraits(d)?'':'Distribua os seis valores disponíveis.';
 case 5:
 if(!byName(weapons(d),d.weapon))return 'Escolha uma arma principal.';
 if((needOff(d)&&!d.off)||(d.off&&(!mayOff(d)||!byName(secondary,d.off))))return 'Confira a arma secundária.';
 if(!byName(armor,d.armor))return 'Escolha uma armadura.';
 if(!potions.includes(d.potion)||!job(d).items.includes(d.item))return 'Escolha uma poção e um item de classe.';
 if(carries(d)&&!d.carrier?.trim())return 'Informe onde carrega suas magias.';
 return '';
 case 6:
 if(!d.exp0.trim()||!d.exp1.trim())return 'Escreva as duas experiências.';
 if(d.exp0.trim().toLowerCase()===d.exp1.trim().toLowerCase())return 'Use duas experiências diferentes.';
 return d.first==='Clank'&&!['0','1'].includes(d.bonus)?'Escolha qual experiência recebe +1.':'';
 case 7:return choices(d).length===cardLimit(d)?'':'Escolha '+cardLimit(d)+' cartas do seu domínio.';
 case 8:return firstInvalid(d)<8?'Revise as etapas pendentes.':'';
 }
}
function firstInvalid(d){for(let i=0;i<8;i++)if(pending(d,i))return i;return 8}
function hasBodyArmor(d){
 return choices(d).some(x=>x.id==='valor-armadura-corporal');
}
function compute(d,activeCards=choices(d)){
 const natural=d.unarmored&&activeCards.some(x=>x.id==='valor-armadura-corporal');
 const worn=natural?'':d.armor;
 const c=job(d),a=natural?{armadura_base:3+d.traits[1],limiares_base:{inferior:9,superior:19}}:byName(armor,worn),war=d.job==='guerreiro',guard=d.job==='guardiao';
 const scores=[...d.traits];
 if(worn==='Armadura de placas')scores[0]--;
 if(['Alabarda','Arco longo'].includes(d.weapon))scores[2]--;
 const agility=Number(scores[0]);
 const ev=c.ev+Number(lineage(d)==='Símio')+({'Gibão':1,'Cota de malha':-1,'Armadura de placas':-2}[worn]||0)-Number(d.off==='Escudo-torre')-Number(['Montante','Martelo de guerra'].includes(d.weapon))+(activeCards.some(x=>x.id==='falange-intocavel')?Math.ceil(agility/2):0);
 const def=(a?.armadura_base||0)+(d.off==='Escudo redondo'?1:d.off==='Escudo-torre'?2:0);
 const b=1+Number(d.first==='Galapa')+Number(guard&&d.sub===0);
 return {attributes:Object.fromEntries(traits.map((k,i)=>[k,scores[i]])),hp:c.hp+Number(d.first==='Gigante')+Number(d.job==='mago'&&d.sub===1),stress:6+Number(d.first==='Humano')+Number(guard&&d.sub===1),hope:2,maxHope:6,proficiency:1,evasion:ev,defense:def,thresholds:a?[a.limiares_base.inferior+b,a.limiares_base.superior+b]:[],physicalBonus:war?1:0,meleeBonus:['Adaga pequena','Espada curta'].includes(d.off)?2:0};
}
function assemble(d){
 if(firstInvalid(d)!==8)throw Error('Ficha incompleta');
 const c=job(d),detail=sub(d);
 const extra=Object.fromEntries([...specialFields(d),...heritageFields(d)].map(([key])=>[key,d[key].trim()]));
 const ancestry=[ancestries[d.first][0],ancestries[lineage(d)][1]];
 const inventory=[...baseItems,d.potion,d.item];
 const natural=!!d.unarmored&&hasBodyArmor(d);
 if(natural)inventory.push(d.armor);
 if(carries(d))inventory.push(d.carrier.trim());
 if(d.community==='Nômade')inventory.push('Mochila nômade');
 return {id:d.id,version:1,name:d.name.trim(),level:1,role:c.name,mark:c.id,color:c.color,art:'created',subclass:detail.name,spell:c.spell,extra,domains:c.domains,features:[...c.features,detail.power,...ancestry,communities[d.community]],hopePower:c.hope,ancestry:[...new Set([d.first,lineage(d)])],community:d.community,baseTraits:d.traits,stats:compute(d),inventory,unarmored:natural,equipment:[byName(primary,d.weapon),byName(secondary,d.off),!natural&&byName(armor,d.armor)].filter(Boolean),experiences:[0,1].map(i=>({name:d['exp'+i].trim(),bonus:2+Number(d.first==='Clank'&&String(i)===d.bonus)})),cards:choices(d),companion:companion(d)?{evasion:10,attack:d.attack,damage:'1d6',range:'Corpo a Corpo',experiences:[d.skill1,d.skill2].map(name=>({name,bonus:2}))}:null};
}
