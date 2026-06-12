// ============================================================
// GAME DATA - 10 Anos de Nós
// ============================================================

const PHOTOS = {
  year3: [
    "Photos.py/WhatsApp Image 2019-05-26 at 18.18.27 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.18.33 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.18.34 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.18.37.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.20.17.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.20.17 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.20.29.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.22.35.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.12 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.12 (3).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.19 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.20.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.20 (1).jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.26.21.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.27.23.jpeg",
    "Photos.py/WhatsApp Image 2019-05-26 at 18.27.26.jpeg",
    "Photos.py/20191020_085617.jpg",
    "Photos.py/20191222_112705.jpg",
  ],
  year4: [
    "Photos.py/Screenshot_20200327-124506.png",
    "Photos.py/Screenshot_20200412-141643.png",
    "Photos.py/Screenshot_20201105-232933.png",
  ],
  year5: [
    "Photos.py/IMG_20210106_164836_949.jpg",
    "Photos.py/IMG_20210106_164836_951.jpg",
    "Photos.py/IMG_20210106_164959_795.jpg",
    "Photos.py/IMG_20210107_094922_271.jpg",
    "Photos.py/IMG-20210307-WA0010.jpg",
  ],
  year10: [
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.54.jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.54 (1).jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.54 (2).jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.54 (3).jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.55.jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.55 (1).jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.55 (2).jpeg",
    "Photos.py/WhatsApp Image 2026-06-12 at 12.40.55 (3).jpeg",
  ]
};

const ALL_PHOTOS = [
  ...PHOTOS.year3,
  ...PHOTOS.year4,
  ...PHOTOS.year5,
  ...PHOTOS.year10,
];

// ============================================================
// TIMELINE DATA
// ============================================================
const TIMELINE = [
  {
    year: 1,
    period: "2016",
    icon: "🚉",
    title: "O Michael e os Trens Perdidos",
    color: "#c9a84c",
    summary: `Nos encontrávamos na estação da Mooca e chamávamos aquele lugar de "Michael" por causa de um desenho do Michael Jackson na parede em frente ao banco onde ficávamos. Ali você me deu seu primeiro beijo. Depois do trabalho ficávamos deixando o trem passar, vez após vez, porque nenhum de nós dois queria ir embora. Sempre falávamos: "No próximo a gente vai" — mas nunca íamos. Foi um ano de descobertas, cartas de amor escritas à mão e um amor que crescia silenciosamente entre uma estação e outra.`,
    message: "Foi ali que tudo começou.",
    mood: "discovery",
    photos: [],
    details: [
      "Primeiro encontro na estação da Mooca",
      "O banco do Michael Jackson — nosso lugar",
      "Primeiro beijo",
      "Trens que passavam enquanto ficávamos...",
      "Cartas de amor escritas à mão",
      "Descobertas e crescimento juntos"
    ]
  },
  {
    year: 2,
    period: "2017",
    icon: "✝️",
    title: "O Ano em que Deus Entrou na História",
    color: "#8b1a2a",
    summary: `Mantínhamos praticamente a mesma rotina, mas com mais maturidade. Do nada você chegou e disse: "Arruma sua mala, vamos à praia!" — e foi incrível. Eu estava desempregado e mal, mas você esteve do meu lado, me apoiou, me deu força. Eu te encontrava direto no seu trabalho no Bradesco. Foi uma época muito romântica — já falávamos em casamento. Eu comecei o curso de Segurança do Trabalho. Me batizei e reconheci Jesus como meu Salvador. Me inspirei em você — Deus se apresentou a mim através de você, e eu não resisti ao amor do Senhor. Fiquei admirado te vendo cantar. E no fim do ano, fizemos nossa primeira viagem a Campos do Jordão — um momento inesquecível.`,
    message: "Foi o ano em que Deus começou a escrever nossa história conosco.",
    mood: "faith",
    photos: [],
    details: [
      "Viagem surpresa para a praia",
      "Apoio durante o desemprego",
      "Encontros no Bradesco",
      "Planos de casamento",
      "Batismo e conversão",
      "Primeira viagem a Campos do Jordão"
    ]
  },
  {
    year: 3,
    period: "2018–2019",
    icon: "💍",
    title: "Quando Tudo Parecia Impossível",
    color: "#9b59b6",
    summary: `Começamos a planejar de verdade o casamento, mas sem grana e sem perspectiva. Eu estava na Atento como telemarketing, você no Bradesco como assistente de SAC. Com pouco dinheiro, construímos o banheiro da casa — apenas encanamento e espaço para vaso, mas foi uma conquista. Tivemos um término de horas — no dia seguinte já voltamos porque não conseguíamos ficar longe um do outro. A música do nosso retorno foi "Only Hope". Você entrou no Santander. Em meados de 2019 assinamos o contrato com o Buffet Brilho de Luz com a cara e a coragem, marcamos para 05/12/2020 e fizemos um empréstimo de 20 mil para construir nossa casa na casa da sua mãe e comprar móveis. A Irmã Mirtes profetizou que escrevêssemos o que queríamos no nosso casamento e levou ao monte para orar — ela recebeu que Deus abençoaria cada detalhe.`,
    message: "Não tínhamos dinheiro. Mas tínhamos fé.",
    mood: "struggle",
    photos: PHOTOS.year3,
    details: [
      "Planejamento do casamento sem recursos",
      "Construção do banheiro",
      "Término de horas — e o retorno com Only Hope",
      "Assinatura do contrato com o Buffet Brilho de Luz",
      "Empréstimo de 20 mil para construir a casa",
      "Profecia da Irmã Mirtes"
    ]
  },
  {
    year: 4,
    period: "2020",
    icon: "🕊️",
    title: "O Ano da Promessa",
    color: "#2ecc71",
    summary: `Pandemia. Incertezas. O buffet havia fechado. Mas continuamos firmes, acreditando na promessa. Construímos a casa com milagres financeiros: conseguimos descontos absurdos nos materiais devido à pandemia. Tivemos ansiedade e depressão sérias — mas vimos a mão de Deus mover a nosso favor constantemente. Não tínhamos aliança — eu sem crédito algum. Você correu pelas casas de alianças e conseguiu crédito parcial, mas faltavam R$400. A bisa enviou exatamente R$400 como presente sem saber que precisávamos. A laje foi enchida sem termos o dinheiro — esperávamos o 13° cair. O 13° foi pago completo exatamente às 15h50, e os caras terminaram de encher a laje às 16h. No chá de panela, as madrinhas se uniram e pagaram o casamento para nós — contataram o buffet que aceitou continuar. Em 05/12/2020, do jeito que escrevemos na carta, nosso casamento aconteceu. Inesquecível.`,
    message: "Quando não havia caminho, Deus abriu portas.",
    mood: "miracle",
    photos: PHOTOS.year4,
    details: [
      "Pandemia — construção continua com fé",
      "Milagres financeiros nos materiais",
      "A bisa e os R$400 no momento exato",
      "O 13° caindo às 15h50 — laje sendo enchida às 16h",
      "Chá de panela e madrinhas que pagaram o casamento",
      "05/12/2020 — do jeito que escrevemos na carta"
    ]
  },
  {
    year: 5,
    period: "2021",
    icon: "🏠",
    title: "Nossa Primeira Casa",
    color: "#f39c12",
    summary: `O primeiro ano de casados foi bom demais. Passeávamos muito, íamos direto ao cinema, ao shopping — em todo lugar diferente lá estávamos nós dois. Compramos nosso primeiro carro: o Fiat Uno. Já não éramos apenas namorados — éramos uma família.`,
    message: "Já não éramos apenas namorados. Éramos uma família.",
    mood: "joy",
    photos: PHOTOS.year5,
    details: [
      "Primeiro ano de casados",
      "Cinema, shopping, passeios",
      "Primeiro carro: Fiat Uno",
      "Construindo nossa rotina juntos"
    ]
  },
  {
    year: 6,
    period: "2022",
    icon: "🙏",
    title: "Fé em Meio à Espera",
    color: "#3498db",
    summary: `Saí da Atento e entrei no QuintoAndar, mas saí em 6 meses pois a empresa era instável. Veio o desemprego. Fui trabalhar como ator interpretando Jesus na igreja — aprendi muito ali. Você trabalhava firme, crescia e me apoiava. Fui a 8 processos seletivos: 4 fecharam sem resposta, 4 reprovei. Um pastor me disse: "Deus está te vendo — Ele cuida de você e de sua família."`,
    message: "Mesmo sem respostas, continuamos acreditando.",
    mood: "faith",
    photos: [],
    details: [
      "Saída da Atento → QuintoAndar",
      "Desemprego e busca por oportunidades",
      "Interpretando Jesus na igreja",
      "Encontros de casais",
      "8 processos seletivos",
      "A palavra do pastor"
    ]
  },
  {
    year: 7,
    period: "2023",
    icon: "🚪",
    title: "A Porta Certa",
    color: "#1abc9c",
    summary: `Em uma semana, meu amigo me indicou na Copag — empresa onde estou até hoje, já fazem 3 anos. Denovo o mover de Deus em nós. Recuperamos as finanças, viajamos para a praia, nossa rotina a dois ficava cada dia melhor. Cada dia eu não queria estar longe de casa — só queria estar com você.`,
    message: "Portas fechadas preparavam a porta certa.",
    mood: "breakthrough",
    photos: [],
    details: [
      "Indicação para a Copag pelo amigo",
      "Início de novo ciclo",
      "Recuperação financeira",
      "Viagem para a praia",
      "Rotina cada vez mais boa"
    ]
  },
  {
    year: 8,
    period: "2024",
    icon: "🏆",
    title: "Ano das Conquistas",
    color: "#e74c3c",
    summary: `Trocamos o Uno pelo Honda Fit. As coisas andaram ainda mais — fui promovido a analista em CS, você foi promovida à sua área atual. Saíamos para tudo que era evento diferente. Filmes, viagens, séries, experiências novas. A vida floresceu.`,
    message: "Os frutos começaram a aparecer.",
    mood: "flourishing",
    photos: [],
    details: [
      "Honda Fit",
      "Promoção para analista em CS",
      "Sua promoção para nova área",
      "Eventos, viagens, filmes e séries",
      "Vida florescendo"
    ]
  },
  {
    year: 9,
    period: "2025",
    icon: "💪",
    title: "Na Saúde e na Doença",
    color: "#e67e22",
    summary: `Você ficou doente — espasmos intensos, perdeu os movimentos do braço e da mão. Nos mudamos para a Mooca e assumimos um aluguel no escuro, em um passo de coragem. Cuidei de você com amor: banho, comida, cada detalhe. Foram os anos mais difíceis, mas superamos em Deus — Ele abençoou tanto na saúde quanto nas finanças. A medicação foi ajustada e você retomou sua rotina. Esse período fez nosso relacionamento ir a outro patamar: somos mais maduros, mais parceiros, mais inteiros um no outro.`,
    message: "O amor é permanecer quando tudo fica difícil.",
    mood: "resilience",
    photos: [],
    details: [
      "Espasmos e tratamento intenso",
      "Mudança para a Mooca — passo de fé",
      "Cuidados diários com amor",
      "Benção financeira e na saúde",
      "Medicação ajustada",
      "Relacionamento em outro patamar"
    ]
  },
  {
    year: 10,
    period: "2026",
    icon: "💑",
    title: "Escolhendo Um ao Outro",
    color: "#c9a84c",
    summary: `Mais maturidade. Mais amor. Mais parceria. Mais fé. Mais sonhos. Hoje, mesmo com um custo de vida alto, somos felizes. A fase da grana vai melhorar — eu creio. O mais importante é a nossa vida, é o nosso amor, é continuar escolhendo um ao outro todos os dias. E que esses 10 anos que vêm por aí sejam ainda mais incríveis que os últimos.`,
    message: "A melhor parte da nossa história não são os últimos 10 anos. É tudo o que ainda vamos viver juntos.",
    mood: "love",
    photos: PHOTOS.year10,
    details: [
      "Maturidade e parceria",
      "Fé que continua crescendo",
      "Sonhos novos e antigos",
      "Felicidade no dia a dia",
      "10 anos de escolher um ao outro"
    ]
  }
];

// ============================================================
// QUESTIONS DATA
// ============================================================
const CATEGORIES = [
  {
    id: "nossa-historia",
    name: "Nossa História",
    icon: "💑",
    color: "#8b1a2a",
    gradient: "linear-gradient(135deg, #8b1a2a, #c9a84c)",
    description: "As memórias que escrevem a nossa história",
    questions: [
      { text: "Em que estação de metrô nos conhecemos e onde ficávamos?", points: 150, challenge: "Conte a história completa do nosso primeiro encontro com voz de narrador de novela!" },
      { text: "Por que chamávamos aquele lugar de 'O Michael'?", points: 100, challenge: "Imite o Michael Jackson por 10 segundos para comemorar!" },
      { text: "O que fazíamos com os trens na estação?", points: 100, challenge: "Dramatize o momento de dizer adeus na estação sem conseguir ir embora." },
      { text: "Qual era nossa frase favorita na estação antes de ir embora?", points: 100, challenge: "Fale a frase com o máximo de drama possível!" },
      { text: "O que eu escrevia para você nos primeiros meses?", points: 120, challenge: "Escreva agora mesmo, em 60 segundos, um bilhete de amor à mão." },
      { text: "Para onde foi nossa viagem surpresa no Ano 2?", points: 100, challenge: "Reconstitua a cena do 'arruma sua mala' com dramatização!" },
      { text: "Onde eu ia te encontrar quando estava desempregado?", points: 100, challenge: "Descreva aqueles encontros como se fosse uma cena de filme romântico." },
      { text: "Qual música marcou o nosso retorno após o término?", points: 150, challenge: "Cante ou assovie pelo menos 10 segundos da música." },
      { text: "Em que ano e em qual data exata foi nosso casamento?", points: 150, challenge: "Reviva o dia do casamento — conte o momento mais emocionante." },
      { text: "Qual era o nome do nosso buffet?", points: 120, challenge: "Imite o momento em que chegamos no buffet 'com a cara e a coragem'." },
      { text: "Qual foi o valor do empréstimo que fizemos para construir nossa casa?", points: 100, challenge: "Descreva como foi construir a casa em 3 palavras que expressem o sentimento." },
      { text: "O que aconteceu com o 13° salário dela às 15h50?", points: 200, challenge: "Reconte o milagre da laje com o máximo de emoção possível." },
      { text: "O que a bisa enviou sem saber que precisávamos?", points: 200, challenge: "Descreva a reação de vocês quando receberam aquele presente inesperado." },
      { text: "O que as madrinhas fizeram de especial no chá de panela?", points: 200, challenge: "Agradeça às madrinhas como se estivesse no palco de um Oscar." },
      { text: "Qual profeta orou pelo nosso casamento?", points: 150, challenge: "Declare uma bênção sobre o casal agora, do jeito que vier do coração." },
      { text: "Qual foi nosso primeiro carro?", points: 100, challenge: "Imite a reação quando vimos o carro novo pela primeira vez!" },
      { text: "Para qual empresa fui indicado por um amigo em uma semana?", points: 100, challenge: "Agradeça ao amigo imaginário com um discurso de 30 segundos." },
      { text: "Para onde nos mudamos no Ano 9?", points: 100, challenge: "Descreva o que sentiu quando decidimos nos mudar 'no escuro'." },
      { text: "O que eu fazia por você quando você estava doente?", points: 200, challenge: "Olhe nos meus olhos e diga o que sentiu sendo cuidado(a) com tanto amor." },
      { text: "Qual carro compramos no Ano 8?", points: 100, challenge: "Faça o som do motor do Honda Fit com a boca!" },
      { text: "Em que empresa você trabalhou depois do QuintoAndar?", points: 100, challenge: "Conte sobre o período de desemprego em 3 emoções." },
      { text: "O que eu fazia na igreja durante o período difícil?", points: 120, challenge: "Represente uma cena de Jesus em 20 segundos!" },
      { text: "Quantos processos seletivos fiz durante o desemprego?", points: 100, challenge: "Reconstitua a tensão de esperar o resultado de um processo seletivo." },
      { text: "Qual foi nossa primeira viagem juntos para fora?", points: 150, challenge: "Descreva Campos do Jordão como se fosse a primeira vez — com os olhos de 2017." },
      { text: "O que a Laís fez para conseguir crédito para as alianças?", points: 150, challenge: "Imite a Laís correndo pelas casas de alianças com determinação total!" },
      { text: "O que aconteceu que nos fez perceber que éramos um para o outro durante o término?", points: 200, challenge: "Seja honesto(a): o que você sentia que não conseguia ir embora?" },
      { text: "Qual era o banco onde a Laís trabalhava no começo?", points: 80, challenge: "Faça uma declaração de amor com pelo menos 5 palavras relacionadas a banco." },
      { text: "O que eu estudei para tentar melhorar de vida no Ano 2?", points: 100, challenge: "Me ensine algo sobre Segurança do Trabalho agora (pode inventar)!" },
      { text: "O que aconteceu com a nossa rotina assim que nos casamos?", points: 120, challenge: "Liste 5 coisas que amamos fazer juntos e que representam nossa vida casada." },
      { text: "O que você me diria hoje se voltasse ao primeiro encontro na estação?", points: 250, challenge: "Fale como se estivesse no banco do Michael — olha nos meus olhos e fala." }
    ]
  },
  {
    id: "gratidao",
    name: "Gratidão",
    icon: "🙏",
    color: "#2c6e49",
    gradient: "linear-gradient(135deg, #2c6e49, #52b788)",
    description: "O que nos faz gratos um pelo outro",
    questions: [
      { text: "O que você mais admira em mim?", points: 150, challenge: "Diga 5 elogios olhando nos meus olhos sem parar." },
      { text: "Quando você se sentiu mais amado(a) por mim nesses 10 anos?", points: 200, challenge: "Reconstitua aquele momento como se estivesse vivendo agora." },
      { text: "O que eu faço que te traz paz e tranquilidade?", points: 150, challenge: "Feche os olhos, respire fundo e descreva aquela sensação de paz." },
      { text: "O que você aprendeu comigo ao longo desses 10 anos?", points: 200, challenge: "Ensina para mim agora a lição mais importante que eu te dei (sem palavras)." },
      { text: "Qual atitude minha mais te marcou positivamente?", points: 200, challenge: "Imite minha atitude que mais te marcou do jeito mais bonito que conseguir." },
      { text: "O que eu faço que te faz se sentir seguro(a)?", points: 150, challenge: "Me abraça agora por 1 minuto inteiro, sem soltar." },
      { text: "Qual foi o maior sacrifício que eu fiz por você?", points: 250, challenge: "Me olha nos olhos e diz: 'Eu vi o seu sacrifício e sou grato(a) porque...'" },
      { text: "O que eu faço que você não imagina sua vida sem?", points: 200, challenge: "Demonstra fisicamente essa coisa agora." },
      { text: "Como você me descreveria para alguém que nunca me conheceu?", points: 150, challenge: "Descreva em 60 segundos sem usar nenhum adjetivo físico." },
      { text: "O que você mudou em você por causa do nosso relacionamento?", points: 200, challenge: "Fale sobre essa mudança como se fosse um depoimento para um documentário." },
      { text: "Qual foi o momento em que mais se orgulhou de mim?", points: 200, challenge: "Levanta e aplaude de pé por 10 segundos." },
      { text: "Como eu te ajudei a crescer como pessoa?", points: 200, challenge: "Me diz uma coisa que você nunca me falou sobre o que eu faço por você." },
      { text: "Qual foi a vez que eu mais te surpreendeu positivamente?", points: 150, challenge: "Imite sua reação de surpresa do jeito que foi!" },
      { text: "O que você aprendeu sobre amor através da nossa história?", points: 200, challenge: "Define o que é amor em uma única frase que veio da nossa experiência." },
      { text: "Qual foi o gesto mais simples meu que mais te tocou?", points: 150, challenge: "Reproduz esse gesto agora, para mim." },
      { text: "O que você sente que só existe entre nós dois?", points: 250, challenge: "Descreve isso sem palavras — só com gestos e expressão." },
      { text: "Como nossa fé fortaleceu nosso relacionamento?", points: 200, challenge: "Ore juntos agora por um minuto, cada um em voz alta." },
      { text: "O que eu faço que te faz sentir especial no dia a dia?", points: 150, challenge: "Faz isso por mim agora mesmo." },
      { text: "O que você mais gostaria de me agradecer hoje?", points: 250, challenge: "Diz esse agradecimento de joelhos — como se fosse o mais sincero da vida." },
      { text: "Como você descreveria nossa parceria?", points: 150, challenge: "Me dê a mão e descreva nossa parceria em 3 palavras." },
      { text: "Qual foi o momento em que percebeu que éramos para a vida toda?", points: 250, challenge: "Conta esse momento como se estivesse num stage de teatro." },
      { text: "O que em mim te inspirou a ser uma pessoa melhor?", points: 200, challenge: "Escreve em um papel agora: 'Você me inspira porque...'" },
      { text: "O que você quer que eu saiba que nunca te disse?", points: 300, challenge: "Diz agora. Com coragem. Olhando nos meus olhos." },
      { text: "O que você agradece a Deus por mim?", points: 200, challenge: "Faz uma oração de gratidão por mim em voz alta — do coração." },
      { text: "Como eu estive presente no seu momento mais difícil?", points: 200, challenge: "Reconstitua aquele momento com detalhes emocionais." },
      { text: "O que você faria por mim que nunca fez?", points: 200, challenge: "Promete fazer dentro de 7 dias e define o dia agora." },
      { text: "Qual qualidade minha você mais admira na hora de enfrentar dificuldades?", points: 150, challenge: "Me olha como se eu tivesse passando por algo difícil e me dê suporte em 30 segundos." },
      { text: "O que eu faço inconscientemente que demonstra amor?", points: 150, challenge: "Faz isso por mim agora sem avisar o que é." },
      { text: "Qual foi a vez que eu fui seu herói ou heroína?", points: 200, challenge: "Me chame de herói(a) com a maior dramaticidade possível!" },
      { text: "Se você pudesse mudar uma coisa no jeito que me trato, o que seria?", points: 200, challenge: "Fala com gentileza e receba a resposta com amor." }
    ]
  },
  {
    id: "risadas",
    name: "Risadas",
    icon: "😂",
    color: "#b5601c",
    gradient: "linear-gradient(135deg, #b5601c, #f0a500)",
    description: "Os momentos que nos fazem gargalhar",
    questions: [
      { text: "Qual é a minha mania mais engraçada?", points: 100, challenge: "Imita essa mania por 30 segundos sem parar de rir." },
      { text: "Qual foi nossa situação mais aleatória e estranha juntos?", points: 150, challenge: "Reconstitui a situação completa com expressões e gestos." },
      { text: "Qual foi minha maior gafe ou vergonha?", points: 150, challenge: "Narra a história com voz de narrador de documentário da National Geographic." },
      { text: "O que eu faço que te deixa com vontade de rir?", points: 100, challenge: "Faz isso agora para ver se o outro ri mesmo!" },
      { text: "Qual é minha expressão favorita que você imita?", points: 100, challenge: "Imita minha expressão por 20 segundos." },
      { text: "Qual foi a vez que rimos tanto que choramos?", points: 150, challenge: "Tenta recontar aquela história sem rir — se rir, perde 50 pontos!" },
      { text: "O que é típico de mim que todo mundo sabe?", points: 100, challenge: "Imita esse jeito meu usando voz diferente da sua." },
      { text: "Qual foi a aventura mais nonsense que vivemos?", points: 150, challenge: "Conta com drama de novela mexicana — incluindo choro e música de fundo imaginária." },
      { text: "Qual é meu jeito de contar histórias?", points: 100, challenge: "Imita meu jeito de contar histórias por 1 minuto." },
      { text: "O que eu faço quando estou com sono que te faz rir?", points: 100, challenge: "Faz isso agora!" },
      { text: "Qual é meu jeito de dançar?", points: 100, challenge: "Dança do meu jeito por 30 segundos!" },
      { text: "Qual foi a vez que cheguei mais atrasado(a)?", points: 100, challenge: "Reconstitui a cena de chegar atrasado(a) com as desculpas mais absurdas." },
      { text: "Qual foi nosso maior mal-entendido que virou piada depois?", points: 150, challenge: "Reconstitui o mal-entendido dos dois lados — cada um faz o papel do outro." },
      { text: "Qual é minha frase mais repetida no dia a dia?", points: 100, challenge: "Fala a frase 5 vezes em tons diferentes: feliz, triste, dramático, sussurrando e gritando." },
      { text: "O que eu faço quando estou com raiva que na verdade é engraçado?", points: 100, challenge: "Imita essa raiva engraçada por 20 segundos." },
      { text: "Qual foi a vez que combinamos algo e deu tudo errado?", points: 150, challenge: "Conta como se fosse uma peça teatral, assumindo os dois papéis." },
      { text: "Como é minha reação quando assisto algo de terror?", points: 100, challenge: "Imita minha reação de susto por 30 segundos." },
      { text: "Qual é minha mania na hora de comer?", points: 100, challenge: "Imita o jeito que eu como algo que gosto muito." },
      { text: "Qual foi a selfie mais bizarra que tiramos juntos?", points: 100, challenge: "Tira agora a selfie mais ridícula possível e guarda de lembrança." },
      { text: "Como é minha cara quando acordo de manhã?", points: 100, challenge: "Faz minha cara de acordar agora por 10 segundos." },
      { text: "O que eu digo quando estou irritado(a) mas não quero admitir?", points: 100, challenge: "Imita esse modo 'irritadinho(a)' do começo ao fim." },
      { text: "Qual foi a vez que tentei fazer algo romântico e deu errado?", points: 150, challenge: "Reconstitui o plano romantic fail com toda a ingenuidade do momento." },
      { text: "Qual é minha reação quando algo não sai como eu planejei?", points: 100, challenge: "Imita minha reação de frustração do jeito mais dramático possível." },
      { text: "Qual foi nossa aventura mais improvável que aconteceu de verdade?", points: 150, challenge: "Conta a história como se fosse a sinopse de um filme." },
      { text: "O que acontece quando eu tento consertar algo em casa?", points: 100, challenge: "Dramatiza o improviso de conserto com som de ferramenta imaginária." },
      { text: "Qual foi minha compra mais aleatória ou inútil?", points: 100, challenge: "Faz o argumento de vendas para defender a compra com convicção total." },
      { text: "Como eu reajo quando alguém me estraga o final de um filme?", points: 100, challenge: "Imita essa reação com o máximo de drama possível." },
      { text: "Qual é meu show de um homem/mulher só quando estou sozinho(a) em casa?", points: 100, challenge: "Apresenta 30 segundos do show para o outro agora!" },
      { text: "O que acontece quando tento explicar uma tecnologia que não entendo?", points: 100, challenge: "Explica como funciona a internet sem entender nada — 30 segundos." },
      { text: "Qual é nossa piada interna que ninguém mais entende?", points: 200, challenge: "Conta a piada interna e o outro tem que rir no momento exato certo!" }
    ]
  },
  {
    id: "conhece-mesmo",
    name: "Conhece Mesmo?",
    icon: "🧠",
    color: "#1a3a8b",
    gradient: "linear-gradient(135deg, #1a3a8b, #4a90d9)",
    description: "Você realmente me conhece?",
    questions: [
      { text: "Qual é a minha comida favorita?", points: 100, challenge: "Responde em 5 segundos sem pensar!" },
      { text: "Qual é o meu maior sonho de vida?", points: 200, challenge: "Descreva meu sonho como se estivesse apresentando para um investidor." },
      { text: "Qual é o meu maior medo?", points: 150, challenge: "Conta como você me ajudaria se esse medo se tornasse real." },
      { text: "O que me deixa mais feliz no dia a dia?", points: 150, challenge: "Faz isso agora mesmo — o que me deixa feliz." },
      { text: "O que mais me estressa?", points: 150, challenge: "Me dá um conselho sincero de como lidar com isso." },
      { text: "Qual é minha série favorita?", points: 100, challenge: "Imita minha reação quando aparece uma cena dramática da série." },
      { text: "Qual é meu filme favorito?", points: 100, challenge: "Descreve minha cena favorita do filme como se fosse um narrador de trailer." },
      { text: "Qual é minha música favorita?", points: 100, challenge: "Tenta cantar o refrão da minha música favorita." },
      { text: "Qual é minha cor favorita?", points: 80, challenge: "Encontra 3 objetos dessa cor em 30 segundos." },
      { text: "Qual é minha lembrança mais feliz da infância que já te contei?", points: 200, challenge: "Reconstitui essa memória de infância como se fosse um conto." },
      { text: "O que eu faço quando estou triste?", points: 150, challenge: "Faz o que você faria para me animar agora." },
      { text: "Qual é meu maior defeito segundo você?", points: 200, challenge: "Fala com amor e encerra com: 'Mas eu te amo do mesmo jeito porque...'" },
      { text: "Qual é minha maior qualidade segundo você?", points: 150, challenge: "Me olha e descreve essa qualidade como se estivesse escrevendo meu elogio fúnebre (de um jeito bonito!)." },
      { text: "O que me envergonha?", points: 150, challenge: "Me conta uma vez que você me protegeu da vergonha." },
      { text: "Qual é minha maior insegurança?", points: 200, challenge: "Me diz agora o que você diria para essa insegurança desaparecer." },
      { text: "O que me faz chorar?", points: 150, challenge: "Me conta uma vez que você ficou ao meu lado quando chorei." },
      { text: "O que eu detesto fazer?", points: 100, challenge: "Promete fazer isso por mim essa semana." },
      { text: "O que eu mais gosto de fazer no fim de semana?", points: 100, challenge: "Planeja um fim de semana perfeito para mim em 2 minutos." },
      { text: "Qual é minha forma favorita de demonstrar amor?", points: 150, challenge: "Demonstra amor do meu jeito por 30 segundos." },
      { text: "Como eu prefiro receber amor?", points: 150, challenge: "Me ama do jeito que eu gosto por 1 minuto." },
      { text: "O que me motiva a continuar em dias difíceis?", points: 200, challenge: "Me motiva agora como se hoje fosse um dia difícil." },
      { text: "Qual é minha posição favorita para dormir?", points: 80, challenge: "Assume minha posição de dormir por 10 segundos." },
      { text: "O que eu faço primeiro quando chego em casa?", points: 100, challenge: "Imita minha chegada em casa com o maior realismo possível." },
      { text: "Qual é meu cheiro favorito?", points: 100, challenge: "Descreve esse cheiro de um jeito poético e bonito." },
      { text: "O que eu nunca faria por nada no mundo?", points: 150, challenge: "Conta uma história de quando eu fui testado(a) nessa questão." },
      { text: "Qual é minha memória mais especial de nós?", points: 250, challenge: "Me conta essa memória nos mínimos detalhes — eu ouço." },
      { text: "O que eu mais ouço no fone quando estou sozinho(a)?", points: 100, challenge: "Tenta cantar ou tatarear a música que você acha que ouço." },
      { text: "Qual é minha reação quando recebo um elogio?", points: 100, challenge: "Me dá um elogio agora e observa minha reação real." },
      { text: "O que me faz sentir seguro(a) e amado(a)?", points: 200, challenge: "Faz isso agora por pelo menos 2 minutos." },
      { text: "Qual foi o momento em que você mais me conheceu de verdade?", points: 250, challenge: "Conta esse momento como uma revelação — olhando nos meus olhos." }
    ]
  },
  {
    id: "futuro",
    name: "Futuro",
    icon: "🌟",
    color: "#5b2d8e",
    gradient: "linear-gradient(135deg, #5b2d8e, #c9a84c)",
    description: "O que ainda vamos construir juntos",
    questions: [
      { text: "Onde você imagina que estaremos daqui 5 anos?", points: 200, challenge: "Descreve nossa vida daqui a 5 anos como se fosse um story do Instagram." },
      { text: "Qual é a viagem dos sonhos que queremos fazer juntos?", points: 150, challenge: "Planeja os 3 primeiros dias dessa viagem agora." },
      { text: "O que ainda queremos construir juntos?", points: 200, challenge: "Escrevam juntos numa folha: 'Vamos construir...' — 5 coisas." },
      { text: "Como imagina nossa velhice?", points: 200, challenge: "Imite os dois com 80 anos tendo essa mesma conversa." },
      { text: "Qual é nosso maior sonho como casal?", points: 250, challenge: "Declara esse sonho em voz alta como se estivesse fazendo um voto." },
      { text: "O que você quer realizar que ainda não realizou?", points: 200, challenge: "Conta para mim e diz o que preciso fazer para te apoiar nesse sonho." },
      { text: "Qual é o próximo grande passo da nossa vida?", points: 200, challenge: "Defineam juntos uma data para dar o primeiro passo." },
      { text: "O que você quer viver comigo que ainda não vivemos?", points: 200, challenge: "Proponha isso agora — como e quando?" },
      { text: "Como imagina nosso aniversário de 20 anos juntos?", points: 150, challenge: "Escreve o convite para a festa dos 20 anos de relacionamento." },
      { text: "Qual é a meta financeira que queremos alcançar?", points: 150, challenge: "Cria um 'plano de 3 passos' para chegar lá." },
      { text: "O que você quer que eu nunca esqueça?", points: 250, challenge: "Me escreve isso agora em um papel para guardar." },
      { text: "Como quer estar profissionalmente daqui 5 anos?", points: 150, challenge: "Me conta esse plano como se fosse uma entrevista de emprego do futuro." },
      { text: "O que você quer que nosso amor se torne com os anos?", points: 250, challenge: "Descreve nosso amor daqui a 30 anos em uma metáfora bonita." },
      { text: "Qual experiência quer ter antes de envelhecer?", points: 200, challenge: "Me propõe essa experiência agora — quando e como?" },
      { text: "O que você quer melhorar no nosso relacionamento?", points: 250, challenge: "Fala com amor e recebe a resposta com abertura total." },
      { text: "Qual é o sonho que parece impossível mas você acredita?", points: 250, challenge: "Faz uma declaração de fé sobre esse sonho — como oração." },
      { text: "O que precisamos fazer diferente nos próximos 10 anos?", points: 200, challenge: "Cada um fala uma coisa — sem interromper o outro." },
      { text: "Qual é a palavra que define o que você quer para nós?", points: 200, challenge: "Faz um acrônimo com essa palavra — cada letra é uma intenção." },
      { text: "Qual tradição queremos criar na nossa família?", points: 150, challenge: "Propõe a tradição e quando começa — hoje, esse mês, esse ano?" },
      { text: "Como imagina nossas férias perfeitas no futuro?", points: 150, challenge: "Descreve as férias com tanta riqueza de detalhes que a outra pessoa sinta que está lá." },
      { text: "Qual aprendizado desses 10 anos vai guiar nosso próximo capítulo?", points: 250, challenge: "Fala isso como se fosse o discurso de formatura do relacionamento." },
      { text: "O que você prometeria agora para os próximos 10 anos?", points: 300, challenge: "Faz o voto. Olhando nos olhos. Do coração." },
      { text: "Qual é o lugar que você quer morar no futuro?", points: 150, challenge: "Descreve a casa dos seus sonhos em detalhes — onde fica, como é." },
      { text: "O que você imagina fazendo na aposentadoria?", points: 150, challenge: "Imite os dois aposentados fazendo aquilo juntos." },
      { text: "O que você quer aprender junto comigo que ainda não aprendemos?", points: 150, challenge: "Proponha o primeiro passo para aprender isso juntos ainda esse ano." },
      { text: "Como quer ser lembrado(a) por mim quando não estivermos mais juntos?", points: 250, challenge: "Fala isso com calma e com toda a verdade que tem dentro de você." },
      { text: "O que você quer que permaneça exatamente igual em nós?", points: 200, challenge: "Celebra isso: levanta, abraça e diz obrigado(a) por isso." },
      { text: "Qual é o maior legado que queremos deixar juntos?", points: 250, challenge: "Escrevam juntos a primeira frase desse legado agora." },
      { text: "Como você quer que nossa história continue sendo contada?", points: 250, challenge: "Conta o próximo capítulo — como ele começa." },
      { text: "Se você pudesse garantir uma coisa sobre nosso futuro, o que seria?", points: 300, challenge: "Faz essa garantia agora — como uma promessa selada." }
    ]
  },
  {
    id: "romance",
    name: "Romance",
    icon: "💋",
    color: "#8b1a2a",
    gradient: "linear-gradient(135deg, #8b1a2a, #f4b8c8)",
    description: "O amor que escolhemos viver todos os dias",
    questions: [
      { text: "Qual foi nosso encontro mais especial nesses 10 anos?", points: 200, challenge: "Reconstitua esse encontro agora, do começo ao fim." },
      { text: "O que ainda te encanta em mim depois de 10 anos?", points: 200, challenge: "Olha nos meus olhos e me fala isso sem parar de me olhar." },
      { text: "Qual momento guardaria para sempre na memória?", points: 200, challenge: "Descreve esse momento com todos os detalhes sensoriais — cheiro, cor, sensação." },
      { text: "Qual lembrança te faz sorrir só de pensar?", points: 150, challenge: "Pensa nessa memória agora e deixa o sorriso aparecer — eu quero ver." },
      { text: "O que eu faço que te faz se apaixonar de novo?", points: 200, challenge: "Faz isso por mim agora." },
      { text: "Qual foi nosso beijo mais especial?", points: 200, challenge: "Descreve aquele beijo com tanta riqueza de detalhes que eu revivo." },
      { text: "O que te fez perceber que estava apaixonado(a) por mim?", points: 250, challenge: "Volta àquele momento e me conta como se ainda estivesse lá." },
      { text: "Qual foi nosso momento mais romântico?", points: 200, challenge: "Reconstitui esse momento agora — do ambiente ao sentimento." },
      { text: "O que você sente quando nos abraçamos?", points: 150, challenge: "Me abraça agora e descreve o que sente em tempo real." },
      { text: "Qual é a coisa mais bonita que já me disse?", points: 200, challenge: "Me diz de novo — com a mesma intensidade." },
      { text: "O que eu faço que te faz sentir amado(a) sem precisar falar?", points: 200, challenge: "Faz isso agora para mim." },
      { text: "Qual foi o presente mais significativo que recebi de você?", points: 150, challenge: "Descreve o que esse presente representou com a mesma emoção do momento." },
      { text: "O que você pensou quando me viu pela primeira vez?", points: 200, challenge: "Descreve aquele primeiro olhar como um poema de 4 versos." },
      { text: "O que você sussurraria no meu ouvido agora?", points: 200, challenge: "Faz isso. Agora. Sussurrando mesmo." },
      { text: "Qual foi o momento em que mais se sentiu amado(a)?", points: 200, challenge: "Vive esse momento de novo — fecha os olhos e depois me conta." },
      { text: "O que você faria para me surpreender amanhã?", points: 200, challenge: "Faz o planejamento agora e compromete com uma data real." },
      { text: "Qual é o meu traço que te apaixona mesmo depois de tanto tempo?", points: 200, challenge: "Me mostra esse traço de mim que você ama — imita ou aponta." },
      { text: "Qual é a coisa mais romântica que já fizemos?", points: 200, challenge: "Reconstitui esse momento com voz suave e olhar apaixonado." },
      { text: "O que você sentiria se ficasse sem me ver por um mês?", points: 150, challenge: "Escreve em 1 minuto o que me mandaria no primeiro dia de saudade." },
      { text: "Qual é o gesto meu que mais te aquece o coração?", points: 150, challenge: "Faz esse gesto para mim agora." },
      { text: "O que eu faço que você chama de 'meu jeito'?", points: 100, challenge: "Imita meu jeito único por 30 segundos." },
      { text: "Qual canção te lembra de mim quando ouve?", points: 150, challenge: "Canta ou assovia alguns segundos dessa música." },
      { text: "O que você quer que eu saiba que te faz amar mais a cada dia?", points: 250, challenge: "Me fala isso agora — sem interrupção, sem pressa." },
      { text: "Qual é a frase que resume nosso amor?", points: 250, challenge: "Me fala essa frase olhando nos meus olhos." },
      { text: "Se nossa história fosse um filme, qual seria o título?", points: 150, challenge: "Faz o trailer do filme em 30 segundos com tudo que aconteceu." },
      { text: "O que te fez escolher ficar ao meu lado nos momentos difíceis?", points: 300, challenge: "Me conta com honestidade total — o que foi mais forte que a vontade de desistir?" },
      { text: "Qual foi a nossa noite mais especial juntos?", points: 200, challenge: "Descreve aquela noite em detalhes poéticos." },
      { text: "O que faria se eu chegasse em casa hoje com uma surpresa?", points: 150, challenge: "Demonstra sua reação de surpresa do jeito mais bonito." },
      { text: "Qual é a sensação de saber que sou seu para sempre?", points: 250, challenge: "Descreve essa sensação como se fosse uma obra de arte." },
      { text: "O que você mais ama em nós como casal?", points: 250, challenge: "Me abraça enquanto fala — não para de falar e não solta." }
    ]
  },
  {
    id: "quimica",
    name: "Química",
    icon: "🔥",
    color: "#8b4a1a",
    gradient: "linear-gradient(135deg, #8b4a1a, #e74c3c)",
    description: "A atração que nunca apagou",
    questions: [
      { text: "Qual roupa minha você mais gosta?", points: 100, challenge: "Descreve essa roupa em detalhes e por que ela te encanta." },
      { text: "Qual é o meu perfume favorito que você ama?", points: 100, challenge: "Tenta descrever esse cheiro usando apenas metáforas." },
      { text: "O que mais te atrai fisicamente em mim?", points: 150, challenge: "Me diz com confiança e especificidade — sem generalizar." },
      { text: "Qual é meu jeito favorito de te abraçar?", points: 150, challenge: "Me abraça exatamente desse jeito por 30 segundos." },
      { text: "O que eu faço que te deixa sem ar?", points: 200, challenge: "Faz isso agora e vê o efeito real." },
      { text: "Qual é a minha expressão que você mais ama?", points: 150, challenge: "Imita essa expressão agora." },
      { text: "O que sentes quando nossa mão se toca?", points: 150, challenge: "Me dá a mão agora e descreve em voz alta o que sente." },
      { text: "O que eu uso que te encanta?", points: 100, challenge: "Descreve esse item com a maior riqueza de detalhes." },
      { text: "Qual é o meu sorriso que você mais ama?", points: 150, challenge: "Me faz sorrir desse jeito agora — o que você faria?" },
      { text: "O que eu faço que te dá borboletas no estômago?", points: 200, challenge: "Faz isso agora e vê se o efeito é real." },
      { text: "O que você sente quando estamos próximos?", points: 150, challenge: "Descreve essa sensação física — como é cada parte do seu corpo." },
      { text: "Como me descreve fisicamente para alguém que não me conhece?", points: 100, challenge: "Me descreve em 30 segundos com os olhos fechados — de memória." },
      { text: "Qual é meu jeito de rir que você ama?", points: 100, challenge: "Me conta uma piada para provocar esse riso." },
      { text: "O que você sente quando dormimos abraçados?", points: 150, challenge: "Deita ao meu lado, se possível, e me conta." },
      { text: "Qual é minha expressão quando estou concentrado(a)?", points: 100, challenge: "Imita minha cara de concentração." },
      { text: "O que sentes quando me olhas nos olhos?", points: 200, challenge: "Me olha nos olhos por 1 minuto — sem rir, sem desviar." },
      { text: "Qual foi a vez que mais me achou atraente?", points: 200, challenge: "Reconstitui aquele momento com tanta riqueza que eu revivo." },
      { text: "O que você diria sobre meu jeito de andar?", points: 100, challenge: "Imita meu jeito de andar pelo ambiente agora." },
      { text: "Qual é o meu hábito diário que você acha charmoso?", points: 100, challenge: "Imita esse hábito com a maior ternura." },
      { text: "O que eu faço quando estou animado(a) que te encanta?", points: 150, challenge: "Imita minha animação em algo que me deixa feliz." },
      { text: "Qual é a coisa no meu rosto que você mais ama?", points: 150, challenge: "Me olha e me fala olhando exatamente para aquela parte." },
      { text: "O que acontece com seu coração quando me vê chegar?", points: 200, challenge: "Descreve esse sentimento como se fosse a primeira vez que me vê chegar." },
      { text: "Como é me abraçar para você?", points: 150, challenge: "Me abraça e descreve em tempo real o que sente." },
      { text: "Qual é a coisa em mim que ninguém mais tem?", points: 250, challenge: "Me diz isso olhando nos meus olhos — com clareza e convicção." },
      { text: "O que te atrai em mim que vai além do físico?", points: 200, challenge: "Me fala sobre essa atração invisível que só você enxerga." },
      { text: "Qual é o gesto meu que mais te faz querer estar perto?", points: 200, challenge: "Faz esse gesto para mim agora e vê minha reação." },
      { text: "Qual é o momento do dia em que você mais me acha bonito(a)?", points: 150, challenge: "Descreve como eu fico nesse momento com riqueza poética." },
      { text: "O que eu faço naturalmente que demonstra elegância para você?", points: 150, challenge: "Imita isso — mostra o que é elegância para você." },
      { text: "Qual foi nosso momento de maior conexão física e emocional ao mesmo tempo?", points: 250, challenge: "Conta esse momento como se fosse uma cena de um romance." },
      { text: "O que te faz ainda hoje querer me conquistar todos os dias?", points: 300, challenge: "Me conta isso e depois faz algo para me conquistar agora mesmo." }
    ]
  }
];

// ============================================================
// SPECIAL CARDS
// ============================================================
const SPECIAL_CARDS = [
  {
    id: "carta-memoria",
    icon: "🎞️",
    title: "Carta Memória",
    text: "Escolha a memória mais preciosa que vocês têm juntos. Descrevam cada detalhe: o cheiro do ar, a luz do ambiente, o que sentiram. Essa memória é um tesouro — vivam ela de novo por 5 minutos.",
    action: "5 minutos de viagem no tempo"
  },
  {
    id: "carta-musica",
    icon: "🎵",
    title: "Carta Música",
    text: "Coloque a música que mais representa vocês dois. Dancem — do jeito que estão, no lugar que estão. Não importa se é devagar, rápido, engraçado ou emocionante. Apenas dancem juntos.",
    action: "Dance com o amor da sua vida"
  },
  {
    id: "carta-foto",
    icon: "📸",
    title: "Carta Foto",
    text: "Tirem a foto mais bonita que conseguirem agora. Não uma selfie rápida — uma foto que represente esses 10 anos. Depois olhem juntos para ela e digam o que enxergam.",
    action: "Criem uma memória fotográfica"
  },
  {
    id: "carta-gratidao",
    icon: "🙏",
    title: "Carta Gratidão",
    text: "Cada um tem 3 minutos para falar — sem interrupção. Comecem com: 'Sou grato(a) por você porque...' Deixem sair tudo que está no coração. O outro apenas ouve com amor.",
    action: "3 minutos de gratidão pura"
  },
  {
    id: "carta-confissao",
    icon: "💌",
    title: "Carta Confissão",
    text: "É hora de dizer algo que você guardou. Pode ser uma admiração que nunca expressou, uma gratidão silenciosa ou algo que queria ter dito há muito tempo. Com coragem e amor.",
    action: "Coragem para o coração"
  },
  {
    id: "carta-deus",
    icon: "✝️",
    title: "Carta Deus na Nossa História",
    text: "Recordem juntos três momentos em que claramente viram a mão de Deus na história de vocês. Como o dinheiro que chegou no momento exato. O emprego que veio em uma semana. O casamento que aconteceu do jeito que escreveram. Orem juntos agora.",
    action: "Gratidão pela fidelidade de Deus"
  },
  {
    id: "carta-futuro",
    icon: "🌟",
    title: "Carta Futuro",
    text: "Escrevam juntos — cada um uma linha — uma carta para vocês mesmos daqui a 10 anos. O que vocês querem dizer ao casal de 2036? Guardem essa carta.",
    action: "Escreva para o futuro"
  },
  {
    id: "carta-abraco",
    icon: "🤗",
    title: "Carta Abraço",
    text: "Sem palavras. Apenas se abracem por 2 minutos inteiros. Não soltem. Respirem juntos. Sintam o coração um do outro. Às vezes o maior presente que podemos dar é simplesmente nossa presença.",
    action: "2 minutos de abraço silencioso"
  },
  {
    id: "carta-massagem",
    icon: "💆",
    title: "Carta Massagem",
    text: "Quem tirou essa carta dá uma massagem nos ombros e pescoço do outro por pelo menos 5 minutos. Com carinho, com atenção, com amor. O cuidado é uma das maiores formas de amor.",
    action: "5 minutos de cuidado"
  },
  {
    id: "carta-surpresa",
    icon: "🎁",
    title: "Carta Surpresa",
    text: "Um de vocês tem 24 horas para preparar uma surpresa para o outro. Não precisa custar dinheiro — pode ser um bilhete, um jantar especial, uma playlist, ou simplesmente um momento dedicado. Combinado?",
    action: "24 horas para surpreender"
  }
];

// ============================================================
// ACHIEVEMENTS
// ============================================================
const ACHIEVEMENTS = [
  {
    id: "primeiro-riso",
    name: "Primeiro Riso",
    description: "Deu a primeira gargalhada no jogo",
    icon: "😂",
    condition: (stats) => stats.categoriesPlayed.includes("risadas") && stats.questionsAnswered >= 1
  },
  {
    id: "casal-nostalgia",
    name: "Casal Nostalgia",
    description: "Completou 5 perguntas de Nossa História",
    icon: "🕰️",
    condition: (stats) => (stats.questionsByCategory["nossa-historia"] || 0) >= 5
  },
  {
    id: "conexao-profunda",
    name: "Conexão Profunda",
    description: "Completou 5 perguntas de Gratidão",
    icon: "💞",
    condition: (stats) => (stats.questionsByCategory["gratidao"] || 0) >= 5
  },
  {
    id: "parceiros-de-vida",
    name: "Parceiros de Vida",
    description: "Completou perguntas de 4 categorias diferentes",
    icon: "🤝",
    condition: (stats) => stats.categoriesPlayed.length >= 4
  },
  {
    id: "reis-da-memoria",
    name: "Reis da Memória",
    description: "Completou 20 perguntas no total",
    icon: "👑",
    condition: (stats) => stats.questionsAnswered >= 20
  },
  {
    id: "exploradores",
    name: "Exploradores do Amor",
    description: "Visitou a linha do tempo completa",
    icon: "🗺️",
    condition: (stats) => stats.timelineVisited
  },
  {
    id: "dez-anos",
    name: "10 Anos de Amor",
    description: "Completou 50 perguntas — um por cada meio ano!",
    icon: "💍",
    condition: (stats) => stats.questionsAnswered >= 50
  },
  {
    id: "cartas-especiais",
    name: "Colecionadores de Cartas",
    description: "Abriu 5 cartas especiais",
    icon: "💌",
    condition: (stats) => stats.specialCardsOpened >= 5
  }
];
