'use strict';
const $=id=>document.getElementById(id);
const key='grimorio.v2.data';
const page=$('page'), pop=$('pop');
let d,filter='',editing=false,revision,locked=false,decide;
const titles=['Nome','Classe','Subclasse','Herança','Atributos','Equipamentos','Experiências','Cartas de domínio','Revisão'];
const read=()=>JSON.parse(localStorage.getItem(key)||'{"sheets":[]}');
function persist(final=false){
 try{
  const db=read();
  if(locked||db.draft?.revision!==revision||db.sheets.some(x=>x.id===d.id))throw Error('conflict');
  if(final){db.sheets.push(assemble(d));delete db.draft}
  else{d.revision=crypto.randomUUID();db.draft=d}
  localStorage.setItem(key,JSON.stringify(db));
  revision=d.revision;
  $('status').hidden=true;
  return true;
 }catch(e){
  locked=e.message==='conflict';
  $('status').textContent=locked?'O rascunho mudou em outra aba. Volte ao Hub e retome a versão atual.':'Não foi possível salvar neste navegador. Confira as permissões e o espaço do armazenamento local.';
  $('status').hidden=false;
  if(final)window.scrollTo(0,0);
  return false;
 }
}
function home(){location.replace('./')}
function modal(title,content,label='',fn=null,cancel=false){
 pop.classList.remove('wide');
 $('popname').textContent=title;
 $('info').innerHTML=content;
 $('decision').innerHTML=label?((cancel?'<button data-do="cancel">Cancelar</button>':'')+'<button class="primary" data-do="confirm">'+label+'</button>'):'';
 decide=fn;
 if(!pop.open)pop.showModal();
 $('info').scrollTop=0;
}
function warn(list,fn){
 if(!list.length){fn();return}
 modal('Confirmar alteração','<p>Estas escolhas serão removidas ou substituídas:</p><ul>'+list.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p>As outras escolhas serão mantidas.</p>','Confirmar',fn,true);
}
function action(type,label,v='',style='text',extra=''){
 return '<button class="'+style+'" data-do="'+type+'" data-value="'+esc(v)+'" '+extra+'>'+label+'</button>';
}
const crest=c=>'<svg class="crest" style="--tone:'+c.color+'" aria-hidden="true"><use href="assets/brasoes.svg#'+c.id+'"/></svg>';
const stats=(pairs,style='')=>'<div class="stats '+style+'">'+pairs.map(([k,v])=>'<div><small>'+esc(k)+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div>';
const panel=html=>'<div class="panel">'+html+'</div>';
const desc=content=>'<p class="description">'+esc(content)+'</p>';
const fold=(title,body)=>'<details><summary>'+esc(title)+'</summary>'+body+'</details>';
const lead=(name,body='')=>'<div class="lead"><span class="eyebrow">'+(d.step?'Etapa '+String(d.step).padStart(2,'0')+' de 08':'Nova ficha · Nível 1')+'</span><h1>'+esc(name)+'</h1>'+(body?desc(body):'')+'</div>';
function input(k,label,placeholder){
 return '<label>'+esc(label)+'<input data-key="'+k+'" maxlength="'+(k==='name'?50:100)+'" type="text" autocomplete="off" placeholder="'+esc(placeholder)+'" value="'+esc(d[k])+'"></label>';
}
function select(k,label,opts,placeholder='Selecione',disable=false){
 return '<label>'+esc(label)+'<select data-key="'+k+'" '+(disable?'disabled':'')+'><option value="">'+esc(placeholder)+'</option>'+opts.map(opt=>{
 const [v,n]=Array.isArray(opt)?opt:[opt,opt];
 return '<option value="'+esc(v)+'" '+(d[k]===v?'selected':'')+'>'+esc(n)+'</option>'
 }).join('')+'</select></label>';
}
const fields=arr=>arr.map(([k,l,o])=>Array.isArray(o)?select(k,l,o):input(k,l,o)).join('');
function guide(){
 modal('Guia de classes e subclasses',Object.values(classes).map(c=>fold(c.name+' ('+c.en+')',
 '<small>Domínios · '+c.domains.map(x=>x+' ('+domainEN[x]+')').join(' e ')+'</small><h3>Foco da classe</h3>'+desc(c.focus)+c.subs.map(s=>'<h3>'+s.name+' ('+s.en+')</h3>'+desc(s.focus)).join(''))).join(''));
}
function powers(c){
 return '<div class="label">Habilidade de Esperança</div>'+ability(c.hope)+'<div class="label">Habilidades de classe</div>'+c.features.map(ability).join('')+terminology;
}
function subScreen(){
 const c=job(d),extra=specialFields(d);
 return lead('Escolha sua subclasse',c.name+' · '+(c.spell?'Conjuração com '+c.spell:'Sem atributo de conjuração'))+
 '<div class="stack"><div class="pair subclasses">'+c.subs.map((s,i)=>
 '<article class="panel'+(d.sub===i?' selected':'')+'"><h2>'+s.name+'</h2>'+desc(s.focus)+
 '<div class="label">Habilidades fundamentais</div>'+abilities(s.power)+
 action('sub',d.sub===i?'✓ Subclasse escolhida':'Escolher subclasse',i,d.sub===i?'primary':'outline','aria-pressed="'+(i===d.sub)+'" aria-label="Escolher '+s.name+'"')+'</article>').join('')+
 '</div>'+terminology+(extra.length?panel('<h2>'+ (companion(d)?'Companheiro':'Escolha adicional')+'</h2>'+fields(extra)):'')+'</div>';
}
const pickLabel={first:'Ancestralidade',second:'Segunda linhagem',community:'Comunidade',weapon:'Arma principal',off:'Arma secundária',armor:'Armadura'};
let picking;
const norm=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
function pickerButton(k,title=pickLabel[k]){
 return action('openPicker',(d[k]?'<span>'+esc(d[k])+'</span>Trocar':'Escolher '+title.toLowerCase())+icon('M9 5l7 7-7 7'),k,'outline choose','aria-label="'+(d[k]?'Trocar '+title.toLowerCase()+' · '+esc(d[k]):'Escolher '+title.toLowerCase())+'" aria-haspopup="dialog"');
}
function lineagePowers(k,name){
 if(k==='community')return ability(communities[name]);
 if(!d.mixed)return ancestries[name].map(ability).join('');
 const idx=k==='first'?0:1;
 return '<div class="label">'+(idx+1)+'ª habilidade</div>'+ability(ancestries[name][idx]);
}
function heritageScreen(){
 const field=k=>pickerButton(k,d.mixed&&k==='first'?'Primeira linhagem':pickLabel[k])+(d[k]?desc(origins[d[k]])+lineagePowers(k,d[k]):'');
 return lead('Defina sua herança','A ancestralidade representa sua linhagem. A comunidade mostra onde você cresceu.')+
 '<div class="pair">'+panel('<h2>Ancestralidade</h2>'+field('first')+
 action('mixed',d.mixed?'Usar uma ancestralidade':'Combinar duas ancestralidades')+
 (d.mixed?desc('Combine com o mestre a primeira habilidade de uma linhagem e a segunda de outra.')+field('second'):'')+
 fields(heritageFields(d).filter(x=>x[0]==='breath')))+
 panel('<h2>Comunidade</h2>'+field('community')+fields(heritageFields(d).filter(x=>x[0]!=='breath')))+'</div>'+terminology;
}
function heritageOptions(k){
 const names=Object.keys(k==='community'?communities:ancestries).filter(n=>k==='community'||!d.mixed||n!==d[k==='first'?'second':'first']);
 return '<div class="pair choices">'+names.map(n=>
 '<article data-option class="panel'+(d[k]===n?' selected':'')+'"><h2>'+n+'</h2>'+desc(origins[n])+lineagePowers(k,n)+
 action('choose',d[k]===n?'✓ Seleção atual':'Escolher '+n,n,'outline')+'</article>').join('')+'</div>';
}
const equipment=k=>k==='armor'?armor:k==='weapon'?weapons(d):secondary;
function gearFilters(items){
 return [['atributo','Atributo'],['empunhadura','Empunhadura'],['tipo','Dano']].map(([prop,label])=>{
 const values=[...new Set(items.flatMap(x=>prop==='tipo'?x.dano.tipos:x[prop]))];
 return values.length<=1?'':'<select aria-label="'+label+'" data-prop="'+prop+'"><option value="">'+label+'</option>'+values.map(v=>'<option>'+esc(v)+'</option>').join('')+'</select>';
 }).join('');
}
const gearAbility=x=>x.habilidade?ability(x.habilidade.nome+': '+x.habilidade.descricao):'';
function gearTable(k){
 const isArmor=k==='armor';
 const headers=isArmor?['Armadura','Base','Limiares']:['Arma','Atributo','Alcance','Dano','Empunhadura'];
 return (k==='off'&&!needOff(d)?action('choose','Sem arma secundária','','outline'):'')+
 '<table><thead><tr>'+headers.concat('Seleção').map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead>'+
 equipment(k).map(x=>{
  const cols=isArmor?[x.armadura_base,x.limiares_base.inferior+' / '+x.limiares_base.superior]:[x.atributo,x.alcance,x.dano.expressao+' '+x.dano.tipos.join('/'),x.empunhadura];
  return '<tbody data-option data-name="'+esc(x.nome)+'"><tr><th scope="row">'+esc(x.nome)+'</th>'+
  cols.map((v,i)=>'<td data-label="'+headers[i+1]+'">'+esc(v)+'</td>').join('')+
  '<td>'+action('choose',d[k]===x.nome?'✓ Atual':'Escolher',x.nome,d[k]===x.nome?'primary':'outline','aria-label="Escolher '+esc(x.nome)+'"')+'</td></tr>'+
  (x.habilidade?'<tr><td colspan="'+(headers.length+1)+'">'+fold(x.habilidade.nome,rules(x.habilidade.descricao))+'</td></tr>':'')+'</tbody>';
 }).join('')+'</table>';
}
function openPicker(k){
 picking=k;
 const gear=['weapon','off','armor'].includes(k);
 const title=d.mixed&&k==='first'?'Primeira linhagem':pickLabel[k];
 modal(title,'<div class="search"><input type="search" aria-label="Buscar" placeholder="Buscar por nome ou habilidade">'+
 (gear&&k!=='armor'?gearFilters(equipment(k)):'')+'</div><div id="results">'+(gear?gearTable(k):heritageOptions(k))+'</div><p id="noMatch" role="status" hidden>Nenhuma opção encontrada. Tente outra busca.</p>');
 pop.classList.add('wide');
}
function filterOptions(){
 const term=norm(pop.querySelector('input[type=search]').value.trim());
 const filters=[...pop.querySelectorAll('[data-prop]')].filter(f=>f.value);
 let count=0;
 pop.querySelectorAll('[data-option]').forEach(row=>{
  const x=filters.length?byName(equipment(picking),row.dataset.name):null;
  row.hidden=!norm(row.textContent).includes(term)||filters.some(f=>f.dataset.prop==='tipo'?!x.dano.tipos.includes(f.value):x[f.dataset.prop]!==f.value);
  if(!row.hidden)count++;
 });
 $('noMatch').hidden=count>0;
 $('info').scrollTop=0;
}
pop.addEventListener('input',e=>{if(e.target.closest('.search'))filterOptions()});
function choose(v){
 pop.close();
 if(['weapon','off','armor'].includes(picking))updateGear({[picking]:v});
 else apply({[picking]:v});
}


function classInfo(c){
 modal('Detalhes da classe',crest(c)+'<h2>'+c.name+'</h2><p style="text-align:center">'+c.domains.join(' e ')+'</p>'+stats([['Evasão',c.ev],['PV iniciais',c.hp]],'two')+powers(c),'Escolher classe',()=>pickClass(c));
}
function pruneCards(next,losses){
 const permitted=deck(next).map(x=>x.id);
 const keep=next.cards.filter(id=>permitted.includes(id)).slice(0,cardLimit(next));
 losses.push(...choices(d).filter(card=>!keep.includes(card.id)).map(card=>card.nome));
 next.cards=keep;
 if(!hasBodyArmor(next))next.unarmored=false;
}
function pickClass(c){
 if(c.id===d.job)return go(editing?8:2);
 const next={...d,job:c.id,sub:null,item:''},losses=[];
 if(sub(d))losses.push('Subclasse e opções de '+sub(d).name);
 if(d.item)losses.push(d.item);
 if(carries(d)&&!carries(next)&&d.carrier)losses.push(d.carrier);
 if(d.weapon&&!byName(weapons(next),d.weapon)){losses.push(d.weapon);next.weapon=''}
 if(d.off&&next.weapon&&!mayOff(next)){losses.push(d.off);next.off=''}
 pruneCards(next,losses);
 warn(losses,()=>{d=next;go(2)});
}
function pickSub(index){
 const next={...d,sub:index},losses=[];
 if(sub(d)&&d.sub!==index&&specialFields(d).some(([k])=>d[k]))losses.push('Opções específicas de '+sub(d).name);
 pruneCards(next,losses);
 warn(losses,()=>{d=next;persist();render(true)});
}
function nameScreen(){
 return '<div class="intro">'+lead('Como se chama seu personagem?')+panel(input('name','Nome do personagem','Digite um nome')+'<p><small>Você poderá mudar o nome na revisão. O rascunho fica neste navegador.</small></p>')+'</div>';
}
function classScreen(){
 return lead('Escolha sua classe','Toque em um brasão para consultar as habilidades. O guia compara os estilos de jogo.')+'<div class="grid">'+Object.values(classes).map(c=>action('class',crest(c)+'<span class="section">'+c.name+'</span><small>'+c.domains.join(' · ')+'</small>',c.id,'option'+(d.job===c.id?' selected':''),'style="--tone:'+c.color+'" aria-haspopup="dialog"')).join('')+'</div>';
}

function remaining(){
 const pool=[...values];for(const n of d.traits)if(pool.includes(n))pool.splice(pool.indexOf(n),1);
 return pool;
}
function traitsScreen(){
 const pool=remaining();
 return lead('Distribua os atributos','Use +2, +1, +1, 0, 0 e −1 uma vez cada. Libere um valor para movê-lo.')+
 '<div class="stack">'+panel('<div class="row distribute">'+action('suggestTraits',icon('M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z')+'Usar distribuição sugerida','','primary')+action('clearTraits',icon('M4 10a8 8 0 1 1 1 7M4 4v6h6')+'Limpar','','outline')+'</div><small>'+(pool.length?'Disponíveis · '+pool.map(signed).join('   '):'Distribuição completa')+'</small>')+
 '<div class="pair">'+traits.map((t,i)=>'<label class="trait panel"><span><b>'+t+'</b><small>'+actions[i]+'</small></span><select aria-label="'+t+'" data-trait="'+i+'"><option value="">—</option>'+[2,1,0,-1].map(n=>'<option value="'+n+'" '+(d.traits[i]===n?'selected':pool.includes(n)?'':'disabled')+'>'+signed(n)+'</option>').join('')+'</select></label>').join('')+'</div></div>';
}
function gearText(x){
 if(!x)return '';
 const base=x.dano?[x.atributo,x.alcance,x.dano.expressao+' '+x.dano.tipos.join('/'),x.empunhadura].join(' · '):'Armadura base '+x.armadura_base+' · Limiares base '+x.limiares_base.inferior+' / '+x.limiares_base.superior;
 return desc(base)+gearAbility(x)+(/Fadiga|\bPF\b/.test(x.habilidade?.descricao)?terminology:'');
}
function gearScreen(){
 const c=job(d),st=compute({...d,unarmored:false});
 return lead('Escolha o equipamento','Patamar 1 · '+(c.spell?'Você pode usar armas físicas ou mágicas.':c.id==='guerreiro'?'Treino de combate permite ignorar a exigência de mãos.':'Armas mágicas exigem um atributo de conjuração.'))+
 '<div class="stack">'+panel('<div class="row"><h2>Armas e proteção</h2>'+action('gear',icon('M4 12l5 5L20 6')+'Usar equipamentos sugeridos','','primary')+'</div>'+
 ['weapon','off','armor'].map(k=>{
  const unavailable=k==='off'&&!mayOff(d);
  return '<div class="slot"><h3>'+pickLabel[k]+'</h3>'+(unavailable?desc(d.weapon?'A arma principal ocupa as duas mãos.':'Escolha a arma principal primeiro.'):pickerButton(k)+gearText(byName(equipment(k),d[k])))+'</div>';
 }).join('')+
 (d.armor?stats([['Evasão',st.evasion],['Armadura',st.defense],['Limiares',st.thresholds.join(' / ')]]):''))+
 panel('<h2>Inventário inicial</h2>'+desc([...baseItems,...(d.community==='Nômade'?['Mochila nômade']:[])].join(' · '))+
 select('potion','Poção',potions)+desc('Vida recupera 1d4 PV. Vigor remove 1d4 Estresses.')+select('item','Item de '+c.name,c.items)+(d.item.length>26?desc(d.item):'')+(carries(d)?input('carrier','Onde carrega suas magias?',d.job==='mago'?'Tomo, cartas de tarô…':'Cancioneiro, diário…'):'') )+'</div>';
}
function experienceScreen(){
 return lead('Conte suas experiências','Descreva dois conhecimentos específicos adquiridos na sua história. Cada um começa com +2.')+
 '<div class="stack">'+[0,1].map(i=>panel(input('exp'+i,'Experiência '+(i+1)+' · '+(d.first==='Clank'&&d.bonus===String(i)?'+3':'+2'),job(d).examples[i])+
 fold('Sugestões de '+job(d).name,'<div class="ideas">'+job(d).examples.map((t,j)=>action('example',esc(t),i+'-'+j,'outline')).join('')+'</div>'))).join('')+
 (d.first==='Clank'?panel(select('bonus','Projeto intencional · qual experiência recebe +1?',[['0','Experiência 1'],['1','Experiência 2']])):'')+'</div>';
}
function domainScreen(){
 const limit=cardLimit(d),cards=choices(d);
 return lead('Cartas de domínio',knowledge(d)?'Promissor concede uma carta adicional. Escolha três cartas de nível 1.':'Escolha duas cartas de nível 1. Elas podem ser do mesmo domínio.')+
 '<div class="stack">'+(hasBodyArmor(d)?'<fieldset><legend>Armadura corporal</legend><label><input type="checkbox" id="natural" '+(d.unarmored?'checked':'')+'>Usar a carta e guardar a armadura</label><small>O bônus da carta só se aplica sem armadura equipada.</small></fieldset>':'')+'<div class="filters">'+['',...job(d).domains].map(x=>action('filter',x||'Todas',x,'','aria-pressed="'+(filter===x)+'"')).join('')+'</div>'+
 '<small>'+cards.length+' de '+limit+' selecionadas'+(cards.length?' · '+cards.map(x=>esc(x.nome)).join(', '):'')+'</small><div class="pair spells">'+deck(d).filter(x=>!filter||x.dominio===filter).map(x=>{
 const chosen=d.cards.includes(x.id);
 return '<div class="panel'+(chosen?' selected':'')+'">'+cardMeta(x)+'<h2>'+esc(x.nome)+'</h2>'+exchange(x)+'<div class="row">'
+action('read','Ver carta',x.id)+action('pick',chosen?'Remover':'Selecionar',x.id,'primary',!chosen&&cards.length>=limit?'disabled':'')+'</div></div>';
 }).join('')+'</div></div>';
}
function review(){
 const sheet=assemble(d),s=sheet.stats,c=job(d);
 const block=(n,title,content)=>panel('<div class="row"><h2>'+title+'</h2>'+action('edit','Editar',n,'text','aria-label="Editar '+title+'"')+'</div>'+content);
 return lead('Revise seu personagem','Confira as escolhas de nível 1 antes de salvar neste navegador.')+'<div class="stack review">'+
 block(0,'Nome',desc(sheet.name))+
 block(1,'Classe',desc(c.name+' · '+(c.spell?'Conjuração com '+c.spell:'Sem conjuração'))+fold('Habilidades de classe',powers(c)))+
 block(2,'Subclasse',desc(sheet.subclass)+specialFields(d).map(([k,label])=>desc(label+' · '+d[k])).join('')+fold('Habilidades da subclasse',abilities(sub(d).power)))+
 block(3,'Herança',desc(sheet.ancestry.join(' e ')+' · '+d.community)+heritageFields(d).map(([k,label])=>desc(label+' · '+d[k])).join('')+fold('Habilidades de herança',sheet.features.slice(-3).map(ability).join('')))+
 block(4,'Atributos',stats(traits.map((t,i)=>[t,signed(s.attributes[t])]))+traits.map((t,i)=>d.traits[i]!==s.attributes[t]?desc(t+' base '+signed(d.traits[i])+' · ajuste de equipamento −1'):'').join(''))+
 panel('<h2>Recursos e defesa</h2>'+stats([['Vida',s.hp],['Estresse',s.stress],['Evasão',s.evasion],['Armadura',s.defense],['Limiares',s.thresholds.join(' / ')]],'resources')+desc('Proficiência +1'+(s.physicalBonus?' · +1 de dano físico':'')+(s.meleeBonus?' · +2 de dano da arma principal em corpo a corpo':'')))+
 block(5,'Equipamentos',desc(sheet.equipment.map(x=>x.nome).concat(sheet.unarmored?['Armadura corporal (carta)']:[]).join(' · '))+fold('Detalhes dos equipamentos',sheet.equipment.map(x=>'<h3>'+esc(x.nome)+'</h3>'+gearText(x)).join(''))+'<h3>Inventário</h3>'+desc(sheet.inventory.join(' · ')))+
 block(6,'Experiências',sheet.experiences.map(x=>desc(x.name+' +'+x.bonus)).join(''))+
 block(7,'Domínios e cartas',desc(sheet.domains.join(' e '))+sheet.cards.map(x=>fold(x.nome,cardBody(x))).join(''))+
 '<small>Conteúdo de fã independente para Daggerheart, da Darrington Press. Conteúdo em português baseado no <a href="https://www.daggerheart.com/srd/" target="_blank" rel="noopener">SRD</a> e nos arquivos do projeto. Sem endosso oficial.</small></div>';
}
const screens=[nameScreen,classScreen,subScreen,heritageScreen,traitsScreen,gearScreen,experienceScreen,domainScreen,review];
function controls(){
 const n=d.step,msg=pending(d,n);
 $('hint').textContent=n===7?choices(d).length+' de '+cardLimit(d)+' cartas selecionadas':msg;
 $('next').disabled=!!msg||locked;
 $('next').textContent=n===8?'Salvar personagem':editing&&firstInvalid(d)===8?'Voltar à revisão':n===0?'Começar':n===7?'Revisar':'Continuar';
 $('prev').textContent=n===0?'Voltar ao Hub':'Voltar';
}
function render(preserve=false){
 const y=window.scrollY;
 $('who').textContent=d.step?d.name:'Criar ficha';
 $('guide').hidden=![1,2].includes(d.step);
 $('progress').innerHTML=Array.from({length:8},(_,i)=>'<i class="'+(i<d.step?'done':'')+'"></i>').join('');
 document.title=titles[d.step]+' · Grimório';
 page.innerHTML=screens[d.step]();
 controls();
 if(!preserve)page.focus({preventScroll:true});
 window.scrollTo(0,preserve?y:0);
}
function go(n){
 if(n<0)return home();
 if(n===8){n=firstInvalid(d);editing=n!==8}
 d.step=n;filter='';persist();render();
}
function advance(){
 if(pending(d,d.step)||locked)return;
 if(d.step===8){
  if(persist(true))home();
 }else go(editing?8:d.step+1);
}
function apply(patch){
 Object.assign(d,patch);persist();render(true);
}
function updateGear(patch,replace=false){
 const test={...d,...patch};
 if(test.weapon&&!mayOff(test))patch.off='';
 const lost=['weapon','off','armor'].filter(k=>d[k]&&k in patch&&patch[k]!==d[k]&&(replace||k==='off'&&'weapon' in patch)).map(k=>d[k]);
 if(lost.length)render(true);
 warn(lost,()=>apply(patch));
}
function toggleCard(id){
 if(!deck(d).some(x=>x.id===id))return;
 if(d.cards.includes(id))apply({cards:d.cards.filter(x=>x!==id),unarmored:id==='valor-armadura-corporal'?false:d.unarmored});
 else if(d.cards.length<cardLimit(d))apply({cards:[...d.cards,id]});
}
const handlers={
 class:v=>classInfo(classes[v]),sub:v=>pickSub(+v),
 mixed:()=>apply({mixed:!d.mixed,second:''}),
 suggestTraits:()=>warn(d.traits.some((v,i)=>v!==null&&v!==job(d).traits[i])?['Distribuição atual de atributos']:[],()=>apply({traits:[...job(d).traits]})),clearTraits:()=>apply({traits:Array(6).fill(null)}),
 gear:()=>{const [weapon,off,armor]=job(d).gear;updateGear({weapon,off,armor},true)},
 openPicker,choose,
 example:v=>{
  const [i,j]=v.split('-'),value=job(d).examples[j],k='exp'+i;
  warn(d[k]&&d[k]!==value?[d[k]]:[],()=>{apply({[k]:value});page.querySelector('[data-key="'+k+'"]').focus()});
 },
 filter:v=>{filter=v;render(true)},pick:toggleCard,
 read:id=>{
  const card=deck(d).find(x=>x.id===id),selected=d.cards.includes(id);
  modal(card.nome,cardBody(card),
selected?'Remover carta':d.cards.length<cardLimit(d)?'Selecionar carta':'',()=>toggleCard(id));
 },
 edit:n=>{editing=true;go(+n)},
 cancel:()=>pop.close(),confirm:()=>{const fn=decide;pop.close();fn?.()}
};
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-do]');
 if(button)handlers[button.dataset.do](button.dataset.value);
});
page.addEventListener('input',e=>{
 if(!e.target.matches('input[data-key]'))return;
 d[e.target.dataset.key]=e.target.value;persist();controls();
});
page.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!e.isComposing&&e.target.matches('input')&&d.step===0){e.preventDefault();advance()}
});
page.addEventListener('change',e=>{
 if(e.target.id==='natural')return apply({unarmored:e.target.checked});
 if(!e.target.matches('select'))return;
 const {value,dataset:{key:k,trait:i}}=e.target;
 if(i!==undefined){d.traits[+i]=value===''?null:+value;apply({})}
 else apply({[k]:value});
 const focused=i!==undefined?'[data-trait="'+i+'"]':'[data-key="'+k+'"]';
 page.querySelector(focused)?.focus({preventScroll:true});
});
$('guide').onclick=guide;
$('close').onclick=()=>pop.close();
$('leave').onclick=home;
$('prev').onclick=()=>{editing=false;go(d.step-1)};
$('next').onclick=advance;
function start(){
 let saved;
 try{saved=read().draft}catch{}
 revision=saved?.revision;
 d=saved||emptyDraft();
 if(d.step>firstInvalid(d))d.step=firstInvalid(d);
 render();
 if(saved&&location.hash!=='#retomar'){
  modal('Rascunho encontrado',desc('Continue a criação de '+(d.name.trim()||'seu personagem')+' na etapa '+titles[d.step]+'.')+
  action('restart','Descartar e começar outra ficha'),'Retomar',()=>render());
 }
}
handlers.restart=()=>modal('Descartar rascunho?',desc('As escolhas não finalizadas serão apagadas. Suas fichas salvas permanecem no Hub.'),'Descartar',()=>{d=emptyDraft();go(0)},true);
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
start();
