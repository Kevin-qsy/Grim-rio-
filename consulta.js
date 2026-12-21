'use strict';
const quick=[
 ['dupla','Ataque em Dupla','#f3c38b','M3 3l4 1 13 14-2 2L4 7ZM14 20l6-6M19 19l3 3M21 3l-4 1-4 5m2 2 5-4ZM9 13l-6 7 2 1 6-6M4 14l6 6'],
 ['foco','Foco','#a1dacf','M2 12Q12-3 22 12Q12 27 2 12ZM12 8a4 4 0 1 0 .01 0Z'],
 ['condicoes','Condições','#c9b7f8','M12 2 3 12l9 10 9-10Z M12 7v6m0 3v.5'],
 ['dano','Dano e armadura','#f1aaa0',symbols.Valor[1]],
 ['alcance','Distâncias','#9fcfff','M2 12h20M7 7l-5 5 5 5m10-10 5 5-5 5M12 4v3m0 10v3'],
 ['repouso','Descansos','#ebce91','M3 20 12 5l9 15H3ZM9 2l3 3 3-3M9 20l3-6 3 6'],
 ['morte','Morte','#b9c5e1','M5 3h14M5 21h14M7 3v4l10 10v4M17 3v4L7 17v4M8 7h8'],
 ['grupo','Teste em grupo','#9cd4a8','M12 3a3 3 0 1 0 .1 0M6 21v-3a6 6 0 0 1 12 0v3M5 6a3 3 0 0 0 0 6M19 6a3 3 0 0 1 0 6M2 19q0-4 3-4m17 4q0-4-3-4']
];
const bookmark=icon('M5 3h14v19l-7-5-7 5Z');
const arrow=icon('M9 5l7 7-7 7');
const byId=new Map(topics.map(t=>[t.id,t]));
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const words=s=>normalize(s).split(' ').filter(w=>!['a','o','os','as','da','de','do','das','dos','em','e','com','um','uma','para','no','na','como'].includes(w)).map(w=>w.length>4?w.replace(/oes$/,'ao').replace(/s$/,''):w);
for(const t of topics){
 t.terms=normalize(t.name+' '+t.keywords);
 t.search=words([t.name,t.keywords,t.summary,t.kind,t.section,...t.body.flat()].join(' ')).join(' ');
}
function matches(q){
 const tokens=words(q);
 const score=t=>Number(normalize(t.name)===normalize(q))*10+tokens.filter(w=>t.terms.includes(w)).length;
 return topics.filter(t=>tokens.every(w=>t.search.includes(w))).sort((a,b)=>score(b)-score(a));
}
function format(block){
 if(Array.isArray(block)){
  const [first,...rows]=block;
  const heads=first.includes('|')&&first.split('|')[0]!=='Quem paga';
  return '<table>'+[first,...rows].map((line,i)=>'<tr>'+line.split('|').map((text,j)=>{
   const tag=(!i&&heads)||!j?'th':'td';
   return '<'+tag+' '+(tag==='th'?'scope="'+(!i&&heads?'col':'row')+'"':'')+'>'+highlight(text)+'</'+tag+'>';
  }).join('')+'</tr>').join('')+'</table>';
 }
 if(block.startsWith('='))return '<aside><b>Exemplo</b>'+highlight(block.slice(1))+'</aside>';
 if(/^\d /.test(block))return '<p class="step"><i>'+block[0]+'</i><span>'+highlight(block.slice(2))+'</span></p>';
 return '<p>'+highlight(block)+'</p>';
}
function content(t){
 const range=t.id==='alcance'?'<div class="range" aria-label="Faixas de alcance em ordem crescente">'+['Corpo a Corpo','Muito Próximo','Próximo','Distante','Muito Distante'].map((n,i)=>'<div><span>'+n+'</span><i style="width:'+(i+1)*19+'%"></i></div>').join('')+'</div>':'';
 return '<div class="origin">'+esc(t.tab)+' · '+esc(t.section)+'</div>'+
 (t.kind?'<b class="kind">'+esc(t.kind)+'</b>':'')+
 '<p class="leadText">'+highlight(t.summary)+'</p>'+range+t.body.map(format).join('')+
 (t.id==='dominios'?'<a href="cartas.html">Consultar cartas de domínio →</a>':'')+
 '<h3>Veja também</h3><div class="related">'+t.related.map(id=>'<button data-topic="'+id+'">'+esc(byId.get(id).name)+'</button>').join('')+'</div>';
}
function initGuide(){
 const $=id=>document.getElementById(id);
 const key='grimorio.v2.favoritos',pop=$('pop'),input=$('search');
 let bookmarks=new Set(),active='Regras',onlySaved=false,trail=[],current;
 try{bookmarks=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
 $('shortcuts').innerHTML=quick.map(([id,title,tone,path])=>'<button data-topic="'+id+'" aria-haspopup="dialog">'+icon(path,tone)+title+'</button>').join('');
 function row(t,context){
  return '<button class="topic" data-topic="'+t.id+'" aria-haspopup="dialog">'+rowLabel(t,context)+'</button>';
 }
 function rowLabel(t,context){
  return '<span>'+esc(t.name)+
   (context?'<small>'+t.tab+' · '+t.section+'</small>':'')+
   (t.kind?'<small class="kind">'+t.kind+'</small>':'')+'</span>'+(bookmarks.has(t.id)?bookmark:'')+arrow;
 }
 function render(){
  const q=input.value.trim(),filtered=!!q||onlySaved;
  $('start').hidden=filtered;
  $('results').hidden=!filtered;
  $('saved').setAttribute('aria-pressed',String(onlySaved));
  for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(b.textContent===active));
  if(filtered){
   const list=matches(q).filter(t=>!onlySaved||bookmarks.has(t.id));
   $('count').textContent=(onlySaved?'Favoritos':'Resultados')+' · '+list.length;
   $('library').innerHTML=list.length?'<div class="panelList">'+list.map(t=>row(t,true)).join('')+'</div>':
    '<p class="empty">'+(onlySaved&&!bookmarks.size?'Abra um tópico e toque em “Favoritar” para guardá-lo aqui.':'Nenhum tópico encontrado. Tente outra palavra ou volte ao índice.')+'</p>';
   return;
  }
  const list=topics.filter(t=>t.tab===active);
  $('library').innerHTML=[...new Set(list.map(t=>t.section))].map((section,i)=>{
   const group=list.filter(t=>t.section===section);
   return '<details '+(!i?'open':'')+'><summary><span>'+esc(section)+'</span><small>'+group.length+'</small>'+arrow+'</summary>'+group.map(t=>row(t,false)).join('')+'</details>';
  }).join('');
 }
 function show(id){
  current=byId.get(id);
  $('popname').textContent=current.name;
  $('info').innerHTML=content(current);
  $('prev').hidden=!trail.length;
  $('source').textContent='Livro básico · p. '+current.page;
  updateSave();
  if(!pop.open)pop.showModal();
  else $('close').focus();
  $('info').scrollTop=0;
 }
 function updateSave(){
  const saved=bookmarks.has(current.id);
  $('save').innerHTML=bookmark+(saved?'Favoritado':'Favoritar');
  $('save').setAttribute('aria-pressed',String(saved));
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-topic]');
  if(!button)return;
  if(pop.open)trail.push(current.id);
  else trail=[];
  show(button.dataset.topic);
 });
 $('prev').onclick=()=>show(trail.pop());
 $('close').onclick=()=>pop.close();
 pop.onclick=e=>{if(e.target===pop)pop.close()};
 $('save').onclick=()=>{
  const id=current.id;
  if(bookmarks.has(id))bookmarks.delete(id);
  else bookmarks.add(id);
  updateSave();
  try{localStorage.setItem(key,JSON.stringify([...bookmarks]))}
  catch{$('source').textContent='Favoritos disponíveis só nesta tela.'}
  const button=$('library').querySelector('[data-topic="'+id+'"]');
  if(button)button.innerHTML=rowLabel(current,onlySaved||!!input.value.trim());
 };
 pop.onclose=()=>{if(onlySaved)render()};
 $('tabs').onclick=e=>{
  const button=e.target.closest('button');
  if(button){active=button.textContent;render()}
 };
 function refresh(){render();window.scrollTo(0,0)}
 input.oninput=refresh;
 $('saved').onclick=()=>{onlySaved=!onlySaved;refresh()};
 $('reset').onclick=()=>{input.value='';onlySaved=false;refresh()};
 render();
}
initGuide();
