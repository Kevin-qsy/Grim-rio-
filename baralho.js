const baralho = [
 {
  "id": "arcano-caminhar-na-parede",
  "nome": "Caminhar na parede",
  "dominio": "Arcano",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 1 Ponto de Esperança: uma criatura tocada por você pode escalar paredes e tetos como se estivesse caminhando em terra firme. Esse efeito dura até o fim da cena ou até você conjurar Caminhar na Parede novamente.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-caos-liberto",
  "nome": "Caos liberto",
  "dominio": "Arcano",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "No início da sessão, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta.\n\nFaça um teste de conjuração contra um alvo Distante e gaste qualquer número de marcadores para canalizar energia bruta de seu interior e liberá-la contra ele. Em um sucesso, role uma quantidade de d10 igual ao número de marcadores que gastou e cause o resultado deles como dano mágico ao alvo. Marque 1 Ponto de Fadiga para recarregar esta carta com marcadores (até uma quantidade igual ao seu atributo de conjuração).\n\nNo fim de cada sessão, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-protecao-runica",
  "nome": "Proteção rúnica",
  "dominio": "Arcano",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Você tem um talismã pessoal que pode ser infundido com magia protetora e usado por você ou por um aliado. Descreva o que esse item é e por que ele é importante para você. O portador da proteção pode gastar 1 Ponto de Esperança para reduzir o dano sofrido em 1d8.\n\nSe tirar 8 nesse dado, o poder da Proteção Rúnica se encerra após reduzir dano neste turno. Ela pode ser recarregada sem custo no seu próximo descanso.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-incendiar",
  "nome": "Incendiar",
  "dominio": "Arcano",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Corpo a Corpo. Em um sucesso, o alvo instantaneamente irrompe em chamas, sofre 1d20+3 de dano mágico e fica temporariamente Em Chamas.\n\nQuando uma criatura Em Chamas age, ela sofre 2d6 de dano mágico adicional se ainda estiver Em Chamas no fim da ação dela.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-olho-flutuante",
  "nome": "Olho flutuante",
  "dominio": "Arcano",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Gaste 1 Ponto de Esperança para criar um pequeno orbe flutuante que você pode mover para um ponto qualquer em alcance Muito Distante. Enquanto este feitiço estiver ativo, você pode ver pelo orbe como se estivesse onde ele está. Você pode escolher entre usar seus próprios sentidos ou os do orbe como quiser. Se o orbe sofrer dano ou sair do alcance, o feitiço termina.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-contramagica",
  "nome": "Contramágica",
  "dominio": "Arcano",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Você pode interromper um efeito mágico em andamento fazendo um teste de reação com seu atributo de conjuração. Em um sucesso, o efeito termina, quaisquer consequências são evitadas e esta carta vai para sua reserva.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-voo",
  "nome": "Voo",
  "dominio": "Arcano",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (15). Em um sucesso, coloque um número de marcadores igual à sua Agilidade nesta carta (mínimo de 1). Ao fazer um teste enquanto estiver voando, gaste um marcador desta carta. Após terminar a ação que consumiu o último marcador, você desce para o solo diretamente abaixo de você.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-impacto-defensivo",
  "nome": "Impacto defensivo",
  "dominio": "Arcano",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração contra todos os alvos Corpo a Corpo. Alvos atingidos são empurrados para um ponto qualquer em alcance Distante e sofrem d8+3 de dano mágico usando seu atributo de conjuração.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-translocacao",
  "nome": "Translocação",
  "dominio": "Arcano",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (12). Em um sucesso, gaste 1 Ponto de Esperança para se teleportar a um ponto que você possa ver em alcance Distante. Se houver criaturas voluntárias Muito Próximas, gaste 1 Ponto de Esperança adicional para cada criatura que quiser levar consigo.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-corrente-de-relampagos",
  "nome": "Corrente de relâmpagos",
  "dominio": "Arcano",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Marque 2 Pontos de Fadiga para fazer um teste de conjuração e liberar relâmpagos em cadeia contra todos os alvos Próximos. Alvos atingidos devem fazer um teste de reação com Dificuldade igual ao resultado de seu teste de conjuração. Se falharem, sofrem 2d8+4 de dano mágico. Adversários adicionais que não tenham sido alvo da Corrente de Relâmpagos e estejam Próximos dos alvos que sofreram dano também devem fazer um teste de reação. Se falharem, sofrem 2d8+4 de dano mágico. A corrente continua até não haver mais adversários no alcance.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-premonicao",
  "nome": "Premonição",
  "dominio": "Arcano",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Você pode canalizar energia arcana para ter visões do futuro. Uma vez por descanso longo, imediatamente após o mestre apresentar as consequências de um teste que você fez, você pode ignorar esse movimento e suas consequências como se elas não tivessem acontecido e fazer outro movimento no lugar.",
  "pagina_inicial_apendice": 328
 },
 {
  "id": "arcano-fenda-espacial",
  "nome": "Fenda espacial",
  "dominio": "Arcano",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (15). Em um sucesso, você faz uma marca arcana no solo onde está no momento. Na próxima vez que você conjurar Fenda Espacial, abre-se um portal que fornece passagem segura para o ponto exato onde a marca foi colocada. A fenda permanece aberta até você a feche ou até conjurar outro feitiço.\n\nVocê pode cancelar o feitiço a qualquer momento para conjurar Fenda Espacial novamente e marcar outro lugar.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-telecinese",
  "nome": "Telecinese",
  "dominio": "Arcano",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Faça um teste de conjuração contra um alvo Distante. Em um sucesso, você pode usar sua mente para movê-lo para um ponto qualquer em alcance Distante relativo à posição inicial dele. Você também pode arremessá-lo como um ataque, fazendo um teste de conjuração adicional contra o alvo desse ataque. Em um sucesso, você causa d12+4 de dano físico ao segundo alvo com sua Proficiência. Depois disso, o feitiço acaba.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-dom-arcano",
  "nome": "Dom arcano",
  "dominio": "Arcano",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio Arcano, receba os seguintes benefícios:\n\n• Bônus de +1 em testes de conjuração;\n\n• Uma vez por descanso, você pode trocar os resultados dos dados de Esperança e Medo um pelo outro.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-ocultacao",
  "nome": "Ocultação",
  "dominio": "Arcano",
  "nivel": 7,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Ao ter sucesso em um teste de conjuração para conjurar um feitiço diferente, você pode gastar 1 Ponto de Esperança para ficar Oculto. Enquanto estiver Oculto, quando um adversário se movimentar para um lugar de onde normalmente veria você, ele não pode vê-lo se você estiver parado. Ao entrar ou se movimentar dentro da linha de visão de um adversário, ou ao atacar, você deixa de estar Oculto.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-aura-de-confusao",
  "nome": "Aura de confusão",
  "dominio": "Arcano",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, você cria uma camada ilusória sobre seu corpo, que torna difícil distinguir exatamente onde você está. Marque um número qualquer de Fadiga e crie uma quantidade de camadas igual à Fadiga marcada. Quando um adversário ataca você, role um número de d6 igual à quantidade de camadas que tem no momento. Se tirar 5 ou mais em qualquer dado, uma camada da aura é destruída e o ataque falha. Se todos os resultados forem 4 ou menos, você sofre o dano e o feitiço termina.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-reflexo-arcano",
  "nome": "Reflexo arcano",
  "dominio": "Arcano",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Quando for sofrer dano mágico, você pode gastar qualquer quantidade de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer um desses dados, o ataque é refletido e, em vez de causar dano a você, causa dano ao atacante.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-projecao-sensorial",
  "nome": "Projeção sensorial",
  "dominio": "Arcano",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Uma vez por descanso, faça um teste de conjuração (15). Em um sucesso, você entra numa visão que lhe permite ver e ouvir claramente qualquer lugar onde já esteve anteriormente, como se estivesse lá no momento. Você pode se mover livremente dentro da visão, sem sofrer as restrições físicas de ter um corpo material. Este feitiço não pode ser detectado por meios mágicos ou mundanos. Você sai da visão ao sofrer dano ou ao conjurar outra magia.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-terremoto",
  "nome": "Terremoto",
  "dominio": "Arcano",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (16). Uma vez por descanso, em um sucesso, todos os alvos Muito Distantes que não estiverem voando devem fazer um teste de reação (18). Quem falhar sofre 3d10+8 de dano físico e fica temporariamente Vulnerável. Quem passar sofre metade do dano.\n\nAlém disso, quando você tem sucesso no teste de conjuração, o terreno dentro do alcance Muito Distante torna-se difícil e as estruturas dentro desse alcance podem ser danificadas ou desmoronar completamente.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-ajustar-realidade",
  "nome": "Ajustar realidade",
  "dominio": "Arcano",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Quando você ou um aliado voluntário faz uma rolagem, você pode gastar 5 Pontos de Esperança para mudar o resultado para um à sua escolha — ele deve ser plausível dentro das possibilidades fornecidas pelos dados.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "arcano-chuva-arcana",
  "nome": "Chuva arcana",
  "dominio": "Arcano",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra todos os adversários dentro do alcance Distante. Marque qualquer número de Fadiga para fazer chover fragmentos arcanos. Alvos atingidos sofrem 1d20+2 de dano mágico para cada Ponto de Fadiga marcado.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "codice-livro-de-ava",
  "nome": "Livro de Ava",
  "dominio": "Códice",
  "nivel": 1,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Propelir: faça um teste de conjuração contra um alvo Corpo a Corpo. Em um sucesso, ele é empurrado para um ponto em alcance Distante e sofre d10+2 de dano mágico com sua Proficiência.\n\nArmadura de Tava: gaste 1 Ponto de Esperança para conceder um bônus de +1 na Armadura a um alvo que você possa tocar. Esse bônus dura até o próximo descanso do alvo ou até que você conjure Armadura de Tava novamente.\n\nEstaca de gelo: faça um teste de conjuração (12) para invocar um grande espinho de gelo em alcance Distante. Se usá-lo como arma, em vez disso, faça o teste de conjuração contra a dificuldade do alvo. Em um sucesso, você causa d6 de dano físico usando sua Proficiência.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "codice-livro-de-illiat",
  "nome": "Livro de Illiat",
  "dominio": "Códice",
  "nivel": 1,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Sonolência: faça um teste de conjuração contra um alvo Muito Próximo. Em um sucesso, ele fica Adormecido até sofrer dano ou até o mestre gastar 1 Ponto de Medo no turno dele para encerrar a condição. Saraivada Arcana: uma vez por descanso, gaste uma quantidade qualquer de Esperança para atirar projéteis mágicos que acertam um alvo Próximo à sua escolha. Role um número de d6 igual à quantidade de Esperança gasta e cause o resultado deles como dano mágico ao alvo.\n\nTelepatia: gaste 1 Ponto de Esperança para criar uma linha de comunicação mental com um alvo que você possa ver. Essa conexão dura até seu próximo descanso ou até você conjurar Telepatia novamente.",
  "pagina_inicial_apendice": 329
 },
 {
  "id": "codice-livro-de-tyfar",
  "nome": "Livro de Tyfar",
  "dominio": "Códice",
  "nivel": 1,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Chama Selvagem: faça um teste de conjuração contra até três adversários Corpo a Corpo. Chamas irrompem de sua mão. Alvos atingidos sofrem 2d6 de dano mágico e marcam 1 Ponto de Fadiga.\n\nMão Arcana: você conjura uma mão mágica idêntica à sua em força e tamanho num ponto em alcance Distante.\n\nNévoa misteriosa: faça um teste de conjuração (13) para conjurar uma névoa densa que fica em uma área estática dentro do alcance Muito Próximo. A neblina deixa essa área e tudo o que há nela fortemente obscurecido.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-sitil",
  "nome": "Livro de Sitil",
  "dominio": "Códice",
  "nivel": 2,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Ajustar Aparência: você muda magicamente sua aparência e vestimentas para evitar ser reconhecido.\n\nParalelos: gaste 2 Pontos de Esperança para conjurar este feitiço sobre si mesmo ou sobre um aliado Próximo. Na próxima vez que o alvo fizer um ataque, ele pode acertar um alvo adicional dentro do alcance contra o qual seu teste de ataque seria bem-sucedido. Você pode manter este feitiço ativo apenas sobre uma criatura por vez.\n\nIlusão: faça um teste de conjuração (14). Em um sucesso, você cria uma ilusão visual temporária em alcance Próximo. Ela não pode ultrapassar seu tamanho e dura enquanto você olhar para ela. A ilusão não levanta suspeitas até que um observador esteja Corpo a Corpo a ela.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-vagras",
  "nome": "Livro de Vagras",
  "dominio": "Códice",
  "nivel": 2,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Portal Arcano: se não houver adversários Corpo a Corpo, faça um teste de conjuração (13). Em um sucesso, gaste 1 de  Esperança para criar um portal de onde você está para outro ponto que você possa ver em alcance Distante. Ele se fecha depois que uma criatura passar por ele.\n\nRevelar: faça um teste de conjuração. Se houver alguma coisa escondida por magia em alcance Próximo, ela é revelada.\n\nTranca Rúnica: faça um teste de conjuração (15) sobre um objeto que esteja tocando e que possa fechar (como um baú, cadeado, caixa ou fechadura). Uma vez por descanso, em um sucesso, você pode trancar o objeto de modo que ele só possa ser aberto por criaturas designadas por você. Este feitiço pode ser quebrado em uma hora por uma pessoa com acesso a magia.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-korvax",
  "nome": "Livro de Korvax",
  "dominio": "Códice",
  "nivel": 3,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Círculo Rúnico: marque 1 Ponto de Fadiga para criar um círculo mágico temporário abaixo de onde você está. Todos os adversários que entrarem ou estiverem em alcance Corpo a Corpo sofrem 2d12+4 de dano mágico e são empurrados para um ponto em alcance Muito Próximo.\n\nLapso: gaste 1 Ponto de Esperança para forçar um alvo Corpo a Corpo a fazer um teste de reação (15). Se falhar, ele esquece o último minuto de conversa com você.\n\nLevitação: faça um teste de conjuração para suspender um alvo que você possa ver temporariamente no ar e movê-lo para um ponto em alcance Próximo relativo à posição original dele.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-norai",
  "nome": "Livro de Norai",
  "dominio": "Códice",
  "nivel": 3,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Amarração Mística: faça um teste de conjuração contra um alvo Distante. Em um sucesso, ele fica temporariamente Imobilizado e deve marcar 1 Ponto de Fadiga. Se tiver uma criatura que esteja voando como alvo, este feitiço faz com que ela aterrisse e fique temporariamente Imobilizada.\n\nBola de Fogo: faça um teste de conjuração contra um alvo Muito Distante. Em um sucesso, lance uma esfera de fogo que explode ao se chocar contra ele. O alvo e todas as criaturas Muito Próximas dele devem fazer um teste de reação (13). Alvos que falharem sofrem d20+5 de dano mágico usando sua Proficiência. Alvos bem-sucedidos sofrem metade do dano.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-ecsota",
  "nome": "Livro de Ecsota",
  "dominio": "Códice",
  "nivel": 4,
  "tipo": "Grimório",
  "custo_de_troca": 3,
  "descricao": "Criar Construto: gaste 1 Ponto de Esperança para escolher um grupo de objetos ao seu redor e, a partir deles, crie um construto animado que obedece a comandos básicos. Faça um teste de conjuração para mandá-lo agir. Quando necessário, ele compartilha sua Evasão e atributos, e os ataques dele causam 2d10+3 de dano físico. Você pode manter apenas um construto por vez, e ele se desfaz ao sofrer qualquer quantidade de dano.\n\nRepudiar: você pode interromper um efeito mágico em andamento. Faça um teste de conjuração usando seu atributo de conjuração. Em um sucesso, uma vez por descanso, o efeito cessa e quaisquer consequências são evitadas.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-livro-de-grynn",
  "nome": "Livro de Grynn",
  "dominio": "Códice",
  "nivel": 4,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Deflexão: uma vez por descanso longo, gaste 1 Ponto de Esperança para negar o dano de um ataque que tenha você ou um aliado Muito Próximo como alvo.\n\nMuralha de Fogo: faça um teste de conjuração (15). Em um sucesso, crie uma muralha temporária de fogo mágico entre dois pontos em alcance Distante. Todas as criaturas no caminho dela devem escolher ficar em um dos lados, e tudo o que atravessá-la depois disso sofre 4d10+3 de dano mágico.\n\nTranca Temporal: escolha um objeto Distante como alvo. Esse objeto para no tempo e espaço exatamente onde está até o seu próximo descanso. Se uma criatura tentar movê-lo, faça um teste de conjuração contra ela para sustentar este feitiço.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-muralha",
  "nome": "Muralha",
  "dominio": "Códice",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (15). Em um sucesso, gaste 1 Ponto de Esperança uma vez por descanso para criar uma parede mágica temporária entre dois pontos em alcance Distante. Ela pode ter até 15m de altura e se formar em qualquer ângulo. Criaturas ou objetos no caminho dela são desviados para um dos lados à sua escolha. A muralha perdura até seu próximo descanso ou até você conjurar Muralha novamente.",
  "pagina_inicial_apendice": 330
 },
 {
  "id": "codice-teleporte",
  "nome": "Teleporte",
  "dominio": "Códice",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, você pode instantaneamente teleportar a si mesmo e qualquer número de alvos Próximos voluntários para um lugar onde você já esteve anteriormente. Escolha uma das opções a seguir e faça um teste de conjuração (16):\n\n• Se conhece o lugar muito bem, receba +3 de bônus.\n\n• Se visitou o lugar com alguma frequência, receba +1 de bônus.\n\n• Se não visitou o lugar com frequência, você não ganha um modificador.\n\n• Se visitou o lugar apenas uma vez, sofra uma penalidade de –2. Em um sucesso, você aparece no lugar pretendido. Se falhar, você aparece em um lugar diferente do pretendido. O grau da falha determina quão longe você aparece.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-banir",
  "nome": "Banir",
  "dominio": "Códice",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Faça um teste de conjuração contra um alvo Próximo. Em um sucesso, role um número de d20 igual ao seu atributo de conjuração. O alvo deve fazer um teste de reação com dificuldade igual ao seu resultado mais alto. Em um sucesso, o alvo marca 1 Ponto de Fadiga, mas não é banido. Uma vez por descanso, se falhar, ele é banido deste reino.\n\nQuando os personagens rolarem com Medo, a dificuldade sofre uma penalidade de –1 e o alvo faz outro teste de reação. Em um sucesso, ele volta do banimento.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-sigilo-da-retaliacao",
  "nome": "Sigilo da retaliação",
  "dominio": "Códice",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Marque um adversário Próximo com um Sigilo da Retaliação. O mestre ganha 1 Ponto de Medo. Quando o adversário marcado causar dano a você ou aos seus aliados, coloque 1d8 nesta carta. Você pode acumular um número de d8 igual ao seu nível. Ao atacar o adversário marcado com sucesso, role os dados que estão nesta carta e some o total à seu teste de dano; em seguida, retire os dados. Este efeito termina quando o adversário marcado é derrotado ou quando você conjura Sigilo da Retaliação novamente.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-dom-do-codice",
  "nome": "Dom do códice",
  "dominio": "Códice",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Códice, receba os seguintes benefícios:\n\n•\t Você pode marcar 1 Ponto de Fadiga para somar sua Proficiência a um teste de conjuração;\n\n• Uma vez por descanso, substitua esta carta por qualquer carta em sua reserva sem pagar o custo de troca.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-livro-de-homet",
  "nome": "Livro de Homet",
  "dominio": "Códice",
  "nivel": 7,
  "tipo": "Grimório",
  "custo_de_troca": 0,
  "descricao": "Atravessar: faça um teste de conjuração (13). Uma vez por descanso, em um sucesso, você e todas as criaturas que o estejam tocando podem atravessar uma parede ou porta Próxima. O efeito termina quando todos estiverem do outro lado.\n\nPortal Planar: faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, abra um portal para uma localidade que você já tenha visitado em outra dimensão ou plano de existência. Esse portal perdura até seu próximo descanso.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-livro-de-vyola",
  "nome": "Livro de Vyola",
  "dominio": "Códice",
  "nivel": 8,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Clareza Compartilhada: uma vez por descanso longo, gaste 1 Ponto de Esperança para escolher duas criaturas voluntárias. Quando uma delas for marcar Fadiga, ela pode escolher qual das duas irá marcar. Este feitiço dura até o próximo descanso dos alvos.\n\nSondar Memórias: faça um teste de conjuração contra um alvo Distante. Em um sucesso, espione a mente do alvo e faça uma pergunta ao mestre. O mestre descreve as memórias do alvo que estejam relacionadas à resposta.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-refugio-seguro",
  "nome": "Refúgio seguro",
  "dominio": "Códice",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 3,
  "descricao": "Quando tem alguns minutos de calma para se concentrar, você pode gastar 2 Pontos de Esperança para invocar seu Refúgio Seguro: um grande abrigo interdimensional onde você e seus aliados podem ficar. Ao fazer isso, uma porta mágica aparece em algum lugar em alcance Próximo. Apenas criaturas designadas por você podem entrar. Após entrar, você pode deixar a entrada invisível. Qualquer pessoa no interior do refúgio pode sair a hora que quiser. Depois que você sair, a porta de entrada deve ser invocada novamente. Ao fazer um descanso dentro de seu Refúgio Seguro, você pode escolher um movimento de repouso adicional.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-livro-de-ronin",
  "nome": "Livro de Ronin",
  "dominio": "Códice",
  "nivel": 9,
  "tipo": "Grimório",
  "custo_de_troca": 4,
  "descricao": "Enervação Eterna: uma vez por descanso longo, faça um teste de conjuração contra um alvo Próximo. Em um sucesso, ele fica permanentemente Vulnerável. O alvo não pode se recuperar dessa condição por quaisquer meios.\n\nTransformação: faça um teste de conjuração (15). Em um sucesso, transforme-se em um objeto inanimado que não exceda o dobro de seu tamanho normal. Você pode permanecer nessa forma até sofrer dano.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-onda-desintegradora",
  "nome": "Onda desintegradora",
  "dominio": "Códice",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 4,
  "descricao": "Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, o mestre lhe informa quais adversários Distantes têm dificuldade 18 ou menor. Marque 1 Ponto de Fadiga para cada alvo que quiser atingir com este feitiço. O alvo morre e não pode voltar à vida por quaisquer meios.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-livro-de-yarrow",
  "nome": "Livro de Yarrow",
  "dominio": "Códice",
  "nivel": 10,
  "tipo": "Grimório",
  "custo_de_troca": 2,
  "descricao": "Imunidade Mágica: gaste 5 Pontos de Esperança para ficar imune a dano mágico até seu próximo descanso.\n\nManipulação Temporal: faça um teste de conjuração (18). Em um sucesso, o tempo desacelera temporariamente até parar para todos que estiverem em alcance Distante, com exceção de você. Ele volta ao normal na próxima vez que você fizer um teste que tenha outra criatura como alvo.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "codice-uniao-transcendental",
  "nome": "União transcendental",
  "dominio": "Códice",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso longo, gaste 5 Pontos de Esperança para conjurar este feitiço sobre duas ou mais criaturas voluntárias. Até seu próximo descanso, quando uma criatura conectada por essa união for marcar Pontos de Vida ou Fadiga, as criaturas conectadas podem escolher qual delas marcará.",
  "pagina_inicial_apendice": 331
 },
 {
  "id": "esplendor-raio-luminoso",
  "nome": "Raio luminoso",
  "dominio": "Esplendor",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Distante. Em um sucesso, gaste 1 Ponto de Esperança para lançar um raio de luz radiante contra ele, causando d8+2 de dano mágico usando sua Proficiência. O alvo fica temporariamente Vulnerável e emite uma luz intensa até se recuperar dessa condição.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-toque-reparador",
  "nome": "Toque reparador",
  "dominio": "Esplendor",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Você toca uma criatura e canaliza magia curativa para fechar seus ferimentos. Quando pode passar alguns minutos se concentrando em quem está ajudando, gaste 2 Pontos de Esperança para recuperar 1 Ponto de Vida ou Fadiga do alvo.\n\nUma vez por descanso longo, ao passar esse momento curativo descobrindo algo novo sobre a criatura ou revelando algo sobre si mesmo a ela, você pode fazê-la recuperar 2 Pontos de Vida ou Fadiga, em vez de 1.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-validacao",
  "nome": "Validação",
  "dominio": "Esplendor",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Uma vez por descanso, após o teste de um aliado, mas antes das consequências ocorrerem, você pode auxiliá-lo com palavras de apoio. Ao fazer isso, seu aliado pode rolar os dados novamente.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-maos-curativas",
  "nome": "Mãos curativas",
  "dominio": "Esplendor",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (13) tendo como alvo uma criatura Corpo a Corpo que não seja você. Em um sucesso, marque 1 Ponto de Fadiga para recuperar 2 Pontos de Vida ou Fadiga do alvo. Se falhar, marque 1 Ponto de Fadiga para recuperar 1 Ponto de Vida ou Fadiga do alvo. Você não pode curar o mesmo alvo novamente até seu próximo descanso longo.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-ultimas-palavras",
  "nome": "Últimas palavras",
  "dominio": "Esplendor",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Você pode conceder um momento de vida a um cadáver para conversar com ele. Faça um teste de conjuração (13). Em um sucesso com Esperança, o cadáver responde até três perguntas. Em um sucesso com Medo, o cadáver responde uma pergunta. O cadáver responde com sinceridade, mas não pode fornecer informações que desconhecia enquanto estava vivo. Se falhar, ou após o cadáver terminar de responder às suas perguntas, ele se desfaz em pó.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-novo-folego",
  "nome": "Novo fôlego",
  "dominio": "Esplendor",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso, ao acertar um ataque contra um adversário, você pode recuperar 1 Ponto de Vida ou 3 Pontos de Fadiga. Em um sucesso com Esperança, você também recupera 1 PV ou 3 PEde um aliado Próximo.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-voz-da-razao",
  "nome": "Voz da razão",
  "dominio": "Esplendor",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Você fala com poder e autoridade sem igual. Você tem vantagem em testes para acalmar situações violentas ou convencer alguém a seguir sua ordem.\n\nAlém disso, você demonstra mais firmeza sob pressão. Quando toda sua Fadiga estiver marcada, você ganha um bônus de +1 na Proficiência para rolagens de dano.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-adivinhacao",
  "nome": "Adivinhação",
  "dominio": "Esplendor",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso longo, gaste 3 Pontos de Esperança para se comunicar com as forças do além e fazer uma única pergunta sobre algum evento, lugar, pessoa ou situação no futuro próximo que possa ser respondida com “sim” ou “não”. O tempo presente desaparece por um momento e a resposta surge magicamente diante de você.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-sigilo-da-vida",
  "nome": "Sigilo da vida",
  "dominio": "Esplendor",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 3 Pontos de Esperança e escolha um aliado Próximo. Ele é marcado por um brilhante sigilo de proteção. Quando esse aliado for fazer um movimento de morte, ele recupera 1 PV em vez disso.\n\nEste efeito termina quando salva o alvo de um movimento de morte, quando você conjura Sigilo da Vida sobre outro alvo ou quando faz um descanso longo.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-moldar-material",
  "nome": "Moldar material",
  "dominio": "Esplendor",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 1 Ponto de Esperança para moldar parte de um material natural que esteja tocando (como gelo, madeira ou pedra) à sua vontade. A área do material não pode ser maior que você. Por exemplo, você pode criar uma ferramenta rudimentar ou criar uma porta.\n\nVocê só pode afetar o material Próximo do ponto que você está tocando.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-punicao",
  "nome": "Punição",
  "dominio": "Esplendor",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso, gaste 3 Pontos de Esperança para carregar sua Punição. Ao acertar seu próximo ataque de arma, dobre o resultado da rolagem de dano. Independente do tipo de dano da arma, esse ataque causa dano mágico.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-restauracao",
  "nome": "Restauração",
  "dominio": "Esplendor",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Após um descanso longo, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Toque uma criatura e gaste qualquer quantidade de marcadores. Para cada marcador gasto, recupere 2 Pontos de Vida ou Fadiga do alvo.\n\nVocê também pode gastar um marcador desta carta para tocar uma criatura e recuperá-la da condição Vulnerável ou curar uma doença física ou mágica (o mestre pode exigir o gasto de mais marcadores, dependendo da potência da doença).\n\nApós um descanso longo, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-zona-de-protecao",
  "nome": "Zona de proteção",
  "dominio": "Esplendor",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, escolha um ponto em alcance Distante e crie uma zona de proteção visível para todos os aliados Muito Próximos do ponto de origem. Ao fazer isso, coloque 1d6 nesta carta, com o 1 virado para cima. Quando um aliado na zona de proteção sofre dano, reduza esse dano pelo valor do dado. Em seguida, aumente o valor do dado em um. Se o valor do dado for ultrapassar 6, este efeito termina.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-dom-do-esplendor",
  "nome": "Dom do esplendor",
  "dominio": "Esplendor",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Esplendor, receba os seguintes benefícios:\n\n• Um bônus de +3 no seu limiar de dano grave;\n\n• Uma vez por descanso longo, quando o dano sofrido exigir que marque PV, você pode, em vez disso, marcar uma quantidade equivalente de Fadiga ou gastar uma quantidade equivalente de Esperança.",
  "pagina_inicial_apendice": 332
 },
 {
  "id": "esplendor-golpe-curativo",
  "nome": "Golpe curativo",
  "dominio": "Esplendor",
  "nivel": 7,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Ao causar dano a um adversário, você pode gastar 2 Pontos de Esperança para recuperar 1 PV de um aliado Próximo.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-aura-defensora",
  "nome": "Aura defensora",
  "dominio": "Esplendor",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Marque 1 Ponto de Fadiga para conjurar uma aura protetora sobre um alvo Muito Próximo. Quando o alvo marca 1 Ponto de Armadura, ele reduz a gravidade do ataque em um limiar adicional. Se este feitiço fizer uma criatura que sofreria dano não marcar Pontos de Vida, o efeito termina.\n\nVocê pode manter a Aura Defensora apenas sobre uma criatura por vez.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-fulgor-atordoante",
  "nome": "Fulgor atordoante",
  "dominio": "Esplendor",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração para disparar raios solares contra todos os adversários Distantes à sua frente. Em um sucesso, gaste qualquer quantidade de Esperança e force um número equivalente de alvos atingidos a fazer um teste de reação (14).\n\nAlvos bem-sucedidos sofrem 3d20+3 de dano mágico. Alvos que falharem sofrem 4d20+5 de dano mágico e ficam temporariamente Atordoados. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem dessa condição.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-aura-esmagadora",
  "nome": "Aura esmagadora",
  "dominio": "Esplendor",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (15) para fortalecer sua aura com magia. Em um sucesso, gaste 2 Pontos de Esperança para tornar sua Presença igual ao seu atributo de conjuração até seu próximo descanso longo.\n\nEnquanto este feitiço estiver ativo, seus adversários devem marcar 1 Ponto de Fadiga ao selecionarem você como alvo de um ataque.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-feixe-de-remissao",
  "nome": "Feixe de remissão",
  "dominio": "Esplendor",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (16). Em um sucesso, marque uma quantidade qualquer de Fadiga para escolher uma linha de aliados em alcance Distante como alvo. Você pode recuperar um número de Pontos de Vida, divididos como você quiser entre os alvos, igual à quantidade de Fadiga que marcou.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-ressurreicao",
  "nome": "Ressurreição",
  "dominio": "Esplendor",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (20). Em um sucesso, faça com que uma criatura morta há no máximo 100 anos volte à vida com todas as suas capacidades. Em seguida, role 1d6. Se tirar 5 ou menos, coloque esta carta na reserva permanentemente.\n\nSe falhar, você não pode conjurar Ressurreição novamente por uma semana.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "esplendor-revigorar",
  "nome": "Revigorar",
  "dominio": "Esplendor",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 3,
  "descricao": "Após você ou um aliado Próximo usar uma habilidade com limite de uso (como uma vez por descanso ou uma vez por sessão), você pode gastar uma quantidade qualquer de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer dado, a habilidade pode ser usada novamente.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-intocavel",
  "nome": "Intocável",
  "dominio": "Osso",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Receba um bônus na Evasão igual à metade da sua Agilidade.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-movimento-ligeiro",
  "nome": "Movimento ligeiro",
  "dominio": "Osso",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Uma vez por descanso, marque 1 PF para se deslocar para qualquer lugar em alcance Distante sem precisar de um teste de Agilidade.\n\nSe terminar esse movimento Corpo a Corpo a um adversário e imediatamente atacá-lo, você ganha um bônus de +1 no teste de ataque.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-um-passo-a-frente",
  "nome": "Um passo à frente",
  "dominio": "Osso",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando você é alvo de um ataque originado de um ponto fora de Corpo a Corpo, você pode marcar 1 Ponto de Fadiga para jogar 1d4 e receber um bônus igual ao resultado na sua Evasão contra esse ataque.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-aproximacao-estrategica",
  "nome": "Aproximação estratégica",
  "dominio": "Osso",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Após um descanso longo, coloque um número de marcadores igual ao seu Conhecimento nesta carta (mínimo de 1). Na primeira vez que você se mover para ficar Próximo de um adversário e atacá-lo, você pode gastar um marcador para escolher uma das opções abaixo:\n\n• Você faz o ataque com vantagem.\n\n• Você recupera 1 Ponto de Fadiga de um aliado CaC ao adversário.\n\n• Você soma 1d8 à rolagem de dano. Após um descanso longo, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-ferocidade",
  "nome": "Ferocidade",
  "dominio": "Osso",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Ao fazer com que um adversário marque 1 ou mais Pontos de Vida, você pode gastar 2 Pontos de Esperança para aumentar sua Evasão em um número igual à quantidade de PV que ele marcou. Esse bônus dura até o término do próximo ataque feito contra você.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-resistir",
  "nome": "Resistir",
  "dominio": "Osso",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao marcar 1 Ponto de Armadura para reduzir o dano sofrido, você pode marcar 1 Ponto de Fadiga para marcar 1 Ponto de Armadura adicional.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-taticas",
  "nome": "Táticas",
  "dominio": "Osso",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao Prestar Ajuda a um aliado, você pode gastar 1 Ponto de Esperança para somar uma de suas Experiências à rolagem, junto ao seu dado de vantagem.\n\nAo fazer um teste em dupla, você pode usar 1d20 como seu Dado de Esperança.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-impulso",
  "nome": "Impulso",
  "dominio": "Osso",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Marque 1 Ponto de Fadiga para usar um aliado Próximo voluntário como impulso para se lançar no ar e fazer um ataque aéreo contra um alvo Distante. Você tem vantagem no ataque, soma 1d10 à rolagem de dano e termina seu movimento Corpo a Corpo ao alvo.",
  "pagina_inicial_apendice": 333
 },
 {
  "id": "falange-redirecionar",
  "nome": "Redirecionar",
  "dominio": "Osso",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando um ataque originado de um ponto além do alcance Corpo a Corpo falha contra você, role um número de d6 igual à sua Proficiência. Se tirar 6 em qualquer dado, você pode marcar 1 Ponto de Fadiga para redirecionar o ataque, fazendo-o causar dano a um adversário Muito Próximo.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-conhece-teu-inimigo",
  "nome": "Conhece teu inimigo",
  "dominio": "Osso",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Enquanto estiver observando uma criatura, você pode fazer um teste de Instinto contra ela. Em um sucesso, gaste 1 Ponto de Esperança e pergunte ao mestre uma das seguintes informações a respeito dela:\n\n• PV e Fadiga restantes.\n\n• Dificuldade e limiares de dano.\n\n• Táticas e dados de dano padrão.\n\n• Habilidades e Experiências. Além disso, em um sucesso, você pode marcar 1 Ponto de Fadiga para remover 1 Ponto de Medo da reserva do mestre.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-golpe-pessoal",
  "nome": "Golpe pessoal",
  "dominio": "Osso",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Você tem um golpe icônico de combate. Descreva-o e dê um nome a ele. Uma vez por descanso, ao utilizá-lo como parte de um movimento, você pode rolar 1d20 como seu Dado de Esperança. Em um sucesso, recupere 1 Ponto de Fadiga.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-contra-ataque-rapido",
  "nome": "Contra-ataque rápido",
  "dominio": "Osso",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Quando um ataque originado de um ponto em alcance Corpo a Corpo falha contra você, você pode marcar 1 Ponto de Fadiga e aproveitar a oportunidade para causar o dano de uma de suas armas ativas ao atacante.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-recuperacao",
  "nome": "Recuperação",
  "dominio": "Osso",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Durante um descanso curto, você pode escolher um movimento de repouso de descanso longo. Você pode gastar 1 Ponto de Esperança para permitir que um aliado também faça isso.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-dom-da-falange",
  "nome": "Dom da falange",
  "dominio": "Osso",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Falange, receba os seguintes benefícios:\n\n• Bônus de +1 na Agilidade;\n\n• Uma vez por descanso, você pode gastar 3 Pontos de Esperança para fazer com que um ataque bem-sucedido contra você falhe.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-acuidade-cruel",
  "nome": "Acuidade cruel",
  "dominio": "Osso",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao acertar um ataque com uma arma, receba um bônus igual à sua Acuidade ou Agilidade na rolagem de dano.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-amontoar",
  "nome": "Amontoar",
  "dominio": "Osso",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de Agilidade contra todos os alvos Próximos. Gaste 1 Ponto de Esperança para mover os alvos que você acerta, bem como quaisquer aliados Próximos voluntários, para outro ponto em alcance Próximo.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-golpe-debilitante",
  "nome": "Golpe debilitante",
  "dominio": "Osso",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Ao acertar um ataque, você pode marcar 1 PF para fazer com que o próximo ataque bem-sucedido contra o mesmo alvo cause 2d12 de dano adicional.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-quase-la",
  "nome": "Quase lá",
  "dominio": "Osso",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Se tiver 2 PV ou menos desmarcados, você não sofre dano leve.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-ataque-fragmentado",
  "nome": "Ataque fragmentado",
  "dominio": "Osso",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Gaste 1 Ponto de Esperança e faça um ataque contra todos os adversários no alcance de sua arma. Uma vez por descanso longo, em um sucesso contra qualquer um dos alvos, role o dano de sua arma uma única vez e distribua esse dano como quiser entre os alvos atingidos. Antes de causar dano a cada alvo, role um dado de dano adicional e some seu resultado ao dano causado a esse alvo.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-passo-celere",
  "nome": "Passo célere",
  "dominio": "Osso",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Quando um ataque falha contra você, recupere 1 Ponto de Fadiga. Se não puder recuperar Fadiga, receba 1 Ponto de Esperança.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "falange-trajeto-mortal",
  "nome": "Trajeto mortal",
  "dominio": "Osso",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Gaste 3 Pontos de Esperança para percorrer o campo de batalha em linha reta até um ponto em alcance Distante, fazendo um ataque contra todos os adversários no alcance da sua arma ao longo do caminho percorrido. Escolha a ordem na qual o dano é causado aos alvos atingidos. Para o primeiro alvo, role o dano de sua arma com +1 de bônus na Proficiência. Depois disso, remova um dado do teste de dano e cause o dano restante ao próximo alvo. Continue removendo um dado para cada alvo subsequente até que não tenha mais dados de dano ou adversários.\n\nVocê não pode escolher o mesmo alvo mais de uma vez por ataque.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "graca-dissimulacao",
  "nome": "Dissimulação",
  "dominio": "Graça",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Gaste 1 Ponto de Esperança para receber vantagem em um teste para enganar ou fazer alguém acreditar em uma mentira que você contar.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "graca-enfeiticar",
  "nome": "Enfeitiçar",
  "dominio": "Graça",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Faça um teste de conjuração contra um alvo Próximo. Em um sucesso, ele se torna temporariamente Enfeitiçado. Enquanto estiver Enfeitiçado, a atenção do alvo se fixa em você. O campo de visão dele se estreita e todos os sons além da sua voz são abafados. Uma vez por descanso, você pode marcar 1 Ponto de Fadiga para forçar o alvo Enfeitiçado a marcar 1 PF também.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "graca-palavras-inspiradoras",
  "nome": "Palavras inspiradoras",
  "dominio": "Graça",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Suas palavras são imbuídas de poder. Após um descanso longo, coloque um número de marcadores igual à sua Presença nesta carta. Ao falar com um aliado, você pode gastar um marcador desta carta para dar a ele um benefício dentre os seguintes:\n\n•\t Seu aliado recupera 1 PF.\n\n•\t Seu aliado recupera 1 PV.\n\n•\t Seu aliado recebe 1 Ponto de Esperança. Após um descanso longo, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 334
 },
 {
  "id": "graca-insolencia",
  "nome": "Insolência",
  "dominio": "Graça",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Ao insultar ou provocar um alvo Distante, faça um teste de Presença contra ele. Uma vez por descanso, em um sucesso, role um número de d4 igual à sua Proficiência. O alvo deve marcar um número de Fadiga igual ao maior resultado obtido.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-nao-minta-para-mim",
  "nome": "Não minta para mim",
  "dominio": "Graça",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Muito Próximo. Em um sucesso, ele não pode mentir para você enquanto estiver em alcance Próximo, porém não é obrigado a falar. Se você fizer uma pergunta e ele se recusar a responder, ele deve marcar 1 Ponto de Fadiga e o efeito termina. O alvo em geral não está ciente de que este feitiço foi conjurado sobre ele até que fale uma verdade contra sua vontade.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-invisibilidade",
  "nome": "Invisibilidade",
  "dominio": "Graça",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (10). Em um sucesso, marque 1 Ponto de Fadiga e deixe você ou um aliado Corpo a Corpo Invisível. Uma criatura Invisível só pode ser vista por meios mágicos e testes de ataque contra ela são feitos com desvantagem. Coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando a criatura Invisível faz um movimento, gaste um marcador desta carta. Após o término da ação que consumiu o último marcador, o efeito termina.\n\nVocê pode manter apenas uma criatura Invisível por vez.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-lampejo-hipnotico",
  "nome": "Lampejo hipnótico",
  "dominio": "Graça",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra todos os adversários Próximos na sua frente. Uma vez por descanso, em um sucesso, crie lampejos ilusórios de cores e luzes que deixam os alvos atingidos temporariamente Atordoados e os força a marcar 1 PF. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem desta condição.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-espionar",
  "nome": "Espionar",
  "dominio": "Graça",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Escolha um alvo Muito Distante. Você pode ver e ouvir pelos olhos e ouvidos dele. Você pode escolher entre usar seus próprios sentidos ou os do alvo à vontade até seu próximo descanso ou até você conjurar outro feitiço.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-palavras-tranquilizantes",
  "nome": "Palavras tranquilizantes",
  "dominio": "Graça",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Durante um descanso curto, ao passar um tempo amparando outro personagem por meio da movimento de repouso tratar ferimentos, recupere 1 Ponto de Vida adicional desse personagem. Ao fazer isso, você também recupera 2 Pontos de Vida.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-palavras-de-discordia",
  "nome": "Palavras de discórdia",
  "dominio": "Graça",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Sussurre palavras de discórdia para um adversário Corpo a Corpo e faça um teste de conjuração (13). Em um sucesso, o alvo deve marcar 1 Ponto de Fadiga e atacar outro adversário em vez de você ou seus aliados.\n\nApós concluir o ataque, o alvo percebe o que aconteceu. Na próxima vez que conjurar Palavras de Discórdia sobre ele, você sofre uma penalidade de –5 no teste de conjuração.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-sondar-pensamentos",
  "nome": "Sondar pensamentos",
  "dominio": "Graça",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Você pode espionar a mente dos outros. Gaste 1 Ponto de Esperança para ler pensamentos vagos e superficiais de um alvo Distante. Faça um teste de conjuração contra o alvo para sondar pensamentos profundos e escondidos. Se rolar com Medo, a critério do mestre, o alvo pode perceber que você está lendo a mente dele.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-jamais-esquecido",
  "nome": "Jamais esquecido",
  "dominio": "Graça",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Ao marcar 1 ou mais Pontos de Vida devido a um ataque, você pode marcar 1 Ponto de Fadiga para colocar um número de marcadores nesta carta igual ao número de PV marcados. Para cada marcador nesta carta, você recebe um bônus de +5 na rolagem de dano do próximo ataque que você acertar. Em seguida, zere todos os marcadores.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-partilhar-o-fardo",
  "nome": "Partilhar o fardo",
  "dominio": "Graça",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Uma vez por descanso, absorva a Fadiga de uma criatura Corpo a Corpo voluntária. O alvo descreve quais conhecimentos ou emoções particulares são transferidos da mente dele para a sua. Transfira qualquer número de Fadiga do alvo para você e em seguida receba 1 Ponto de Esperança para cada Fadiga transferida.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-carisma-infinito",
  "nome": "Carisma infinito",
  "dominio": "Graça",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Após fazer um teste para obter favores, mentir ou persuadir, você pode gastar 1 Ponto de Esperança para rolar novamente seu Dado de Esperança ou Medo.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-dom-da-graca",
  "nome": "Dom da graça",
  "dominio": "Graça",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Graça, receba os seguintes benefícios:\n\n• Você pode marcar 1 Ponto de Armadura em vez de 1 PF;\n\n• Quando for fazer com que um alvo marque PV, você pode forçá-lo a marcar um número equivalente de Fadiga em vez disso.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-enfeiticar-em-massa",
  "nome": "Enfeitiçar em massa",
  "dominio": "Graça",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 3,
  "descricao": "Faça um teste de conjuração contra todos os alvos Distantes. Alvos atingidos ficam temporariamente Enfeitiçados. Enquanto um alvo estiver Enfeitiçado, a atenção dele se fixa em você. O campo de visão dele se estreita e todos os sons além da sua voz são abafados. Marque 1 Ponto de Fadiga para forçar todos os alvos Enfeitiçados a marcarem 1 Ponto de Fadiga, encerrando este feitiço.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-projecao-astral",
  "nome": "Projeção astral",
  "dominio": "Graça",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Uma vez por descanso longo, marque 1 Ponto de Fadiga para projetar uma cópia de si mesmo que pode aparecer em qualquer lugar no qual você já tenha estado anteriormente.\n\nVocê pode ver e ouvir através da projeção e pode afetar o mundo como se você estivesse no lugar dela. Uma criatura que investigue a projeção pode discernir sua origem mágica. Esse efeito dura até seu próximo descanso ou até sua projeção sofrer qualquer dano.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-imitador",
  "nome": "Imitador",
  "dominio": "Graça",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 3,
  "descricao": "Uma vez por descanso longo, esta carta pode imitar as habilidades de outra carta de domínio de 8º nível ou menor na mão de outro jogador. Gaste uma quantidade de Esperança igual à metade do nível da carta para ter acesso à habilidade. A cópia permanece até seu próximo descanso ou até o outro jogador colocar a carta original na reserva.",
  "pagina_inicial_apendice": 335
 },
 {
  "id": "graca-mestre-do-oficio",
  "nome": "Mestre do ofício",
  "dominio": "Graça",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Receba um bônus permanente de +2 em duas de suas Experiências, ou +3 em apenas uma. Em seguida, coloque esta carta na sua reserva permanentemente.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "graca-em-dobro",
  "nome": "Em dobro",
  "dominio": "Graça",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Quando um aliado Próximo causa dano a um adversário, você pode fazer um teste de conjuração contra esse mesmo alvo. Em um sucesso, você causa o mesmo dano que seu aliado causou. Se você rolar um sucesso com Medo, coloque esta carta na reserva.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "graca-notoriedade",
  "nome": "Notoriedade",
  "dominio": "Graça",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "As pessoas sabem quem você é e o que já fez; por isso, o tratam de forma diferente. Ao se aproveitar de sua notoriedade para conseguir o que quer, você pode marcar 1 Ponto de Fadiga antes do teste para receber um bônus de +10 no resultado. Onde quer que vá, você obtém comida e bebida grátis, e o preço das outras mercadorias que você compra diminui em uma bolsa de ouro (até o mínimo de um punhado).\n\nEsta carta não conta para o limite de 5 cartas de domínio na sua mão e não pode ser colocada na reserva.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-levante-se",
  "nome": "Levante-se",
  "dominio": "Lâmina",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao sofrer dano grave, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade em um limiar.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-nao-o-suficiente",
  "nome": "Não o suficiente",
  "dominio": "Lâmina",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao rolar dados de dano, você pode rolar novamente quaisquer resultados 1 ou 2.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-turbilhao",
  "nome": "Turbilhão",
  "dominio": "Lâmina",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Faça um ataque contra um alvo Muito Próximo. Em um sucesso, gaste 1 Ponto de Esperança para afetar todos os outros alvos Muito Próximos com esse mesmo ataque. Todos os adversários adicionais que você acertar ao usar este talento sofrem metade do dano.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-ataque-imprudente",
  "nome": "Ataque imprudente",
  "dominio": "Lâmina",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Marque 1 Ponto de Fadiga para receber vantagem em um teste de ataque.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-fraternidade-marcial",
  "nome": "Fraternidade marcial",
  "dominio": "Lâmina",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso longo, ao elogiar ou perguntar algo que alguém faz bem, vocês recebem 3 Pontos de Esperança.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-mexa-se",
  "nome": "Mexa-se",
  "dominio": "Lâmina",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso, quando uma criatura Corpo a Corpo for causar dano a você, você pode evitar o ataque e sair com segurança do alcance do inimigo.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-versatilidade",
  "nome": "Versatilidade",
  "dominio": "Lâmina",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Em vez de usar o atributo requerido por uma arma equipada, você pode usar um atributo diferente.\n\nAo causar dano, você pode marcar 1 Ponto de Fadiga para usar o valor máximo de um de seus dados de dano.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-armadura-fortificada",
  "nome": "Armadura fortificada",
  "dominio": "Lâmina",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Você recebe um bônus de +2 nos seus limiares de dano enquanto estiver usando armadura.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-concentracao-mortal",
  "nome": "Concentração mortal",
  "dominio": "Lâmina",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso, você pode se concentrar totalmente em um alvo à sua escolha, recebendo um bônus de +1 em sua Proficiência. Esse bônus dura até você derrotar o alvo, atacar outra criatura ou a batalha terminar.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-vantagem-do-campeao",
  "nome": "Vantagem do campeão",
  "dominio": "Lâmina",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao ter sucesso crítico em um ataque, você pode gastar até 3 Pontos de Esperança e escolher uma das opções a seguir para cada 1 Ponto de Esperança gasto dessa forma:\n\n• Você recupera 1 Ponto de Vida.\n\n• Você recupera 1 Ponto de Armadura.\n\n• O alvo deve marcar 1 PV adicional. Você não pode escolher a mesma opção mais de uma vez.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-vitalidade",
  "nome": "Vitalidade",
  "dominio": "Lâmina",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ao escolher esta carta, receba dois destes benefícios permanentemente:\n\n• 1 PF adicional.\n\n• 1 PV adicional.\n\n•\t Bônus de +2 em seus limiares de dano. Em seguida, coloque esta carta na sua reserva permanentemente.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-calejado-pela-batalha",
  "nome": "Calejado pela batalha",
  "dominio": "Lâmina",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, quando for fazer um movimento de morte, você pode gastar 1 Ponto de Esperança para, em vez disso, recuperar 1 PV.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-furia",
  "nome": "Fúria",
  "dominio": "Lâmina",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Antes de fazer um ataque, você pode marcar 1 Ponto de Fadiga para receber um bônus igual ao dobro de sua Força na rolagem de dano.\n\nVocê pode ativar este talento duas vezes por ataque.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-dom-da-lamina",
  "nome": "Dom da lâmina",
  "dominio": "Lâmina",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Lâmina, receba os seguintes benefícios:\n\n• Bônus de +2 em testes de ataque;\n\n• Bônus de +4 no seu limiar de dano grave.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-golpe-de-raspao",
  "nome": "Golpe de raspão",
  "dominio": "Lâmina",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando erra um ataque, você pode marcar 1 Ponto de Fadiga para causar o dano da arma usando metade de sua Proficiência.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-grito-de-guerra",
  "nome": "Grito de guerra",
  "dominio": "Lâmina",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, enquanto se lança rumo ao perigo, você pode emitir um grito de guerra que inspira seus aliados. Cada aliado capaz de ouvi-lo recupera 1 Ponto de Fadiga e ganha 1 Ponto de Esperança. Além disso, seus aliados fazem testes de ataque com vantagem até que você ou algum aliado role uma falha com Medo.",
  "pagina_inicial_apendice": 336
 },
 {
  "id": "lamina-frenesi",
  "nome": "Frenesi",
  "dominio": "Lâmina",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Uma vez por descanso longo, você pode entrar Em Frenesi até que não haja mais adversários na sua linha de visão.\n\nEnquanto estiver Em Frenesi, você não pode usar PA, ganha um bônus de +10 em rolagens de dano e um bônus de +8 no seu limiar de dano grave.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "lamina-golpe-da-morte",
  "nome": "Golpe da morte",
  "dominio": "Lâmina",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Uma vez por descanso longo, gaste 1 Ponto de Esperança para fazer um teste de ataque. O mestre informa contra quais alvos no alcance da arma o teste teria sucesso. Escolha um desses alvos e force-o a marcar 5 PV.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "lamina-guerra-e-gloria",
  "nome": "Guerra e glória",
  "dominio": "Lâmina",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Em um sucesso crítico ao atacar com uma arma, receba 1 Ponto de Esperança adicional ou recupere 1 Ponto de Fadiga adicional.\n\nAlém disso, ao causar dano suficiente para derrotar um inimigo, receba 1 Ponto de Esperança ou recupere 1 PF.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "lamina-monstro-de-batalha",
  "nome": "Monstro de batalha",
  "dominio": "Lâmina",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ao acertar um ataque contra um adversário, em vez de rolar o dano, você pode marcar 4 Pontos de Fadiga para forçar o alvo a marcar um número de PV igual ao número de PV que você tem marcados no momento.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "lamina-massacrar",
  "nome": "Massacrar",
  "dominio": "Lâmina",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Ao acertar um ataque com sua arma, você nunca causa dano abaixo do limiar de dano maior do alvo (ele sempre marca no mínimo 2 Pontos de Vida).\n\nAlém disso, quando uma criatura no alcance da sua arma causa dano a um aliado com um ataque que não tem você como alvo, você pode marcar 1 Ponto de Fadiga para forçá-la a fazer um teste de reação (15). Se falhar, o alvo deve marcar 1 Ponto de Vida.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-chuva-de-laminas",
  "nome": "Chuva de lâminas",
  "dominio": "Meia-Noite",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 1 Ponto de Esperança para fazer um teste de conjuração e arremessar lâminas mágicas contra todos os alvos Muito Próximos. Alvos atingidos sofrem d8+2 de dano mágico usando sua Proficiência.\n\nSe um alvo atingido estiver Vulnerável, ele sofre 1d8 de dano adicional.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-delinquente",
  "nome": "Delinquente",
  "dominio": "Meia-Noite",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Você tem vantagem em testes para arrombar fechaduras não mágicas, desarmar armadilhas não mágicas ou roubar itens de um alvo (seja por meio da furtividade ou da força).",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-disfarce-inquietante",
  "nome": "Disfarce inquietante",
  "dominio": "Meia-Noite",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Quando tem alguns minutos para se preparar, você pode marcar 1 Ponto de Fadiga para tomar a forma de qualquer humanoide que você possa ver com clareza em sua mente. Enquanto estiver disfarçado dessa forma, você tem vantagem em testes de Presença para evitar ser descoberto.\n\nColoque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando fizer um movimento enquanto estiver disfarçado, gaste um marcador. Após a ação que consumiu o último marcador, o efeito termina.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-espirito-da-meia-noite",
  "nome": "Espírito da meia-noite",
  "dominio": "Meia-Noite",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 1 Ponto de Esperança para invocar um espírito de tamanho humanoide que pode se mover ou carregar coisas para você até seu próximo descanso.\n\nVocê também pode mandá-lo atacar um adversário. Ao fazer isso, faça um teste de conjuração contra um alvo Muito Distante. Em um sucesso, o espírito se move até ficar Corpo a Corpo ao alvo. Role um número de d6 igual ao seu atributo de conjuração e cause o resultado deles como dano mágico ao alvo. O espírito então se dissipa. Você pode ter apenas um espírito por vez.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-sombra-traicoeira",
  "nome": "Sombra traiçoeira",
  "dominio": "Meia-Noite",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Faça um teste de conjuração contra todos os adversários Muito Próximos. Alvos atingidos ficam temporariamente Imobilizados pela própria sombra no lugar em que estão.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-estrangulamento",
  "nome": "Estrangulamento",
  "dominio": "Meia-Noite",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando se posiciona atrás de uma criatura de tamanho similar ao seu, você pode marcar 1 Ponto de Fadiga para estrangulá-la, deixando-a temporariamente Vulnerável.\n\nQuando uma criatura ataca um alvo Vulnerável dessa forma, ela causa 2d6 de dano adicional.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-veu-da-noite",
  "nome": "Véu da noite",
  "dominio": "Meia-Noite",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (13). Em um sucesso, crie uma cortina de escuridão entre dois pontos em alcance Distante. Apenas você pode enxergar através dessa escuridão. Você é considerado Escondido para adversários no outro lado da cortina e tem vantagem em testes de ataque feitos através da escuridão. A cortina dura até você conjurar outro feitiço.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-glifo-do-ocaso",
  "nome": "Glifo do ocaso",
  "dominio": "Meia-Noite",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Muito Próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um glifo sombrio sobre ele. O glifo expõe os pontos fracos do alvo, reduzindo temporariamente sua dificuldade em um valor igual ao seu Conhecimento (mínimo de 1).",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-mestre-da-furtividade",
  "nome": "Mestre da furtividade",
  "dominio": "Meia-Noite",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ao rolar com Medo enquanto tenta se mover por uma área perigosa sem ser percebido, você pode marcar 1 PF para rolar com Esperança em vez disso.\n\nSe um aliado Próximo também estiver tentando se mover sem ser percebido e rolar com Medo, você pode marcar 1 PF para mudar o resultado e fazê-lo rolar com Esperança.",
  "pagina_inicial_apendice": 337
 },
 {
  "id": "meia-noite-recuo-espectral",
  "nome": "Recuo espectral",
  "dominio": "Meia-Noite",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Gaste 1 Ponto de Esperança para ativar Recuo Espectral no local onde você está. Gaste mais 1 Ponto de Esperança a qualquer momento antes de seu próximo descanso para desaparecer da sua localização atual e reaparecer no local onde estava quando ativou Recuo Espectral. Depois que você reaparecer, este feitiço termina.",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-silencio",
  "nome": "Silêncio",
  "dominio": "Meia-Noite",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um efeito mágico supressor sobre o alvo. Esse efeito afeta tudo em alcance Muito Próximo do alvo e o acompanha quando ele se move.\n\nO alvo, e tudo mais na área afetada, fica Silenciado. Enquanto estiver Silenciado, o alvo não pode fazer barulho ou conjurar feitiços. Essa condição dura até o mestre gastar 1 Ponto de Medo no turno dele para encerrá-la, até você conjurar Silêncio novamente ou até você sofrer dano maior.",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-disfarce-em-massa",
  "nome": "Disfarce em massa",
  "dominio": "Meia-Noite",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Quando tem alguns minutos de silêncio para se concentrar, você pode marcar 1 Ponto de Fadiga para alterar a aparência de todas as criaturas Próximas voluntárias. As novas formas devem ter estrutura corporal e tamanho semelhantes e podem ser tanto algo ou alguém que você já tenha visto quanto criação sua. Uma criatura disfarçada dessa forma tem vantagem em testes de Presença para evitar ser descoberta.\n\nAtive uma contagem regressiva (8). Ela diminui em virtude de uma consequência escolhida pelo mestre. Quando a consequência da contagem regressiva é ativada, o disfarce termina.",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-sussurros-sombrios",
  "nome": "Sussurros sombrios",
  "dominio": "Meia-Noite",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Você pode se comunicar mentalmente com qualquer pessoa com a qual tenha tido contato físico. Uma vez que tenha aberto um canal de comunicação com o alvo, ele pode se comunicar com você da mesma forma. Além disso, você pode marcar 1 Ponto de Fadiga para fazer um teste de conjuração contra ele. Em um sucesso, você pode fazer uma das seguintes perguntas, que deve ser respondida pelo mestre:\n\n• Onde a pessoa está?\n\n• O que ela está fazendo?\n\n• Do que ela tem medo?\n\n• Com o que ela mais se preocupa?",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-dom-das-sombras",
  "nome": "Dom das sombras",
  "dominio": "Meia-Noite",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Meia-noite, receba os seguintes benefícios:\n\n• Uma vez por descanso, se você tiver 0 de Esperança e o mestre for receber Medo, em vez disso, você pode receber 1 Ponto de Esperança;\n\n• Ao acertar um ataque, você pode marcar 1 Ponto de Fadiga para somar o resultado de seu Dado de Medo à rolagem de dano.",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-esvanecer",
  "nome": "Esvanecer",
  "dominio": "Meia-Noite",
  "nivel": 7,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Quando um ataque que causaria dano físico a você falha, você pode gastar 1 Ponto de Esperança para ficar Escondido em um invólucro de sombras e se teleportar para um ponto Próximo do atacante. Você permanece escondido até o próximo teste que fizer.",
  "pagina_inicial_apendice": 338
 },
 {
  "id": "meia-noite-cacador-sombrio",
  "nome": "Caçador sombrio",
  "dominio": "Meia-Noite",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Suas capacidades são aprimoradas quando você age nas sombras. Enquanto estiver na penumbra ou na escuridão, você recebe um bônus de +1 na Evasão e tem vantagem em testes de ataque.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "meia-noite-carga-magica",
  "nome": "Carga mágica",
  "dominio": "Meia-Noite",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Ao sofrer dano mágico, coloque um número de marcadores nesta carta igual ao número de Pontos de Vida marcados. Você pode acumular um número de marcadores igual ao seu atributo de conjuração.\n\nQuando acertar um ataque contra um alvo, você pode gastar um número qualquer de marcadores e somar uma quantidade equivalente de d6 à rolagem de dano.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "meia-noite-terror-noturno",
  "nome": "Terror noturno",
  "dominio": "Meia-Noite",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, escolha quaisquer alvos Muito Próximos. Eles passam a ver você como uma horrorosa visão de pesadelo. Os alvos devem ter sucesso em um teste de reação (16) ou ficam temporariamente Horrorizados. Enquanto estiverem Horrorizados, eles ficam Vulneráveis. Roube uma quantidade de Medo do mestre igual ao número de alvos Horrorizados (até o máximo de acúmulos de Medo do mestre). Role um número de d6 igual à quantidade de Medo roubado e cause o resultado deles como dano a cada alvo Horrorizado. Em seguida, descarte todo o Medo que roubou.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "meia-noite-tributo-do-anoitecer",
  "nome": "Tributo do anoitecer",
  "dominio": "Meia-Noite",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Escolha um alvo Distante. Quando você tem sucesso em um teste que não resulta em uma rolagem de dano contra ele, coloque um marcador nesta carta. Ao causar dano contra esse alvo, gaste qualquer quantidade de marcadores e some um número equivalente de d12 à rolagem de dano. Você pode manter o Tributo do Anoitecer apenas sobre uma criatura por vez. Ao escolher um novo alvo ou fazer um descanso, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "meia-noite-eclipse",
  "nome": "Eclipse",
  "dominio": "Meia-Noite",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, faça com que toda a área em alcance Distante caia em completa escuridão, na qual apenas você e seus aliados podem enxergar. Os testes de ataque contra você ou seus aliados têm desvantagem dentro dessa escuridão.\n\nAlém disso, quando você ou um aliado tem um sucesso com Esperança contra um adversário dentro dessa área, o alvo deve marcar 1 Ponto de Fadiga.\n\nEste feitiço dura até o mestre gastar 1 Ponto de Medo no turno dele para encerrar o efeito ou até você sofrer dano grave.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "meia-noite-espectro-das-trevas",
  "nome": "Espectro das trevas",
  "dominio": "Meia-Noite",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Marque 1 Ponto de Fadiga para tornar-se Incorpóreo. Essa condição dura até você fazer um teste tendo outra criatura como alvo. Enquanto estiver Incorpóreo, você é imune a dano físico e pode flutuar e atravessar objetos sólidos. Outras criaturas ainda podem vê-lo nessa forma.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-rastreador-talentoso",
  "nome": "Rastreador talentoso",
  "dominio": "Sábio",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ao rastrear uma criatura ou grupo de criaturas com base nos sinais da passagem delas, você pode gastar qualquer quantidade de Esperança e fazer um número equivalente destas perguntas ao mestre:\n\n• Para que direção ele(s) foi(foram)?\n\n• Há quanto tempo a criatura ou grupo passou por aqui?\n\n• O que a criatura ou grupo fazia neste lugar?\n\n• Quantas criaturas havia?\n\nAo encontrar os alvos rastreados dessa forma, você recebe um bônus de +1 na Evasão contra elas.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-vinha-voraz",
  "nome": "Vinha voraz",
  "dominio": "Sábio",
  "nivel": 1,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo dentro de alcance distante. Em um sucesso, raízes e vinhas saem do chão, causando 1d8+1 de dano físico e Imobilizando o alvo temporariamente. Além disso, em um sucesso, você pode gastar 1 Ponto de Esperança para temporariamente Imobilizar um adversário Muito Próximo do primeiro.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-voz-da-natureza",
  "nome": "Voz da natureza",
  "dominio": "Sábio",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Você fala o idioma do mundo natural. Quando quiser falar com as plantas e animais ao seu redor, faça um teste de Instinto (12). Em um sucesso, essas plantas ou animais fornecem a informação que conhecem. Se rolar com Medo, o conhecimento fornecido pode ser limitado ou ter um custo.\n\nAlém disso, antes de fazer um teste de conjuração em um ambiente natural, você pode gastar 1 Ponto de Esperança para receber um bônus de +2 na rolagem.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-conjurar-enxame",
  "nome": "Conjurar enxame",
  "dominio": "Sábio",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Besouros Blindados de Tekaira: marque 1 PF para conjurar um enxame de besouros ao seu redor. Na próxima vez que sofrer dano, reduza a gravidade em um limiar. Você pode gastar 1 Ponto de Esperança para manter os besouros conjurados após sofrer dano.\n\nVaga-Lumes: faça um teste de conjuração contra todos os adversários Próximos. Gaste 1 Ponto de Esperança para causar 2d8+3 de dano mágico aos alvos atingidos.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-familiar-da-natureza",
  "nome": "Familiar da natureza",
  "dominio": "Sábio",
  "nivel": 2,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Gaste 1 Ponto de Esperança para invocar um pequeno espírito da natureza ou criatura da floresta. Esse familiar fica ao seu lado até seu próximo descanso, até você conjurar Familiar da Natureza novamente ou até que ele seja alvo de um ataque. Ao gastar 1 Ponto de Esperança adicional, você pode invocar um familiar voador. Você pode se comunicar com ele, fazer um teste de conjuração para mandá-lo executar tarefas simples e marcar 1 PF para enxergar pelos olhos dele.\n\nAo causar dano a um adversário Corpo a Corpo ao seu familiar, some 1d6 à rolagem de dano.",
  "pagina_inicial_apendice": 339
 },
 {
  "id": "sabedoria-projetil-corrosivo",
  "nome": "Projétil corrosivo",
  "dominio": "Sábio",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Distante. Em um sucesso, cause d6+4 de dano mágico usando sua Proficiência. Além disso, marque 2 ou mais de Fadiga para deixá-lo permanentemente Corroído. Um alvo Corroído tem uma penalidade de –1 na dificuldade para cada 2 Pontos de Fadiga que você gastou. Essa condição é cumulativa.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-tronco-descomunal",
  "nome": "Tronco descomunal",
  "dominio": "Sábio",
  "nivel": 3,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso, você pode conjurar um tronco espesso, retorcido e fácil de escalar em um ponto em alcance Próximo. A altura dele pode ser equivalente ao alcance Distante.\n\nMarque 1 Ponto de Fadiga para usar este feitiço como um ataque. Faça um teste de conjuração contra um adversário ou grupo de adversários Próximo. O tronco irrompe, lançando os alvos no ar e derrubando-os, causando d8 de dano físico usando sua Proficiência.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-campo-curativo",
  "nome": "Campo curativo",
  "dominio": "Sábio",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, você pode conjurar um campo de plantas curativas ao seu redor. Toda a área em alcance Próximo irrompe em vida e natureza vibrante, permitindo que você e todos os aliados nessa área recuperem 1 Ponto de Vida.\n\nGaste 2 Pontos de Esperança para curar 2 Pontos de Vida em vez de 1.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-constricao-mortal",
  "nome": "Constrição mortal",
  "dominio": "Sábio",
  "nivel": 4,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração contra um alvo Próximo e escolha uma das seguintes opções:\n\n• Você puxa o alvo para um ponto Corpo a Corpo ou puxa a si mesmo para um ponto Corpo a Corpo a ele.\n\n• Você constringe o alvo e o força a marcar 2 Pontos de Fadiga.\n\n• Todos os adversários entre você e o alvo devem ter sucesso em um teste de reação (13) ou são atingidos por vinhas e sofrem 3d6+2 de dano fís.\n\nEm um sucesso, vinhas saem de suas mãos, causando o efeito escolhido e Imobilizando o alvo temporariamente.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-fortaleza-selvagem",
  "nome": "Fortaleza selvagem",
  "dominio": "Sábio",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (13). Em um sucesso, gaste 2 Pontos de Esperança para fazer crescer uma barricada natural em formato de domo na qual você e um aliado podem buscar cobertura. Uma criatura dentro do domo não pode atacar nem ser alvo de ataques. Ataques feitos contra o domo acertam automaticamente. O domo tem 3 PV (coloque marcadores nesta carta para representá-los) e tem 15/30 como seus limiares de dano.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-pele-de-espinhos",
  "nome": "Pele de espinhos",
  "dominio": "Sábio",
  "nivel": 5,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso, gaste 1 Ponto de Esperança para fazer com que espinhos brotem de todo o seu corpo. Ao fazer isso, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Ao sofrer dano, você pode gastar qualquer quantidade de marcadores e rolar um número equivalente de d6. Reduza o dano sofrido em um número igual à soma dos resultados. Se estiver Corpo a Corpo ao atacante, cause a mesma quantidade de dano a ele.\n\nApós um descanso, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-coletor",
  "nome": "Coletor",
  "dominio": "Sábio",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Como um movimento de repouso adicional que você pode escolher, role 1d6 para descobrir o que você coleta. Colabore com o mestre para descrever esse item e adicione-o ao seu inventário como um consumível. Seu grupo pode carregar no máximo cinco consumíveis coletados por vez. 1. Um alimento único (recupera 2 Pontos de Fadiga); 2. Uma bela relíquia (receba 2 Pontos de Esperança); 3. Uma runa arcana (bônus de +2 em um teste de conjuração); 4. Um frasco curativo (recupera 2 PV); 5. Um talismã da sorte (role qualquer dado novamente); 6. Escolha uma das opções acima.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-conjurar-montarias",
  "nome": "Conjurar montarias",
  "dominio": "Sábio",
  "nivel": 6,
  "tipo": "Feitiço",
  "custo_de_troca": 0,
  "descricao": "Gaste qualquer quantidade de Esperança para conjurar um número equivalente de montarias (como cavalos, camelos ou elefantes) que você e seus aliados podem usar até seu próximo descanso longo ou até que as montarias sofram dano. As montarias dobram sua velocidade de viagem por terra e, quando em perigo, permitem que você se mova para um ponto em alcance Distante sem precisar de teste. Criaturas sobre as montarias sofrem uma penalidade de –2 em testes de ataque e ganham +2 de bônus nas rolagens de dano.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-aspecto-selvagem",
  "nome": "Aspecto selvagem",
  "dominio": "Sábio",
  "nivel": 7,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Uma vez por descanso longo, marque 1 Ponto de Fadiga para canalizar a natureza ao seu redor e aprimorar a si mesmo. Descreva como sua aparência muda e, em seguida, coloque 1d6 nesta carta, com o 1 virado para cima.\n\nEnquanto o dado de Aspecto Selvagem estiver ativo, você soma seu valor a todos seus testes. Após somar seu valor a um teste, aumente o valor do dado em 1. Se o valor do dado for ultrapassar 6, ou se você fizer um descanso, essa forma termina e você deve marcar 1 Ponto de Fadiga adicional.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-dom-da-sabedoria",
  "nome": "Dom da sabedoria",
  "dominio": "Sábio",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Sabedoria, receba os seguintes benefícios:\n\n• Enquanto estiver em um ambiente natural, você ganha um bônus de +2 em testes de conjuração;\n\n• Uma vez por descanso, você pode dobrar sua Agilidade ou Instinto ao fazer um teste que use esse atributo. Você deve fazer isso antes de rolar os dados.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-barreira-revigorante",
  "nome": "Barreira revigorante",
  "dominio": "Sábio",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (15). Uma vez por descanso, em um sucesso, crie uma barreira temporária de energia protetora que fica Muito Próxima de você. Você e todos os aliados que estão dentro da barreira quando este feitiço é conjurado recuperam 1d4 Pontos de Vida. Enquanto a barreira estiver de pé, você e todos os aliados no interior dela têm resistência a dano físico oriundo do lado de fora.\n\nQuando você se move, a barreira se move com você.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-espiritos-da-floresta",
  "nome": "Espíritos da floresta",
  "dominio": "Sábio",
  "nivel": 8,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Faça um teste de conjuração (13). Em um sucesso, gaste qualquer quantidade de Esperança para criar um número equivalente de espíritos da floresta. Todos surgem em pontos à sua escolha em alcance Distante e fornecem os seguintes benefícios:\n\n• Seus aliados recebem um bônus de +3 em testes de ataque contra adversários CaC a um espírito.\n\n• Se um aliado marcar 1 Ponto de Armadura enquanto estiver CaC a um dos espíritos, ele pode marcar 1 Ponto de Armadura adicional. Após conceder um benefício ou sofrer qualquer dano, um espírito desaparece.",
  "pagina_inicial_apendice": 340
 },
 {
  "id": "sabedoria-santuario-selvagem",
  "nome": "Santuário selvagem",
  "dominio": "Sábio",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Após um descanso longo, coloque uma quantidade de marcadores nesta carta igual ao número de cartas do domínio da Sabedoria na sua mão e reserva.\n\nQuando fizer um teste de conjuração, você pode gastar qualquer número de marcadores após o teste para receber um bônus de +1 por marcador.\n\nAo ter sucesso crítico em um teste de conjuração para um feitiço do domínio da Sabedoria, receba um marcador.\n\nApós um descanso longo, marcadores não utilizados são perdidos.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "sabedoria-soberania-vegetal",
  "nome": "Soberania vegetal",
  "dominio": "Sábio",
  "nivel": 9,
  "tipo": "Feitiço",
  "custo_de_troca": 1,
  "descricao": "Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, você remodela o mundo natural, alterando a flora em qualquer ponto em alcance Distante. Por exemplo, você pode fazer árvores brotarem instantaneamente, criar um caminho através de vegetação densa ou erguer uma muralha de raízes.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "sabedoria-forca-da-natureza",
  "nome": "Força da natureza",
  "dominio": "Sábio",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Marque 1 Ponto de Fadiga para se transformar em um grande espírito da natureza, recebendo os seguintes benefícios:\n\n• Ao ter sucesso em um teste de ataque ou conjuração, receba +10 de bônus na rolagem de dano;\n\n• Ao causar dano suficiente para derrotar uma criatura Próxima, você a absorve e recupera 1 PA.\n\n• Você não pode ser Imobilizado.\n\nAntes de fazer um teste, você deve gastar 1 Ponto de Esperança. Se não puder fazer isso, volta à forma normal.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "sabedoria-tempestade",
  "nome": "Tempestade",
  "dominio": "Sábio",
  "nivel": 10,
  "tipo": "Feitiço",
  "custo_de_troca": 2,
  "descricao": "Escolha um dos tipos de tempestade abaixo e faça um teste de conjuração contra todos os alvos Distantes. Alvos atingidos sofrem os efeitos até o mestre gastar 1 Ponto de Medo no turno dele para encerrar este feitiço.\n\n• Nevasca: causa 2d20+8 de dano mágico e deixa os alvos temporariamente Vulneráveis.\n\n• Furacão: causa 3d10+10 de dano mágico. Escolha uma direção para a qual o vento sopra. Alvos não podem se mover contra o vento.\n\n• Tempestade de areia: cause 5d6+9 de dano mágico. Ataques oriundos de um ponto além do alcance Corpo a Corpo têm desvantagem.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-armadura-corporal",
  "nome": "Armadura corporal",
  "dominio": "Valor",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Enquanto não equipar uma armadura, você tem Armadura base igual a 3 + sua Força e usa estes limiares de dano base:\n\n• 1º patamar: 9/19\n\n• 2º patamar: 11/24\n\n• 3º patamar: 13/31\n\n• 4º patamar: 15/38",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-imposicao",
  "nome": "Imposição",
  "dominio": "Valor",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ataque um alvo Corpo a Corpo com sua arma principal. Em um sucesso, você causa dano e o empurra para um ponto em alcance Próximo. Em um sucesso com Esperança, acrescente 1d6 à rolagem de dano.\n\nAlém disso, gaste 1 Ponto de Esperança para deixá-lo temporariamente Vulnerável.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-sou-seu-escudo",
  "nome": "Sou seu escudo",
  "dominio": "Valor",
  "nivel": 1,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando um aliado Muito Próximo for sofrer dano, você pode marcar 1 Ponto de Fadiga para prostrar-se no caminho e virar o alvo do ataque no lugar dele. Ao sofrer dano desse ataque, você pode marcar um número qualquer de Pontos de Armadura.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-forca-esmagadora",
  "nome": "Força esmagadora",
  "dominio": "Valor",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Você usa toda sua força física em um combate. Ao acertar um ataque usando uma arma com alcance Corpo a Corpo, receba um bônus igual à sua Força na rolagem de dano.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-presenca-corajosa",
  "nome": "Presença corajosa",
  "dominio": "Valor",
  "nivel": 2,
  "tipo": "Talento",
  "custo_de_troca": 0,
  "descricao": "Ao fazer um teste de Presença, você pode gastar 1 Ponto de Esperança para somar sua Força à rolagem.\n\nAlém disso, uma vez por descanso, quando for sofrer uma condição, você pode descrever como sua Presença Corajosa ajuda na situação e impede que você sofra a condição.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-inspiracao-critica",
  "nome": "Inspiração crítica",
  "dominio": "Valor",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso, quando você obtém um sucesso crítico em um ataque, todos os aliados Muito Próximos podem recuperar 1 PF ou receber 1 Ponto de Esperança.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-palavras-de-conforto",
  "nome": "Palavras de conforto",
  "dominio": "Valor",
  "nivel": 3,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso longo, quando você consola ou inspira um aliado que falhou em um teste, vocês dois podem recuperar 2 Pontos de Fadiga cada.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-bastiao",
  "nome": "Bastião",
  "dominio": "Valor",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Quando um aliado Próximo falhar em um teste, você pode gastar 2 Pontos de Esperança para permitir que ele role novamente o Dado de Medo ou de Esperança.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-incitar",
  "nome": "Incitar",
  "dominio": "Valor",
  "nivel": 4,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Descreva como você provoca um alvo Próximo. Em seguida, faça um teste de Presença contra ele. Em um sucesso, o alvo deve marcar 1 PF e, na próxima vez que o mestre colocá-lo em foco, ele deve atacar você com desvantagem.",
  "pagina_inicial_apendice": 341
 },
 {
  "id": "valor-armeiro",
  "nome": "Armeiro",
  "dominio": "Valor",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Você recebe um bônus de +1 na Armadura enquanto estiver usando armadura.\n\nAo escolher Reparar Armadura como movimento de repouso durante um descanso, seus aliados também recuperam 1 Ponto de Armadura.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-golpe-inspirador",
  "nome": "Golpe inspirador",
  "dominio": "Valor",
  "nivel": 5,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso, ao ter sucesso crítico em um ataque, você e todos os aliados que possam vê-lo ou ouvi-lo podem recuperar 1 Ponto de Vida ou 1d4 de Fadiga.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-altivez",
  "nome": "Altivez",
  "dominio": "Valor",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Receba um bônus igual à sua Proficiência no seu limiar grave.\n\nAo marcar 1 ou mais PV devido a um ataque, recupere 1 Ponto de Fadiga.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-inevitavel",
  "nome": "Inevitável",
  "dominio": "Valor",
  "nivel": 6,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Ao falhar em um teste, seu próximo teste é feito com vantagem.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-desprezar-fraqueza",
  "nome": "Desprezar fraqueza",
  "dominio": "Valor",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando sofrer dano, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade do dano em um limiar. Ao fazer isso, role 1d6. Se tirar 3 ou menos, coloque esta carta na reserva.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-dom-do-bastiao",
  "nome": "Dom do bastião",
  "dominio": "Valor",
  "nivel": 7,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Valor, receba os seguintes benefícios:\n\n• Bônus de +1 na Armadura;\n\n• Ao marcar 1 ou mais Pontos de Vida sem marcar Pontos de Armadura, recupere 1 PA.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-abalo-sismico",
  "nome": "Abalo sísmico",
  "dominio": "Valor",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 2,
  "descricao": "Gaste 2 Pontos de Esperança para golpear o solo abaixo de você. Faça um teste de Força contra todos os alvos Próximos. Alvos atingidos são empurrados para um ponto em alcance Distante e devem fazer um teste de reação (17). Quem falhar, sofre 4d10+8 de dano. Quem passar sofre metade do dano.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-testar-os-limites",
  "nome": "Testar os limites",
  "dominio": "Valor",
  "nivel": 8,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Uma vez por descanso longo, marque 3 Pontos de Fadiga para testar os limites de seu corpo. Você recebe um bônus de +2 em todos os atributos até seu próximo descanso.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-lider-exemplar",
  "nome": "Líder exemplar",
  "dominio": "Valor",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 3,
  "descricao": "Ao causar dano a um adversário, você pode marcar 1 PF e descrever como encoraja seus aliados. O próximo personagem que atacar esse adversário pode recuperar 1 Ponto de Fadiga ou receber 1 Ponto de Esperança.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-manter-posicao",
  "nome": "Manter posição",
  "dominio": "Valor",
  "nivel": 9,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Descreva a posição defensiva que você assume e gaste 1 Ponto de Esperança. Se um adversário se mover para alcance Muito Próximo, ele é puxado para o alcance Corpo a Corpo e fica imobilizado.\n\nEssa condição dura até você se mover ou rolar uma falha com Medo, ou até o mestre gastar 2 Pontos de Medo no turno dele para encerrá-la.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-armadura-irredutivel",
  "nome": "Armadura irredutível",
  "dominio": "Valor",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 1,
  "descricao": "Quando for marcar 1 Ponto de Armadura, role uma quantidade de d6 igual à sua Proficiência. Se algum tirar 6, reduza a gravidade em um limiar sem marcar 1 Ponto de Armadura.",
  "pagina_inicial_apendice": 342
 },
 {
  "id": "valor-invencivel",
  "nome": "Invencível",
  "dominio": "Valor",
  "nivel": 10,
  "tipo": "Talento",
  "custo_de_troca": 4,
  "descricao": "Ao marcar seu último Ponto de Vida, em vez de fazer um movimento de morte, você pode recuperar 1d6 Pontos de Vida. Em seguida, esta carta vai para sua reserva.",
  "pagina_inicial_apendice": 342
 }
];
