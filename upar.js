'use strict';
function openEvolution(old,start,onSaved){
 const g=growth,get=id=>document.getElementById(id);
 const modal=get('levelUp'),body=get('upBody'),scroll=get('upScroll');
 const next=get('upNext'),back=get('upBack'),error=get('upError');
 const level=old.level+1,tier=g.tier(level),milestone=g.milestone(level);
 const p={picks:[],learn:[],training:[],multi:{extra:{}},exp:'',petExp:'',swap:'',unarmored:old.unarmored};
 let page=start==='history'?'history':'intro',selectedTier=tier,detail=null,previous='',filter='',handlers=[],busy=false;
 const heading={intro:'Novo nível',xp:'Nova Experiência',choices:'Escolhas de evolução',skills:'Subclasse',cards:'Cartas de domínio',effects:'Benefícios permanentes',hand:'Mão e reserva',pet:'Companheiro animal',review:'Revisão',history:'Histórico de evolução',undo:'Desfazer evolução?',exit:'Sair da evolução?'};
 const message=t=>'<p class="upHelp">'+esc(t)+'</p>';
 const section=t=>'<h3 class="upLabel">'+esc(t)+'</h3>';
 const panel=html=>'<div class="upPanel">'+html+'</div>';
 const chip=(html,fn,cls='',disabled=false,pressed=null)=>{
  const n=handlers.push(fn)-1;
  return '<button type="button" data-do="'+n+'" class="'+cls+'"'+(disabled?' disabled':'')+
   (pressed===null?'':' aria-pressed="'+pressed+'"')+'>'+html+'</button>';
 };
 const listener=fn=>handlers.push(fn)-1;
 function input(label,value,fn,hint=''){
  return '<label>'+esc(label)+'<input type="text" autocomplete="off" maxlength="100" placeholder="'+esc(hint)+'" value="'+esc(value||'')+'" data-bind="'+listener(fn)+'"></label>';
 }
 function select(label,options,value,fn,placeholder='Selecione'){
  return '<label>'+esc(label)+'<select data-bind="'+listener(fn)+'"><option value="">'+esc(placeholder)+'</option>'+
   options.map(([id,name])=>'<option value="'+esc(id)+'"'+(String(value)===String(id)?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>';
 }
 function toggle(list,x,max){
  if(list.includes(x))list.splice(list.indexOf(x),1);
  else if(list.length<max)list.push(x);
  else throw Error('Desmarque uma opção antes de escolher outra.');
 }
 function route(){
  const jobs=p.picks.map(a=>a.kind);
  const addPet=p.multi.job==='patrulheiro'&&p.multi.sub===0;
  const steps=['intro'];
  if(milestone)steps.push('xp');
  steps.push('choices');
  if(jobs.includes('sub')||jobs.includes('multi'))steps.push('skills');
  steps.push('cards');
  if(p.learn.some(id=>g.fixed.includes(id)))steps.push('effects');
  if(allCards().length>5||allCards().includes(g.natural)||allCards().some(id=>g.fixed.includes(id)))steps.push('hand');
  if(old.companion||addPet)steps.push('pet');
  return steps.concat('review');
 }
 function allCards(){return old.cards.map(x=>x.id).filter(id=>id!==p.swap).concat(p.learn)}
 function initHand(){
  if(p.hand)return;
  const available=allCards().filter(id=>!g.fixed.includes(id));
  const current=(old.hand||old.cards.map(x=>x.id)).filter(id=>available.includes(id));
  p.hand=available.length<=5?available:[...current,...p.learn.filter(id=>available.includes(id))].slice(0,5);
  p.unarmored=old.unarmored&&p.hand.includes(g.natural);
 }
 function resetCards(){
  p.learn=[];p.swap='';filter='';delete p.hand;delete p.vitality;delete p.craft;
  p.training=[];p.petExp='';
 }
 function context(last){
  const c=g.begin(old,p);
  if(last==='intro')return c;
  g.experience(c,p);
  for(const a of p.picks)g.pick(c,a);
  if(last==='choices')return c;
  g.specialize(c,p.multi);
  g.lessons(c,p.swap);
  for(const id of p.learn)g.learn(c,id);
  if(last==='cards')return c;
  g.collect(c);
  if(last==='effects')return c;
  g.permanent(c,p);
  initHand();g.hand(c,p);
  if(last==='hand')return c;
  g.petExperience(c,p);
  for(const a of p.training)g.train(c,a);
  return c;
 }
 function preview(){
  initHand();
  return g.apply(old,p);
 }
 function intro(){
  const st=old.stats;
  const armor=old.unarmored?'Os limiares da Armadura Corporal acompanham o novo patamar.':'Os valores finais incluem os efeitos das suas escolhas.';
  return '<div class="levelBanner"><small>Patamar '+tier+'</small><strong>'+old.level+' <span>→</span> '+level+'</strong></div>'+
   message('Quando o mestre anunciar a evolução do grupo, escolha os avanços de '+old.name+'.')+
   panel(label('Limiares de dano','+1 em ambos')+
    (milestone?label('Proficiência',st.proficiency+' → '+(st.proficiency+1))+label('Nova Experiência','+2'):'')+
    ([5,8].includes(level)?label('Atributos','Remover marcas'):'')+
    label('Escolhas de evolução','2')+label('Carta de domínio','+1')+(old.companion?label('Treinamento animal','+1'):''))+
   message(armor)+(old.example?panel('Esta é uma ficha de exemplo. Ao confirmar, você criará uma cópia pessoal no Hub.'):'')+
   '<p class="upSmall">Livro básico · páginas 109–111</p>';
 }
 function xp(){
  const names=old.experiences.map(e=>e.name.toLowerCase());
  return message('Ao entrar no '+tier+'º patamar, você ganha uma Experiência com bônus de +2.')+
   panel(input('Experiência de '+old.name,p.exp,v=>p.exp=v,'O que você aprendeu?'))+
   section('Sugestões de '+old.role)+'<div class="upChips">'+classes[old.mark].examples.filter(t=>!names.includes(t.toLowerCase())).map(t=>
    chip(esc(t),()=>{p.exp=t;render(true)})).join('')+'</div>'+section('Experiências atuais')+panel(expList(old.experiences));
 }
 function meter(n,max,labelText){
  return '<div class="upMeter"><span>'+esc(labelText)+'</span><b>'+n+' / '+max+'</b></div>';
 }
 function pickCaption(a,c){
  let caption=g.labels[a.kind][0];
  if(a.pair)caption+=' · '+a.pair.map(i=>a.kind==='traits'?traits[i]:c.s.experiences[i].name).join(' e ');
  if(a.kind==='sub')caption+=' · '+(a.target?classes[c.s.multi.job].name:old.role);
  return caption;
 }
 function chosen(entries,caption,remove){
  return entries.map((a,i)=>'<div class="upChosen"><span>'+esc(caption(a))+'</span>'+
   chip('Remover',()=>remove(i),'upLink')+'</div>').join('');
 }
 function pickAction(a){
  const c=context('choices');
  g.pick(c,a);
  p.picks.push(a);resetCards();detail=null;render();
 }
 function choicesPage(){
  const c=context('choices');
  if(detail){
   const a=detail;
   if(a.kind==='sub'){
    const opt=g.tracks(c.s);
    return message('Consulte as habilidades antes de confirmar o avanço.')+opt.map(({job,sub,rank},i)=>{
     if(rank>=(c.s.multi?1:2))return '';
     return section(classes[job].subs[sub].name+' · '+g.stages[rank+1])+panel(subclassPowers[job][sub][rank].map(ability).join(''))+
      chip('Escolher '+g.stages[rank+1].toLowerCase(),()=>pickAction({...a,target:i}),'upWide');
    }).join('');
   }
   const attr=a.kind==='traits';
   return message(g.labels[a.kind][1])+meter(a.pair.length,2,'Selecionados')+pairButtons(
    attr?traits.map((n,i)=>[n,c.s.baseTraits[i]]):c.s.experiences.map(e=>[e.name,e.bonus]),
    a.pair,attr?c.s.marked:[]);
  }
  const t=selectedTier;
  const tabs=Array.from({length:tier-1},(_,i)=>chip('Patamar '+(i+2),()=>{selectedTier=i+2;render(true)},'',false,i+2===t)).join('');
  return meter(c.spent,2,'Escolhas usadas')+
   chosen(p.picks,a=>pickCaption(a,c),i=>{
    p.picks.splice(i,1);resetCards();p.multi={extra:{}};render();
   })+
   (tier>2?message('Você também pode usar espaços livres de patamares anteriores.')+'<div class="upTabs">'+tabs+'</div>':message('Escolha dois avanços. Você pode repetir uma opção enquanto houver espaços disponíveis.'))+
   '<div class="advanceGrid">'+Object.entries(g.labels).map(([k,[name,desc]])=>{
    const {max,count,reason}=g.slots(c,k,t);
    const sub=k==='sub',pair=['traits','xp'].includes(k);
    if(k==='card')desc+=' Até o nível '+Math.min(level,g.cap(t))+'.';
    return chip('<span class="upRow"><b>'+name+'</b><small>'+count+'/'+max+' usados</small></span><span>'+desc+'</span>'+
      '<em>'+(reason|| (g.cost(k)===2?'Custa as duas escolhas':pair||sub?'Escolher →':'Adicionar +'))+'</em>',()=>{
        const a={kind:k,tier:t};
        if(pair||sub){detail=pair?{...a,pair:[]}:a;render()}
        else pickAction(a);
      },'advanceItem',!!reason);
   }).join('')+'</div>';
 }
 function pairButtons(rows,selected,blocked=[]){
  return '<div class="pairGrid">'+rows.map(([name,v],i)=>{
   const on=selected.includes(i),locked=blocked.includes(i);
   return chip('<span>'+esc(name)+'</span><b>'+(locked?'Marcado':v===null?(on?'✓':'+'):signed(v)+(on?' → '+signed(v+1):''))+'</b>',
    ()=>{toggle(selected,i,2);render(true)},'',locked,on);
  }).join('')+'</div>';
 }
 function skills(){
  const c=context('choices');
  if(!p.picks.some(a=>a.kind==='multi')){
   return c.s.learned.slice(old.learned?.length||0).map(x=>section(g.stages[x.rank]+' · '+classes[x.job].name)+panel(x.powers.map(ability).join(''))).join('');
  }
  const m=p.multi,cl=classes[m.job];
  const jobs=Object.values(classes).filter(x=>x.id!==old.mark);
  let html=message('Você recebe as habilidades iniciais da nova classe, uma subclasse fundamental e acesso a um domínio novo. A maestria fica indisponível.')+
   select('Segunda classe',jobs.map(x=>[x.id,x.name]),m.job,v=>{p.multi={job:v,extra:{}};resetCards();render(true)});
  if(!cl)return html;
  const domains=cl.domains.filter(d=>!old.domains.includes(d));
  if(domains.length===1)m.domain=domains[0];
  html+=select('Subclasse',cl.subs.map((x,i)=>[i,x.name]),m.sub,v=>{m.sub=v===''?undefined:+v;m.extra={};resetCards();render(true)})+
   select('Novo domínio',domains.map(d=>[d,d]),m.domain,v=>{m.domain=v;resetCards();render(true)})+
   message('Neste nível, você pode aprender cartas de até nível '+Math.ceil(level/2)+' do novo domínio.');
  if(m.sub!==undefined){
   for(const [k,l,opts] of specialFields(m)){
    html+=Array.isArray(opts)?select(l,opts.map(x=>[x,x]),m.extra[k],v=>m.extra[k]=v):input(l,m.extra[k],v=>m.extra[k]=v,opts);
   }
   html+=section(cl.subs[m.sub].name)+panel(abilities(cl.subs[m.sub].power));
  }
  return html+section('Habilidades de '+cl.name)+panel(cl.features.map(ability).join(''));
 }
 function cardsPage(){
  const c=context('cards'),limit=c.limits[p.learn.length];
  const available=g.pool(c).sort((a,b)=>b.nivel-a.nivel||a.nome.localeCompare(b.nome,'pt-BR'));
  const domains=c.s.domains;
  const oldCards=old.cards.filter(x=>!g.fixed.includes(x.id));
  if(!available.some(x=>x.dominio===filter))filter='';
  const current=p.learn.length;
  const position=current-Number(!!p.swap);
  const extras=p.picks.filter(a=>a.kind==='card').length;
  const purpose=position<0?'Substituição':position<extras?'Carta adicional':position<extras+c.bonusCards?'Carta de subclasse':'Carta do nível';
  let html=meter(current,c.limits.length,'Cartas escolhidas')+
   chosen(p.learn,id=>g.cards.get(id).nome,i=>{
    p.learn.splice(i);delete p.hand;delete p.vitality;delete p.craft;render();
   });
  html+='<details class="upKnown"><summary>Consultar minhas cartas ('+old.cards.length+')'+chevron+'</summary>'+
   old.cards.map(x=>'<details><summary>'+esc(x.nome)+' · Nv. '+x.nivel+chevron+'</summary>'+cardBody(x,'Fadiga')+'</details>').join('')+'</details>';
  if(!current)html+=select('Trocar uma carta antiga (opcional)',oldCards.map(x=>[x.id,x.nome+' · Nível '+x.nivel]),p.swap,v=>{p.swap=v;filter='';delete p.hand;render()},'Manter todas as cartas');
  if(!limit)return html+message('Seleção completa. Para refazer uma escolha, remova a carta correspondente e escolha novamente.');
  html+=section(purpose+' · Até o nível '+limit)+
    message(position<0?'A substituta deve ter nível igual ou inferior ao da carta trocada.':'Toque no nome de uma carta para consultar seu efeito.')+
    (c.s.multi?message(c.s.multi.domain+' · Limite da multiclasse neste nível: '+Math.ceil(level/2)+'.'):'')+
    '<div class="upChips">'+['',...domains].map(d=>chip(esc(d||'Todas'),()=>{filter=d;render(true)},'',!!d&&!available.some(x=>x.dominio===d),d===filter)).join('')+'</div>';
  return html+available.filter(x=>!filter||x.dominio===filter).map(x=>
   '<div class="upCard"><details><summary>'+domainIcon(x.dominio)+'<span>'+esc(x.nome)+'<small>'+esc(x.dominio)+' · Nível '+x.nivel+' · '+esc(x.tipo)+'</small></span>'+chevron+'</summary>'+
   '<div>'+exchange(x,'Fadiga')+(x.tipo==='Grimório'?abilities(x.descricao):rules(x.descricao))+'</div></details>'+
    chip('Escolher',()=>{p.learn.push(x.id);delete p.hand;filter='';render()},'upChoose')+'</div>').join('');
 }
 function effects(){
  const c=context('effects');
  let html=message('Depois de aplicar os benefícios, estas cartas ficam permanentemente na reserva.');
  if(p.learn.includes(g.fixed[0])){
   p.vitality??=[];
   html+=section('Vitalidade · Escolha dois')+pairButtons([['+1 Fadiga',null],['+1 Vida',null],['+2 nos limiares',null]],p.vitality);
  }
  if(p.learn.includes(g.fixed[1])){
   p.craft??=[];
   html+=section('Mestre do Ofício')+message('Escolha uma Experiência para receber +3 ou duas para receber +2 cada.')+
    pairButtons(c.s.experiences.map(x=>[x.name+' ('+signed(x.bonus)+')',null]),p.craft);
  }
  return html;
 }
 function handPage(){
  initHand();
  const option=id=>{
   const x=g.cards.get(id),held=p.hand.includes(id),locked=g.fixed.includes(id);
   return '<div class="upCard"><details><summary>'+domainIcon(x.dominio)+'<span>'+esc(x.nome)+'<small>'+esc(x.dominio)+' · Nível '+x.nivel+'</small></span>'+chevron+'</summary>'+cardBody(x,'Fadiga')+'</details>'+
    chip(locked?'Fixa':held?'Reservar':'Usar',()=>{
     if(!held&&p.hand.length===5)throw Error('Mão cheia. Reserve uma carta antes de incluir outra.');
     toggle(p.hand,id,5);if(!p.hand.includes(g.natural))p.unarmored=false;render(true);
    },'upChoose',locked)+'</div>';
  };
  return meter(p.hand.length,5,'Cartas na mão')+message('Mantenha até cinco cartas na mão. As demais ficam na reserva.')+
   (p.hand.includes(g.natural)?panel(select('Armadura ativa',[['gear',old.initial?.armor||files.origin(old).armor],['card','Armadura corporal · Carta']],p.unarmored?'card':'gear',v=>{p.unarmored=v==='card';render(true)})):'')+
   section('Mão')+(p.hand.map(option).join('')||message('Sem cartas na mão.'))+section('Reserva')+
   (allCards().filter(x=>!p.hand.includes(x)).map(option).join('')||message('Reserva vazia.'));
 }
 function petPage(){
  const c=context('hand'),pet=c.s.companion;
  const extra=c.s.multi?.job==='patrulheiro'?c.s.multi.extra:c.s.extra;
  const exp=milestone?input('Nova Experiência de '+extra.pet+' (+2)',p.petExp,v=>{p.petExp=v},'Ex. Guardião da floresta'):'';
  if(milestone)pet.experiences.push({name:p.petExp.trim()||'Nova Experiência',bonus:2});
  for(const a of p.training)g.train(c,a);
  if(detail){
   const i=detail.index;
   const options=i===4?[['damage','Aumentar dado de dano'],['range','Aumentar alcance']]:pet.experiences.map((e,j)=>[j,e.name+' · '+signed(e.bonus)]);
   return panel(ability(petPowers[i]))+options.map(([v,name])=>chip(esc(name),()=>{
    const a=i===4?{index:i,mode:v}:{index:i,exp:v};
    g.train(c,a);p.training.push(a);detail=null;render();
   },'upWide')).join('');
  }
  return meter(p.training.length,c.petCount,'Treinamento de '+extra.pet)+
   panel(label('Evasão',pet.evasion)+label('Fadiga',pet.stress)+label('Ataque',c.s.stats.proficiency+'d'+pet.damage.split('d')[1]+' · '+pet.range)+exp)+
   chosen(p.training,a=>petPowers[a.index].split(':')[0]+(a.index===4?(a.mode==='range'?' · Alcance':' · Dano'):a.index===5?' · '+pet.experiences[a.exp].name:''),i=>{p.training.splice(i,1);render()})+
   section('Melhorias disponíveis')+petPowers.map((power,index)=>{
    const n=c.s.petTraining.filter(i=>i===index).length;
    return '<div class="upCard"><details><summary><span>'+esc(power.split(':')[0])+'<small>'+n+' de '+g.trainings[index]+' usados</small></span>'+chevron+'</summary>'+rules(splitPower(power)[1])+'</details>'+
     chip('Escolher',()=>{if(index===4||index===5)detail={index};else p.training.push({index});render(index!==4&&index!==5)},'upChoose',n>=g.trainings[index]||p.training.length>=c.petCount)+'</div>';
   }).join('');
 }
 function compare(from,to){
  const values=s=>({
   'Nível':s.level,'Patamar':g.tier(s.level),'Proficiência':s.stats.proficiency,
   'Vida máxima':s.stats.hp,'Fadiga máxima':s.stats.stress,'Evasão':s.stats.evasion,'Armadura':s.stats.defense,
   'Limiar maior':s.stats.thresholds[0],'Limiar grave':s.stats.thresholds[1],
   ...Object.fromEntries(traits.map(t=>[t,signed(s.stats.attributes[t])])),
   ...Object.fromEntries(s.experiences.map((x,i)=>['Experiência '+(i+1)+' · '+x.name,signed(x.bonus)])),
   ...(s.companion?{'Esperança máxima':s.stats.maxHope,'Evasão do animal':s.companion.evasion,'Ataque do animal':s.companion.damage+' · '+s.companion.range,'Fadiga do animal':s.companion.stress??3}:{})
  });
  const a=values(from),b=values(to);
  return '<div class="changes"><div><b>Ficha</b><span>Antes</span><span>Depois</span></div>'+
   [...new Set([...Object.keys(b),...Object.keys(a)])].filter(k=>a[k]!==b[k]).map(k=>'<div><span>'+esc(k)+'</span><span>'+esc(a[k]??'—')+'</span><strong>'+esc(b[k]??'—')+'</strong></div>').join('')+'</div>';
 }
 const notes=log=>'<ul class="upList">'+log.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
 function review(){
  const s=preview();
  return (old.example?message('Ao confirmar, uma cópia pessoal será salva no Hub. A ficha de exemplo continuará no nível 1.'):'')+
   compare(old,s)+section('Evolução para o nível '+level)+notes(s.journal.at(-1))+
   section('Mão · '+s.hand.length+'/5')+message(s.hand.map(id=>g.cards.get(id).nome).join(' · ')||'Sem cartas ativas.');
 }
 function historyPage(){
  return old.journal.map((log,i)=>'<details class="upPanel" '+(i===old.journal.length-1?'open':'')+'><summary>Nível '+(i+1)+' → '+(i+2)+chevron+'</summary>'+notes(log)+'</details>').reverse().join('');
 }
 const screens={intro,xp,choices:choicesPage,skills,cards:cardsPage,effects,hand:handPage,pet:petPage,review,history:historyPage,
  undo:()=>message('Você vai voltar ao nível '+(old.level-1)+' e perder as escolhas do último nível. As evoluções anteriores serão mantidas.')+compare(old,files.project(old,old.levels.slice(0,-1)))+section('Escolhas que serão desfeitas')+notes(old.journal.at(-1)),
  exit:()=>message('As escolhas desta evolução serão descartadas. A ficha salva continuará no nível '+old.level+'.')};
 function render(keep=false){
  const y=scroll.scrollTop;
  const steps=route(),index=steps.indexOf(page),past=page==='history'||page==='undo';
  handlers=[];error.textContent='';
  get('upWho').textContent=old.name+' · Nível '+old.level+(past?'':' → '+level);
  get('upStep').textContent=index<0?'Grimório':'Passo '+(index+1)+' de '+steps.length+' · Patamar '+tier;
  get('upProgress').innerHTML=index<0?'':steps.map((_,i)=>'<i class="'+(i<=index?'done':'')+'"></i>').join('');
  get('upTitle').textContent=detail?(page==='pet'?petPowers[detail.index].split(':')[0]:g.labels[detail.kind][0]):page==='skills'&&p.picks.some(x=>x.kind==='multi')?'Multiclasse':heading[page];
  back.textContent=detail?'Voltar':index===0||page==='history'?'Fechar':page==='exit'?'Continuar editando':page==='undo'?'Cancelar':'Voltar';
  next.hidden=!!detail&&!detail.pair;
  next.textContent=detail?'Aplicar escolha':({review:'Confirmar evolução',history:'Desfazer último nível',undo:'Confirmar e desfazer',exit:'Descartar'})[page]||'Continuar';
  next.classList.toggle('danger',['history','undo','exit'].includes(page));
  body.innerHTML=screens[page]();
  if(keep)scroll.scrollTop=y;
  else{scroll.scrollTop=0;get('upTitle').focus({preventScroll:true})}
 }
 function call(fn){
  error.textContent='';
  try{fn()}catch(e){error.textContent=e.message||'Confira suas escolhas.'}
 }
 function go(destination){
  if(destination==='review')preview();
  page=destination;detail=null;render();
 }
 function close(){
  if(page==='history'||page==='undo'||(page==='intro'&&!p.exp&&!p.picks.length))return modal.close();
  if(page==='exit')return go(previous);
  previous=page;go('exit');
 }
 function save(undo){
  if(busy)return;
  busy=true;
  try{
   const levels=undo?old.levels.slice(0,-1):preview().levels;
   const result=files.commit(old,levels);
   modal.close();onSaved(result);
  }catch(e){
   busy=false;
   error.textContent=e.message==='stale'?'A ficha mudou em outra aba. Reabra a ficha antes de continuar.':'Não foi possível salvar. Confira o armazenamento do navegador e tente novamente.';
  }
 }
 function proceed(){
  if(detail?.pair){
   if(detail.pair.length!==2)throw Error('Selecione duas opções diferentes.');
   return pickAction(detail);
  }
  if(page==='review'||page==='undo')return save(page==='undo');
  if(page==='exit')return modal.close();
  if(page==='history')return go('undo');
  if(page==='xp')context('choices');
  if(page==='choices'&&context('choices').spent!==2)throw Error('Use as duas escolhas de evolução.');
  if(page==='skills')context('cards');
  if(page==='cards')context('effects');
  if(page==='effects'){
   if(p.learn.includes(g.fixed[0])&&p.vitality.length!==2)throw Error('Escolha dois benefícios de Vitalidade.');
   if(p.learn.includes(g.fixed[1])&&!p.craft.length)throw Error('Escolha uma ou duas Experiências.');
  }
  if(page==='effects'||page==='hand')context('hand');
  if(page==='pet')preview();
  const steps=route();go(steps[steps.indexOf(page)+1]);
 }
 function retreat(){
  if(detail){detail=null;render();return}
  if(page==='undo')return go('history');
  if(['history','intro','exit'].includes(page))return close();
  const steps=route();go(steps[steps.indexOf(page)-1]);
 }
 body.onclick=e=>{const b=e.target.closest('button[data-do]');if(b)call(handlers[b.dataset.do])};
 body.oninput=e=>{if(e.target.tagName==='INPUT')call(()=>handlers[e.target.dataset.bind](e.target.value))};
 body.onchange=e=>{if(e.target.tagName==='SELECT')call(()=>handlers[e.target.dataset.bind](e.target.value))};
 get('upClose').onclick=close;
 modal.oncancel=e=>{e.preventDefault();close()};
 next.onclick=()=>call(proceed);back.onclick=()=>call(retreat);
 modal.style.setProperty('--tone',classes[old.mark].color);
 modal.querySelector('.upMark use').setAttribute('href','assets/brasoes.svg#'+old.mark);
 render();modal.showModal();get('upTitle').focus({preventScroll:true});
}
