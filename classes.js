// Habilidades de nível 1 de Daggerheart. Os títulos de classe seguem o guia do Grimório.
const classes = {
 "bardo": {
  "id": "bardo",
  "name": "Bardo",
  "en": "Bard",
  "color": "#efbdac",
  "domains": [
   "Graça",
   "Códice"
  ],
  "ev": 10,
  "hp": 5,
  "spell": "Presença",
  "traits": [
   0,
   -1,
   1,
   0,
   2,
   1
  ],
  "gear": [
   "Rapieira",
   "Adaga pequena",
   "Gibão"
  ],
  "items": [
   "Um romance",
   "Uma carta nunca aberta"
  ],
  "examples": [
   "Voz das tavernas",
   "Diplomata da corte",
   "Cronista de batalhas",
   "Mestre das marionetes",
   "Cantor de funeral",
   "Arauto da rainha",
   "Músico de rua",
   "Imitador de nobres",
   "Poeta de improviso",
   "Colecionador de rumores",
   "Afinador de alaúdes",
   "Orador das assembleias"
  ],
  "focus": "Suporte, inspiração, manipulação social e magia. O Bardo utiliza seu carisma e sua criatividade para fortalecer aliados, influenciar pessoas e controlar situações.",
  "hope": "Fazer uma Cena: gaste 3 Pontos de Esperança para distrair temporariamente um alvo Próximo, aplicando uma penalidade de –2 à Dificuldade dele.",
  "features": [
   "Inspiração: Uma vez por sessão, descreva como você inspira o grupo. Você e seus aliados recebem um Dado de Inspiração. No 1º nível, seu Dado de Inspiração é d6. Um personagem pode rolar o Dado de Inspiração e somar o resultado a um teste, teste de reação ou uma rolagem de dano, ou para recuperar Fadiga igual ao resultado. No fim de cada sessão, Dados de Inspiração não utilizados são perdidos.\nNo 5º nível, seu Dado de Inspiração aumenta para d8."
  ],
  "subs": [
   {
    "name": "Trovador",
    "en": "Troubadour",
    "focus": "Especialista em inspirar seus companheiros por meio de apresentações. Seu foco é oferecer suporte, fortalecer aliados e criar vantagens durante os confrontos.",
    "power": "Artista Talentoso: descreva como você se apresenta para as pessoas. Você pode cantar ou tocar cada canção uma vez por descanso longo:\n• Canção Comovente: você e todos os aliados Próximos recebem 1 Ponto de Esperança.\n• Canção Épica: deixe um alvo Próximo temporariamente Vulnerável.\n• Canção Relaxante: você e todos os aliados Próximos recuperam 1 Ponto de Vida."
   },
   {
    "name": "Palavra de Poder",
    "en": "Wordsmith",
    "focus": "Utiliza o poder das palavras para influenciar emoções e acontecimentos. Seu foco é a comunicação, a persuasão e o apoio estratégico ao grupo.",
    "power": "Discurso Inspirador: uma vez por descanso longo, você pode fazer um discurso emocionante e inspirador. Todos os aliados até o alcance Distante recuperam 2 Pontos de Fadiga.\n\nAlma de Poeta: após fazer um teste para impressionar, persuadir ou ofender alguém, você pode gastar 1 Ponto de Esperança para somar 1d4 à rolagem."
   }
  ]
 },
 "druida": {
  "id": "druida",
  "name": "Druida",
  "en": "Druid",
  "color": "#b6d69a",
  "domains": [
   "Sábio",
   "Arcano"
  ],
  "ev": 10,
  "hp": 6,
  "spell": "Instinto",
  "traits": [
   1,
   0,
   1,
   2,
   -1,
   0
  ],
  "gear": [
   "Cajado curto",
   "Escudo redondo",
   "Armadura de couro"
  ],
  "items": [
   "Bolsa de pedras e ossos",
   "Pingente encontrado na terra"
  ],
  "examples": [
   "Herborista do vale",
   "Criado entre lobos",
   "Intérprete de pegadas",
   "Protetor do bosque antigo",
   "Parteira de animais",
   "Jardineiro do pântano",
   "Leitor das estações",
   "Guardião da nascente",
   "Pastor de rebanhos",
   "Coletor de cogumelos",
   "Aprendiz da alcateia",
   "Cultivador de antídotos"
  ],
  "focus": "Magia da natureza, transformação e versatilidade. O Druida utiliza forças naturais para atacar, proteger, curar e assumir formas animais.",
  "hope": "Evolução: gaste 3 Pontos de Esperança para usar Forma de Fera sem marcar Fadiga. Ao fazer isso, aumente um atributo em +1 até sair da Forma de Fera.",
  "features": [
   "Forma de Fera: Marque 1 Ponto de Fadiga para se transformar magicamente em uma criatura de patamar igual ou menor que o seu na lista de Formas de Fera. Você pode sair dessa forma a qualquer momento. Enquanto estiver transformado, você não pode usar armas ou feitiços das cartas de domínio, mas ainda pode usar outras habilidades ou talentos aos quais tenha acesso. Os feitiços conjurados antes da transformação permanecem ativos, com sua duração normal, e você pode falar e se comunicar normalmente. Além disso, você recebe as habilidades da Forma de Fera escolhida, soma o bônus de Evasão dela à sua Evasão e usa o atributo especificado nas estatísticas dela para atacar. Enquanto estiver na Forma de Fera, sua armadura se torna parte de seu corpo e você marca Pontos de Armadura normalmente; quando sai da Forma de Fera, esses Pontos de Armadura permanecem marcados. Marcar seu último Ponto de Vida faz com que você saia da Forma de Fera automaticamente.",
   "Dádiva da Natureza: Você pode criar à vontade efeitos inofensivos e sutis envolvendo a natureza, como fazer com que uma flor cresça rapidamente, invocar uma brisa ou acender uma fogueira."
  ],
  "subs": [
   {
    "name": "Guardião dos Elementos",
    "en": "Warden of the Elements",
    "focus": "Especialista em manipular forças elementais, como fogo, água e terra. Seu foco é utilizar os elementos para potencializar suas habilidades e causar efeitos mágicos.",
    "power": "Encarnação Elemental: marque 1 Ponto de Fadiga para canalizar um dos seguintes elementos até sofrer dano grave ou até seu próximo descanso:\n• Água: quando você causa dano a um adversário Corpo a Corpo, todos os outros adversários Muito Próximos devem marcar 1 Ponto de Fadiga.\n• Ar: você pode pairar para receber vantagem em testes de Agilidade.\n• Fogo: quando um adversário Corpo a Corpo causa dano a você, ele sofre 1d10 pontos de dano mágico.\n• Terra: você recebe um bônus igual à sua Proficiência em todos os seus limiares de dano."
   },
   {
    "name": "Guardião da Renovação",
    "en": "Warden of Renewal",
    "focus": "Especialista em cura e restauração. Seu foco é manter os companheiros vivos, recuperar recursos e utilizar o poder regenerativo da natureza.",
    "power": "Serenidade da Natureza: uma vez por descanso longo, você pode criar um espaço de serenidade natural em alcance Próximo. Ao gastar alguns minutos descansando no espaço, recupere Fadiga do grupo (distribuído entre você e seus aliados à sua escolha) em um número igual ao seu Instinto.\n\nRegeneração: toque uma criatura e gaste 3 Pontos de Esperança. Ela recupera 1d4 Pontos de Vida."
   }
  ]
 },
 "guardiao": {
  "id": "guardiao",
  "name": "Guardião",
  "en": "Guardian",
  "color": "#eac587",
  "domains": [
   "Valor",
   "Lâmina"
  ],
  "ev": 9,
  "hp": 7,
  "spell": "",
  "traits": [
   1,
   2,
   -1,
   0,
   1,
   0
  ],
  "gear": [
   "Machado de batalha",
   "",
   "Cota de malha"
  ],
  "items": [
   "Totem do mentor",
   "Chave secreta"
  ],
  "examples": [
   "Sentinela da muralha",
   "Escolta de caravanas",
   "Guarda da ponte",
   "Protetor de refugiados",
   "Capitão da vigília",
   "Batedor de escudos",
   "Sobrevivente do cerco",
   "Escudeiro real",
   "Resgatista de minas",
   "Defensor do portão",
   "Mestre de barricadas",
   "Guarda-costas da corte"
  ],
  "focus": "Resistência, defesa e proteção dos aliados. O Guardião é um combatente extremamente resistente, capaz de absorver grandes quantidades de dano e permanecer na linha de frente.",
  "hope": "Linha de Frente: gaste 3 Pontos de Esperança para recuperar 2 Pontos de Armadura.",
  "features": [
   "Determinação: Uma vez por descanso longo, você pode ficar Determinado, recebendo um Dado de Determinação. No 1º nível, seu Dado de Determinação é d4. Coloque-o sobre o espaço apropriado na ficha de personagem, começando com o número 1 voltado para cima. Após fazer uma rolagem de dano que tira 1 ou mais Pontos de Vida de um alvo, aumente o valor do Dado de Determinação em +1. No momento em que o dado for ultrapassar seu valor máximo, ou quando a cena acabar, remova-o e encerre sua Determinação. No 5º nível, seu Dado de Determinação aumenta para d6.\nEnquanto estiver determinado, você recebe os seguintes benefícios:\n• Você reduz a gravidade do dano físico em uma categoria (de grave para moderado, de moderado para leve ou de leve para nenhum).\n• Você soma o valor atual do Dado de Determinação às suas rolagens de dano.\n• Você não pode ser Imobilizado ou ficar Vulnerável.\nDica: se o seu Dado de Determinação é 1d4 e o 4 estiver voltado para cima, remova o dado na próxima vez que for aumentá-lo. No entanto, se o seu Dado de Determinação aumentou para d6 e atualmente o 4 está voltado para cima, mude o número para 5 na próxima vez que for aumentá-lo. Nesse caso, você deverá removê-lo apenas quando for aumentá-lo para um número maior que 6."
  ],
  "subs": [
   {
    "name": "Inabalável",
    "en": "Stalwart",
    "focus": "Especialista em resistência e sobrevivência. Seu foco é suportar ataques devastadores e continuar lutando mesmo sob enorme pressão.",
    "power": "Resoluto: você recebe um bônus permanente de +1 em seus limiares de dano.\n\nVontade de Ferro: ao sofrer dano físico, você pode marcar 1 Ponto de Armadura adicional para reduzir a gravidade."
   },
   {
    "name": "Vingador",
    "en": "Vengeance",
    "focus": "Transforma sua capacidade de resistir a ataques em oportunidades ofensivas. Seu foco é punir inimigos e responder à agressão com força.",
    "power": "Vem Tranquilo: receba 1 Ponto de Fadiga adicional.\n\nRevanche: Quando um adversário Corpo a Corpo acerta um ataque contra você, você pode marcar 1 Ponto de Fadiga para forçá-lo a marcar 1 Ponto de Vida."
   }
  ]
 },
 "guerreiro": {
  "id": "guerreiro",
  "name": "Guerreiro",
  "en": "Warrior",
  "color": "#d6b5ab",
  "domains": [
   "Lâmina",
   "Osso"
  ],
  "ev": 11,
  "hp": 6,
  "spell": "",
  "traits": [
   2,
   1,
   0,
   1,
   -1,
   0
  ],
  "gear": [
   "Espada longa",
   "",
   "Cota de malha"
  ],
  "items": [
   "Desenho de um amor",
   "Pedra de amolar"
  ],
  "examples": [
   "Veterano de cerco",
   "Duelista da arena",
   "Instrutor de esgrima",
   "Gladiador liberto",
   "Lanceiro da fronteira",
   "Capitão de infantaria",
   "Mercenário do deserto",
   "Caçador de recompensas",
   "Ferreiro de campanha",
   "Campeão das justas",
   "Estrategista de campo",
   "Aprendiz do dojo"
  ],
  "focus": "Combate marcial, domínio de armas e técnicas ofensivas. O Guerreiro é especialista em enfrentar inimigos diretamente, utilizando força, precisão e experiência de combate.",
  "hope": "Sem Piedade: gaste 3 Pontos de Esperança para receber um bônus de +1 em testes de ataque até seu próximo descanso.",
  "features": [
   "Ataque de Oportunidade: Se um adversário Corpo a Corpo tentar sair desse alcance, faça um teste de reação usando um atributo à sua escolha contra a Dificuldade dele. Em um sucesso, escolha um efeito; em um sucesso crítico, escolha dois:\n• Ele não pode sair de onde está.\n• Você causa dano a ele igual ao dano de sua arma principal.\n• Você se movimenta com ele.",
   "Treinamento de Combate: Você ignora o tipo de empunhadura de armas equipadas. Ao causar dano físico, você recebe um bônus igual ao seu nível na rolagem de dano."
  ],
  "subs": [
   {
    "name": "Chamado da Bravura",
    "en": "Call of the Brave",
    "focus": "Especialista em combates intensos e arriscados. Seu foco é enfrentar perigos diretamente, aproveitando situações de risco para obter vantagens.",
    "power": "Coragem: ao falhar com Medo, receba 1 Ponto de Esperança.\n\nRitual de Batalha: uma vez por descanso longo, antes de tentar fazer algo incrivelmente perigoso ou enfrentar um oponente claramente superior a você, descreva o ritual e as preparações que você faz. Após isso, recupere 2 Pontos de Fadiga e receba 2 Pontos de Esperança."
   },
   {
    "name": "Chamado do Matador",
    "en": "Call of the Slayer",
    "focus": "Especialista em eliminar adversários com eficiência. Seu foco é aumentar o potencial ofensivo e causar grandes quantidades de dano.",
    "power": "Matança: ao rolar com Esperança, você pode colocar 1d6 nesta carta em vez de receber 1 Ponto de Esperança, adicionando esse dado aos seus Dados de Matança (máximo de Dados de Matança igual à sua Proficiência). Ao fazer um teste de ataque ou uma rolagem de dano, você pode gastar um número qualquer de Dados de Matança e somar seus resultados à rolagem. No fim de cada sessão, Dados de Matança não utilizados são perdidos; você ganha 1 Ponto de Esperança por cada dado perdido desta forma."
   }
  ]
 },
 "ladino": {
  "id": "ladino",
  "name": "Ladino",
  "en": "Rogue",
  "color": "#acb8df",
  "domains": [
   "Meia-Noite",
   "Graça"
  ],
  "ev": 12,
  "hp": 6,
  "spell": "Acuidade",
  "traits": [
   1,
   -1,
   2,
   0,
   1,
   0
  ],
  "gear": [
   "Adaga",
   "Adaga pequena",
   "Gibão"
  ],
  "items": [
   "Kit de falsificação",
   "Arpéu"
  ],
  "examples": [
   "Falsificador de selos",
   "Acrobata de telhados",
   "Arrombador de cofres",
   "Espião do palácio",
   "Contrabandista do cais",
   "Carteirista de feira",
   "Informante do submundo",
   "Perito em disfarces",
   "Decifrador de códigos",
   "Trapaceiro de salão",
   "Guia dos esgotos",
   "Fugitivo da prisão real"
  ],
  "focus": "Furtividade, mobilidade, infiltração e ataques oportunistas. O Ladino utiliza inteligência, posicionamento e técnicas furtivas para superar adversários.",
  "hope": "Esquiva de Ladino: gaste 3 Pontos de Esperança para receber um bônus de +2 na Evasão até o próximo ataque que acertar você. Caso contrário, esse bônus dura até seu próximo descanso.",
  "features": [
   "Ataque furtivo: Quando acertar um ataque enquanto estiver Oculto, ou enquanto um aliado estiver Corpo a Corpo ao seu alvo, some um número de d6 igual ao seu patamar à rolagem de dano.\n1º nível → 1º patamar\n2º ao 4º nível → 2º patamar\n5º ao 7º nível → 3º patamar\n8º ao 10º nível → 4º patamar",
   "Oculto: Sempre que estiver Escondido, em vez disso você fica Oculto. Além dos benefícios da condição Escondido; enquanto estiver Oculto, quando um adversário se movimentar para de onde normalmente veria você, ele não pode vê-lo se você estiver parado. Ao entrar ou se movimentar dentro da linha de visão de um adversário, ou ao atacar, você deixa de estar Oculto."
  ],
  "subs": [
   {
    "name": "Andarilho Noturno",
    "en": "Nightwalker",
    "focus": "Especialista em sombras e deslocamento furtivo. Seu foco é utilizar a escuridão para se movimentar, escapar e surpreender inimigos.",
    "power": "Passo Sombrio: você pode se movimentar de uma sombra para outra. Ao entrar em uma área de escuridão ou na sombra de outra criatura ou objeto, você pode marcar 1 Ponto de Fadiga para desaparecer de onde está e reaparecer dentro de outra sombra Distante. Ao reaparecer, você está Oculto."
   },
   {
    "name": "Sindicato",
    "en": "Syndicate",
    "focus": "Especialista em contatos, influência e conexões sociais. Seu foco é utilizar redes de relacionamentos para conseguir informações, recursos e vantagens narrativas.",
    "power": "Conexões: quando chega a uma cidade ou ambiente importante, você conhece alguém desse lugar. Dê um nome a essa conexão, anote como acha que ela pode ser útil e escolha um fato da lista a seguir:\n• Essa conexão me deve um favor, mas econtrá-la será difícil.\n• Essa conexão vai pedir algo em troca.\n• Essa conexão sempre está em grandes apuros.\n• Costumávamos ser parceiros. É uma longa história.\n• Nossa separação não foi das melhores."
   }
  ]
 },
 "patrulheiro": {
  "id": "patrulheiro",
  "name": "Patrulheiro",
  "en": "Ranger",
  "color": "#92d7bc",
  "domains": [
   "Osso",
   "Sábio"
  ],
  "ev": 12,
  "hp": 6,
  "spell": "Agilidade",
  "traits": [
   2,
   0,
   1,
   1,
   -1,
   0
  ],
  "gear": [
   "Arco curto",
   "",
   "Armadura de couro"
  ],
  "items": [
   "Troféu da primeira caça",
   "Bússola aparentemente quebrada"
  ],
  "examples": [
   "Guia das montanhas",
   "Rastreador de feras",
   "Batedor da fronteira",
   "Falcoeiro da corte",
   "Arqueiro da floresta",
   "Caçador de monstros",
   "Explorador de cavernas",
   "Treinador de cães",
   "Cartógrafo das trilhas",
   "Vigia dos desfiladeiros",
   "Sobrevivente do inverno",
   "Armadilheiro da mata"
  ],
  "focus": "Rastreamento, caça, sobrevivência e combate à distância. O Patrulheiro é especialista em perseguir alvos, explorar ambientes selvagens e identificar fraquezas dos inimigos.",
  "hope": "Sergurem Eles: Quando acerta um ataque com uma arma, você pode gastar 3 Pontos de Esperança para usar o mesmo teste contra dois adversários adicionais no alcance do ataque.",
  "features": [
   "Marca da Presa: Gaste 1 Ponto de Esperança e ataque um alvo. Se acertar, cause o dano normal e Marque o alvo do ataque temporariamente. Até o efeito desta habilidade acabar ou até você Marcar outra criatura, receba os seguintes benefícios contra o alvo Marcado:\n• Você sabe precisamente em que direção ele está.\n• Quando causar dano a esse alvo, ele deve marcar 1 Ponto de Fadiga.\n• Quando erra um ataque contra ele, você pode encerrar sua Marca da Presa para rolar seus Dados de Dualidade novamente."
  ],
  "subs": [
   {
    "name": "Vínculo Bestial",
    "en": "Beastbound",
    "focus": "Especialista em lutar ao lado de um companheiro animal. Seu foco é desenvolver essa parceria, combinando ataques e habilidades com seu aliado.",
    "power": "Companheiro Animal: você tem um companheiro animal à sua escolha (a critério do mestre). Ele estará ao seu lado a não ser que você ordene o contrário.\nUse a ficha de companheiro animal. Quando seu personagem subir de nível, escolha também uma das opções de aumento de nível na ficha do seu companheiro."
   },
   {
    "name": "Desbravador",
    "en": "Wayfinder",
    "focus": "Especialista em perseguir e eliminar presas. Seu foco é rastrear adversários, explorar terrenos e realizar ataques precisos e perigosos.",
    "power": "Predador Implacável: quando fizer uma rolagem de dano, você pode marcar 1 Ponto de Fadiga para receber um bônus de +1 na Proficiência. Além disso, quando você causa dano grave a um adversário, ele deve marcar 1 Ponto de Fadiga.\n\nAvante: quando estiver viajando para um lugar que já visitou, ou se tiver um objeto que já esteve nesse lugar, você pode identificar o caminho mais curto e direto até esse destino."
   }
  ]
 },
 "serafim": {
  "id": "serafim",
  "name": "Serafim",
  "en": "Seraph",
  "color": "#f2ddac",
  "domains": [
   "Esplendor",
   "Valor"
  ],
  "ev": 9,
  "hp": 7,
  "spell": "Força",
  "traits": [
   0,
   2,
   0,
   1,
   1,
   -1
  ],
  "gear": [
   "Machado sagrado",
   "Escudo redondo",
   "Cota de malha"
  ],
  "items": [
   "Conjunto de oferendas",
   "Símbolo da divindade"
  ],
  "examples": [
   "Curandeiro do templo",
   "Peregrino juramentado",
   "Guardião de relíquias",
   "Devoto da aurora",
   "Exorcista itinerante",
   "Mensageiro do santuário",
   "Sacerdote de campanha",
   "Protetor dos peregrinos",
   "Iniciado dos oráculos",
   "Condutor de ritos fúnebres",
   "Intérprete de presságios",
   "Cavaleiro da ordem solar"
  ],
  "focus": "Poder divino, cura, proteção e combate sagrado. O Serafim é um guerreiro abençoado por uma divindade, capaz de proteger aliados e enfrentar inimigos com poderes sobrenaturais.",
  "hope": "Alicerce da Vida: gaste 3 Pontos de Esperança para recuperar 1 Ponto de Vida de um aliado Próximo.",
  "features": [
   "Dados de Oração: No início de cada sessão, role um número de d4 igual ao atributo de conjuração de sua subclasse e coloque-os sobre o espaço apropriado na ficha de personagem. Eles são seus Dados de Oração. Você pode gastar qualquer número de Dados de Oração para auxiliar a si mesmo ou um aliado até o alcance Distante. Você pode usar o valor de um dado gasto para reduzir o dano sofrido, somá-lo ao resultado de uma rolagem após ela ser feita ou receber um número de Esperança igual ao resultado. No fim de cada sessão, Dados de Oração não utilizados são perdidos."
  ],
  "subs": [
   {
    "name": "Portador Divino",
    "en": "Divine Wielder",
    "focus": "Especialista em utilizar uma arma imbuída de poder divino. Seu foco é dominar o campo de batalha com ataques poderosos e habilidades sagradas.",
    "power": "Arma Espiritual: quando você tem equipada uma arma com alcance Corpo a Corpo ou Muito Próximo, ela pode voar da sua mão para atacar um adversário Proximo, retornando para você em seguida. Você pode marcar 1 Ponto de Fadiga para escolher um adversário adicional dentro do alcance como alvo, usando o mesmo teste de ataque.\n\nToque Piedoso: uma vez por descanso longo, toque uma criatura para que ela recupere 2 PV ou 2 Pontos de Fadiga."
   },
   {
    "name": "Sentinela Alada",
    "en": "Winged Sentinel",
    "focus": "Especialista em combate aéreo. Seu foco é utilizar asas sobrenaturais para voar, alcançar posições vantajosas e realizar ataques devastadores vindos do céu.",
    "power": "Asas de Luz: você pode voar e, enquanto estiver voando, pode:\n• Marcar 1 Ponto de Fadiga para pegar e carregar uma criatura voluntária aproximadamente do seu tamanho ou menor;\n• Gastar 1 Ponto de Esperança para causar 1d8 de dano adicional em um ataque bem-sucedido."
   }
  ]
 },
 "feiticeiro": {
  "id": "feiticeiro",
  "name": "Feiticeiro",
  "en": "Sorcerer",
  "color": "#bfb4ef",
  "domains": [
   "Arcano",
   "Meia-Noite"
  ],
  "ev": 10,
  "hp": 6,
  "spell": "Instinto",
  "traits": [
   0,
   -1,
   1,
   2,
   1,
   0
  ],
  "gear": [
   "Cajado duplo",
   "",
   "Gibão"
  ],
  "items": [
   "Orbe sussurrante",
   "Relíquia de família"
  ],
  "examples": [
   "Nascido na tempestade",
   "Sensível ao sobrenatural",
   "Herdeiro da chama",
   "Sobrevivente da fenda",
   "Aprendiz de um espírito",
   "Filho das marés",
   "Intérprete de auras",
   "Caçador de anomalias",
   "Marcado por um raio",
   "Médium de aldeia",
   "Artista de ilusões",
   "Tecelão de brumas"
  ],
  "focus": "Magia inata, manipulação de energia e poderes sobrenaturais. Diferentemente dos magos, os feiticeiros possuem uma conexão natural com a magia, utilizando seu poder de maneira instintiva.",
  "hope": "Magia Volátil: gaste 3 Pontos de Esperança para rolar novamente uma quantidade qualquer de dados de dano em um ataque que causa dano mágico.",
  "features": [
   "Sentido Arcano: Você pode sentir a presença de objetos e pessoas com magia quando estão Próximos.",
   "Ilusão Menor: Faça um teste de conjuração (10). Em um sucesso, você cria uma ilusão visual em alcance Próximo. Ela não pode ultrapassar seu tamanho. Essa ilusão parece convincente a qualquer um que esteja Próximo ou mais distante.",
   "Canalizar Poder Bruto: Uma vez por descanso longo, você pode colocar uma carta de domínio de sua mão na reserva e escolher entre:\n• Receber Esperança igual ao nível da carta.\n• Aprimorar um feitiço que cause dano, recebendo um bônus na rolagem de dano igual ao dobro do nível da carta."
  ],
  "subs": [
   {
    "name": "Origem Elemental",
    "en": "Elemental Origin",
    "focus": "Especialista em canalizar a magia de um elemento específico. Seu foco é incorporar propriedades elementais e utilizar esse poder para modificar suas capacidades.",
    "power": "Elementalista: escolha um dos seguintes elementos na criação de personagem: água, ar, fogo, relâmpago, terra.\nVocê pode moldar esse elemento para causar efeitos inofensivos. Além disso, ao gastar 1 Ponto de Esperança e descrever como seu controle sobre esse elemento ajuda em um teste que você esteja prestes a fazer, você recebe um bônus de +2 nesse teste ou um bônus de +3 na rolagem de dano."
   },
   {
    "name": "Origem Primordial",
    "en": "Primal Origin",
    "focus": "Especialista em manipular a própria energia mágica. Seu foco é ampliar a versatilidade das magias, modificando seus efeitos e potencializando suas conjurações.",
    "power": "Manipular Magia: sua herança primordial permite que você altere a própria essência da magia. Após conjurar um feitiço ou atacar com uma arma que causa dano mágico, você pode marcar 1 Ponto de Fadiga para fazer um dos seguintes:\n• Estender o alcance do ataque ou feitiço em um passo (por exemplo, de Muito Próximo para Próximo)\n• Receber um bônus de +2 no resultado do teste\n• Dobrar um dado de dano à sua escolha\n• Acertar um alvo adicional dentro do alcance"
   }
  ]
 },
 "mago": {
  "id": "mago",
  "name": "Mago",
  "en": "Wizard",
  "color": "#9fcbea",
  "domains": [
   "Códice",
   "Esplendor"
  ],
  "ev": 11,
  "hp": 5,
  "spell": "Conhecimento",
  "traits": [
   -1,
   0,
   0,
   1,
   1,
   2
  ],
  "gear": [
   "Cajado grande",
   "",
   "Armadura de couro"
  ],
  "items": [
   "Livro em tradução",
   "Pequeno elemental inofensivo"
  ],
  "examples": [
   "Tradutor de runas",
   "Aprendiz do observatório",
   "Arquivista da torre",
   "Restaurador de grimórios",
   "Alquimista de campo",
   "Investigador de maldições",
   "Tutor da corte",
   "Cartógrafo astral",
   "Estudioso de portais",
   "Escriba de pergaminhos",
   "Historiador de ruínas",
   "Pesquisador de artefatos"
  ],
  "focus": "Conhecimento arcano, estudo de magias e versatilidade mágica. O Mago utiliza preparação e conhecimento para resolver problemas, controlar situações e lançar feitiços poderosos.",
  "hope": "Não Dessa Vez: gaste 3 Pontos de Esperança para forçar um adversário Distante ou mais próximo a refazer um teste de ataque ou uma rolagem de dano.",
  "features": [
   "Padrões Estranhos: Escolha um número de 1 a 12. Ao rolar esse número em um Dado do Destino, receba 1 Ponto de Esperança ou recupere 1 Ponto de Fadiga. Você pode mudar o número escolhido durante um descanso longo.",
   "Prestidigitação: Você pode executar efeitos mágicos sutis e inofensivos à vontade. Por exemplo, você pode mudar a cor de um objeto, criar um cheiro, acender uma vela, fazer um pequeno objeto flutuar, iluminar uma sala ou consertar um objeto pequeno."
  ],
  "subs": [
   {
    "name": "Escola do Conhecimento",
    "en": "School of Knowledge",
    "focus": "Especialista em estudos arcanos e investigação. Seu foco é adquirir informações, compreender mistérios e utilizar conhecimento para superar desafios.",
    "power": "Promissor: pegue uma carta de domínio adicional, do seu nível ou inferior, de um domínio ao qual você tenha acesso.\n\nAdepto: quando usar uma Experiência, você pode marcar 1 PF em vez de gastar 1 Ponto de Esperança. Se o fizer, dobre seu modificador de Experiência para essa rolagem."
   },
   {
    "name": "Escola da Guerra",
    "en": "School of War",
    "focus": "Especialista em magia de combate. Seu foco é utilizar feitiços ofensivos de maneira eficiente, aumentando seu potencial destrutivo durante confrontos.",
    "power": "Mago de Batalha: você concentrou seus estudos para se tornar uma força insuperável no campo de batalha. Receba 1 Ponto de Vida adicional.\n\nEncare o Medo: ao ter sucesso com Medo em um teste de ataque, você causa 1d10 de dano mágico adicional."
   }
  ]
 }
};
const ancestries = {
 "Anão": [
  "Pele Espessa: quando sofre dano leve, você pode marcar 2 Pontos de Fadiga em vez de marcar 1 Ponto de Vida.",
  "Vigoroso: gaste 3 Pontos de Esperança para reduzir à metade o dano físico sofrido."
 ],
 "Clank": [
  "Projeto Intencional: decida quem construiu você e para que propósito. Durante a criação de personagem, escolha uma de suas Experiências que seja mais alinhada a esse propósito e receba um bônus permanente de +1 nela.",
  "Eficiente: ao fazer um descanso curto, você pode escolher um movimento de descanso longo em vez de uma de descanso curto."
 ],
 "Drakona": [
  "Escamas: suas escamas servem como proteção natural. Quando sofrer dano grave, você pode marcar 1 Ponto de Fadiga para marcar 1 Ponto de Vida a menos.",
  "Sopro Elemental: escolha um elemento para seu sopro (como eletricidade, fogo ou gelo). Você pode usar esse sopro contra um alvo ou grupo de alvos Muito Próximo, tratando-o como uma arma que usa Instinto e causa d8 de dano mágico com sua Proficiência."
 ],
 "Elfo": [
  "Reação Rápida: marque 1 Ponto de Fadiga para receber vantagem em um teste de reação.",
  "Transe Celestial: durante um descanso, você pode entrar em um transe celestial para escolher um movimento de repouso adicional."
 ],
 "Fada": [
  "Testar a Sorte: uma vez por sessão, após você ou um aliado voluntário Próximo fazer um teste, você pode gastar 3 Pontos de Esperança para rolar novamente os Dados de Dualidade.",
  "Asas: você pode voar. Enquanto estiver voando, e após um adversário atacar você, você pode marcar 1 Ponto de Fadiga para receber um bônus de +2 na Evasão contra esse ataque."
 ],
 "Fauno": [
  "Salto Caprino: você pode saltar para qualquer ponto no alcance Próximo como se estivesse usando seu movimento normal, o que lhe permite transpor obstáculos, atravessar fendas no solo ou escalar barreiras com facilidade.",
  "Coice: quando você acerta um ataque contra um alvo Corpo a Corpo, você pode marcar 1 Ponto de Fadiga para dar um coice, causando 2d6 de dano adicional. Ao fazer isso, você empurra o adversário ou a si mesmo para um ponto em alcance Muito Próximo."
 ],
 "Firbolg": [
  "Investida: ao obter sucesso em um teste de Agilidade para se movimentar do alcance Distante ou Muito Distante para Corpo a Corpo a um ou mais alvos, você pode marcar 1 Ponto de Fadiga para causar 1d12 de dano físico a todos os alvos em alcance Corpo a Corpo.",
  "Inabalável: quando for marcar 1 Ponto de Fadiga, role 1d6. Se tirar 6, não o marque."
 ],
 "Fungril": [
  "Conexão Fungril: faça um teste de Instinto (12) para conversar com outros membros de sua ancestralidade por meio da rede micelial. Em um sucesso, você pode se comunicar a qualquer distância.",
  "Vínculo Mortal: enquanto estiver tocando um cadáver que tenha morrido recentemente, você pode marcar 1 Ponto de Fadiga para extrair dele uma memória relacionada a uma emoção ou sensação específica à sua escolha."
 ],
 "Galapa": [
  "Carapaça: você recebe um bônus nos seus limiares de dano igual à sua Proficiência.",
  "Retração: marque 1 Ponto de Fadiga para entrar na sua carapaça. Enquanto estiver dentro dela, você tem resistência a dano físico, desvantagem em testes e não pode se mover."
 ],
 "Gigante": [
  "Resistência: receba 1 Ponto de Vida adicional durante a criação de personagem.",
  "Alcance: trate qualquer arma, talento, magia ou outra habilidade com alcance Corpo a Corpo como se ela tivesse alcance Muito Próximo."
 ],
 "Goblin": [
  "Passo Firme: você ignora desvantagem em testes de Agilidade.",
  "Cheiro de Perigo: uma vez por descanso, marque 1 Ponto de Fadiga para forçar um adversário a fazer novamente um teste de ataque contra você ou um aliado Muito Próximo."
 ],
 "Humano": [
  "Resiliência: receba 1 Ponto de Fadiga adicional durante a criação de personagem.",
  "Adaptabilidade: ao rolar uma falha em um teste que usou uma de suas Experiências, você pode marcar 1 Ponto de Fadiga para fazer a rolagem novamente."
 ],
 "Infernis": [
  "Destemido: quando rolar com Medo, você pode marcar 2 Pontos de Fadiga para rolar com Esperança em vez disso.",
  "Aspecto Apavorante: você tem vantagem em testes para intimidar criaturas hostis."
 ],
 "Katari": [
  "Instinto Felino: ao fazer uma teste de Agilidade, você pode gastar 2 Pontos de Esperança para rolar seu Dado de Esperança novamente.",
  "Garras Retráteis: faça um teste de Agilidade para arranhar um alvo Corpo a Corpo. Em um sucesso, ele fica temporariamente Vulnerável."
 ],
 "Orc": [
  "Robusto: quando você tem apenas 1 Ponto de Vida restante, ataques contra você têm desvantagem.",
  "Presas: quando acerta um ataque contra um alvo Corpo a Corpo, você pode gastar 1 Ponto de Esperança para perfurá-lo com suas presas, causando 1d6 de dano adicional."
 ],
 "Pequenino": [
  "Talismã da Sorte: no início de cada sessão, todos os membros de seu grupo recebem 1 Ponto de Esperança.",
  "Senso de Direção: ao rolar 1 no Dado de Esperança, você pode rolá-lo novamente."
 ],
 "Quacho": [
  "Anfíbio: você pode respirar e se movimentar naturalmente debaixo d’água.",
  "Linguarudo: você pode usar sua língua comprida para agarrar coisas Próximas. Marque 1 Ponto de Fadiga para usá-la como uma arma de Acuidade com alcance Próximo que causa d12 de dano físico com sua Proficiência."
 ],
 "Símio": [
  "Escalador Natural: você tem vantagem em testes de Agilidade envolvendo equilibrar-se e escalar.",
  "Ágil: você recebe um bônus permanente de +1 na Evasão durante a criação de personagem."
 ]
};
const communities = {
 "Aristocrática": "Privilégio: você tem vantagem em testes para se relacionar com nobres, negociar preços ou se aproveitar de sua reputação para conseguir o que quer.",
 "Disciplinada": "Princípios: anote três ditados ou valores com os quais você cresceu. Uma vez por descanso, ao descrever como você incorpora um destes princípios na seu movimento atual, você pode jogar 1d20 como seu Dado de Esperança.",
 "Erudita": "Culto: você tem vantagem em testes que envolvem cultura, história ou política de um lugar ou pessoa importante.",
 "Fora da lei": "Malandro: você tem vantagem em testes para negociar com criminosos, perceber mentiras ou encontrar um lugar seguro para se esconder.",
 "Marítima": "Conhecer a Maré: você pode sentir o fluxo da vida. Ao rolar com Medo, coloque 1 marcador na sua carta de comunidade. Você pode acumular um número de marcadores igual ao seu nível. Antes de fazer um teste, gaste um número qualquer desses marcadores para receber um bônus de +1 a cada marcador gasto. No fim de cada sessão, marcadores não utilizados são perdidos.",
 "Montanhesa": "Firme: você tem vantagem em testes para cruzar abismos e saliências, orientar-se em ambientes inóspitos e usar seus conhecimentos de sobrevivência.",
 "Nômade": "Mochila de Nômade: adicione uma mochila de nômade ao seu inventário. Uma vez por sessão, você pode gastar 1 Ponto de Esperança para tirar um item mundano e útil para a situação de dentro dela. Colabore com o mestre ao definir este item.",
 "Silvestre": "Pés Leves: seu movimento é naturalmente silencioso. Você tem vantagem em testes para se mover sem ser ouvido.",
 "Subterrânea": "Habituado à Penumbra: você tem vantagem em testes para se esconder, investigar ou perceber detalhes em áreas de penumbra ou sombra forte."
};
const origins = {
 "Anão": "Anões são conhecidos como humanoides baixos com tipo corporal quadrado, musculatura densa e cabelo espesso.",
 "Clank": "Clanks são seres mecânicos sencientes, construídos de uma variedade de materiais, como madeira, metal e pedra.",
 "Drakona": "Drakonas lembram dragões humanoides sem asas, com um poderoso sopro elemental.",
 "Elfo": "Elfos são humanoides altos, com orelhas pontudas e sentidos apurados.",
 "Fada": "Fadas são humanoides alados com traços insetoides.",
 "Fauno": "Faunos lembram cabras humanoides, com cascos fendidos, chifres curvados e pupilas quadradas.",
 "Firbolg": "Firbolgs são humanoides com características bovinas, normalmente reconhecidos pelo focinho largo e orelhas compridas e caídas.",
 "Fungril": "Fungris parecem cogumelos humanoides.",
 "Galapa": "Galapas lembram tartarugas antropomórficas, com carapaças largas e arredondadas nas quais podem entrar.",
 "Gigante": "Gigantes são humanoides descomunais, com braços longos, ombros largos e uma quantidade de olhos variando de um a três.",
 "Goblin": "Goblins são humanoides pequenos facilmente reconhecidos por seus grandes olhos e enormes orelhas membranosas.",
 "Humano": "Humanos são facilmente reconhecidos por suas mãos habilidosas, orelhas arredondadas e resistência corporal.",
 "Infernis": "Infernis são humanoides com chifres, caninos afiados e orelhas pontiagudas.",
 "Katari": "Kataris são humanoides felinos com garras retráteis, pupilas fendidas verticalmente e orelhas triangulares acima da cabeça.",
 "Orc": "Orcs são humanoides distintos por feições quadradas e protuberantes presas mandibulares, semelhantes às dos javalis.",
 "Pequenino": "Halflings são pequenos humanoides com grandes pés peludos e proeminentes orelhas arredondadas.",
 "Quacho": "Quachos lembram sapos antropomórficos, com olhos protuberantes e mãos e pés membranosos.",
 "Símio": "Símios são primatas antropomórficos, de membros compridos e pés preênseis.",
 "Aristocrática": "Integrar uma comunidade aristocrática significa que você está acostumado a uma vida de elegância, opulência e prestígio na alta sociedade.",
 "Disciplinada": "Integrar uma comunidade disciplinada significa que você vem de um povo que se concentra em disciplina ou fé.",
 "Erudita": "Integrar uma comunidade erudita significa que você vem de uma sociedade que favorece grandes feitos acadêmicos ou políticos.",
 "Fora da lei": "Integrar estas comunidades significa que você vem de um meio que age às margens da lei, composto por todo tipo de criminosos, trapaceiros e vigaristas.",
 "Marítima": "Integrar uma comunidade marítima significa que você já viveu próximo ou dentro de um grande corpo d'água.",
 "Montanhesa": "Integrar uma comunidade montanhesa significa que você chama os picos e penhascos de lar.",
 "Nômade": "Integrar uma comunidade nômade significa que você vive ou já viveu viajando, renunciando um lar permanente e conhecendo diversas culturas.",
 "Silvestre": "Integrar uma comunidade silvestre significa que você já viveu nas profundezas da floresta.",
 "Subterrânea": "Integrar uma comunidade subterrânea significa que você cresceu abaixo da superfície."
};
const traits=['Agilidade','Força','Acuidade','Instinto','Presença','Conhecimento'];
const actions=['Correr, saltar e se equilibrar','Agarrar, erguer e romper','Manipular, esconder-se e manobrar','Perceber, pressentir e rastrear','Convencer, encantar e enganar','Investigar, recordar e interpretar'];
const baseItems=['Tocha','15 m de corda','Suprimentos básicos','Um punhado de ouro'];
const potions=['Poção menor de vida','Poção menor de vigor'];
const domainEN={'Sábio':'Sage','Arcano':'Arcana','Osso':'Bone','Graça':'Grace','Códice':'Codex','Lâmina':'Blade','Meia-Noite':'Midnight','Valor':'Valor','Esplendor':'Splendor'};

