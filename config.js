// =====================================================================
//  EDITE AQUI — tudo que aparece na página vem deste arquivo.
//  Fotos: coloque os arquivos na pasta "fotos/" com os nomes abaixo
//  (ou troque os nomes). Se uma foto não existir, aparece um exemplo.
// =====================================================================
window.CONFIG = {
  de: "Brenda",           // quem está dando o presente
  para: "Laynon",         // quem vai receber
  apelido: "Amor",        // como ele é chamado nas cartas
  assinatura: "B. Palheta", // como as cartas e vales são assinados
  natalNumero: 1,         // "nosso 1º Natal juntos"
  desde: "2026-04-14T23:00:00", // começamos a namorar: 14/04/2026 às 23h
  ano: 2026,
  musica: "caixinha",     // "caixinha" = Noite Feliz em caixinha de música (gerada na página);
                          // ou o nome de um arquivo, ex.: "musica.mp3"; ou "" para sem música

  fotoCasal: "fotos/casal.jpg", // foto da guirlanda no final e do selo da carta

  // Cada bola da árvore é uma foto com título e frase (até 12)
  // (textos de exemplo: troque pelas histórias de vocês)
  bolas: [
    { foto: "fotos/01.jpg", titulo: "O começo",       texto: "14 de abril, 23h. Eu ainda não sabia, mas ali começava a melhor parte do meu ano." },
    { foto: "fotos/02.jpg", titulo: "Primeiro encontro", texto: "Eu não imaginava que, depois dali, você seria meu date pra sempre, e que só os treinos juntos já não seriam suficientes." },
    { foto: "fotos/03.jpg", titulo: "Só nós dois",    texto: "Ainda é o meu lugar favorito no mundo: bem pertinho de você." },
    { foto: "fotos/04.jpg", titulo: "Aquele dia",     texto: "Um dia comum que virou um dos meus favoritos só porque foi com você." },
    { foto: "fotos/05.jpg", titulo: "Aquela festa",   texto: "Você estava lindo, e eu passei a noite inteira tentando disfarçar que estava apaixonada." },
    { foto: "fotos/06.jpg", titulo: "Risadas",        texto: "Ninguém me faz rir como você. Nem quando eu tento ficar brava." },
    { foto: "fotos/07.jpg", titulo: "Primeira Copa juntos", texto: "Nossa primeira Copa lado a lado. Ganhando ou perdendo, torcer com você já valeu o jogo." },
    { foto: "fotos/08.jpg", titulo: "Do meu lado",    texto: "Nos dias bons e nos difíceis, você sempre esteve ali. Obrigada por isso." },
    { foto: "fotos/09.jpg", titulo: "Primeira viagem juntos", texto: "Nossa primeira viagem. Qualquer lugar vira destino quando você está junto." },
    { foto: "fotos/10.jpg", titulo: "Primeiro Natal", texto: "O primeiro de muitos. Que venham todos os outros do seu lado." },
  ],

  // O presente do meio: uma cartinha curta
  cartinha: {
    titulo: "Para ler devagar",
    foto: "fotos/cartinha.jpg",
    texto: "Obrigada por transformar os dias comuns nos meus favoritos. Eu escolheria você em todos os Natais, em todas as versões da minha vida.",
  },

  // Vales-presente (até 6). "imagem" é opcional: sem ela, o vale mostra só o texto.
  vales: [
    { imagem: "", titulo: "Massagem",         texto: "Uma massagem completa, sem reclamar e sem pressa. É só escolher o dia." },
    { imagem: "", titulo: "Um pedido especial", texto: "Vale um pedido seu, qualquer um. Você pede e eu realizo." },
    { imagem: "", titulo: "Beijinhos",        texto: "Vale beijinhos sem limite, quando e onde você quiser." },
  ],

  // A carta longa (abre pela estrela)
  carta: {
    paragrafos: [
      "Escrevo esta carta escondida, enquanto você acha que eu estou só mexendo no celular. Eu queria que o nosso primeiro Natal tivesse uma coisa que fosse só nossa.",
      "Parece que foi ontem aquele 14 de abril. Eu não imaginava que, poucos meses depois, você já seria a pessoa com quem eu mais quero dividir tudo.",
      "Desde então vieram encontros, risadas, alguns dias difíceis e muitos dias bons. Em todos eles, o melhor lugar foi do seu lado.",
      "Que este seja o primeiro de muitos Natais, com a nossa árvore cada vez mais cheia de lembranças.",
    ],
    // foto entra depois do parágrafo indicado (1 = depois do primeiro)
    fotos: [
      { foto: "fotos/carta1.jpg", legenda: "o começo de tudo", depoisDoParagrafo: 1 },
      { foto: "fotos/carta2.jpg", legenda: "nós", depoisDoParagrafo: 3 },
    ],
  },

  // Tela final, quando todas as surpresas forem abertas
  final: {
    mensagem: "Que venham muitos Natais com a nossa árvore cada vez mais cheia de lembranças.",
  },
};
