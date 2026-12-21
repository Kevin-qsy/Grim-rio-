const examples = [
  {name:'Elara', role:'Patrulheira', level:1, art:'woodland', mark:'patrulheiro'},
  {name:'Darian', role:'Guardião', level:1, art:'sunset', mark:'guardiao'},
  {name:'Selene', role:'Feiticeira', level:1, art:'moon', mark:'feiticeiro'}
];

// Exemplos são montados em memória com as mesmas validações do criador.
function sampleSheet(sample){
 const builds={
  patrulheiro:{first:'Elfo',community:'Silvestre',animal:'Lobo',pet:'Bruma',attack:'Mordida',skill1:'Seguir rastros',skill2:'Guarda noturna',cards:['sabedoria-rastreador-talentoso','falange-movimento-ligeiro']},
  guardiao:{first:'Anão',community:'Montanhesa',cards:['valor-sou-seu-escudo','lamina-turbilhao']},
  feiticeiro:{first:'Humano',community:'Erudita',element:'Fogo',cards:['arcano-caos-liberto','meia-noite-chuva-de-laminas']}
 };
 const c=classes[sample.mark], [weapon,off,armor]=c.gear;
 const draft={...emptyDraft(),id:'exemplo-'+c.id,name:sample.name,job:c.id,sub:0,traits:c.traits,weapon,off,armor,
   potion:potions[0],item:c.items[0],exp0:c.examples[0],exp1:c.examples[1],...builds[c.id]};
 return {...assemble(draft),role:sample.role,example:true};
}
