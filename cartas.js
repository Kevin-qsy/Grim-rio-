'use strict';
const aliases={Osso:'Falange',Sábio:'Sabedoria'};
const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const index=baralho.map(c=>({...c,search:normalize([c.nome,c.dominio,aliases[c.dominio],c.descricao,c.tipo].join(' '))}));
function filterCards(domain,query,level,type){
 const words=normalize(query).split(/\s+/);
 return Object.keys(symbols).filter(name=>!domain||name===domain).map(name=>{
  const cards=index.filter(c=>c.dominio===name&&(!level||c.nivel===Number(level))&&(!type||type===c.tipo)&&words.every(w=>c.search.includes(w)));
  return {name,cards:cards.sort((a,b)=>a.nivel-b.nivel||a.nome.localeCompare(b.nome,'pt-BR'))};
 }).filter(g=>g.cards.length);
}
function tile(c){
 const cost=c.custo_de_troca;
 return '<button class="tile" data-id="'+esc(c.id)+'" aria-haspopup="dialog">'+domainIcon(c.dominio)+
 '<span><small>Nível '+c.nivel+' · '+esc(c.tipo)+'</small><b>'+esc(c.nome)+'</b><small>Troca · '+(cost?cost+' PF':'Sem custo')+'</small></span>'+icon('M9 5l7 7-7 7')+'</button>';
}
function initLibrary(){
 const $=id=>document.getElementById(id);
 const query=$('query'),level=$('level'),type=$('type'),pop=$('pop'),domains=$('domains');
 let domain='',visible=[],position=0;
 for(let i=1;i<=10;i++)level.add(new Option('Nível '+i,i));
 domains.innerHTML=Object.entries(symbols).map(([name,[color]])=>
  '<button style="--tone:'+color+'" data-domain="'+name+'">'+domainIcon(name)+name+'</button>').join('');
 function render(){
  const groups=filterCards(domain,query.value,level.value,type.value);
  visible=groups.flatMap(g=>g.cards);
  for(const btn of domains.children)btn.setAttribute('aria-pressed',String(btn.dataset.domain===domain));
  $('reset').hidden=!(domain||query.value||level.value||type.value);
  $('count').textContent=(domain||'Todos os domínios')+' · '+visible.length+(visible.length===1?' carta':' cartas');
  $('groups').innerHTML=groups.map(({name,cards})=>
   '<section style="--tone:'+symbols[name][0]+'"><h2>'+domainIcon(name)+name+'<small>'+cards.length+'</small></h2><div class="tiles">'+cards.map(tile).join('')+'</div></section>'
  ).join('')||'<div class="empty"><h2>Nenhuma carta encontrada</h2><p>Altere a busca ou limpe os filtros.</p></div>';
 }
 function update(){
  if(domains.getBoundingClientRect().bottom<0)window.scrollTo(0,domains.offsetTop+domains.offsetHeight);
  render();
 }
 domains.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  domain=domain===btn.dataset.domain?'':btn.dataset.domain;
  update();
 };
 query.oninput=level.onchange=type.onchange=update;
 $('reset').onclick=()=>{
  query.value=level.value=type.value=domain='';
  render();
  window.scrollTo(0,0);
  domains.firstElementChild.focus({preventScroll:true});
 };
 function read(i){
  if(!visible[i])return;
  position=i;
  const c=visible[i];
  $('popname').textContent=c.nome;
  $('info').innerHTML=cardBody(c,'Fadiga');
  $('position').textContent=(i+1)+' de '+visible.length;
  $('previous').disabled=i===0;
  $('next').disabled=i===visible.length-1;
  if(!pop.open)pop.showModal();
  $('info').scrollTop=0;
 }
 $('groups').onclick=e=>{
  const btn=e.target.closest('[data-id]');
  if(btn)read(visible.findIndex(c=>c.id===btn.dataset.id));
 };
 $('previous').onclick=()=>read(position-1);
 $('next').onclick=()=>read(position+1);
 $('close').onclick=()=>pop.close();
 pop.onclick=e=>{if(e.target===pop)pop.close()};
 pop.onkeydown=e=>{
  if(e.key==='ArrowLeft')read(position-1);
  if(e.key==='ArrowRight')read(position+1);
 };
 $('top').onclick=()=>{window.scrollTo(0,0);domains.firstElementChild.focus({preventScroll:true})};
 const onScroll=()=>{$('top').hidden=window.scrollY<460};
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('pageshow',()=>{render();onScroll()});
 render();
}
initLibrary();
