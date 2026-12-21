'use strict';

const find = selector => document.querySelector(selector);
const dialog = find('#overlay');
const preferences = find('.options');
const motion = find('#animation');
const samples = find('#samples');
const sheets = find('#sheets');
const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');

function readPreference(key, defaultValue) {
  try {
    const stored = localStorage.getItem('grimorio.v2.' + key);
    if (stored !== null) return stored === 'true';
  } catch { /* As opções também funcionam sem armazenamento local. */ }
  return defaultValue;
}
function savePreference(key, value) {
  try { localStorage.setItem('grimorio.v2.' + key, String(value)); } catch {}
}

function openPanel({title, icon, message, settings = false}) {
  const illustration = find('#modal-illustration');


  const body = find('#modal-text');
  const back = find('#back');
  preferences.hidden = !settings;
  find('#modal-title').textContent = title;
  illustration.hidden = !icon;
  if(icon) illustration.querySelector('use').setAttribute('href','#' + icon);
  illustration.className = 'item-art ' + (icon || '');
  body.textContent = message || '';
  body.hidden = !message;
  back.textContent = settings ? 'Concluir' : 'Voltar ao Hub';
  dialog.showModal();
  dialog.scrollTop = 0;
}
function buildCharacter(character) {
  const node = find('#card-template').content.firstElementChild.cloneNode(true);
  node.href = 'ficha.html#' + encodeURIComponent(character.id || 'exemplo-' + character.mark);
  node.classList.add(character.art);
  if(character.color) node.style.setProperty('--tone',character.color);
  node.querySelector('.name').textContent = character.name;
  node.querySelector('.role').textContent = character.role;
  node.querySelector('.crest use').setAttribute('href','assets/brasoes.svg#' + character.mark);
  node.querySelector('.level').textContent = 'Nível ' + character.level + (character.id ? '' : ' · Exemplo');
  const item=document.createElement('div');
  item.className='sheetEntry';
  const more=document.createElement('button');
  more.className='more';
  more.setAttribute('aria-label','Opções de '+character.name);
  more.setAttribute('aria-haspopup','dialog');
  more.innerHTML='<svg aria-hidden="true"><use href="#more"/></svg>';
  more.onclick=()=>optionsFor(character);
  item.append(node,more);
  return item;
}
function updateContent() {
  const archive=archivedView();
  const all=local.sheets.filter(s=>!!s.archived===archive).reverse();
  if(!archive&&samples.checked)all.push(...examples);
  const n=local.sheets.filter(s=>s.archived).length;
  find('#total').textContent=n||'';
  find('#active').setAttribute('aria-pressed',String(!archive));
  find('#archived').setAttribute('aria-pressed',String(archive));
  find('#resume').hidden=archive||!local.draft;
  sheets.replaceChildren(...all.map(buildCharacter));
  sheets.hidden=!all.length;
  find('.empty').hidden=!!all.length;
  find('.empty p').textContent=archive?'Nenhuma ficha arquivada.':n?'Nenhuma ficha ativa.':'Ainda não há fichas.';
  find('#restore').hidden=archive||!!n;
}
function updateMotion() {
  document.body.classList.toggle('still',!motion.checked);
}

const manage=find('#manage');
const picker=find('#file');
const archivedView=()=>location.hash==='#arquivadas';
let toastTimer;
function notify(message){
 const toast=find('#toast');
 toast.textContent=message;
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>toast.textContent='',3800);
}
function panel(title,hint,actions,sheet){
 find('#manage-title').textContent=title;
 find('#hint').textContent=hint;
 const badge=manage.querySelector('.badge');
 badge.hidden=!sheet;
 badge.style.display=sheet?'block':'none';
 if(sheet){
  badge.style.color=sheet.color||classes[sheet.mark].color;
  badge.querySelector('use').setAttribute('href','assets/brasoes.svg#'+sheet.mark);
 }
 find('#preview').hidden=true;
 const buttons=actions.map(([label,icon,fn,style=''])=>{
  const button=document.createElement('button');
  button.className=style;
  if(icon)button.innerHTML='<svg aria-hidden="true"><use href="#'+icon+'"/></svg>';
  button.append(label);
  button.onclick=fn;
  return button;
 });
 find('#actions').replaceChildren(...buttons);
 if(!manage.open)manage.showModal();
 manage.querySelector('.dismiss').focus({preventScroll:true});
 manage.scrollTop=0;
}
function failure(err){
 const messages={
  invalid:'Escolha um arquivo JSON exportado pelo Grimório. O arquivo selecionado está incompleto ou tem dados inválidos.',
  version:'Esta versão do arquivo ainda não é compatível com o Grimório.',
  large:'O limite para importação é de 2 MB. Escolha um arquivo menor.',
  stale:'As fichas mudaram em outra aba. Confira o Hub e tente novamente.',
  read:'Não foi possível ler o arquivo selecionado. Tente baixar o arquivo novamente.'
 };
 panel('Operação não concluída',(messages[err.message]||'Confira o espaço disponível e as permissões de armazenamento do navegador.')+' Nenhuma ficha foi alterada.',[['Voltar ao Hub','',()=>{manage.close();refresh()},'primary']]);
}
function switchView(archived){
 history.replaceState(null,'',archived?'#arquivadas':location.pathname+location.search);
 updateContent();
}
function modify(s,remove=false){
 try{files.change(s,remove)}catch(err){return failure(err)}
 manage.close();
 refresh();
 notify(remove?'Ficha excluída.':s.archived?'Ficha restaurada em Ativas.':'Ficha movida para Arquivadas.');
}
function download(list,backup=false){
 try{
  const text=files.encode(list,backup);
  const name=backup?'todas-as-fichas':list[0].name.normalize('NFC').replace(/[^\p{L}\p{N}_-]+/gu,'-').replace(/^-|-$/g,'')||'personagem';
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  a.download='Grimorio-'+name+'.json';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  manage.close();
 }catch(err){failure(err)}
}
function exportOptions(s){
 if(local.sheets.length<2)return download([s]);
 panel('Exportar fichas','Baixe apenas '+s.name+' ou todas as suas fichas, incluindo as arquivadas. O arquivo JSON pode ser importado em outro aparelho.',[
  ['Somente esta ficha','download',()=>download([s]),'primary'],
  ['Todas as fichas ('+local.sheets.length+')','download',()=>download(local.sheets,true)]
 ],s);
}
function optionsFor(s){
 const isExample=!s.id;
 const detail=s.role+' · Nível '+s.level;
 if(isExample){
  panel(s.name,detail+' · Exemplo',[
   ['Exportar ficha','download',()=>download([sampleSheet(s)])],
   ['Ocultar exemplos','',()=>{samples.checked=false;savePreference('examples',false);manage.close();updateContent()}]
  ],s);
  return;
 }
 const confirmDelete=()=>panel('Excluir '+s.name+'?', 'Esta ação apaga a ficha deste navegador e não pode ser desfeita. Para guardá-la, exporte uma cópia antes de excluir.',[
  ['Cancelar','',()=>optionsFor(s),'primary'],
  ['Excluir definitivamente','trash',()=>modify(s,true),'danger']
 ],s);
 panel(s.name,detail+(s.archived?' · Arquivada':''),[
  [s.archived?'Restaurar ficha':'Arquivar ficha',s.archived?'undo':'archive',()=>modify(s)],
  ['Exportar ficha','download',()=>exportOptions(s)],
  ['Excluir ficha','trash',confirmDelete,'danger']
 ],s);
}
function reviewImport(incoming){
 const plan=files.preview(incoming,files.read().sheets);
 const copies=plan.some((s,i)=>s.name!==incoming[i].name);
 const label=plan.length===1?'Importar ficha':'Importar '+plan.length+' fichas';
 const confirm=()=>{
  try{files.save(incoming,plan)}catch(err){return failure(err)}
  manage.close();
  refresh();switchView(plan.every(s=>s.archived));
  notify(plan.length===1?'Ficha importada.':plan.length+' fichas importadas.');
 };
 panel(plan.length===1?'Importar ficha':'Importar fichas',copies?
  'Já existem nomes iguais. As novas fichas receberão os nomes abaixo. As originais serão mantidas.':
  'Confira os dados antes de salvar neste navegador.',[[label,'upload',confirm,'primary'],['Cancelar','',()=>manage.close()]]);
 const preview=find('#preview');
 preview.replaceChildren(...plan.map(s=>{
  const row=document.createElement('div');
  const name=document.createElement('b'),meta=document.createElement('span');
  name.textContent=s.name;
  meta.textContent=[s.role,s.subclass,'Nível '+s.level,s.archived?'Arquivada':'Ativa'].join(' · ');
  row.append(name,meta);return row;
 }));
 preview.hidden=false;
}
manage.querySelector('.dismiss').onclick=()=>manage.close();
manage.onclick=e=>{if(e.target===manage)manage.close()};
find('#active').onclick=()=>switchView(false);
find('#archived').onclick=()=>switchView(true);
find('#import').onclick=()=>picker.click();
picker.onchange=async()=>{
 const file=picker.files[0];picker.value='';
 if(!file)return;
 if(file.size>2*1024*1024)return failure(Error('large'));
 let text;
 try{text=await file.text()}catch{return failure(Error('read'))}
 try{reviewImport(files.decode(text))}catch(err){failure(err)}
};
window.addEventListener('hashchange',updateContent);

let local = {sheets:[]};
function refresh() {
  try {local=files.read()} catch {notify('Não foi possível ler as fichas neste navegador.')}
  samples.checked = readPreference('examples', !local.sheets.length);
  find('#resume span').textContent = 'Rascunho · ' + (local.draft?.name?.trim() || 'Sem nome');
  updateContent();
}
find('#create').onclick = () => location.href = 'criar.html';
find('#continueDraft').onclick = () => location.href = 'criar.html#retomar';
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',refresh);
refresh();
motion.checked = readPreference('motion', !systemMotion.matches);
updateContent();
updateMotion();

find('.settings').addEventListener('click',() => openPanel({title:'Configurações', settings:true}));
find('#rules').onclick=()=>location.href='regras.html';
samples.addEventListener('change',() => {
  savePreference('examples',samples.checked);
  updateContent();
});
motion.addEventListener('change',() => {
  savePreference('motion',motion.checked);
  updateMotion();
});
systemMotion.addEventListener('change',() => {
  motion.checked = readPreference('motion', !systemMotion.matches);
  updateMotion();
});
find('#restore').addEventListener('click',() => {
  samples.checked = true;
  savePreference('examples',true);
  updateContent();
  sheets.querySelector('a').focus({preventScroll:true});
});
find('.dismiss').addEventListener('click', () => dialog.close());
find('#back').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const lights = find('.lights');
for (let i = 0; i < 23; i++) {
  const firefly = document.createElement('i');
  firefly.className = 'firefly';
  firefly.style.left = (i % 2 ? 100 - Math.random() * 21 : Math.random() * 21) + '%';
  firefly.style.top = (49 + Math.random() * 50) + '%';
  firefly.style.setProperty('--duration', (3.5 + Math.random() * 4) + 's');
  firefly.style.setProperty('--delay', (-Math.random() * 7) + 's');
  lights.append(firefly);
}

find('#decks').onclick=()=>location.href='cartas.html';
