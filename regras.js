'use strict';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const symbols={
 'Arcano':['#c7b4ff','M12 2 4 9l8 13 8-13ZM4 9h16M12 2 9 9l3 13 3-13Z'],
 'Códice':['#93caff','M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 8l4 1m6 0 4-1M5 12l4 1m6 0 4-1'],
 'Esplendor':['#fed391','M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 7a5 5 0 1 0 .01 0Z'],
 'Graça':['#f0aec4','M3 5q9 4 18 0 0 13-9 16Q3 18 3 5ZM6 10l3 2m6 0 3-2m-8 6q2 2 4 0'],
 'Lâmina':['#ffad98','M8 13 17 4l5-2-2 5-9 9M5 11l8 8M3 21l6-6M2 19l3 3'],
 'Meia-Noite':['#b6bafa','M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM16 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z'],
 'Osso':['#e1d0be','M6 14 14 6a2.5 2.5 0 1 1 5-1 2.5 2.5 0 1 1-1 5l-8 8a2.5 2.5 0 1 1-5 1 2.5 2.5 0 1 1 1-5Z'],
 'Sábio':['#99dbb4','M6 18Q1 8 13 6q5-1 7-4 2 19-14 16ZM3 21 16 9m-6 5v-3m0 3h4'],
 'Valor':['#90d6dc','M12 2q4 3 9 3 0 12-9 17Q3 17 3 5q5 0 9-3ZM12 7v10M8 10h8']
};
function icon(path,color='currentColor'){
 return '<svg viewBox="0 0 24 24" aria-hidden="true" style="color:'+color+'"><path d="'+path+'"/></svg>';
}
function domainIcon(domain){
 const [color,path]=Object.hasOwn(symbols,domain)?symbols[domain]:symbols['Arcano'];
 return '<span class="sigil" style="color:'+color+'">'+icon(path)+'</span>';
}
const terminology='<small class="note">No texto das regras, Fadiga (PF) equivale a Estresse na ficha.</small>';
function highlight(t){
 const pattern=/(?:gast(?:e|ar|a)|mar(?:que|car|ca)) (?:\d+|um) (?:Pontos? de (?:Esperança|Fadiga|Armadura|Vida)|PF|PV|PA|Esperanças?)|\b(?:uma vez por (?:sessão|cena|descanso(?: longo| curto)?|rodada)|no início de cada sessão|(?:muito )?(?:próxim[oa]s?|distantes?)|corpo a corpo|\d*d(?:4|6|8|10|12|20)(?:\s?[+−-]\s?\d+)?)\b|[+–−-]\d+|\d+ (?:Pontos? de (?:Esperança|Fadiga|Armadura|Vida)|PF|PV|PA)/gi;
 return esc(t).replace(pattern,v=>/^(gast|mar)/i.test(v)?'<strong class="cost">'+v+'</strong>':'<strong>'+v+'</strong>');
}
function rules(text){
 const parts=text.split(/\n|(?=• )/).filter(Boolean);
 let html='',list=false;
 for(const line of parts){
  const bullet=line.startsWith('•');
  if(bullet!==list){html+=bullet?'<ul>':'</ul>';list=bullet}
  if(bullet){
   const part=line.slice(1).trim();
   const colon=part.indexOf(':');
   html+='<li>'+(colon>0&&colon<35?'<b>'+esc(part.slice(0,colon+1))+'</b>'+highlight(part.slice(colon+1)):highlight(part))+'</li>';
  }else{
   let paragraph='';
   for(const sentence of line.split(/(?<=\.)\s+/)){
    if(paragraph.length>215){html+='<p>'+highlight(paragraph)+'</p>';paragraph=''}
    paragraph+=(paragraph?' ':'')+sentence;
   }
   html+='<p>'+highlight(paragraph)+'</p>';
  }
 }
 return '<div class="rules">'+html+(list?'</ul>':'')+'</div>';
}
function ability(t){
 const i=t.indexOf(':');
 if(i<0)return rules(t);
 return '<section class="ability"><h3>'+esc(t.slice(0,i))+'</h3>'+rules(t.slice(i+1).trim())+'</section>';
}
const abilities=t=>t.split('\n\n').map(ability).join('');
function cardMeta(x){
 return '<div class="cardMeta">'+domainIcon(x.dominio)+'<div><b>' +esc(x.dominio)+'</b><small>'+esc(x.tipo)+' · Nível '+esc(x.nivel)+'</small></div></div>';
}
const exchange=(x,resource='Estresse')=>'<div class="exchange">Custo de troca <b>'+(x.custo_de_troca?esc(x.custo_de_troca)+' de '+resource:'Sem custo')+'</b></div>';
const cardBody=(x,resource='Estresse')=>cardMeta(x)+exchange(x,resource)+(x.tipo==='Grimório'?abilities(x.descricao):rules(x.descricao))+(resource==='Estresse'&&/Fadiga|\bPF\b/.test(x.descricao)?terminology:'');
