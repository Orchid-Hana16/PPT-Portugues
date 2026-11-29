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
          bloco: true,
          imagem: { src: "revolucao-1930.jpg", legenda: "", credito: "" } },
        { titulo: "Revolução Constitucionalista de 1932",
          data: "Julho a outubro de 1932",
          texto: [
          "Entre julho e outubro de 1932, São Paulo se levantou contra o governo provisório de Getúlio Vargas, exigindo uma nova Constituição. Os paulistas foram derrotados, mas a Constituição foi promulgada em 1934." ],
          relacao: "Rubem Braga cobriu o conflito em Minas Gerais, como repórter, e chegou a ser preso.",
          bloco: true,
          imagem: { src: "revolucao-constitucionalista-1932.jpg", legenda: "", credito: "" } },
        { titulo: "Estado Novo",
          data: "1937–1945",
          texto: [
          "Regime autoritário instaurado por Getúlio Vargas em 1937. O Congresso foi fechado e o poder se concentrou no presidente. A imprensa passou a ser controlada, com censura feita pelo DIP." ],
          relacao: "Nesse período, Rubem Braga já escrevia em jornais e revistas, em um ambiente de imprensa vigiada.",
          bloco: true,
          imagem: { src: "estado-novo.jpg", legenda: "", credito: "" } },
        { titulo: "Segunda Guerra Mundial",
          data: "1939–1945",
          texto: [
          "Conflito mundial entre os Aliados e as potências do Eixo (Alemanha, Itália e Japão). O Brasil entrou na guerra em 1942, ao lado dos Aliados, e enviou a Força Expedicionária Brasileira (FEB) à Itália." ],
          relacao: "Entre 1944 e 1945, Rubem Braga acompanhou a FEB na Itália como correspondente de guerra do Diário Carioca.",
          bloco: true,
          imagem: { src: "segunda-guerra-mundial.jpg", legenda: "", credito: "" } },
        { titulo: "Ditadura Militar no Brasil",
          data: "A partir de 1964",
          texto: [
          "Em 1964, um golpe militar derrubou o presidente João Goulart. O regime militar durou até 1985 e foi marcado por censura, perseguições políticas e repressão, incluindo casos de tortura." ],
          relacao: "Durante a ditadura, Rubem Braga criticou, em seus textos, arbitrariedades e torturas.",
          bloco: true,
          imagem: { src: "ditadura-militar-1964.jpg", legenda: "", credito: "" } } ] },
      { titulo: "Sobre o autor", subtitulo: " ", cor: "#4c6141", paginas: [
        { titulo: "Rubem Braga (1913–1990)",
          texto: [
          "Nasceu em Cachoeiro de Itapemirim, no Espírito Santo.",
          "Foi escritor e jornalista brasileiro.",
          "Trabalhou também como diplomata.",
          "Ficou conhecido principalmente por suas crônicas." ],
          bloco: true,
          imagem: null },
        { titulo: "Uma vida ligada à escrita",
          texto: [
          "Atuou por mais de seis décadas no jornalismo.",
          "Trabalhou em diferentes jornais e revistas.",
          "Viveu em várias cidades e acompanhou acontecimentos importantes de sua época.",
          "Faleceu no Rio de Janeiro, em 1990." ],
          bloco: true,
          imagem: null },
        { titulo: "Um observador do cotidiano",
          texto: [
          "Era reservado, observador e independente.",
          "Interessava-se pela natureza e pelas relações humanas.",
          "Demonstrava sensibilidade diante das dificuldades das pessoas.",
          "Transformava experiências comuns em reflexões sobre a vida." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "Características do autor", subtitulo: " ", cor: "#66765a", paginas: [
        { titulo: "Uma escrita simples e expressiva",
          texto: [
          "Linguagem coloquial, natural e acessível.",
          "Uso de lirismo, ironia e melancolia.",
          "Textos próximos da realidade cotidiana.",
          "Reflexões construídas a partir de situações simples." ],
          bloco: true,
          imagem: null },
        { titulo: "O que inspirava suas crônicas?",
          texto: [
          "Natureza: mar, árvores, animais e paisagens.",
          "Cotidiano: acontecimentos e pessoas comuns.",
          "Memória: infância e experiências pessoais.",
          "Sociedade: desigualdade, comportamento humano e injustiças." ],
          bloco: true,
          imagem: null },
        { titulo: "A valorização da crônica",
          texto: [
          "Consolidou a crônica moderna na literatura brasileira.",
          "Transformou acontecimentos cotidianos em literatura.",
          "Aproximou a linguagem jornalística da expressão literária.",
          "Tornou-se um dos maiores cronistas brasileiros." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "Resumo da crônica", subtitulo: "Ai de ti, Copacabana!", cor: "#5a7566", paginas: [
        { titulo: "Ai de ti, Copacabana!",
          texto: [
          "A crônica apresenta uma profecia sobre a destruição de Copacabana.",
          "O narrador anuncia uma grande catástrofe.",
          "O bairro é apresentado como uma cidade vaidosa e despreocupada.",
          "Os sinais de perigo são ignorados por seus moradores." ],
          bloco: true,
          imagem: null },
        { titulo: "Desenvolvimento — Os avisos e as críticas",
          texto: [
          "O mar começa a avançar sobre o bairro.",
          "Os edifícios e as construções são ameaçados.",
          "O narrador critica o luxo, a vaidade e os excessos.",
          "A desigualdade social também aparece nas advertências." ],
          bloco: true,
          imagem: null },
        { titulo: "Desfecho — A destruição anunciada",
          texto: [
          "A catástrofe representa o castigo pelos excessos de Copacabana.",
          "A natureza recupera o espaço ocupado pelas construções.",
          "O bairro perde sua riqueza e sua aparência de grandeza.",
          "A narrativa termina reforçando o tom de advertência." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "A crônica", subtitulo: "Ai de ti, Copacabana!", cor: "#4f7573", paginas: [
        { titulo: "Partes 1 a 2",
          texto: [
          "1. Ai de ti, Copacabana, porque eu já fiz o sinal bem claro de que é chegada a véspera de teu dia, e tu não viste; porém minha voz te abalará até as entranhas.",
          "2. Ai de ti, Copacabana, porque a ti chamaramPrincesa doMar, e cingiram tua fronte comum a coroa de mentiras; e deste risadas ébrias e vãs no seio da noite." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 3 a 4",
          texto: [
          "3. Já movi o mar de uma parte e de outra parte, e suas ondas tomaram o Leme e o Arpoador, e tu não viste este sinal; estás perdida e cega no meio de tuas iniquidades e de tua malícia.",
          "4. SemLeme, quem te governará? Foste iníqua perante o oceano, e o oceano mandará sobre ti a multidão de suas ondas." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 5 a 6",
          texto: [
          "5. Grandes são teus edifícios de cimento, e eles se postam diante do mar qual alta muralha desafiando o mar; mas eles se abaterão.",
          "6. E os escuros peixes nadarão nas tuas ruas e a vasa fétida das marés cobrirá tua face; e o setentrião lançará as ondas sobre ti num referver de espumas qual um bando de carneiros em pânico, até morder a aba de teus morros; e todas as muralhas ruirão." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 7 a 8",
          texto: [
          "7. E os polvos habitarão os teus porões e as negras jamantas as tuas lojas de decorações; e os meros se entocarão em tuas galerias, desde Menescal até Alaska.",
          "8. Então quem especulará sobre o metro quadrado de teu terreno? Pois na verdade não haverá terreno algum." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 9 a 10",
          texto: [
          "9. Ai daqueles que dormem em leitos de pau-marfim nas câmaras refrigeradas e desprezam o vento e o ar do Senhor, e não obedecem à lei do verão.",
          "10. Ai daqueles que passam em seus cadilaques buzinando alto, pois não terão tanta pressa quando virem pela frente a hora da provação." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 11 a 12",
          texto: [
          "11. Tuas donzelas se estendem na areia e passam no corpo óleos odoríferos para tostar a tez, e teus mancebos fazem das lambretas instrumentos de concupiscência.",
          "12. Uivai, mancebos, e clamai, mocinhas, e rebolai-vos na cinza, porque já se cumpriram vossos dias, e eu vos quebrantarei." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 13 a 14",
          texto: [
          "13. Ai de ti, Copacabana, porque os badejos e as garoupas estarão nos poços de teus elevadores, e os meninos do morro, quando for chegado o tempo das tainhas, jogarão tarrafas no Canal do Cantagalo; ou lançarão suas linhas dos altos do Babilônia.",
          "14. E os pequenos peixes que habitamos aquários de vidro serão libertados para todo o número de suas gerações." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 15 a 16",
          texto: [
          "15. Por que rezais em vossos templos ,fariseus de Copacabana, e levais flores para Iemanjá no meio da noite? Acaso eu não conheço a multidão de vossos pecados?",
          "16. Antes de te perder eu agravarei a tua demência —ai de ti, Copacabana! Os gentios de teus morros descerão uivando sobre ti, e os canhões de teu próprio Forte se voltarão contra teu corpo, e troarão; mas a água salgada levará milênios para lavar os teus pecados de um só verão." ],
          bloco: false,
          imagem: null },
        { titulo: "Parte 17",
          texto: [
          "17. E tu, Oscar, filho de Ornstein, ouve a minha ordem:reserva para Iemanjá os mais espaçosos aposentos de teu palácio, porque ali, entre algas, ela habitará." ],
          bloco: false,
          imagem: null },
        { titulo: "Parte 18",
          texto: [
          "18. E no Petit Club os siris comerão cabeças de homens fritas na casca; e Sacha, o homem-rã, tocará piano submarino para fantasmas de mulheres silenciosas e verdes, cujos nomes passaram muitos anos nas colunas dos cronistas, no tempo em que havia colunas e havia cronistas." ],
          bloco: false,
          imagem: null },
        { titulo: "Partes 19 a 20",
          texto: [
          "19. Pois grande foi a tua vaidade, Copacabana, e fundas foram as tuas mazelas; já se incendiou o Vogue, e não viste o sinal, e já mandei tragar as areias do Leme e ainda não vês o sinal. Pois o fogo e a água te consumirão.",
          "20. Arapina de teus mercadores e a libação de teus perdidos; e a ostentação da hetaira do Posto Cinco, em cujos diamantes se coagularam as lágrimas de mil meninas miseráveis —tudo passará." ],
          bloco: false,
          imagem: null },
        { titulo: "Parte 21",
          texto: [
          "21. Assim qual escuro alfanje a nadadeira dos imensos cações passará ao lado de tuas antenas de televisão; porém muitos peixes morrerão por se banharem no uísque falsificado de teus bares." ],
          bloco: false,
          imagem: null },
        { titulo: "Parte 22",
          texto: [
          "22. Pinta-te qual mulher pública e coloca todas as tuas joias, e aviva o verniz de tuas unhas e canta a tua última canção pecaminosa, pois em verdade é tarde para a prece; e que estremeça o teu corpo fino e cheio de máculas, desde o Edifício Olinda até a sede dos Marimbás porque eis que sobre ele vai a minha fúria, e o destruirá. Canta a tua última canção, Copacabana!",
          "Rio, janeiro, 1958." ],
          bloco: false,
          imagem: null } ] },
      { titulo: "Da obra (P.e.n.t.e)", subtitulo: "Neste livro, aplicamos os cinco elementos da narrativa à crônica. P.E.N.T.E. significa Personagem, Espaço, Narrador, Tempo e Enredo.", cor: "#3f6a73", paginas: [
        { titulo: "Personagens",
          texto: [
          "Copacabana é a figura central, tratada como uma pessoa.",
          "O narrador representa uma voz que anuncia a destruição.",
          "Moradores, comerciantes e outros grupos aparecem como alvos das críticas." ],
          bloco: true,
          imagem: null },
        { titulo: "Espaço",
          texto: [
          "A narrativa acontece em Copacabana, no Rio de Janeiro.",
          "Aparecem lugares como Leme, Arpoador, Posto Cinco e Forte de Copacabana.",
          "O mar e as construções são fundamentais para o cenário." ],
          bloco: true,
          imagem: null },
        { titulo: "Narrador",
          texto: [
          "Predomina a primeira pessoa.",
          "O narrador fala diretamente com Copacabana.",
          "Assume uma voz profética, autoritária e de advertência." ],
          bloco: true,
          imagem: null },
        { titulo: "Tempo",
          texto: [
          "A crônica foi escrita em 1958.",
          "A narrativa apresenta uma catástrofe futura e imaginária.",
          "O passado aparece por meio de referências a acontecimentos e lugares conhecidos." ],
          bloco: true,
          imagem: null },
        { titulo: "Desenvolvimento da narrativa",
          texto: [
          "Início: o narrador anuncia sinais de destruição.",
          "Desenvolvimento: apresenta os excessos do bairro e as ameaças do mar.",
          "Desfecho: prevê a destruição de Copacabana como consequência de seus pecados." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "Análise das características do autor na crônica", subtitulo: "Aqui, o objetivo é mostrar como as características apresentadas no Livro 3 aparecem especificamente em Ai de ti, Copacabana!.", cor: "#3a5f7d", paginas: [
        { titulo: "A crítica por trás das advertências",
          texto: [
          "O autor utiliza ironia para criticar os costumes dos moradores.",
          "Questiona a ostentação, o luxo e a vaidade.",
          "Expõe a desigualdade entre ricos e pobres.",
          "Usa o exagero para destacar os problemas da sociedade." ],
          bloco: true,
          imagem: null },
        { titulo: "A construção da escrita",
          texto: [
          "Utiliza linguagem expressiva e referências bíblicas.",
          "Cria imagens poéticas da invasão do mar.",
          "Mistura beleza literária, humor e ameaça.",
          "Transforma a cidade em uma figura simbólica." ],
          bloco: true,
          imagem: null },
        { titulo: "O olhar de Rubem Braga",
          texto: [
          "Retrata lugares e costumes reais de Copacabana.",
          "Observa o comportamento dos diferentes grupos sociais.",
          "Transforma elementos comuns da cidade em crítica e reflexão.",
          "Mostra sua preocupação com os problemas humanos e sociais." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "Tema narrado na crônica e relação com os temas que o autor retrata", subtitulo: " ", cor: "#2f4a6d", paginas: [
        { titulo: "A crítica à sociedade de Copacabana",
          texto: [
          "O texto critica a vaidade, o consumismo e a ostentação.",
          "Questiona a desigualdade social.",
          "Apresenta o conflito entre a cidade e a natureza.",
          "Mostra as consequências de uma sociedade preocupada com aparências." ],
          bloco: true,
          imagem: null },
        { titulo: "Temas recorrentes na escrita de Braga",
          texto: [
          "Observação do cotidiano e dos comportamentos humanos.",
          "Reflexão sobre as desigualdades sociais.",
          "Interesse pela natureza e sua relação com as pessoas.",
          "Sensibilidade diante das contradições da sociedade." ],
          bloco: true,
          imagem: null },
        { titulo: "O que o texto nos faz pensar?",
          texto: [
          "A riqueza material não representa superioridade.",
          "A natureza não está sob controle absoluto do ser humano.",
          "As desigualdades revelam contradições sociais.",
          "A aparência de progresso pode esconder problemas profundos." ],
          bloco: true,
          imagem: null } ] },
      { titulo: "Crítica da crônica", subtitulo: "Esta parte apresenta uma avaliação da obra, e não apenas uma repetição do que acontece nela.", cor: "#26385a", paginas: [
        { titulo: "O que torna a crônica interessante?",
          texto: [
          "A linguagem bíblica cria uma identidade marcante.",
          "A ironia torna a crítica social mais expressiva.",
          "A personificação de Copacabana aproxima o leitor da narrativa.",
          "A mistura de realidade e fantasia torna o texto original." ],
          bloco: true,
          imagem: null },
        { titulo: "A crítica continua atual?",
          texto: [
          "A desigualdade social ainda é um problema presente.",
          "O consumismo e a valorização das aparências continuam sendo questionados.",
          "A relação entre sociedade e natureza permanece importante.",
          "As críticas da crônica podem ser relacionadas à realidade atual." ],
          bloco: true,
          imagem: null },
        { titulo: "Uma obra que vai além do cotidiano",
          texto: [
          "Rubem Braga utiliza uma situação imaginária para discutir problemas reais.",
          "A crônica combina humor, poesia e crítica social.",
          "Sua mensagem ultrapassa o contexto de Copacabana.",
          "É uma obra que provoca reflexão sobre a sociedade e o comportamento humano." ],
          bloco: true,
          imagem: null } ] }
    ],
  
    /* ---------- 2) Fresh ink — sete livros de Rubem Braga ---------- */
    freshInk: {
      titulo: "Qual te chama:,",
      destaque: "Sete livros de Rubem Braga.",
      intro: "",
      livros: [
        { titulo: "O Conde e o Passarinho", autor: "Rubem Braga", capa: "c01.jpg", cor: "#6b7a52", sinopse: `Rubem Braga reúne cenas do cotidiano de diferentes cidades brasileiras, revelando sua inquietude, seu olhar atento à sociedade e seu lirismo ao retratar experiências humanas, conflitos e pequenas alegrias.` },
        { titulo: "As Boas Coisas da Vida", autor: "Rubem Braga", capa: "c02.jpg", cor: "#8a8068", sinopse: `Entre o mar, a natureza e as lembranças da infância, Rubem Braga transforma acontecimentos simples e sensações cotidianas em reflexões sensíveis, revelando a beleza presente nas pequenas coisas.` },
        { titulo: "A Borboleta Amarela", autor: "Rubem Braga", capa: "c03.jpg", cor: "#a8742c", sinopse: `Em crônicas marcadas pelo lirismo e pela observação minuciosa, Rubem Braga explora as angústias, as incertezas e a beleza passageira da vida, mostrando como experiências simples podem revelar sentimentos profundos.` },
        { titulo: "Ai de Ti, Copacabana!", autor: "Rubem Braga", capa: "c04.jpg", cor: "#4b5a6b", sinopse: `Reunindo algumas de suas crônicas mais conhecidas, o livro retrata acontecimentos cotidianos, encontros e experiências humanas. Com sensibilidade e ironia, Braga transforma situações comuns em reflexões sobre a vida e a sociedade.` },
        { titulo: "200 Crônicas Escolhidas", autor: "Rubem Braga", capa: "c05.jpg", cor: "#8a8a8a", sinopse: `Selecionadas pelo próprio autor, as crônicas percorrem diferentes momentos de sua vida, da infância à cobertura da Segunda Guerra Mundial. Entre lembranças, amores, amizades e natureza, Braga revela seu profundo interesse pela vida cotidiana e pelas pessoas.` },
        { titulo: "Coisas Simples do Cotidiano", autor: "Rubem Braga", capa: "c06.jpg", cor: "#9c4a26", sinopse: `Em dezessete crônicas, Rubem Braga revela a importância das pequenas experiências da vida. Com seu olhar humano e delicado, valoriza gestos, amizades e momentos simples, mostrando que a verdadeira riqueza nem sempre está nas grandes conquistas.` },
        { titulo: "Um Pé de Milho", autor: "Rubem Braga", capa: "c07.jpg", cor: "#6b8f3a", sinopse: `Reunindo crônicas de 1933 a 1947, o livro percorre lembranças da infância, cenas cotidianas e situações marcadas por ironia e humor. Entre o real e o imaginário, Braga revela a beleza e os incômodos da vida por meio de um olhar sensível e poético.` }
      ]
    },
  
    /* ---------- 3) Written on a card, pinned to the book (última seção) ---------- */
    cartoes: {
      titulo: "Escritos em um cartão,",
      destaque: "marcados na memória",
      intro: "",
      itens: [
        { livro: "Ai de ti, Copacabana!", nome: "", papel: "", texto: "“Mas no meio de tudo isso, fora isso, através disso, apesar disso tudo - há o amor. Ele é como a lua, resiste a todos os sonetos e abençoa todos os pântanos.”" },
        { livro: "Recado de Primavera", nome: "", papel: "", texto: "“É na verdade muito bom, saber que em um mundo de tanta tristeza nosso pequeno mundo conseguiu existir sem fazer triste ninguém.”" }
      ]
    }
  };
