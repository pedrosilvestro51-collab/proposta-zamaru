/* Zamaru Confeitaria e Café: dados do site.
   Fonte de cada dado ao lado. O que a Zamaru ainda não confirmou leva provisorio: true.
   Para atualizar preço, horário, cardápio ou fotos, mexa só neste arquivo. */

window.ZAMARU = {
  // Enquanto true, mostra a faixa "versão de estrutura" e as etiquetas "a confirmar".
  modoEstrutura: true,

  desde: 2013, // Instagram: "Desde 2013" e a janela do salão: "12 anos transformando receitas em memórias"

  contato: {
    whatsapp: '5566999219460', // Instagram (link da bio) e etiqueta das embalagens: 66 99921-9460
    whatsappTexto: '(66) 99921-9460',
    endereco: 'Av. Porto Alegre, 3940', // PROVISÓRIO: veio da pesquisa, confirmar
    bairro: 'Recanto dos Pássaros', // PROVISÓRIO
    cidade: 'Sorriso - MT',
    instagram: 'https://www.instagram.com/zamaruconfeitaria/',
    instagramArroba: '@zamaruconfeitaria',
    facebook: 'https://www.facebook.com/zamaruconfeitaria', // PROVISÓRIO: confirmar a página
    google: 'https://www.google.com/maps/search/?api=1&query=Zamaru+Confeitaria+e+Caf%C3%A9+Sorriso',
    rota: 'https://www.google.com/maps/dir/?api=1&destination=Zamaru+Confeitaria+e+Caf%C3%A9+Av.+Porto+Alegre+3940+Sorriso+MT',
    estacionamento: 'Vagas na frente da loja', // PROVISÓRIO (a fachada mostra vagas, inclusive preferenciais)
    provisorio: true
  },

  // 0 = domingo ... 6 = sábado. null = fechado. PROVISÓRIO: horário real a confirmar.
  horario: [
    null,
    { abre: '08:00', fecha: '19:00' },
    { abre: '08:00', fecha: '19:00' },
    { abre: '08:00', fecha: '19:00' },
    { abre: '08:00', fecha: '19:00' },
    { abre: '08:00', fecha: '19:00' },
    { abre: '08:00', fecha: '17:00' }
  ],
  horarioProvisorio: true,

  // Abertura: os bolos de camadas do destaque "Bolos" do Instagram.
  // camadas: as legendas que a própria Zamaru colocou nos stories; y e x em % da foto.
  bolos: [
    { nome: 'Capuccino', foto: 'img/bolo-capuccino.webp',
      alt: 'Fatia do bolo Capuccino: massa de chocolate intercalada com mousse e brigadeiro de café, coberta de chantininho',
      camadas: [{ nome: 'chantininho', y: 40 }, { nome: 'mousse de café', y: 56 }, { nome: 'brigadeiro de café', y: 61.5 }] },
    { nome: 'Ouro Branco', foto: 'img/bolo-ouro-branco.webp',
      alt: 'Fatia do bolo Ouro Branco, coberto de brigadeiro, com recheio de 4 leites de chocolate e pedaços de bombom',
      camadas: [{ nome: 'coberto de brigadeiro', y: 45 }, { nome: '4 leites de chocolate e bombom Ouro Branco', y: 63.5 }] },
    { nome: 'Prestígio', foto: 'img/bolo-prestigio.webp',
      alt: 'Fatia do bolo Prestígio, de chocolate com coco ralado por cima', camadas: [] },
    { nome: 'Café com Leite', foto: 'img/bolo-cafe-com-leite.webp',
      alt: 'Fatia do bolo Café com Leite, com camadas de massa e creme claro, coberta de creme de café', camadas: [] },
    { nome: 'Pedacinho do Céu', foto: 'img/bolo-pedacinho-do-ceu.webp',
      alt: 'Fatia do bolo Pedacinho do Céu, com creme branco e raspas de chocolate', camadas: [] }
  ],

  // Cardápio. preco: texto livre ("R$ 12,00 a fatia"). famoso: aparece com o selo. foto: opcional.
  // PROVISÓRIO: a dona vai mandar o cardápio completo; os nomes com foto vieram do Instagram.
  cardapio: [
    { cat: 'Bolos', icone: 'bolo', itens: [
      { nome: 'Capuccino', desc: 'Chantininho, mousse de café e brigadeiro de café entre camadas de massa de chocolate.', foto: 'img/bolo-capuccino.webp', preco: '', famoso: true, provisorio: true },
      { nome: 'Ouro Branco', desc: 'Coberto de brigadeiro, recheio de 4 leites de chocolate com bombom Ouro Branco.', foto: 'img/bolo-ouro-branco.webp', preco: '', provisorio: true },
      { nome: 'Prestígio', desc: 'Chocolate com coco.', foto: 'img/bolo-prestigio.webp', preco: '', provisorio: true },
      { nome: 'Café com Leite', desc: 'Camadas de massa e creme, coberto de creme de café.', foto: 'img/bolo-cafe-com-leite.webp', preco: '', provisorio: true },
      { nome: 'Pedacinho do Céu', desc: 'Creme branco com raspas de chocolate.', foto: 'img/bolo-pedacinho-do-ceu.webp', preco: '', provisorio: true },
      { nome: 'Bolo de cereja', desc: 'Elogiado nas avaliações do Google. Foto a caminho.', preco: '', famoso: true, provisorio: true }
    ]},
    { cat: 'Doces', icone: 'cupcake', itens: [
      { nome: 'Cupcakes', desc: 'Coberturas da casa, em vários sabores.', foto: 'img/cupcakes.webp', preco: '', provisorio: true },
      { nome: 'Bolo na embalagem', desc: 'A fatia que vai para casa, com cobertura e acabamento da Zamaru.', foto: 'img/bolo-embalagem.webp', preco: '', provisorio: true },
      { nome: 'Chocotone', desc: 'Coberto de chocolate e granulado. Sabor de Natal.', foto: 'img/chocotone.webp', preco: '', provisorio: true },
      { nome: 'Tortas', desc: 'Sabores da semana na vitrine. Inteira por encomenda.', preco: '', provisorio: true }
    ]},
    { cat: 'Salgados', icone: 'empada', itens: [
      { nome: 'Salgado de frango com catupiry', desc: 'Massa assada e recheio cremoso. Nome a confirmar.', foto: 'img/salgado.webp', preco: '', provisorio: true },
      { nome: 'Galette', desc: 'Elogiada nas avaliações do Google. Foto a caminho.', preco: '', famoso: true, provisorio: true },
      { nome: 'Empada', desc: 'Elogiada nas avaliações do Google. Foto a caminho.', preco: '', famoso: true, provisorio: true }
    ]},
    { cat: 'Café', icone: 'xicara', itens: [
      { nome: 'Cappuccino gelado', desc: 'Com chantilly e calda de chocolate.', foto: 'img/cappuccino-gelado.webp', preco: '', provisorio: true },
      { nome: 'Cookies e bolachinhas', desc: 'Acompanham o café ou um chimarrão.', foto: 'img/cookies-cafe.webp', preco: '', provisorio: true },
      { nome: 'Cafés quentes', desc: 'Cardápio de cafés a confirmar com a Zamaru.', preco: '', provisorio: true }
    ]}
  ],

  // Os quatro da seção "Favoritos" (fotos do Instagram da Zamaru).
  favoritos: [
    { nome: 'Cupcakes', nota: 'coberturas da casa', foto: 'img/cupcakes.webp', alt: 'Cupcakes com cobertura de chocolate, doce de leite e creme com geleia', preco: '', provisorio: true },
    { nome: 'Cappuccino gelado', nota: 'com chantilly e calda', foto: 'img/cappuccino-gelado.webp', alt: 'Cappuccino gelado recebendo chocolate em pó por cima do chantilly', preco: '', provisorio: true },
    { nome: 'Cookies e bolachinhas', nota: 'para o café ou o chimarrão', foto: 'img/cookies-cafe.webp', alt: 'Cookies e bolachinhas ao lado de uma xícara de café', preco: '', provisorio: true },
    { nome: 'Chocotone', nota: 'o sabor do Natal', foto: 'img/chocotone.webp', alt: 'Chocotone coberto de chocolate e granulado', preco: '', provisorio: true }
  ],

  // Galeria do salão (fotos do Instagram).
  galeria: [
    { foto: 'img/salao-letreiro.webp', legenda: 'O letreiro e as plantas', alt: 'Parede do salão com o letreiro da Zamaru e um canteiro de plantas' },
    { foto: 'img/janela.webp', legenda: '12 anos de receitas', alt: 'Janela ilustrada com xícara, cupcake e a frase 12 anos transformando receitas em memórias' },
    { foto: 'img/balcao.webp', legenda: 'O balcão', alt: 'Balcão de mármore com o letreiro da Zamaru e prateleiras' },
    { foto: 'img/fachada.webp', legenda: 'A fachada', alt: 'Fachada da Zamaru com o letreiro na parede e plantas na entrada' }
  ],

  // Regras da encomenda. PROVISÓRIO: a Zamaru define as porções e o prazo.
  encomenda: {
    prazoDias: 2,
    gramasBoloPorPessoa: 100,
    salgadosPorPessoa: 8,
    tipos: ['Bolo inteiro', 'Torta', 'Salgados', 'Coffee break'],
    sabores: ['Capuccino', 'Ouro Branco', 'Prestígio', 'Café com Leite', 'Pedacinho do Céu', 'Bolo de cereja', 'Outro sabor (descrever)'],
    horas: ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
    provisorio: true
  },

  // Kits para empresas. PROVISÓRIO: a Zamaru ainda vai confirmar se faz e o que vem em cada um.
  kits: [
    { nome: 'Kit reunião', pessoas: 'até 10 pessoas', itens: ['Café', 'Salgados assados', 'Bolo em fatias'], provisorio: true },
    { nome: 'Kit equipe', pessoas: 'até 25 pessoas', itens: ['Café e suco', 'Salgados', 'Bolo inteiro', 'Cupcakes'], provisorio: true },
    { nome: 'Kit evento', pessoas: 'até 50 pessoas', itens: ['Estação de café', 'Salgados variados', 'Dois bolos', 'Mesa de doces'], provisorio: true }
  ],

  festivalSabado: { ativo: true, provisorio: true },

  avaliacoes: {
    nota: 4.6,
    total: 1159,
    fonte: 'Google',
    provisorio: true,
    // Avaliações reais do Google entram aqui: { nome, data, texto }
    lista: []
  },

  faq: [
    { p: 'Com quantos dias de antecedência preciso encomendar?', r: 'A combinar com a Zamaru. Hoje o site considera 2 dias.', provisorio: true },
    { p: 'Quais sabores e tamanhos de bolo vocês fazem?', r: 'Capuccino, Ouro Branco, Prestígio, Café com Leite e Pedacinho do Céu estão entre os bolos da casa. A lista completa de sabores e pesos entra aqui.', provisorio: true },
    { p: 'Vocês entregam ou é só retirada?', r: 'Resposta a confirmar com a Zamaru.', provisorio: true },
    { p: 'Têm opções sem lactose ou sem glúten?', r: 'Resposta a confirmar com a Zamaru.', provisorio: true },
    { p: 'Quais formas de pagamento vocês aceitam?', r: 'Resposta a confirmar com a Zamaru.', provisorio: true }
  ]
};
