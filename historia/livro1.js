// Prólogo e Livro I — O Despertar
// Formato: { titulo, fundo, falas: ["Narrador" ou "Personagem|fala", { escolha: [[rotulo, [falas]]] }] }
window.HISTORIA = window.HISTORIA || [];
HISTORIA.push(
  {
    titulo: "Prólogo — O Homem que Morreu Duas Vezes",
    fundo: "cripta",
    falas: [
      "Naquela noite, os mortos não permaneceram em silêncio.",
      "Sob as ruínas de uma fortificação esquecida, um viajante ajoelhado reconhecia cada pedra, embora jurasse nunca ter estado ali.",
      "A Presença|Você demorou.",
      "Viajante|Quem é você?",
      "A Presença|Você já me perguntou isso.",
      "A figura aponta para o sarcófago.",
      "A Presença|Abra.",
      "Viajante|Está vazio.",
      "A Presença|Não. O sarcófago nunca esteve vazio.",
      "As paredes estremecem. Sete pilares revelam inscrições; abaixo dos títulos dos fundadores, o viajante encontra um nome que fora enterrado com seu primeiro corpo.",
      "Uma batida vem de dentro da pedra. Depois outra.",
      "A Presença|Eles estão acordando.",
      "Viajante|Quantos?",
      "A Presença|Todos.",
      "Naquela noite, cães uivam nas aldeias. Sacerdotes despertam pronunciando nomes esquecidos. Em algum lugar distante, um morto abre os olhos dentro de um túmulo selado havia eras.",
      "A Ordem dos Renascidos havia sido esquecida. Mas o esquecimento nunca foi o mesmo que o fim."
    ]
  },
  {
    titulo: "1. O Manuscrito sob a Pedra",
    fundo: "portal",
    falas: [
      "Quando a neve cobre os caminhos ao norte de Ivarstead, o antiquário Edran Varo recebe uma carta sem remetente.",
      "Dentro há apenas um desenho: sete linhas convergindo para um círculo vazio. No verso, uma frase em língua nórdica antiga ordena que procure a pedra que não projeta sombra.",
      "Edran|Quem me enviaria uma mensagem dessas?",
      { escolha: [["Examinar o símbolo", ["Edran|Sete linhas, um círculo vazio... Não é brasão de Jarl nem marca de culto aos dragões."]], ["Estudar a inscrição", ["Edran|A frase é antiga. E parece mais uma ordem do que um convite."]]] },
      "Sob as ruínas de uma torre anterior aos registros dos Jarls, Edran encontra uma entrada escondida.",
      "A passagem termina numa câmara sem brasões, oferendas ou sinais dos cultos conhecidos. No centro repousa uma laje negra.",
      "Sob a pedra, protegido por uma caixa de ferro, há um manuscrito cujas páginas parecem feitas de pele curtida.",
      "Edran|Nenhum registro menciona um material como este.",
      "Na primeira folha, uma mão desconhecida escreveu: “A morte é uma porta; o esquecimento, seu guardião.”",
      "Edran reconhece o símbolo das sete linhas. Ao reproduzi-lo, repete um gesto que a Ordem proibira havia séculos."
    ]
  },
  {
    titulo: "2. O Homem que Sonhava com Outra Vida",
    fundo: "sonho",
    falas: [
      "Na aldeia de Kynesgrove vive Soren, um ferreiro que desperta com fuligem nas mãos e gosto de cinzas na boca.",
      "Seus sonhos mostram uma cidade de torres brancas, um mar sem lua e uma mulher que o chama por um nome que não é o seu.",
      "Soren|Eu conheço ruas onde nunca estive. E sinto falta de alguém que nunca conheci.",
      "Curandeira|Você tem ouvido vozes?",
      "Soren|Não de fora. Elas vêm de dentro, como pensamentos que esperaram muito tempo para serem lembrados.",
      "Os sonhos começam a se transformar em lembranças: fechaduras que sabe abrir, ruas que reconhece e o luto por um filho que jamais teve.",
      "Dias depois, um homem desconhecido chega à aldeia e deixa uma moeda antiga sobre a bancada do ferreiro.",
      "A moeda traz o símbolo das sete linhas convergindo para um círculo vazio.",
      "Estranho|Algumas lembranças não devem ser ignoradas. Mas também não devem ser perseguidas sem cautela.",
      "Soren|O que isso significa?",
      "Estranho|Voltarei quando for necessário.",
      "O viajante desaparece pelas ruas da aldeia, deixando Soren com a moeda e perguntas que não sabe formular."
    ]
  },
  {
    titulo: "3. Os Sete Nomes",
    fundo: "quarto",
    falas: [
      "Edran traduz o manuscrito durante quarenta noites. As primeiras páginas descrevem sete pessoas reunidas numa era que os escribas não conseguem situar.",
      "Não eram reis nem sacerdotes. Eram sobreviventes de mortes distintas, unidos pela convicção de que haviam vivido antes.",
      "Edran|O Primeiro, a Vigília, o Sem-Nome, o Portador, a Cinzenta, o Peregrino e o Último.",
      "Os nomes próprios foram raspados da pele do livro. A cada tentativa de reconstruí-los, Edran encontra uma mancha escura no lugar das letras.",
      "Edran|Não são honrarias. São funções.",
      "Uma nota marginal afirma: quando um membro esquecesse quem fora, outro deveria recordar por ele; quando todos recordassem, a Ordem deveria fechar suas portas.",
      "Entre as últimas páginas, Edran encontra a referência a uma cripta numa encosta onde a neve jamais se acumula.",
      "Manuscrito|Sete testemunhos repousam onde nenhum corpo foi sepultado. Não procurem o que permanece sob a oitava pedra.",
      "Edran reconhece uma possível localização próxima de Ivarstead. Pela primeira vez, considera que o manuscrito talvez tenha sido escrito para conduzir alguém até um lugar específico."
    ]
  },
  {
    titulo: "4. A Cripta sem Mortos",
    fundo: "cripta",
    falas: [
      "Dois dias depois de receber a moeda, Soren encontra novamente o estranho. O homem não explica sua origem; apenas pede que o ferreiro o acompanhe.",
      "Seguem por uma trilha afastada até uma encosta onde a neve não se acumula. Sob raízes petrificadas, encontram uma escadaria.",
      "Soren reconhece cada degrau antes de pisá-lo, embora jure nunca ter estado ali.",
      "A cripta contém sete nichos vazios e um oitavo coberto por uma placa sem inscrições. Não há cadáveres, urnas ou cinzas.",
      "Estranho|Os nichos não guardam corpos. Guardam testemunhos.",
      { escolha: [["Tocar a placa", ["Soren toca a pedra. Atrás da parede, uma criança ri.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]], ["Recuar", ["Soren hesita, mas seus dedos avançam como se obedecessem a uma lembrança antiga. A criança ri atrás da parede.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]]] },
      "Soren afasta a mão. O som cessa, mas a sensação de que alguém permanece do outro lado não desaparece.",
      "Ao deixarem a cripta, o estranho desaparece entre as árvores.",
      "Na entrada, um homem observa as inscrições e retira folhas cuidadosamente dobradas de uma bolsa de couro.",
      "Soren|Você também está procurando alguma coisa?",
      "Edran|Depende. Você sabe o significado deste símbolo?",
      "Soren reconhece as sete linhas convergindo para um círculo vazio e mostra a moeda.",
      "Edran|Meu nome é Edran Varo. Encontrei uma referência a esta cripta em um manuscrito antigo.",
      "Edran examina a moeda e pergunta quem a entregou. Soren descreve o viajante; o estudioso não o reconhece.",
      "Antes de se separarem, Edran informa onde está hospedado e pede que Soren o procure na manhã seguinte."
    ]
  },
  {
    titulo: "5. A Primeira Lembrança",
    fundo: "sonho",
    falas: [
      "A lembrança chega durante o sono, mas não se parece com um sonho.",
      "Soren vê as próprias mãos — jovens, cobertas de sangue — fechando uma porta de bronze. Do outro lado, sete pessoas gritam para que ele não a tranque.",
      "Não consegue distinguir os rostos. Apenas ouve vozes pronunciando palavras antigas demais para a língua que conhece.",
      "Soren|Véspera.",
      "Desperta sobressaltado. A palavra permanece nos lábios como algo que sempre soube, embora não reconheça.",
      "Na manhã seguinte, procura Edran na hospedaria e conta o ocorrido.",
      "Edran encontra a palavra isolada no manuscrito, ao lado do desenho de uma porta de bronze.",
      "Edran|Os fundadores chamavam isso de primeira lembrança: o instante em que alguém reconhece fragmentos de uma existência anterior sem compreender inteiramente o que recorda.",
      "Soren|Isso significa que eu vivi antes?",
      "Edran|Significa que talvez exista em você algo muito mais antigo do que seu próprio nascimento.",
      "Soren|E Véspera? O que significa?",
      "Edran|O registro está incompleto. Pode ser o nome de um acontecimento, de um lugar ou de algo que preferiram não descrever.",
      "A curandeira aconselhara Soren a abandonar os sonhos. Edran acredita que ignorar as lembranças não fará com que desapareçam.",
      "Em registros de épocas distintas, o estudioso encontra as duas recomendações: alguns tentaram silenciar a memória; outros dedicaram a vida a preservá-la."
    ]
  },
  {
    titulo: "6. O Símbolo sob a Cinza",
    fundo: "quarto",
    falas: [
      "Nas páginas seguintes, Edran encontra novamente o desenho: sete linhas convergindo para um círculo vazio.",
      "O símbolo aparece em moedas, portas e ossos de animais. Nunca em templos públicos. É uma marca de reconhecimento, não de devoção.",
      "Edran examina a moeda de Soren e remove a fuligem presa às ranhuras do metal.",
      "Sob a camada escura surge uma inscrição quase imperceptível:",
      "“Lembra sem possuir.”",
      "Soren|Quem a deixou comigo sabia que eu encontraria você?",
      "Edran|Talvez. Ou talvez alguém tenha esperado muito tempo para que nós dois chegássemos até aqui.",
      "O estudioso recorda o gesto proibido que repetiu ao copiar o símbolo. Pela primeira vez, considera que sua descoberta possa ter sido percebida.",
      "Naquela noite, alguém entra no quarto sem abrir a porta.",
      "Sobre o manuscrito repousam sete grãos de sal negro e uma advertência:",
      "Bilhete|A memória também pode ser uma armadilha.",
      "Edran não encontra pegadas, sinais de luta ou indícios de passagem. Pela primeira vez, deseja não saber o que está escrito nas páginas."
    ]
  },
  {
    titulo: "7. Aqueles que Não Morrem",
    fundo: "ordem",
    falas: [
      "Em uma seção escrita muito depois dos primeiros registros, o manuscrito distingue os Renascidos dos mortos-vivos.",
      "A necromancia pode mover a carne, aprisionar uma vontade ou arrancar de um cadáver ecos de sua antiga identidade. O renascimento é diferente: a alma segue adiante e, em circunstâncias raras, encontra uma nova morada.",
      "Edran|Alguns retornam sem lembranças. Outros carregam apenas sensações: medo de uma canção, saudade de um idioma ou repulsa por um rosto desconhecido.",
      "Soren|E aqueles que lembram de tudo?",
      "Edran|São os casos mais perigosos. Uma lembrança completa pode sufocar a identidade daquele que a recebe.",
      "O texto explica que os primeiros membros não utilizavam a palavra Renascidos. Esse termo surgiu em registros posteriores.",
      "Edran|Os fundadores preferiam chamá-los de testemunhas.",
      "A última linha está escrita por outra mão, com caligrafia diferente:",
      "Manuscrito|Não confundam persistência com vitória. O que sobrevive à morte ainda pode ser ferido."
    ]
  }
);
