'use strict';
const usos = [
 [
  "Correr, Equilibrar-se, Saltar",
  "Uma Agilidade alta significa que você se move rapidamente  mesmo em terreno difícil e reage melhor frente ao perigo.  Você faz testes de Agilidade para escalar uma corda, correr  em direção de cobertura ou saltar de telhado em telhado."
 ],
 [
  "Agarrar, Levantar, Romper",
  "Uma Força alta significa que você se sai melhor em  situações que envolvam proeza física e vigor. Você faz testes  de Força para arrombar uma porta, levantar objetos pesados  ou manter sua posição frente à investida de um oponente."
 ],
 [
  "Esconder-se, Manipular, Manobrar",
  "Uma Acuidade alta significa que você leva jeito com tarefas  que exigem perfeição, furtividade ou controle absoluto. Você  faz testes de Acuidade para usar ferramentas delicadas,  evitar ser percebido ou desferir um golpe impecável."
 ],
 [
  "Perceber, Pressentir, Orientar",
  "Um Instinto alto significa que você tem uma percepção  apurada de seus arredores e uma intuição natural. Você faz  testes de Instinto para pressentir o perigo, notar detalhes  ao seu redor ou perceber um oponente ardiloso."
 ],
 [
  "Comover, Convencer, Enganar",
  "Uma Presença alta significa que você tem personalidade  forte e facilidade para situações sociais. Você faz testes  de Presença para argumentar, intimidar um oponente ou  receber a atenção de uma multidão."
 ],
 [
  "Analisar, Aprender, Lembrar",
  "Um Conhecimento alto significa que você tem acesso a  informações privilegiadas e sabe como usar a mente para  deduzir e inferir fatos. Você faz testes de Conhecimento  para interpretar fatos, enxergar padrões com clareza ou  lembrar-se de informações importantes."
 ]
];

function loadSheet(id){
 const sample=examples.find(x=>'exemplo-'+x.mark===id);
 if(sample)return sampleSheet(sample);
 if(!id)return;
 const data=JSON.parse(localStorage.getItem('grimorio.v2.data'));
 return data?.sheets?.find(s=>s.id===id);
}
const label=(a,b)=>'<div class="datum"><span>'+esc(a)+'</span><b>'+esc(b)+'</b></div>';
const title=t=>'<h2>'+esc(t)+'</h2>';
const chevron=icon('M9 5l7 7-7 7');
const group=(t,html)=>'<section>'+title(t)+html+'</section>';
const note=t=>'<p class="annotation">'+esc(t)+'</p>';
function profile(s){
 return '<header id="perfil" tabindex="-1"><div class="identity">'+
 '<svg class="crest" aria-hidden="true"><use href="assets/brasoes.svg#'+esc(s.mark)+'"/></svg>'+
 '<div><h1>'+esc(s.name)+'</h1><div class="vocation">'+esc(s.role)+' · '+esc(s.subclass)+(s.multi?'<br>'+esc(classes[s.multi.job].name)+' · '+esc(classes[s.multi.job].subs[s.multi.sub].name):'')+'</div>'+
 '<div class="heritage">'+esc(s.ancestry.join(' e '))+' · '+esc(s.community)+'</div></div>'+
 '<div class="rank"><span>Nível</span><b>'+esc(s.level)+'</b></div></div>'+
 '<div class="domains">'+s.domains.map(n=>'<span>'+domainIcon(n)+esc(n)+'</span>').join('')+'</div></header>';
}
function defenses(st){
 function shield(name,v,path){
  return '<div class="shield"><div><svg viewBox="0 0 88 88" aria-hidden="true"><path d="'+path+'"/><path transform="translate(5 5) scale(.886)" d="'+path+'"/></svg><b>'+esc(v)+'</b></div><span>'+name+'</span></div>';
 }
 return '<section class="defenses" aria-label="Defesas">'+
 shield('Evasão',st.evasion,'M44 3 70 15 81 72 44 84 7 72 18 15Z')+
 shield('Armadura',st.defense,'M44 3Q58 15 79 14L75 53Q71 71 44 85Q17 71 13 53L9 14Q30 15 44 3Z')+'</section>';
}
function attributes(s){
 return '<section class="attributes" aria-label="Atributos">'+traits.map((t,i)=>
 '<button data-trait="'+i+'" aria-haspopup="dialog"><span>'+t+'</span><b>'+esc(signed(s.stats.attributes[t]))+'</b><small>'+usos[i][0].split(', ').join('<br>')+'</small></button>'
 ).join('')+'</section>';
}
function health(st){
 const [lo,hi]=st.thresholds;
 return group('Saúde e dano','<div class="damage">'+
 ['Menor','Maior','Grave'].map((t,i)=>'<div><span>Dano '+t.toLowerCase()+'</span><b>'+esc(['Até '+(lo-1),lo+' a '+(hi-1),hi+' ou mais'][i])+'</b><small>'+(i+1)+' PV</small></div>').join(chevron)+
 '</div><div class="maximum">'+label('Vida máxima',st.hp+' PV')+label('Fadiga máxima',st.stress+' PF')+'</div>');
}
const expList=list=>'<div class="experiences">'+list.map(e=>label(e.name,signed(e.bonus))).join('')+'</div>';
function splitPower(text){
 const m=text.match(/^([^:\n]+?)(?::| — )\s*([\s\S]+)$/);
 return m?[m[1],m[2]]:['Habilidade',text];
}
function expandable(t){
 const [name,body]=splitPower(t);
 return '<details><summary>'+esc(name)+chevron+'</summary>'+rules(body)+'</details>';
}
function powersFor(s){
 // Fichas antigas guardavam resumos. Consulte o texto integral pelo nome das escolhas.
 const c=classes[s.mark],subclass=c.subs.find(x=>x.name===s.subclass);
 const [first,second=first]=s.ancestry;
 const known=s.features;
 return {hope:c.hope||s.hopePower,role:c.features,sub:(subclass?.power||known.at(-4)).split('\n\n'),
  first:ancestries[first]?.[0]||known.at(-3),second:ancestries[second]?.[1]||known.at(-2),
  community:communities[s.community]||known.at(-1)};
}
function hope(t){
 const [name,body]=splitPower(t);
 return group('Habilidade de Esperança','<div class="hope"><h3>'+esc(name)+'</h3><span>3 Esperanças</span></div>'+rules(body));
}
function abilitiesSection(s,p){
 const extra=s.extra||{};
 function block(name,list,more=''){
  return '<div class="source"><h3>'+esc(name)+'</h3>'+more+list.map(expandable).join('')+'</div>';
 }
 const principles=[extra.value1,extra.value2,extra.value3].filter(Boolean);
 const [first,second]=s.ancestry;
 const pet=s.companion,m=s.multi,other=m&&classes[m.job];
 const petInfo=m?.job==='patrulheiro'?m.extra:extra;
 const upgraded=job=>(s.learned||[]).filter(x=>x.job===job).map(x=>block(growth.stages[x.rank]+' · '+classes[job].name,x.powers)).join('');
 const classNote=job=>s.level===1?'':({
  bardo:label('Dado de Inspiração',s.learned.some(x=>x.job==='bardo'&&x.rank===2)&&((s.mark==='bardo'?s.initial.sub:m?.sub)===1)?'d10':s.level>=5?'d8':'d6'),
  guardiao:label('Dado de Determinação',s.level>=5?'d6':'d4'),
  ladino:label('Ataque furtivo',growth.tier(s.level)+'d6'),
  serafim:label('Dados de Oração',s.stats.attributes['Força']+'d4')
 }[job]||'');
 return '<section id="habilidades" tabindex="-1">'+title('Habilidades')+
 (s.spell?label('Conjuração',s.spell+' '+signed(s.stats.attributes[s.spell])):'')+
 block('Classe · '+s.role,p.role,classNote(s.mark)+(extra.pattern?label('Padrões Estranhos',extra.pattern):''))+
 block('Subclasse · '+s.subclass,p.sub,extra.element?label('Elemento',extra.element):'')+
 upgraded(s.mark)+
 (m?block('Multiclasse · '+other.name,other.features,classNote(m.job)+(m.extra.pattern?label('Padrões Estranhos',m.extra.pattern):'')+
  (other.spell?label('Conjuração',other.spell+' '+signed(s.stats.attributes[other.spell])):''))+
  block('Subclasse · '+other.subs[m.sub].name,other.subs[m.sub].power.split('\n\n'),m.extra.element?label('Elemento',m.extra.element):'')+upgraded(m.job):'')+
 (second?block('Ancestralidade · '+first,[p.first])+block('Ancestralidade · '+second,[p.second],extra.breath?label('Elemento do sopro',extra.breath):''):
 block('Ancestralidade · '+first,[p.first,p.second],extra.breath?label('Elemento do sopro',extra.breath):''))+
 block('Comunidade · '+s.community,[p.community],principles.length?note('Princípios · '+principles.join(' · ')):'')+
 (pet?'<div class="source"><h3>Companheiro animal</h3><h4>'+esc(petInfo.pet)+' · '+esc(petInfo.animal)+'</h4>'+
 label('Evasão',pet.evasion)+label(pet.attack,pet.damage+' · '+pet.range)+label('Fadiga máxima',pet.stress??3)+expList(pet.experiences)+
 [...new Set(s.petTraining||[])].map(i=>expandable(petPowers[i])).join('')+'</div>':'')+'</section>';
}
function gearPower(x){
 return x.habilidade?'<p class="effect"><b>'+esc(x.habilidade.nome)+'</b> · '+highlight(x.habilidade.descricao)+'</p>':'';
}
function weaponBlock(x,i,st){
 return '<article class="weapon"><div class="overline">'+(i?'Secundária':'Principal')+' · '+esc(x.empunhadura)+'</div>'+
 '<h3>'+esc(x.nome)+'</h3><div class="strike">'+
 label('Atributo',x.atributo+' '+signed(st.attributes[x.atributo]))+label('Alcance',x.alcance)+
 label('Dano',(st.proficiency>1?st.proficiency:'')+x.dano.expressao+' '+x.dano.tipos.join('/'))+'</div>'+gearPower(x)+'</article>';
}
function equipmentSection(s){
 const st=s.stats,arms=s.equipment.filter(x=>x.dano);
 const worn=s.unarmored?{nome:'Armadura corporal',armadura_base:3+st.attributes['Força'],limiares_base:{inferior:s.armorLimits?.[0]??9,superior:s.armorLimits?.[1]??19}}:s.equipment.find(x=>!x.dano);
 return '<div id="equipamentos" tabindex="-1">'+group('Armas ativas',label('Proficiência',st.proficiency)+
 arms.map((x,i)=>weaponBlock(x,i,st)).join('')+
 (st.physicalBonus?note('Treinamento de Combate · +'+st.physicalBonus+' ao dano físico.'):'')+
 (st.meleeBonus?note('Par · +'+st.meleeBonus+' ao dano da arma principal em corpo a corpo.'):'')
 )+group('Armadura ativa','<h3>'+esc(worn.nome)+'</h3>'+
 (s.unarmored?note('Carta de Valor · Sem armadura equipada'):'')+
 '<div class="strike">'+label('Limiares base',worn.limiares_base.inferior+' / '+worn.limiares_base.superior)+label('Armadura base',worn.armadura_base)+'</div>'+gearPower(worn))+
 group('Inventário','<ul class="inventory">'+s.inventory.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>')+'</div>';
}
function cardsSection(s){
 const render=active=>s.cards.map((x,i)=>!s.hand||s.hand.includes(x.id)===active?
 '<button class="domainCard" aria-haspopup="dialog" data-card="'+i+'">'+domainIcon(x.dominio)+
 '<span><small>'+esc(x.dominio)+' · '+esc(x.tipo)+' · Nível '+esc(x.nivel)+'</small><b>'+esc(x.nome)+'</b>'+
 '<small>Troca · '+(x.custo_de_troca?esc(x.custo_de_troca)+' de Fadiga':'Sem custo')+'</small></span>'+chevron+'</button>':'').join('');
 return '<section id="cartas" tabindex="-1">'+title('Cartas de domínio')+
  (s.hand?'<h3 class="pile">Mão · '+s.hand.length+'/5</h3>':'')+render(true)+
  (s.hand?'<h3 class="pile">Reserva · '+(s.cards.length-s.hand.length)+'</h3>'+render(false):'')+'</section>';
}
function sheetHTML(s){
 const powers=powersFor(s);
 return profile(s)+'<div class="sheetBody">'+defenses(s.stats)+attributes(s)+
 '<div class="column left"><div id="summary">'+health(s.stats)+hope(powers.hope)+group('Experiências',expList(s.experiences))+'</div>'+
 abilitiesSection(s,powers)+'</div><div class="column right">'+equipmentSection(s)+cardsSection(s)+'</div></div>'+
 '<div class="levelActions">'+
 (s.levels?.length?'<button data-up="history">Histórico de evolução</button>':'')+
 (s.level<10?'<button data-up="start" class="primary">'+icon('M5 15l7-7 7 7M5 9l7-7 7 7M12 8v14')+'Upar personagem</button>':'<b>Nível máximo · 10</b>')+
 '</div><p id="levelStatus" role="status"></p>';
}


function initViewer(){
 const get=id=>document.getElementById(id);
 const sheet=get('sheet'),pop=get('pop'),nav=get('shortcuts');
 const links=[...nav.querySelectorAll('button')];
 let current;
 function draw(){
  if(pop.open)pop.close();
  if(get('levelUp').open)get('levelUp').close();
  try{
   current=loadSheet(decodeURIComponent(location.hash.slice(1)));
   if(!current||!Object.hasOwn(classes,current.mark))throw Error('missing');
   sheet.innerHTML=sheetHTML(current);
   sheet.style.setProperty('--tone',classes[current.mark].color);
   get('kind').textContent=current.example?'Ficha de exemplo':current.archived?'Ficha arquivada':'Ficha de personagem';
   document.querySelector('.ribbon a').href=current.archived?'./#arquivadas':'./';
   document.title=current.name+' · Grimório';
   nav.hidden=false;
   updateNav();
  }catch{
   nav.hidden=true;
   document.title='Ficha indisponível · Grimório';
   sheet.innerHTML='<div class="missing"><h1>Ficha indisponível</h1><p>Não foi possível abrir esta ficha. As fichas ficam no navegador em que foram criadas.</p><a href="./">Voltar ao Hub</a></div>';
  }
 }
 function show(title,body){
  get('popname').textContent=title;
  get('info').innerHTML=body;
  pop.showModal();
  get('info').scrollTop=0;
 }
 sheet.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const {trait,card,up}=button.dataset;
  if(up)return openEvolution(current,up,after=>{
   history.replaceState(null,'','#'+encodeURIComponent(after.id));
   draw();
   get('levelStatus').textContent=after.name+' · Nível '+after.level+' salvo.';
   get('levelStatus').scrollIntoView({block:'center'});
  });
  if(card!==undefined){
   const saved=current.cards[+card];
   const x=catalogo.cartas.find(c=>c.id===saved.id)||saved;
   show(x.nome,cardBody(x,'Fadiga'));
  }
  if(trait!==undefined){
   const i=+trait,t=traits[i],v=current.stats.attributes[t],base=current.baseTraits[i];
   show(t+' '+signed(v),'<h3>'+usos[i][0]+'</h3>'+rules(usos[i][1])+
    (v!==base?label('Valor base',signed(base))+label('Equipamentos e cartas',signed(v-base)):'')+
    (current.marked?.includes(i)?note('Atributo marcado até o próximo patamar.'):'')+
    (current.spell===t?note('Atributo de conjuração de '+current.role):''));
  }
 });
 get('close').onclick=()=>pop.close();
 pop.addEventListener('click',e=>{if(e.target===pop)pop.close()});
 function updateNav(){
  if(nav.hidden||!nav.offsetWidth)return;
  const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3;
  const active=atEnd?links.at(-1):links.filter(b=>get(b.dataset.section).getBoundingClientRect().top<innerHeight*.31).at(-1)||links[0];
  for(const b of links){
   if(b===active)b.setAttribute('aria-current','location');
   else b.removeAttribute('aria-current');
  }
 }
 nav.addEventListener('click',e=>{
  const id=e.target.closest('button')?.dataset.section;
  if(!id)return;
  get(id).focus({preventScroll:true});
  if(id==='perfil')window.scrollTo(0,0);
  else get(id).scrollIntoView({block:'start'});
  updateNav();
 });
 window.addEventListener('scroll',updateNav,{passive:true});
 window.addEventListener('resize',updateNav);
 sheet.addEventListener('toggle',updateNav,true);
 window.addEventListener('hashchange',()=>{window.scrollTo(0,0);draw()});
 draw();
}
initViewer();
