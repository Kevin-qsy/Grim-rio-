'use strict';
// As páginas se referem à numeração impressa da edição brasileira.
const topics=[];
let section,tab;
function category(group,name){tab=group;section=name}
function entry(id,name,page,summary,body,related='',keywords='',kind=''){
 topics.push({id,name,page,summary,body,related:related.split(' ').filter(Boolean),keywords,kind,section,tab});
}

category('Regras','Fundamentos');
entry('foco','Foco e turnos','89, 94, 149, 154','Quem age agora? Acompanhe a cena e o resultado do teste.',['O foco acompanha quem está no centro da ação. Não há uma ordem fixa de iniciativa nem uma quantidade padrão de ações por turno. Dê espaço a quem ainda não agiu.', 'Em geral, o mestre age após uma falha ou rolagem com Medo e devolve o foco aos jogadores quando termina. Também pode intervir se a ficção pedir ou se gastar Medo.', ['Resultado|Foco habitual','Crítico|Jogadores','Sucesso com Esperança|Jogadores','Sucesso com Medo|Mestre','Falha com Esperança|Mestre','Falha com Medo|Mestre']],'resultados marcadores medo','iniciativa vez ordem combate mestre');
entry('teste','Teste de ação e Dados de Dualidade','89–94','Some os dois d12, o atributo e os modificadores. Compare o total com a Dificuldade.',[
 '1 Descreva o que pretende e como vai agir. O mestre indica se é preciso um teste e qual atributo usar.',
 '2 Antes de rolar, declare Experiências e outros bônus. Identifique um d12 como Esperança e outro como Medo.',
 '3 Some os dados e os modificadores. Igualar ou superar a Dificuldade é sucesso. Dados iguais dão um crítico, mesmo abaixo da Dificuldade.',
 '4 Informe também qual d12 foi maior. Isso determina o recurso recebido e influencia a consequência.',
 '=Com Esperança 8, Medo 5 e Agilidade +2, o total é 15 com Esperança. Contra Dificuldade 16, você falha e ainda ganha 1 Esperança.'
],'resultados dificuldade atributos reacao','rolagem teste comum ação atributo');
entry('vantagem','Vantagem e desvantagem','90, 100, 160','Nos testes de personagem, some ou subtraia 1d6.',[
 'Vantagem soma 1d6. Desvantagem subtrai 1d6. Cancele vantagens e desvantagens aos pares antes de rolar.',
 'Se houver vários dados de vantagem por ajuda, use só o maior. O d6 não altera qual Dado de Dualidade venceu.',
 'Para NPCs, o mestre rola um d20 adicional e fica com o maior resultado na vantagem ou o menor na desvantagem.',
 '=Duas fontes de vantagem e uma de desvantagem deixam 1d6 de vantagem.'
],'ajuda teste');
entry('experiencia','Experiências','20–21, 90, 93','Gaste 1 Esperança por Experiência relevante antes da rolagem.',[
 'Explique como o conhecimento ou a vivência se aplica à situação. Some o modificador ao teste comum ou de reação.',
 'Pode usar várias Experiências diferentes se todas forem pertinentes. Cada uma tem seu próprio custo.',
 '=Com duas Experiências de +2 aplicáveis, gastar 2 Esperanças acrescenta +4 ao teste.'
],'teste reacao atributos','perícia bônus profissão');
entry('marcadores','Marcadores de foco','89','A mesa pode limitar as ações para organizar a participação em combate.',[
 'A sugestão inicial é de três marcadores por jogador. Ajustem a quantidade em conjunto.',
 'Retire um marcador ao fazer um teste ou uma ação significativa em foco. Quando o grupo esgotar os marcadores, todos repõem a quantidade inicial.'
],'foco','iniciativa turnos','Opcional');

category('Regras','Esperança, Medo e Fadiga');
entry('esperanca','Esperança e habilidades de classe','90','Guarde até 6 Esperanças. Os pontos permanecem entre sessões.',[
 'Em um teste comum, receba 1 Esperança se o dado de Esperança vencer ou se houver crítico. Você pode ganhar Esperança mesmo falhando.',
 ['Uso|Custo','Prestar Ajuda|1 Esperança','Usar Experiência|1 por Experiência','Iniciar Teste em Dupla|3 Esperanças','Habilidade de Esperança da classe|3 Esperanças'],
 'Quando um efeito pede um gasto após o teste, você pode usar a Esperança que acabou de ganhar. Gastar Esperança não transforma uma rolagem com Medo em uma com Esperança.'
],'ajuda experiencia dupla custos','pontos recurso');
entry('medo','Medo e movimentos do mestre','89–91, 105, 154','O mestre pode acumular até 12 pontos de Medo.',[
 'A campanha começa com 1 Medo por personagem. Cada teste comum com Medo concede 1 ponto ao mestre, mesmo em um sucesso. Descansos e efeitos também podem concedê-lo.',
 'O mestre pode gastar Medo para interromper os jogadores, realizar movimentos adicionais ou ativar habilidades. A oportunidade normal de agir por falha ou Medo não exige um gasto automático.'
],'foco resultados repouso','recurso');
entry('fadiga','Fadiga e excesso de PF','92, 102','Ao marcar o último PF, você fica Vulnerável até recuperar pelo menos 1 PF.',[
 'Se um efeito obrigar a marcar mais PF do que os disponíveis, marque os espaços restantes e apenas 1 PV pelo excesso daquela ocorrência.',
 'Com todos os PF marcados, você não pode escolher um movimento que exija marcar Fadiga.',
 '=Resta 1 PF e o inimigo obriga você a marcar 3 PF. Marque o PF disponível e 1 PV.'
],'condicoes repouso custos','estresse stress cheia esgotamento pontos de fadiga');

category('Regras','Combate e defesa');
entry('evasao','Evasão e ataques de adversários','91, 100, 160–161','A Evasão é o valor que um ataque contra você precisa alcançar.',[
 'O mestre rola 1d20 com os modificadores do ataque. Se o total igualar ou superar sua Evasão, você é atingido. Se ficar abaixo, descreva como evitou o golpe.',
 'A Evasão decide o acerto. Os limiares e a armadura entram na resolução do dano.'
],'dano armadura cobertura','defesa inimigo acerto');
entry('dano','Dano, limiares e PV','91, 98–99, 114','Compare o dano aos dois limiares da ficha para saber quantos PV marcar.',[
 '1 Some as fontes de dano do mesmo movimento contra a mesma criatura. Aplique imunidade ou resistência antes das demais reduções.',
 '2 Use os limiares finais da ficha. Para calculá-los, some o nível aos limiares base da armadura e inclua os bônus aplicáveis.',
 ['Dano recebido|Gravidade|Marque','Zero|Nenhuma|0 PV','Abaixo do primeiro limiar|Menor|1 PV','Do primeiro até antes do segundo|Maior|2 PV','Segundo limiar ou mais|Grave|3 PV'],
 '3 Se permitido, marque 1 PA para reduzir a gravidade em uma categoria. Ao marcar o último PV, faça um movimento de morte.',
 '=Com limiares 7 e 14, receber 13 de dano causa dano maior. Ao usar 1 PA, você marca só 1 PV.'
],'armadura resistencia morte massivo','pontos de vida saúde dano leve moderado');
entry('armadura','Armadura e redução de dano','112, 114','Marcar 1 PA reduz o dano em uma categoria. O limite normal é 1 PA por ocorrência.',[
 ['Antes|Após gastar 1 PA', 'Grave · 3 PV|Maior · 2 PV','Maior · 2 PV|Menor · 1 PV','Menor · 1 PV|Nenhum · 0 PV'],
 'Você precisa ter um espaço de armadura disponível. Dano direto não permite essa redução. Repare a armadura para recuperar PA.',
 'Sem armadura, a Armadura é 0 e os limiares são seu nível e o dobro do nível, salvo habilidade específica. Ao terminar um bônus de armadura temporária, recupere PA iguais ao bônus.'
],'dano resistencia trocar repouso','escudo pontos de armadura');
entry('resistencia','Dano físico, mágico e direto','99, 107','Resistência reduz à metade. Imunidade anula o tipo de dano indicado.',[
 'Dano físico vem de impactos, cortes e outras forças materiais. Dano mágico vem de fontes mágicas. Confira o tipo indicado pelo efeito.',
 'Dano direto pode ser físico ou mágico e ignora a redução por PA. Aplique resistência ou imunidade antes das demais reduções.',
 'Arredonde frações para cima. Resistências ao mesmo tipo não se acumulam. Se o mesmo ataque causar os dois tipos, a proteção precisa abranger ambos.',
 '=Com resistência física, 13 de dano físico viram 7 antes da comparação com os limiares.'
],'armadura dano','imunidade resistências direto');
entry('massivo','Dano massivo','91','A mesa pode acrescentar um quarto limiar de dano.',[
 'O limiar massivo é o dobro do limiar grave. Ao atingi-lo, marque 4 PV antes de considerar a redução por armadura.',
 '=Com limiar grave 15, o limiar massivo é 30.'
],'dano armadura','maciço','Opcional');

category('Regras','Cartas, magia e efeitos');
entry('mao','Mão e reserva','101','Mantenha até 5 cartas de domínio ativas na mão.',[
 'As cartas de ancestralidade, comunidade e subclasse estão sempre ativas e não ocupam essas vagas. Guarde as demais cartas de domínio na reserva.',
 'A mão permite usar as cartas conforme seus gatilhos e custos. Registre usos limitados e marcadores conforme cada carta.'
],'troca conjurar duracao dominios','cartas ativas baralho limite');
entry('duracao','Duração e efeitos simultâneos','101, 105, 107','Siga a duração indicada. Efeitos compatíveis podem acontecer juntos.',[
 'Sem duração definida, um feitiço contínuo pode permanecer até que seu efeito seja encerrado ou a ficção o interrompa. Mover a carta para a reserva não o encerra automaticamente.',
 'Quando a ordem não estiver definida, quem usa os efeitos escolhe a sequência. Se os resultados forem incompatíveis, escolha um deles.',
 'O mestre determina o fim da cena quando a situação atual se resolve. Efeitos que duram até um descanso terminam ao fim do descanso correspondente.'
],'custos troca repouso','acúmulo acumular simultâneo concentração fim da cena');
entry('custos','Custos, gatilhos e novas rolagens','90, 101, 107','Pague os custos exigidos e respeite o momento de ativação.',[
 'Não repita o mesmo gasto de Esperança ou Fadiga para multiplicar uma habilidade no mesmo teste, salvo autorização expressa.',
 'Bônus comuns são declarados antes de rolar. Um efeito que indique uso após o teste pode entrar depois do anúncio do resultado, antes das consequências ou de outra rolagem.',
 'Ao rolar novamente, use o novo valor, salvo se a habilidade oferecer escolha. Arredonde frações para cima.'
],'duracao esperanca fadiga','rerrolar repetir arredondamento');

category('Regras','Equipamentos e inventário');
entry('armas','Armas e empunhadura','112–113, 115–127','Confira atributo, alcance, dano, empunhadura e habilidade da arma ativa.',[
 'Normalmente, equipe uma arma principal de duas mãos ou uma principal e uma secundária de uma mão cada. Observe exceções da classe e dos itens.',
 'Você pode atacar com uma arma ativa principal ou secundária. Armas de dano mágico normalmente exigem um atributo de conjuração.',
 'Patamares organizam o equipamento por faixa de poder. Use a linha do item que o personagem possui. Subir de nível não substitui automaticamente a arma.'
],'atacar trocar proficiencia patamares','armas mágicas equipamento patamar');
entry('inventario','Inventário, ouro e consumíveis','104, 112, 132–133','Itens guardados não concedem os benefícios de equipamento ativo.',[
 'O inventário de armas comporta até duas armas extras. Armaduras adicionais não podem ser carregadas nele.',
 ['Unidade|Equivalência','1 bolsa|10 punhados','1 baú|10 bolsas ou 100 punhados'],
 'Ao ultrapassar o limite de um baú, guarde parte do ouro em outro lugar. Pequenas despesas narrativas não exigem contar cada moeda.',
 'Consumíveis normalmente não pedem teste. Siga a descrição do item e descarte-o após o uso. Uma situação difícil pode exigir um teste para alcançá-lo ou utilizá-lo.'
],'trocar armas','poções poção dinheiro moedas tesouro');
category('Regras','Repouso e sobrevivência');
entry('repouso','Descansos e recuperação','105','Troque cartas primeiro. Depois escolha dois movimentos de repouso, inclusive o mesmo duas vezes.',[
 'O grupo pode fazer até três descansos curtos antes de precisar de um longo. Um curto interrompido não concede benefícios. Um longo interrompido concede os benefícios de um curto, mesmo após três curtos.',
 'Recupere usos por descanso ao fim de qualquer descanso. Usos por descanso longo só voltam ao fim de um longo. Respeite limites por sessão.',
 'O mestre recebe 1d4 de Medo no curto ou 1d4 mais o número de personagens no longo. No longo, também pode avançar uma contagem de longo prazo.'
],'curto longo projetos troca','dormir interlúdio recuperar');
entry('morte','Morte e sobrevivência','91, 106','Ao marcar o último PV, escolha um dos três movimentos de morte.',[
 ['Escolha|Resultado','Sacrifício Glorioso|Com aprovação do mestre, faça um último movimento com crítico automático e morra.','Evitar a Morte|Fique inconsciente, agrave a cena com o mestre e verifique se recebeu cicatriz.','Arriscar Tudo|Role a Dualidade para decidir entre recuperação e morte.'],
 'Se o personagem morrer, crie com o mestre um novo personagem no nível do grupo antes da próxima sessão.'
],'arriscar cicatriz dano','zerar vida morrer inconsciente');
entry('cicatriz','Evitar a Morte e cicatrizes','106','Inconsciente, você não age, não se move e não pode ser alvo de ataques.',[
 '1 Combine com o mestre como a situação piora. Role apenas o Dado de Esperança. Se o valor for igual ou menor que seu nível, receba uma cicatriz.',
 '2 Cada cicatriz bloqueia um espaço de Esperança. A perda do último espaço exige aposentar o personagem no fim da sessão.',
 '3 Volte à consciência ao recuperar pelo menos 1 PV ou quando o grupo fizer um descanso longo.',
 'Uma cicatriz é permanente, mas o mestre pode permitir sua cura por um projeto, missão ou outra conquista narrativa significativa.'
],'morte arriscar projetos','inconsciência acordar');

category('Regras','Evolução de personagem');
entry('nivel','Subir de nível','109–111','O grupo avança junto ao alcançar um marco definido pelo mestre.',[
 '1 Atualize o nível e aplique as conquistas do novo patamar, se houver.',
 '2 Escolha duas opções disponíveis no guia da classe. Uma opção com duas caixas ligadas em negrito consome ambas as escolhas.',
 '3 Aumente os dois limiares de dano em 1 pelo novo nível. Não some esse aumento duas vezes ao recalcular pela armadura.',
 '4 Pegue uma carta de um domínio disponível, de nível igual ou inferior ao seu. Pode também substituir uma carta antiga por outra de nível igual ou inferior ao da carta substituída.',
 'Com a mão cheia, uma carta nova pode entrar gratuitamente no lugar de outra, que vai para a reserva.'
],'patamares avancos multi petnivel','upar evolução level up xp');
entry('avancos','Opções e limites de avanço','109–111','Cada caixa do patamar pode ser marcada uma vez. As caixas livres do guia determinam quantas escolhas restam.',[
 ['Opção|Efeito por escolha','Atributos|+1 em dois atributos sem marca. Marque ambos.','Vida ou Fadiga|Abra um espaço permanente do recurso escolhido.','Experiências|+1 em duas Experiências.','Evasão|+1 permanente.','Carta adicional|Uma carta dentro dos limites de nível e domínio.','Subclasse|Fundamental → especialização → maestria.','Proficiência|+1 dado de arma. Custa as duas escolhas.','Multiclasse|A partir do nível 5. Custa as duas escolhas.'],
 'A mesma opção pode ser repetida enquanto houver caixas para ela. Um atributo marcado só volta a ficar disponível quando as marcas forem apagadas.',
 'Ao aprimorar a subclasse, risque a opção de multiclasse daquele patamar.'
],'nivel multi patamares','especialização maestria atributos pv pf quantas vezes');
entry('multi','Multiclasse','110–111','Disponível uma única vez, a partir do nível 5, pelo custo de dois avanços.',[
 'Escolha outra classe. Receba suas habilidades iniciais, uma carta fundamental de subclasse e acesso a um domínio dela que você ainda não possua.',
 'Se houver dois atributos de conjuração, escolha qual usar em cada teste. Se só houver o novo, use esse.',
 'No novo domínio, o nível máximo das cartas é metade do seu nível arredondada para cima. Para resolver os efeitos, use seu nível completo.',
 'Risque os demais espaços de multiclasse e o aprimoramento de subclasse do patamar atual. Essa escolha impede alcançar a maestria.',
 '=No nível 5, o novo domínio permite cartas até o nível 3.'
],'avancos nivel dominios','segunda classe');
entry('petnivel','Evolução do companheiro animal','32–33','A cada nível do patrulheiro de Vínculo Bestial, escolha uma melhoria disponível para o companheiro.',[
 'Sempre que você ganha uma nova Experiência, o companheiro ganha outra com +2.',
 ['Melhoria|Benefício','Atento|+2 na Evasão.','Resiliente|Mais 1 espaço de Fadiga.','Feroz|Aumente um passo no dado de dano ou no alcance.','Inteligente|+1 em uma Experiência do animal.','Blindado|O patrulheiro pode marcar 1 PA no lugar de 1 PF do animal ao sofrer dano.','Luz no Fim do Túnel|O patrulheiro ganha um espaço de Esperança.','Afago|Uma vez por descanso, num momento de carinho, ganhe 1 Esperança ou ambos recuperam 1 PF.','Apegado|Ao marcar seu último PV, marque os PF disponíveis do animal e role um d6 por PF. Com pelo menos um 6, recupere 1 PV e volte à cena.']
],'pet nivel','caçador treinador besta');

category('Mecânicas','Ações em conjunto');
entry('dupla','Ataque em Dupla','90, 97','No Teste em Dupla, duas pessoas rolam separadamente e escolhem um resultado para ambas.',[
 ['Quem paga|Quem inicia o teste','Custo|3 Esperanças','Limite|Cada jogador pode iniciar uma vez por sessão','Participação|Pode participar de outras duplas na mesma sessão'],
 '1 Convide outro jogador e descrevam como os personagens combinam seus movimentos. A dupla também pode realizar uma ação fora de combate.',
 '2 Cada participante faz seu próprio teste. Antes da resolução, escolham uma das rolagens completas para valer pelos dois. Não somem os testes.',
 '3 Com Esperança, cada participante ganha 1 Esperança. Com Medo, o mestre recebe 1 por participante, totalizando 2.',
 '4 Se for um ataque bem-sucedido, ambos rolam o dano e somam os resultados antes de aplicar os limiares. Se os tipos forem diferentes, escolham físico ou mágico para o total.',
 'Para contagens e habilidades que contam testes, a dupla vale como um único teste.',
 '=Contra Dificuldade 14, os resultados são 16 com Medo e 15 com Esperança. A dupla escolhe 15. Ambos acertam e ganham 1 Esperança cada. Seus danos de 8 e 6 somam 14 contra o alvo.'
],'ajuda grupo atacar dano','tag team tagteam ataque conjunto ataques em conjunto combinado combinar teste em dupla ataque em dupla parceria combo');
entry('ajuda','Prestar Ajuda','90, 99–100','Gaste 1 Esperança para ajudar um aliado em um teste comum.',[
 '1 Explique como seu personagem contribui antes da rolagem. Você não pode ajudar em testes de reação.',
 '2 Quem ajuda rola 1d6 de vantagem. Outros aliados podem ajudar pagando 1 Esperança cada.',
 '3 Se houver várias ajudas ou vantagem própria, o aliado soma somente o maior dado de vantagem aplicável.',
 '=Dois aliados rolam 2 e 5 ao ajudar. O bônus é +5.'
],'grupo dupla vantagem','ajudar aliado assistência');
entry('grupo','Teste em grupo','97, 99','Escolham um líder. O restante do grupo influencia o teste dele com reações.',[
 '1 Cada participante descreve como colabora. O grupo escolhe quem lidera.',
 '2 Os demais fazem testes de reação. Os atributos podem variar de acordo com a contribuição de cada um.',
 '3 Some +1 por sucesso e −1 por falha ao teste comum do líder. Esse teste resolve a tarefa do grupo.',
 '=Para cruzar um pátio em silêncio, dois aliados têm sucesso e um falha. O líder soma +1 ao teste.'
],'dupla ajuda reacao','teste coletivo agir juntos ação conjunta');
category('Mecânicas','Ataques e reações');
entry('atacar','Fazer um ataque','96, 98, 103–104, 113','Escolha arma ou magia, alvo e alcance antes do teste.',[
 '1 Confira se o alvo está ao alcance e se a linha de visão permite o ataque.',
 '2 Role os Dados de Dualidade com o atributo da arma ou de conjuração e os bônus declarados. Compare com a Dificuldade do alvo.',
 '3 Se acertar, role o dano indicado. Aplique a Proficiência quando exigida, depois os modificadores. Informe o tipo e o total do dano.',
 '=Uma arma de Agilidade usa seu modificador de Agilidade no teste. Esse atributo não é somado automaticamente ao dano.'
],'proficiencia critico multialvo alcance','ataques combate acertar');
entry('proficiencia','Proficiência e rolagem de dano','98, 109–110','A Proficiência determina a quantidade de dados da arma.',[
 'Use o dado da arma uma vez por ponto de Proficiência. Some o modificador fixo uma vez. Declare bônus de dano antes de rolar.',
 'Se uma magia ou talento indicar uma quantidade fixa de dados, use a quantidade escrita. Aplique Proficiência quando a descrição mandar.',
 '=Proficiência 2 com arma d8+3 resulta em 2d8+3.'
],'critico dano atacar','dados de dano modificador');
entry('critico','Acerto crítico e dano extra','90, 98–99','Dados de Dualidade iguais garantem sucesso. No ataque, acrescente o máximo dos dados de dano.',[
 '1 Em um teste comum, ganhe 1 Esperança e recupere 1 PF. O crítico vence mesmo quando a soma ficaria abaixo da Dificuldade.',
 '2 Para um ataque, calcule o máximo dos dados de dano, sem incluir o modificador fixo.',
 '3 Some esse máximo à rolagem normal de dano. O modificador fixo entra apenas uma vez.',
 '=Com 2d8+3, rolando 4 e 6, o total é 16 + 4 + 6 + 3 = 29.',
 'Em uma reação, as recompensas são diferentes. Consulte Teste de reação.'
],'reacao proficiencia resultados','sucesso crítico crítico ataque dobrar');
entry('multialvo','Ataque contra vários alvos','96, 103–104','Um ataque normalmente visa uma criatura. Use vários alvos quando o efeito permitir.',[
 '1 Confira o alcance e o formato do efeito. Um grupo reúne alvos em alcance Muito Próximo de um ponto escolhido.',
 '2 Salvo instrução diferente, faça um teste e compare o resultado com a Dificuldade de cada alvo.',
 '3 Role o dano uma vez e aplique o mesmo total a cada alvo atingido. Cada um resolve sua própria proteção.',
 '=Um total de 14 acerta alvos com Dificuldade 12 e 14, mas não o de 16.'
],'atacar alcance dupla','área múltiplos inimigos grupos linha');
entry('desarmado','Ataque desarmado e arremesso','96, 112','Para socos e chutes, use Força ou Acuidade. Para lançar uma arma adequada, use Acuidade.',[
 'Desarmado, o mestre pode permitir outro atributo pela descrição. Em caso de acerto, role d4 de dano físico com Proficiência.',
 'Para arremessar uma arma apropriada, como uma adaga, escolha um alvo Muito Próximo. Faça o teste de Acuidade. No acerto, cause o dano normal. Até recolhê-la, você perde o uso da arma e de seus benefícios.'
],'atacar proficiencia trocar','socar chutar sem arma jogar arma');
entry('reacao','Teste de reação','90, 99','Responda a um perigo com o atributo indicado. Não há ganho de Esperança, Medo ou movimento do mestre pela rolagem.',[
 '1 Confira o atributo e a Dificuldade. Você pode gastar Esperança com uma Experiência pertinente, mas não receber Ajuda.',
 '2 Role a Dualidade e aplique seus bônus. Resolva o sucesso ou a falha conforme o efeito.',
 '3 Em um crítico, ignore também as consequências que restariam em um sucesso normal. Você não recupera PF nem ganha Esperança.',
 '=Se um sucesso ainda causaria metade do dano, o crítico na reação evita todo esse dano.'
],'teste experiencia critico','resistir esquivar salvaguarda');
entry('conjurar','Teste de conjuração','26–27, 96','Use o atributo de conjuração da sua subclasse quando a habilidade pedir.',[
 '1 Escolha um efeito ao qual tem acesso. Leia o custo, alcance, alvos e momento de ativação.',
 '2 Se houver teste, use o atributo de conjuração. Um número entre parênteses indica a Dificuldade. Se a magia puder causar dano ao alvo, o teste também é um ataque.',
 '3 Aplique o resultado como está na carta. Um teste de conjuração sozinho não concede um feitiço que o personagem não possui.'
],'mao custos dominios multialvo','magia lançar feitiço');
entry('pet','Comandar o companheiro animal','31–33','No Vínculo Bestial, faça um teste de conjuração para orientar o animal.',[
 'Gaste 1 Esperança para somar uma Experiência aplicável do companheiro. Com sucesso com Esperança, seu próximo teste tem vantagem se estiver ligado ao sucesso dele.',
 'No ataque, o animal recebe os benefícios aplicáveis ao patrulheiro e usa o próprio dado de dano com a Proficiência do personagem.',
 'Ao sofrer dano, marque 1 PF do animal. No último PF ele sai de cena até o início do próximo descanso longo. Quando você recupera Fadiga com um movimento de repouso, ele recupera a mesma quantidade.'
],'petnivel conjurar','patrulheiro caçador treinador besta aliado animal');
category('Mecânicas','Movimento e improviso');
entry('mover','Movimento e terreno difícil','103–104','Em perigo, você pode se mover até Próximo como parte de um teste, com caminho plausível e livre.',[
 'Sem pressão, descreva o deslocamento conforme a cena. Sob pressão, se apenas se mover, quiser ir além de Próximo ou enfrentar obstáculos, faça um teste de Agilidade para chegar em segurança.',
 'A Dificuldade depende da situação. Na falha, você pode avançar parcialmente, perder a oportunidade ou encontrar outra complicação.',
 '=Atravessar uma sala livre para golpear faz parte do ataque. Escalar um muro sob disparos pode exigir um teste próprio.'
],'alcance agua queda voo','andar correr saltar escalada nadar distância movimentação');
entry('esconder','Esconder-se em combate','102, 104','Saia da vista dos adversários e impeça que saibam onde você está.',[
 'Descreva o esconderijo e como despista os adversários. O mestre decide se há risco suficiente para pedir um teste.',
 'Enquanto estiver Escondido, testes contra você têm desvantagem. A condição termina quando for visto, entrar na linha de visão do adversário ou atacar.',
 'Cobertura por si só pode dificultar um ataque sem ocultar sua posição.'
],'condicoes cobertura mover','furtividade ocultar invisível');
entry('improvisar','Agarrar, empurrar e desarmar','17, 87–89, 92–93, 102','Descreva o efeito desejado. O mestre define o teste, a dificuldade e o que muda na cena.',[
 '1 Diga o objetivo e o método. Para agarrar ou empurrar, Força pode fazer sentido. Para tirar uma arma com precisão, Acuidade pode ser adequada.',
 '2 Verifiquem se uma habilidade específica já resolve a ação. Caso contrário, combinem os riscos e as consequências antes da rolagem.',
 '3 Resolva o que foi combinado. Uma manobra improvisada não concede automaticamente dano, condição ou distância de deslocamento.',
 '=Derrubar uma estante para bloquear um corredor pode exigir Força. O mestre decide se ela impede a passagem ou apenas atrasa a perseguição.'
],'teste condicoes mover','manobras improvisadas interação ambiente derrubar agarrão desarme empurrão','A critério do mestre');
entry('livre','Ações sem teste e ações simultâneas','87–89, 92, 107','Narre ações simples diretamente. Role quando houver incerteza e consequências relevantes.',[
 'Se vários personagens agirem juntos, combinem se faz sentido prestar ajuda, fazer um teste em dupla ou resolver a tarefa em grupo.',
 'Quando ações independentes disputam o mesmo instante, conversem sobre a ordem que faz sentido na cena. Para efeitos com o mesmo gatilho, confira as regras de simultaneidade.'
],'grupo dupla ajuda duracao','simultâneo ações livres sem rolagem');
entry('pvp','Conflito entre personagens','168','Combinem os limites e resultados possíveis antes de qualquer rolagem entre jogadores.',[
 'Se houver acordo, resolvam pela narrativa. Só usem testes quando todos os envolvidos quiserem.',
 'Para um ataque, role contra a Evasão do defensor. Para outra disputa, quem inicia faz o teste comum e o alvo faz uma reação. O total da reação define a Dificuldade.',
 '=Em uma disputa por um objeto, se a reação resultar em 13, o teste de quem iniciou enfrenta Dificuldade 13.'
],'reacao evasao','testes opostos pvp disputa jogador contra jogador','Opcional');
category('Mecânicas','Trocas, repouso e morte');
entry('troca','Trocar cartas de domínio','101','Durante o descanso, troque gratuitamente antes dos movimentos de repouso. Fora dele, pague o custo de troca.',[
 '1 Escolha uma carta da reserva. Fora de um descanso, marque PF iguais ao custo indicado na carta que vai entrar.',
 '2 Se já estiver com cinco cartas, devolva uma à reserva. Se houver espaço, acrescente a nova carta diretamente.',
 '3 Preserve os registros de usos limitados. Ao subir de nível, uma carta recém-obtida pode substituir gratuitamente uma carta na mão.',
 '=Para trazer uma carta de custo 2 durante o combate, marque 2 PF. Esse custo é separado de qualquer gasto para ativar o efeito.'
],'mao custos duracao','trocar baralho reserva recarga');
entry('trocar','Trocar armas e armadura','112','Em perigo, trocar arma custa 1 PF. Não se pode equipar outra armadura sob pressão.',[
 'Escolha uma arma do inventário e guarde a que estava ativa. Respeite a empunhadura. Em segurança ou durante o repouso, a troca é gratuita.',
 'Fora de perigo, substitua a armadura e recalcule limiares, bônus e penalidades. Mantenha os PA já marcados em cada peça, inclusive ao entregá-la a outra pessoa.'
],'armas inventario armadura','equipar sacar guardar');
entry('curto','Descanso curto','105','Cerca de uma hora. Troque as cartas e escolha dois movimentos. Pode repetir a escolha.',[
 ['Movimento|Recuperação','Tratar Feridas|1d4 + patamar em PV seus ou de um aliado.','Reparar Armadura|1d4 + patamar em PA seus ou de um aliado.','Reduzir Fadiga|1d4 + patamar em PF próprios.','Preparar-se|1 Esperança sozinho ou 2 para cada participante que se prepara em conjunto.'],
 'Após três descansos curtos, o próximo precisa ser longo. Se o curto for interrompido, não há benefícios.',
 '=No patamar 2, rolar 3 para Tratar Feridas recupera até 5 PV.'
],'longo repouso patamares','cura pausa interlúdio');
entry('longo','Descanso longo','105','Acampe por algumas horas. Troque cartas e faça dois movimentos, que podem ser iguais.',[
 ['Movimento|Efeito','Tratar Todas as Feridas|Recupere todos os PV seus ou de um aliado.','Reparar Armadura por Completo|Recupere todos os PA seus ou de um aliado.','Zerar Fadiga|Recupere todos os seus PF.','Preparar-se|Ganhe 1 Esperança sozinho ou 2 para cada participante em conjunto.','Trabalhar em um Projeto|Inicie ou avance uma tarefa prolongada.'],
 'A recuperação depende das opções escolhidas. Se o descanso longo for interrompido, aplique os benefícios de um curto.'
],'curto repouso projetos','dormir recuperar vida');
entry('projetos','Trabalhar em um projeto','105, 162, 181','Use um movimento de descanso longo para avançar uma tarefa prolongada.',[
 'Combine o objetivo, o trabalho necessário e o progresso com o mestre. Uma contagem pode acompanhar o projeto.',
 'A cada movimento dedicado, o mestre pode avançar a contagem diretamente ou pedir um teste para medir o progresso.',
 '=Durante os acampamentos, um personagem pode dedicar tempo a decifrar uma inscrição antiga.'
],'longo contagem','criação fabricar forjar');
entry('arriscar','Arriscar Tudo','106','Ao marcar o último PV, você pode arriscar a vida em uma rolagem de Dualidade.',[
 ['Resultado|Consequência','Esperança maior|Continue de pé. Distribua o valor desse dado entre recuperar PV e PF.','Medo maior|O personagem morre.','Dados iguais|Recupere todos os PV e zere a Fadiga.'],
 '=Esperança 7 e Medo 4 permitem, por exemplo, recuperar 4 PV e 3 PF se houver espaços marcados suficientes.'
],'morte cicatriz','movimento de morte');

category('Mecânicas','Perigos e situações especiais');
entry('perseguicao','Perseguições','162–163','Duas contagens podem acompanhar a corrida entre os lados.',[
 '1 O mestre define uma contagem para o objetivo do grupo e outra para a consequência adversária.',
 '2 Descreva como tenta alcançar ou despistar o outro lado. O resultado dos testes pode fazer avançar uma ou ambas as contagens.',
 '3 Quando uma chegar a zero, resolva o evento associado. A distância, o terreno e os obstáculos influenciam a cena.',
 '=Com sucesso com Medo, o grupo se aproxima do fugitivo, mas ele também está mais perto do portão de saída.'
],'contagem mover','fuga correr perseguição');
entry('queda','Quedas e colisões','168','A altura orienta o dano físico da queda. O mestre pode ajustar o dano à cena.',[
 ['Origem|Dano sugerido','Muito Próximo|1d10+3 físico','Próximo|1d20+5 físico','Distante ou Muito Distante|1d100+15 físico ou morte, a critério do mestre','Colisão em alta velocidade|1d20+5 físico direto'],
 'O dano direto da colisão não permite gastar PA para reduzi-lo.'
],'resistencia alcance agua','cair queda dano de queda impacto','Opcional');
entry('agua','Nadar e lutar debaixo d’água','104, 168','Ataques submersos têm desvantagem, exceto para criaturas adaptadas à luta na água.',[
 'Para quem precisa prender o ar, o mestre pode iniciar uma contagem de 3 ou mais. Reduza em 1 a cada movimento de qualquer personagem submerso.',
 'Numa falha ou sucesso com Medo, o mestre pode usar seu movimento para reduzir mais 1. Numa falha com Medo, pode reduzir mais 2.',
 'Ao zerar a contagem, quem permanece submerso sem respirar marca 1 PF a cada movimento que fizer.'
],'mover contagem fadiga','afogamento afogar respirar natação aquático água','Opcional');
entry('voo','Voar e carregar aliados','51, 57, 103–104','Consulte a habilidade que concede voo. Custos e benefícios dependem da sua origem.',[
 'Asas de Luz da Sentinela Alada permitem marcar 1 PF em voo para carregar uma criatura voluntária de tamanho semelhante ou menor. Em um ataque bem-sucedido em voo, pode gastar 1 Esperança por +1d8 de dano.',
 'Com Asas da Fada, após um adversário atacar você durante o voo, pode marcar 1 PF por +2 na Evasão contra aquele ataque.',
 'Considere a altura e os obstáculos ao verificar alcance e linha de visão.'
],'alcance mover queda','voo voar aéreo serafim');
entry('destino','Teste do destino','168','Para um evento fora do controle dos personagens, o mestre pode deixar o resultado ao acaso.',[
 'Definam o que os resultados representam. Role apenas um dos d12 de Dualidade, sem gerar Esperança ou Medo.',
 '=A mesa decide que, com 4 ou menos, uma ponte instável cede antes que a patrulha chegue.'
],'teste contagem','sorte acaso','Opcional');

category('Referências','Tabelas de consulta');
entry('resultados','Resultados dos testes','89–90, 94','Compare o total à Dificuldade e identifique qual d12 foi maior.',[
 ['Resultado|O que acontece','Crítico|Sucesso com benefício adicional. Ganhe 1 Esperança e recupere 1 PF.','Sucesso com Esperança|Alcance o objetivo e ganhe 1 Esperança.','Sucesso com Medo|Alcance o objetivo com complicação. O mestre ganha 1 Medo.','Falha com Esperança|Falhe com uma consequência. Ganhe 1 Esperança.','Falha com Medo|Falhe com uma consequência mais severa. O mestre ganha 1 Medo.'],
 'Esta tabela vale para testes comuns. Testes de reação têm regras próprias.'
],'foco reacao critico','sucesso falha dualidade');
entry('dificuldade','Escala de Dificuldade','94, 96, 157–159','Igualar a Dificuldade já é suficiente para ter sucesso.',[
 ['Desafio|Dificuldade','Muito fácil|5','Fácil|10','Médio|15','Difícil|20','Muito difícil|25','Quase impossível|30'],
 'Um número após o nome do teste, como Instinto (15), indica o valor exigido. O mestre determina a Dificuldade quando não estiver definida.'
],'teste resultados','CD DT escala desafio');
entry('atributos','Os seis atributos','17, 93, 343','Escolha o atributo pela maneira como tenta resolver a situação.',[
 ['Atributo|Ações de exemplo','Agilidade|Correr, equilibrar-se, saltar.','Força|Agarrar, levantar, romper.','Acuidade|Esconder-se, manipular, manobrar.','Instinto|Perceber, pressentir, orientar.','Presença|Comover, convencer, enganar.','Conhecimento|Analisar, aprender, lembrar.'],
 'Some o modificador, inclusive quando for negativo. Na criação, distribua +2, +1, +1, 0, 0 e −1.'
],'teste experiencia','atributo modificadores precisão');
entry('condicoes','Condições','92, 102','Há três condições básicas. Efeitos especiais seguem a descrição que os criou.',[
 ['Condição|Efeito','Escondido|Testes contra você têm desvantagem. Termine ao atacar, ser visto ou entrar na linha de visão adversária.','Imobilizado|Não pode mudar de lugar. Pode agir sem sair da posição.','Vulnerável|Testes contra você têm vantagem. Se a causa foi Fadiga cheia, recupere ao menos 1 PF.'],
 'Para sair de uma condição temporária, descreva sua tentativa. O mestre define a Dificuldade ou permite outra forma de recuperação.',
 'Um adversário pode gastar seu foco para se recuperar de uma condição temporária sem teste. Para uma condição especial, siga a duração e a remoção descritas na fonte.'
],'esconder fadiga vantagem','status condições especiais remover condição envenenado');
entry('alcance','Distâncias e alcance','103–104','Um alcance costuma indicar o máximo. Alvos mais próximos também são válidos, salvo exceção.',[
 ['Faixa|Distância aprox.|Grade','Corpo a Corpo|Até 1 m|1','Muito Próximo|1,5 a 3 m|3','Próximo|3 a 9 m|6','Distante|9 a 30 m|12','Muito Distante|30 a 90 m|13+','Fora de Alcance|Além da cena|Fora do mapa'],
 'A última coluna usa quadrados da regra opcional. Sem grade, use a ficção. Em um mapa, a largura de uma carta, um lápis e o lado longo de uma folha A4 ajudam a estimar Muito Próximo, Próximo e Distante.',
 'Uma linha segue reta no alcance indicado. Efeitos à frente abrangem 180 graus na direção escolhida.'
],'mover multialvo cobertura','alcances mapa metros quadrados régua distâncias');
entry('cobertura','Cobertura, visão e escuridão','104','Cobertura parcial impõe desvantagem aos ataques contra o alvo.',[
 'Uma barreira sólida que bloqueia o ataque normalmente impede escolher o alvo diretamente. Uma explosão próxima pode atingi-lo se a área permitir.',
 'Se a habilidade exige ver o alvo, confirme a linha de visão. A escuridão pode elevar a Dificuldade ou impor desvantagem conforme a cena.'
],'esconder alcance vantagem','linha de visão escuro luz');
entry('contagem','Contagens regressivas','102, 162–164','Ao chegar a zero, a contagem dispara o evento previsto.',[
 'Uma contagem padrão diminui conforme o gatilho definido. Na dinâmica, o resultado do teste pode reduzir a contagem de progresso e a de consequência.',
 ['Resultado|Progresso|Consequência','Crítico|−3|0','Sucesso com Esperança|−2|0','Sucesso com Medo|−1|−1','Falha com Esperança|0|−2','Falha com Medo|0|−3'],
 'Zero na tabela significa que a contagem não muda. Em uma contagem cíclica, após o efeito, retome o valor inicial.'
],'perseguicao projetos','contador dinâmica contagem regressiva perigos ambientais');
entry('patamares','Patamares e conquistas','109–111','Aplique os benefícios de entrada no patamar antes das escolhas de avanço.',[
 ['Patamar|Níveis|Ao entrar','1º|1|Proficiência inicial 1.','2º|2 a 4|Nova Experiência +2 e +1 na Proficiência.','3º|5 a 7|Mesmos ganhos e remova as marcas de atributos.','4º|8 a 10|Mesmos ganhos e remova as marcas de atributos.'],
 'Uma conquista é automática. Ela não consome as duas escolhas de avanço.'
],'nivel avancos proficiencia','patamar progressão');
entry('dominios','Classes e domínios','21, 24–51','Cada classe inicial dá acesso a dois domínios.',[
 ['Classe|Domínios','Bardo|Graça e Códice','Druida|Sábio e Arcano','Guardião|Valor e Lâmina','Guerreiro|Lâmina e Osso','Ladino|Meia-Noite e Graça','Patrulheiro|Osso e Sábio','Serafim|Esplendor e Valor','Feiticeiro|Arcano e Meia-Noite','Mago|Códice e Esplendor'],
 'No livro, Patrulheiro aparece como Caçador, Osso como Falange e Sábio como Sabedoria. O Grimório usa Fadiga (PF) e Estresse para o mesmo recurso.',
 'Talentos oferecem capacidades físicas ou especiais. Feitiços são efeitos mágicos. Grimórios reúnem mais de uma opção em uma única carta.'
],'mao conjurar troca','cartas feitiço talento grimório baralhos');
