/* =====================================================================
   dados.js — TODO o conteúdo editável da Biblioteca Rubem Braga.
   Edite só este arquivo para trocar textos e imagens; a lógica e as
   animações ficam em index.html.

   • Campo vazio ("" ou []) => a página mostra um aviso "a preencher".
   • texto: lista de parágrafos  ->  ["Parágrafo 1", "Parágrafo 2"]
   • imagem: { src: "assets/img/arquivo.jpg", legenda: "..." }
       src vazio => mostra espaço reservado; imagem: null => sem imagem.
   • Pode ter quantas páginas quiser em "paginas" de cada tópico.
   • "cor" é a cor da lombada e da capa do livro na estante
     (transição verde → azul, da esquerda para a direita).
   • Sinopses: parágrafos separados por uma linha em branco.
   • imagem.src sem extensão (ex.: "B01"): o site testa .jpg, .jpeg, .png e .webp.
   • icone: nome do ícone desenhado no index.html (calendario, jornal, pena, livro,
     folha, manuscrito, lupa, lupalivro, onda, lapis, balao, cadeado, bussola,
     maquina, megafone, olho, arvore, pessoa, pin, relogio).
   • Campos opcionais de página: data (período), relacao (relação com Rubem
     Braga), bloco (true = frases em blocos; false = texto corrido) e, em
     imagem, credito (fonte/autoria da foto).
   ===================================================================== */
   window.BIBLIOTECA = {
    site: {
      marca: "Biblioteca Rubem Braga",
      nome: "Rubem Braga",
      chamada: "Escolha um livro na estante.",
      dica: "passe o cursor sobre uma lombada · clique para abrir",
      dicaToque: "toque em uma lombada para abrir"
    },
  
    /* ---------- 1) Estante: nove livros = nove tópicos ---------- */
    topicos: [
      { titulo: "Contexto histórico", subtitulo: " ", cor: "#34472f", paginas: [
        { titulo: "Revolução de 1930",
          data: "1930",
          texto: [
          "Movimento armado que encerrou a República Velha. O presidente Washington Luís foi deposto, e Getúlio Vargas assumiu o governo em novembro de 1930, abrindo uma nova fase política no Brasil." ],
          relacao: "Em 1930, Rubem Braga tinha 17 anos e dava seus primeiros passos na imprensa, em jornais do Espírito Santo.",
          icone: "calendario",
          bloco: true,
          imagem: null },
        { titulo: "Revolução Constitucionalista de 1932",
          data: "Julho a outubro de 1932",
          texto: [
          "Entre julho e outubro de 1932, São Paulo se levantou contra o governo provisório de Getúlio Vargas, exigindo uma nova Constituição. Os paulistas foram derrotados, mas a Constituição foi promulgada em 1934." ],
          relacao: "Rubem Braga cobriu o conflito em Minas Gerais, como repórter, e chegou a ser preso.",
          icone: "jornal",
          bloco: true,
          imagem: { src: "B01.jpg", legenda: "", credito: "" } },
        { titulo: "Estado Novo",
          data: "1937–1945",
          texto: [
          "Regime autoritário instaurado por Getúlio Vargas em 1937. O Congresso foi fechado e o poder se concentrou no presidente. A imprensa passou a ser controlada, com censura feita pelo DIP." ],
          relacao: "Nesse período, Rubem Braga já escrevia em jornais e revistas, em um ambiente de imprensa vigiada.",
          icone: "cadeado",
          bloco: true,
          imagem: { src: "B02.jpg", legenda: "", credito: "" } },
        { titulo: "Segunda Guerra Mundial",
          data: "1939–1945",
          texto: [
          "Conflito mundial entre os Aliados e as potências do Eixo (Alemanha, Itália e Japão). O Brasil entrou na guerra em 1942, ao lado dos Aliados, e enviou a Força Expedicionária Brasileira (FEB) à Itália." ],
          relacao: "Rubem Braga acompanhou o conflito de perto, como correspondente na Itália (próxima página).",
          icone: "bussola",
          bloco: true,
          imagem: { src: "B03.jpg", legenda: "", credito: "" } },
        { titulo: "Rubem Braga como correspondente de guerra",
          data: "1944–1945",
          texto: [
          "Em 1944, Rubem Braga viajou à Itália como correspondente do Diário Carioca para acompanhar a Força Expedicionária Brasileira (FEB).",
          "Os textos que escreveu sobre a guerra foram reunidos no livro Com a FEB na Itália." ],
          icone: "maquina",
          bloco: true,
          imagem: { src: "B04.jpg", legenda: "", credito: "" } },
        { titulo: "Ditadura Militar no Brasil",
          data: "A partir de 1964",
          texto: [
          "Em 1964, um golpe militar derrubou o presidente João Goulart. O regime militar durou até 1985 e foi marcado por censura, perseguições políticas e repressão, incluindo casos de tortura." ],
          relacao: "Durante a ditadura, Rubem Braga criticou, em seus textos, arbitrariedades e torturas.",
          icone: "megafone",
          bloco: true,
          imagem: { src: "B05.jpg", legenda: "", credito: "" } } ] },
      { titulo: "Sobre o autor", subtitulo: " ", cor: "#4c6141", paginas: [
        { titulo: "Rubem Braga (1913⁠–⁠1990)",
          texto: [
          "Nasceu em Cachoeiro de Itapemirim, no Espírito Santo." ],
          icone: "pena",
          bloco: true,
          imagem: { src: "B06.jpg", legenda: "", credito: "" } },
        { titulo: "Escritor, jornalista e diplomata",
          texto: [
          "Foi escritor e jornalista brasileiro.",
          "Trabalhou também como diplomata.",
          "Ficou conhecido principalmente por suas crônicas." ],
          icone: "jornal",
          bloco: true,
          imagem: null },
        { titulo: "Uma vida ligada à escrita",
          texto: [
          "Atuou por mais de seis décadas no jornalismo.",
          "Trabalhou em diferentes jornais e revistas.",
          "Viveu em várias cidades e acompanhou acontecimentos importantes de sua época.",
          "Faleceu no Rio de Janeiro, em 1990." ],
          icone: "maquina",
          bloco: true,
          imagem: null },
        { titulo: "Um observador do cotidiano",
          texto: [
          "Era reservado, observador e independente.",
          "Interessava-se pela natureza e pelas relações humanas.",
          "Demonstrava sensibilidade diante das dificuldades das pessoas.",
          "Transformava experiências comuns em reflexões sobre a vida." ],
          icone: "olho",
          bloco: true,
          imagem: null } ] },
      { titulo: "Características do autor", subtitulo: " ", cor: "#66765a", paginas: [
        { titulo: "Uma escrita simples e expressiva",
          texto: [
          "Linguagem coloquial, natural e acessível.",
          "Uso de lirismo, ironia e melancolia.",
          "Textos próximos da realidade cotidiana.",
          "Reflexões construídas a partir de situações simples." ],
          icone: "pena",
          bloco: true,
          imagem: null },
        { titulo: "O que inspirava suas crônicas?",
          texto: [
          "Natureza: mar, árvores, animais e paisagens.",
          "Cotidiano: acontecimentos e pessoas comuns.",
          "Memória: infância e experiências pessoais.",
          "Sociedade: desigualdade, comportamento humano e injustiças." ],
          icone: "arvore",
          bloco: true,
          imagem: null },
        { titulo: "A valorização da crônica",
          texto: [
          "Consolidou a crônica moderna na literatura brasileira.",
          "Transformou acontecimentos cotidianos em literatura.",
          "Aproximou a linguagem jornalística da expressão literária.",
          "Tornou-se um dos maiores cronistas brasileiros." ],
          icone: "livro",
          bloco: true,
          imagem: null } ] },
      { titulo: "Resumo da crônica", subtitulo: "Ai de ti, Copacabana!", cor: "#5a7566", paginas: [
        { titulo: "Ai de ti, Copacabana!",
          texto: [
          "A crônica apresenta uma profecia sobre a destruição de Copacabana.",
          "O narrador anuncia uma grande catástrofe.",
          "O bairro é apresentado como uma cidade vaidosa e despreocupada.",
          "Os sinais de perigo são ignorados por seus moradores." ],
          icone: "folha",
          bloco: true,
          imagem: null },
        { titulo: "Desenvolvimento — Os avisos e as críticas",
          texto: [
          "O mar começa a avançar sobre o bairro.",
          "Os edifícios e as construções são ameaçados.",
          "O narrador critica o luxo, a vaidade e os excessos.",
          "A desigualdade social também aparece nas advertências." ],
          icone: "megafone",
          bloco: true,
          imagem: null },
        { titulo: "Desfecho — A destruição anunciada",
          texto: [
          "A catástrofe representa o castigo pelos excessos de Copacabana.",
          "A natureza recupera o espaço ocupado pelas construções.",
          "O bairro perde sua riqueza e sua aparência de grandeza.",
          "A narrativa termina reforçando o tom de advertência." ],
          icone: "onda",
          bloco: true,
          imagem: null } ] },
      { titulo: "A crônica", subtitulo: "Ai de ti, Copacabana!", cor: "#4f7573", paginas: [
        { titulo: "Partes 1 a 2",
          texto: [
          "1. Ai de ti, Copacabana, porque eu já fiz o sinal bem claro de que é chegada a véspera de teu dia, e tu não viste; porém minha voz te abalará até as entranhas.",
          "2. Ai de ti, Copacabana, porque a ti chamaramPrincesa doMar, e cingiram tua fronte comum a coroa de mentiras; e deste risadas ébrias e vãs no seio da noite." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 3 a 4",
          texto: [
          "3. Já movi o mar de uma parte e de outra parte, e suas ondas tomaram o Leme e o Arpoador, e tu não viste este sinal; estás perdida e cega no meio de tuas iniquidades e de tua malícia.",
          "4. SemLeme, quem te governará? Foste iníqua perante o oceano, e o oceano mandará sobre ti a multidão de suas ondas." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 5 a 6",
          texto: [
          "5. Grandes são teus edifícios de cimento, e eles se postam diante do mar qual alta muralha desafiando o mar; mas eles se abaterão.",
          "6. E os escuros peixes nadarão nas tuas ruas e a vasa fétida das marés cobrirá tua face; e o setentrião lançará as ondas sobre ti num referver de espumas qual um bando de carneiros em pânico, até morder a aba de teus morros; e todas as muralhas ruirão." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 7 a 8",
          texto: [
          "7. E os polvos habitarão os teus porões e as negras jamantas as tuas lojas de decorações; e os meros se entocarão em tuas galerias, desde Menescal até Alaska.",
          "8. Então quem especulará sobre o metro quadrado de teu terreno? Pois na verdade não haverá terreno algum." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 9 a 10",
          texto: [
          "9. Ai daqueles que dormem em leitos de pau-marfim nas câmaras refrigeradas e desprezam o vento e o ar do Senhor, e não obedecem à lei do verão.",
          "10. Ai daqueles que passam em seus cadilaques buzinando alto, pois não terão tanta pressa quando virem pela frente a hora da provação." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 11 a 12",
          texto: [
          "11. Tuas donzelas se estendem na areia e passam no corpo óleos odoríferos para tostar a tez, e teus mancebos fazem das lambretas instrumentos de concupiscência.",
          "12. Uivai, mancebos, e clamai, mocinhas, e rebolai-vos na cinza, porque já se cumpriram vossos dias, e eu vos quebrantarei." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 13 a 14",
          texto: [
          "13. Ai de ti, Copacabana, porque os badejos e as garoupas estarão nos poços de teus elevadores, e os meninos do morro, quando for chegado o tempo das tainhas, jogarão tarrafas no Canal do Cantagalo; ou lançarão suas linhas dos altos do Babilônia.",
          "14. E os pequenos peixes que habitamos aquários de vidro serão libertados para todo o número de suas gerações." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 15 a 16",
          texto: [
          "15. Por que rezais em vossos templos ,fariseus de Copacabana, e levais flores para Iemanjá no meio da noite? Acaso eu não conheço a multidão de vossos pecados?",
          "16. Antes de te perder eu agravarei a tua demência —ai de ti, Copacabana! Os gentios de teus morros descerão uivando sobre ti, e os canhões de teu próprio Forte se voltarão contra teu corpo, e troarão; mas a água salgada levará milênios para lavar os teus pecados de um só verão." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Parte 17",
          texto: [
          "17. E tu, Oscar, filho de Ornstein, ouve a minha ordem:reserva para Iemanjá os mais espaçosos aposentos de teu palácio, porque ali, entre algas, ela habitará." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Parte 18",
          texto: [
          "18. E no Petit Club os siris comerão cabeças de homens fritas na casca; e Sacha, o homem-rã, tocará piano submarino para fantasmas de mulheres silenciosas e verdes, cujos nomes passaram muitos anos nas colunas dos cronistas, no tempo em que havia colunas e havia cronistas." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Partes 19 a 20",
          texto: [
          "19. Pois grande foi a tua vaidade, Copacabana, e fundas foram as tuas mazelas; já se incendiou o Vogue, e não viste o sinal, e já mandei tragar as areias do Leme e ainda não vês o sinal. Pois o fogo e a água te consumirão.",
          "20. Arapina de teus mercadores e a libação de teus perdidos; e a ostentação da hetaira do Posto Cinco, em cujos diamantes se coagularam as lágrimas de mil meninas miseráveis —tudo passará." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Parte 21",
          texto: [
          "21. Assim qual escuro alfanje a nadadeira dos imensos cações passará ao lado de tuas antenas de televisão; porém muitos peixes morrerão por se banharem no uísque falsificado de teus bares." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null },
        { titulo: "Parte 22",
          texto: [
          "22. Pinta-te qual mulher pública e coloca todas as tuas joias, e aviva o verniz de tuas unhas e canta a tua última canção pecaminosa, pois em verdade é tarde para a prece; e que estremeça o teu corpo fino e cheio de máculas, desde o Edifício Olinda até a sede dos Marimbás porque eis que sobre ele vai a minha fúria, e o destruirá. Canta a tua última canção, Copacabana!",
          "Rio, janeiro, 1958." ],
          icone: "manuscrito",
          bloco: false,
          imagem: null } ] },
      { titulo: "Da obra (P.e.n.t.e)", subtitulo: "Neste livro, aplicamos os cinco elementos da narrativa à crônica. P.E.N.T.E. significa Personagem, Espaço, Narrador, Tempo e Enredo.", cor: "#3f6a73", paginas: [
        { titulo: "Personagens",
          texto: [
          "Copacabana é a figura central, tratada como uma pessoa.",
          "O narrador representa uma voz que anuncia a destruição.",
          "Moradores, comerciantes e outros grupos aparecem como alvos das críticas." ],
          icone: "pessoa",
          bloco: true,
          imagem: null },
        { titulo: "Espaço",
          texto: [
          "A narrativa acontece em Copacabana, no Rio de Janeiro.",
          "Aparecem lugares como Leme, Arpoador, Posto Cinco e Forte de Copacabana.",
          "O mar e as construções são fundamentais para o cenário." ],
          icone: "pin",
          bloco: true,
          imagem: null },
        { titulo: "Narrador",
          texto: [
          "Predomina a primeira pessoa.",
          "O narrador fala diretamente com Copacabana.",
          "Assume uma voz profética, autoritária e de advertência." ],
          icone: "balao",
          bloco: true,
          imagem: null },
        { titulo: "Tempo",
          texto: [
          "A crônica foi escrita em 1958.",
          "A narrativa apresenta uma catástrofe futura e imaginária.",
          "O passado aparece por meio de referências a acontecimentos e lugares conhecidos." ],
          icone: "relogio",
          bloco: true,
          imagem: null },
        { titulo: "Desenvolvimento da narrativa",
          texto: [
          "Início: o narrador anuncia sinais de destruição.",
          "Desenvolvimento: apresenta os excessos do bairro e as ameaças do mar.",
          "Desfecho: prevê a destruição de Copacabana como consequência de seus pecados." ],
          icone: "lupa",
          bloco: true,
          imagem: null } ] },
      { titulo: "Análise das características do autor na crônica", subtitulo: "Aqui, o objetivo é mostrar como as características apresentadas no Livro 3 aparecem especificamente em Ai de ti, Copacabana!.", cor: "#3a5f7d", paginas: [
        { titulo: "A crítica por trás das advertências",
          texto: [
          "O autor utiliza ironia para criticar os costumes dos moradores.",
          "Questiona a ostentação, o luxo e a vaidade.",
          "Expõe a desigualdade entre ricos e pobres.",
          "Usa o exagero para destacar os problemas da sociedade." ],
          icone: "lupalivro",
          bloco: true,
          imagem: null },
        { titulo: "A construção da escrita",
          texto: [
          "Utiliza linguagem expressiva e referências bíblicas.",
          "Cria imagens poéticas da invasão do mar.",
          "Mistura beleza literária, humor e ameaça.",
          "Transforma a cidade em uma figura simbólica." ],
          icone: "pena",
          bloco: true,
          imagem: null },
        { titulo: "O olhar de Rubem Braga",
          texto: [
          "Retrata lugares e costumes reais de Copacabana.",
          "Observa o comportamento dos diferentes grupos sociais.",
          "Transforma elementos comuns da cidade em crítica e reflexão.",
          "Mostra sua preocupação com os problemas humanos e sociais." ],
          icone: "olho",
          bloco: true,
          imagem: null } ] },
      { titulo: "Tema narrado na crônica e relação com os temas que o autor retrata", subtitulo: " ", cor: "#2f4a6d", paginas: [
        { titulo: "A crítica à sociedade de Copacabana",
          texto: [
          "O texto critica a vaidade, o consumismo e a ostentação.",
          "Questiona a desigualdade social.",
          "Apresenta o conflito entre a cidade e a natureza.",
          "Mostra as consequências de uma sociedade preocupada com aparências." ],
          icone: "onda",
          bloco: true,
          imagem: null },
        { titulo: "Temas recorrentes na escrita de Braga",
          texto: [
          "Observação do cotidiano e dos comportamentos humanos.",
          "Reflexão sobre as desigualdades sociais.",
          "Interesse pela natureza e sua relação com as pessoas.",
          "Sensibilidade diante das contradições da sociedade." ],
          icone: "arvore",
          bloco: true,
          imagem: null },
        { titulo: "O que o texto nos faz pensar?",
          texto: [
          "A riqueza material não representa superioridade.",
          "A natureza não está sob controle absoluto do ser humano.",
          "As desigualdades revelam contradições sociais.",
          "A aparência de progresso pode esconder problemas profundos." ],
          icone: "balao",
          bloco: true,
          imagem: null } ] },
      { titulo: "Crítica da crônica", subtitulo: "Esta parte apresenta uma avaliação da obra, e não apenas uma repetição do que acontece nela.", cor: "#26385a", paginas: [
        { titulo: "O que torna a crônica interessante?",
          texto: [
          "A linguagem bíblica cria uma identidade marcante.",
          "A ironia torna a crítica social mais expressiva.",
          "A personificação de Copacabana aproxima o leitor da narrativa.",
          "A mistura de realidade e fantasia torna o texto original." ],
          icone: "lapis",
          bloco: true,
          imagem: null },
        { titulo: "A crítica continua atual?",
          texto: [
          "A desigualdade social ainda é um problema presente.",
          "O consumismo e a valorização das aparências continuam sendo questionados.",
          "A relação entre sociedade e natureza permanece importante.",
          "As críticas da crônica podem ser relacionadas à realidade atual." ],
          icone: "balao",
          bloco: true,
          imagem: null },
        { titulo: "Uma obra que vai além do cotidiano",
          texto: [
          "Rubem Braga utiliza uma situação imaginária para discutir problemas reais.",
          "A crônica combina humor, poesia e crítica social.",
          "Sua mensagem ultrapassa o contexto de Copacabana.",
          "É uma obra que provoca reflexão sobre a sociedade e o comportamento humano." ],
          icone: "livro",
          bloco: true,
          imagem: null } ] }
    ],
  
    /* ---------- 2) Fresh ink — sete livros de Rubem Braga ---------- */
    freshInk: {
      titulo: "Fresh ink,",
      destaque: "sete livros de Rubem Braga.",
      intro: "",
      livros: [
        { titulo: "O Conde e o Passarinho", autor: "Rubem Braga", capa: "c01.jpg", cor: "#6b7a52", sinopse: `Em "O conde e o passarinho", livro de estreia de Rubem Braga, já se encontra presente um dos traços mais vivos da personalidade do cronista: sua firme inquietude.
  
  Faz-se necessário também destacar a variada procedência dos textos coligidos no volume: Rio de Janeiro, São Paulo, Recife e Bahia. Nos instantes de maturação de sua escrita, Rubem Braga indicia com sua trajetória nômade sua disposição a nunca se acomodar e, ao invés disso, a se lançar constantemente em novos postos para observar e narrar o que ocorre à sua volta.
  
  Um menino nascer com o coração fora do corpo em São Paulo, a revolta de uma mãe no Rio de Janeiro diante do fato de sua filha ter fugido com um homem negro, a viva alegria das ruas do Recife na véspera de um dia de São João são passagens da vida cotidiana que Rubem nos transmite com seu indelével lirismo.` },
        { titulo: "As Boas Coisas da Vida", autor: "Rubem Braga", capa: "c02.jpg", cor: "#8a8068", sinopse: `Em As boas coisas da vida, Rubem Braga novamente se concentra nos seus grandes temas. O mar é um deles, e dos mais fortes. Outro tema crucial em suas crônicas é a infância, ou melhor, os ambientes e humores da sua infância que fazem dele também um grande memorialista. Este livro do escritor demonstra de maneira inegável o motivo de suas crônicas terem sido um divisor de águas na nossa literatura, um verdadeiro sopro renovador na prosa brasileira. Além do mar, estão presentes aqui as contemplações de Braga sobre outros elementos da natureza como os rios, os passarinhos e sobre todo um universo de sensações e acontecimentos corriqueiros que ganham densidade incomum nas lentes do cronista.` },
        { titulo: "A Borboleta Amarela", autor: "Rubem Braga", capa: "c03.jpg", cor: "#a8742c", sinopse: `As crônicas deste livro foram publicadas em diversos jornais entre janeiro de 1950 e dezembro de 1952, época em que Rubem Braga já era considerado um expoente da crônica na imprensa brasileira. Graças ao seu lirismo e ao seu raro dom para captar e transmitir aquilo que parece sem importância, Rubem não se furta a destacar em suas crônicas o que pode haver de misteriosamente belo nas angústias e incertezas que a vida apresenta, como também sinaliza para a fugacidade da plenitude, sentimento desejado por muitos em nosso planeta.
  
  Neste jogo em que expectativa e realidade se digladiam, as visões e experiências mais prosaicas são cozidas pelo cronista de maneira a conceber textos os quais apontam que ao fim não deve ser dada tamanha importância, mas sim ao percurso, ao conjunto de experiências vividas. Os leitores têm aqui uma amostra vigorosa da potência narrativa do autor, qualidade que conduziu nosso cronista maior a despejar elementos latentes da alma humana em sua prosa marcada pela minúcia.
  
  É exatamente neste livro que Rubem Braga faz uma de suas mais conhecidas e características afirmações sobre a crônica, gênero que o consagrou: Há homens que são escritores e fazem livros que são como verdadeiras casas, e ficam. Mas o cronista de jornal é como o cigano que toda noite arma sua tenda e pela manhã a desmancha, e vai.
  
  A crônica que dá título ao livro comprova como Rubem estava sempre pronto a captar a simplicidade das coisas e a ser tocado de forma comovida por todas as manifestações de beleza que o cotidiano lhe reservava.` },
        { titulo: "Ai de Ti, Copacabana!", autor: "Rubem Braga", capa: "c04.jpg", cor: "#4b5a6b", sinopse: `Ai de ti, Copacabana! é o livro mais lembrado quando o nome do imbatível cronista Rubem Braga vem à tona. O livro traz crônicas do autor que se tornariam célebres como "História triste de tuim", "Os trovões de antigamente", "O padeiro", "Quem sabe Deus está ouvindo", "A minha glória literária", "História de pescaria", além da surpreendente crônica que dá nome ao livro - "Ai de ti, Copacabana!" -, na qual Rubem faz uma espécie de ode ao bairro carioca, destacando seus vícios e virtudes.
  
  A vista inebriante da Cordilheira dos Andes, a empolgação inocente de um taxista português no Rio acompanhando um navio cruzando a orla carioca, a notícia da separação de um casal amigo. Toda sorte de acontecimentos, grandiosos ou não, é ternamente transmutada por Rubem Braga nas crônicas de Ai de ti, Copacabana!.` },
        { titulo: "200 Crônicas Escolhidas", autor: "Rubem Braga", capa: "c05.jpg", cor: "#8a8a8a", sinopse: `Com uma linguagem sensível e poética, Rubem Braga capta, em 200 crônicas escolhidas, flagrantes da vida cotidiana que ele próprio viveu ou testemunhou. O livro traz seus melhores textos, produzidos entre 1935 e 1977, numa escolha feita pelo próprio autor, baseada na seleção original feita pelo amigo Fernando Sabino. São lembranças de cenas da Segunda Guerra, quando Braga foi repórter na frente de batalha. Recordações de momentos marcantes de sua infância e juventude com os amigos. Casos de amor e amizade com mulheres fantásticas que marcaram sua vida. Cenas que retratam o convívio diário com pessoas, choques de opiniões e interesses, o dia-a-dia do trabalho de um jornalista que precisava escrever sua crônica diária para sobreviver. Rubem Braga nunca deixou de escrever regularmente crônicas para jornais e revistas, constituindo um verdadeiro fenômeno: o de ser o único escritor a conquistar um lugar definitivo na nossa literatura exclusivamente como cronista. Abordando sempre assuntos do dia-a-dia, falando de si mesmo, de sua infância, mocidade, primeiros amores, impregnava tudo que escrevia de um grande amor à vida ― a vida simples, não sofisticada, dos humildes e sofredores. Tinha predileção especial pelas coisas da natureza, tomando frequentemente como tema o mar, os animais, as árvores. Não apenas as suas crônicas de amor e exaltação à mulher, mas também as que dedicou a passarinhos, borboletas, cajueiros, amendoeiras e pescarias são das mais belas páginas de nossa literatura.` },
        { titulo: "Coisas Simples do Cotidiano", autor: "Rubem Braga", capa: "c06.jpg", cor: "#9c4a26", sinopse: `Nas dezessete crônicas deste livro, que são acompanhadas pelas belas ilustrações de Soud, o mestre do gênero Rubem Braga pinta cenas e episódios comuns, incorporando neles sua percepção franca e singela do que realmente importa - ou deveria importar - na vida. Uma vez, entrando numa loja para comprar uma gravata, tive de repente um ataque de pudor, me surpreendendo assim, a escolher um pano para amarrar no pescoço. A vida bem que poderia ser mais simples. O escritor não deixa os sonhos de lado, pois sabe que são eles que movem o mundo. No entanto, não é a busca sem freio por conquistas grandiosas, um carro novo ou uma viagem exótica o caminho a ser trilhado. O cronista aponta, com sua peculiar sutileza, para as riquezas que podem trazer um sentido autêntico para o nosso dia a dia, como a satisfação por receber em casa um casal de amigos ou desfrutar a beleza de uma planta. Ainda que os novos tempos exijam respostas rápidas a todo instante, é sem pressa que Braga nos conduz com seu olhar magistralmente humano pela descoberta do que pode ser especialmente marcante em nossa existência.` },
        { titulo: "Um Pé de Milho", autor: "Rubem Braga", capa: "c07.jpg", cor: "#6b8f3a", sinopse: `Um Pé de Milho reúne crônicas publicadas em vários jornais e revistas entre 1933 e 1947. Algumas, como Passeio à Infância e Em Cachoeiro, retratam a infância de Rubem Braga, enquanto que outras, como História do Corrupião, Receita de Casa e a obra-prima Aula de Inglês, reverberam a ironia e o humor do autor com bastante intensidade. São crônicas que, apesar do tom realista, se abrem para o imaginário e revelam a grande marca de Braga: a abordagem do mundo em que vivemos através de seus dois lados, o incômodo e o belo.
  
  O escritor José Lins do Rego, ao ler Um Pé de Milho, identificou algo que veio da infância do cronista em Cachoeiro de Itapemirim, sua cidade natal, e que se enraizou, mantendo-se mesmo em sua agitada vida nas grandes cidades: “Tudo que ele viu, tudo o que ele amou, tudo o que debochou com seu sorriso mais falso que os olhos de Capitu, nada é para o Braga que eu conheço. Deem-lhe um pé de milho, ali no fundo do seu quintal da rua Júlio de Castilhos, e o Braga se desmancha na doce poesia da crônica mais terna que um sopro de brisa”.` }
      ]
    },
  
    /* ---------- 3) Written on a card, pinned to the book (última seção) ---------- */
    cartoes: {
      titulo: "Written on a card,",
      destaque: "pinned to the book.",
      intro: "",
      itens: [
        { livro: "Ai de ti, Copacabana!", nome: "", papel: "", texto: "“Mas no meio de tudo isso, fora isso, através disso, apesar disso tudo - há o amor. Ele é como a lua, resiste a todos os sonetos e abençoa todos os pântanos.”" },
        { livro: "Recado de Primavera", nome: "", papel: "", texto: "“É na verdade muito bom, saber que em um mundo de tanta tristeza nosso pequeno mundo conseguiu existir sem fazer triste ninguém.”" }
      ]
    }
  };
