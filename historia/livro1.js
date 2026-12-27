// Prólogo e Parte I — O Despertar | adaptação da segunda edição revisada
// Formato: { titulo, fundo, falas: ["Narrador" ou "Personagem|fala", { escolha: [[rotulo, [falas]]] }] }
window.HISTORIA = window.HISTORIA || [];
HISTORIA.push(
  {
    titulo: "Prólogo — O Homem que Morreu Duas Vezes",
    fundo: "cripta",
    falas: [
      "Naquela noite, os mortos não permaneceram em silêncio.",
      "Sob as ruínas de uma fortificação esquecida, um viajante ajoelhado reconhece cada pedra, embora jure jamais ter estado ali. O sarcófago de pedra está com a tampa deslocada; seu interior parece vazio à primeira vista.",
      "A Presença|Você demorou.",
      "Viajante|Quem é você?",
      "A Presença|Você já me perguntou isso.",
      "A figura aponta para o sarcófago.",
      "A Presença|Abra.",
      "Viajante|Está vazio.",
      "A Presença|Não. O sarcófago nunca esteve vazio.",
      "As paredes estremecem. Inscrições surgem nos sete pilares, uma após a outra. Sob os títulos dos fundadores, o viajante encontra o nome enterrado com seu primeiro corpo. Abaixo dele, a pedra permanece lisa, como se aguardasse uma inscrição que ninguém deveria oferecer.",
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
      "Quando a neve cobre os caminhos ao norte de Ivarstead, o antiquário Edran Varo recebe uma carta sem selo ou assinatura.",
      "No papel amarelado, um desenho em tinta escura mostra sete linhas convergindo para um círculo vazio. Edran reconhece o cuidado do traço, mas não o símbolo. No verso, uma frase em língua nórdica antiga ordena: “Procure a pedra que não projeta sombra.”",
      "Edran|Quem me enviaria uma mensagem dessas?",
      { escolha: [["Examinar o símbolo", ["Edran|Sete linhas, um círculo vazio... Não é brasão de Jarl nem marca de culto aos dragões."]], ["Estudar a inscrição", ["Edran|A frase é antiga. E parece mais uma ordem do que um convite."]]] },
      "Durante dois dias, Edran compara a escrita com inscrições funerárias, mapas e registros de expedições. Uma anotação descreve a pedra sem sombra nas ruínas de uma torre anterior aos registros dos Jarls, numa encosta a leste de Ivarstead. A construção desabou, mas o registro menciona uma câmara sob suas fundações. Edran segue até lá com uma lamparina e ferramentas.",
      "A torre cedeu para dentro, e blocos cobrem a base. Sob um arco partido, Edran encontra uma abertura estreita. A passagem desce pela rocha, e o ar que vem de baixo é frio e seco. No fim da escadaria há uma câmara sem brasões, oferendas ou sinais de culto aos dragões. No centro repousa uma laje negra.",
      "Ao afastar os fragmentos em torno da laje, Edran encontra uma cavidade estreita. Dentro há uma caixa de ferro, envolta em tecido escurecido. A fechadura cede após algumas tentativas. No interior repousa um manuscrito cujas páginas parecem feitas de pele curtida, embora sua origem seja impossível de identificar.",
      "Edran|Nenhum registro menciona um material como este.",
      "Ao erguer a lamparina, Edran percebe que a laje não projeta sombra: a luz alcança o chão ao redor, mas parece desaparecer sobre a superfície. Na primeira folha, uma mão desconhecida escreveu: “A morte é uma porta; o esquecimento, seu guardião.”",
      "Abaixo da frase está o mesmo símbolo da carta. Edran aproxima a lamparina, estuda as sete linhas e reproduz o desenho em seu caderno. Ao terminar, sente que o silêncio da câmara mudou. Não há ruído, mas ele tem a impressão de que acabou de responder a alguém. Guarda o manuscrito e torna a olhar para a carta. Agora suspeita que a mensagem não serviu apenas para conduzi-lo até a ruína, mas para confirmar que repetiria o símbolo. Ainda não sabe que a Ordem proibira aquele gesto havia séculos."
    ]
  },
  {
    titulo: "2. O Homem que Sonhava com Outra Vida",
    fundo: "sonho",
    falas: [
      "Em Kynesgrove, Soren conhece o peso de cada ferramenta e o som do ferro sob o golpe certo. Suas mãos sabem medir o calor, corrigir uma lâmina torta e reconhecer uma peça mal temperada. Nas últimas semanas, porém, o trabalho deixou de lhe oferecer descanso. Desperta durante a madrugada com fuligem nas mãos e gosto de cinzas na boca.",
      "Seus sonhos mostram uma cidade de torres brancas, um mar sem lua e uma mulher que o chama por um nome que não é o seu.",
      "Soren|Eu conheço ruas onde nunca estive. E sinto falta de alguém que nunca conheci.",
      "Curandeira|Você tem ouvido vozes?",
      "Soren|Não de fora. Elas vêm de dentro, como pensamentos que esperaram muito tempo para serem lembrados.",
      "A princípio, Soren trata aquilo como cansaço. Depois, os sonhos começam a acompanhá-lo durante o dia. Surgem como certezas isoladas: fechaduras que sabe abrir, ruas que reconhece e um luto intenso por um filho que jamais teve.",
      "Naquela semana, um viajante chega à aldeia e pergunta por Soren. Veste roupas gastas pela estrada, mas não parece cansado. Observa a oficina sem demonstrar curiosidade pelas ferramentas e pergunta se o ferreiro costuma sonhar com lugares que nunca visitou.",
      "Soren pega a moeda. O metal está frio, apesar do calor da forja. Na superfície escurecida estão gravadas sete linhas convergindo para um círculo vazio.",
      "Estranho|Algumas lembranças não devem ser ignoradas. Mas também não devem ser perseguidas sem cautela.",
      "Soren|O que isso significa?",
      "Estranho|Voltarei quando for necessário.",
      "O viajante observa Soren por mais alguns instantes, como se esperasse reconhecer nele algo que ainda não surgiu. Então desaparece pelas ruas de Kynesgrove, deixando a moeda e uma pergunta que o ferreiro não consegue afastar pelo resto do dia."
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
      "Entre as últimas páginas, Edran encontra a referência a uma segunda construção: uma cripta em uma encosta onde a neve jamais se acumula. Ela é diferente da torre onde encontrou o manuscrito, embora esteja na mesma região montanhosa.",
      "Manuscrito|Sete testemunhos repousam onde nenhum corpo foi sepultado. Não procurem o que permanece sob a oitava pedra.",
      "Edran volta aos mapas, verifica as distâncias e compara a inclinação da encosta com o desenho. A coincidência é precisa demais para ser ignorada. Pela primeira vez, admite que o manuscrito talvez tenha sido escrito para conduzir alguém até um lugar específico e que a carta possa fazer parte do mesmo plano."
    ]
  },
  {
    titulo: "4. A Cripta sem Mortos",
    fundo: "cripta",
    falas: [
      "Dois dias depois de receber a moeda, Soren encontra o viajante perto da saída de Kynesgrove, onde a estrada se estreita entre árvores antigas. O homem não explica sua origem nem pergunta se Soren seguiu seu conselho. Apenas pede que o acompanhe.",
      "Soren hesita, mas leva a moeda consigo. Seguem por uma trilha afastada da aldeia. A neve diminui à medida que sobem a encosta. Sob raízes petrificadas, encontram degraus de pedra quase cobertos por musgo.",
      "Soren reconhece cada degrau antes de pisá-lo, embora jure nunca ter estado ali.",
      "A câmara principal é sustentada por pilares estreitos e termina diante de oito nichos. Sete estão abertos e vazios. O oitavo permanece coberto por uma placa lisa, sem nome ou símbolo. Não há cadáveres, urnas ou cinzas.",
      "Estranho|Eles não guardam corpos. Guardam testemunhos.",
      "Soren|Testemunhos de quê?",
      "Estranho|Daquilo que alguém não conseguiu levar consigo.",
      { escolha: [["Tocar a placa", ["Soren toca a pedra. Atrás da parede, uma criança ri.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]], ["Recuar", ["Soren hesita. O viajante permanece em silêncio. Ainda assim, o ferreiro volta a mão para a placa, como se o corpo recordasse o gesto antes dele. Uma criança ri do outro lado da parede.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]]] },
      "O som é breve, quase alegre. O viajante empalidece. Soren afasta a mão. O riso cessa, mas a sensação de que alguém permanece do outro lado não desaparece.",
      "O estranho apressa-se em deixar a câmara. Ao alcançarem a entrada, segue por entre as árvores e desaparece sem se despedir. Soren permanece na escadaria, segurando a moeda com tanta força que a borda marca sua palma.",
      "Na entrada, um homem observa as inscrições e retira folhas cuidadosamente dobradas de uma bolsa de couro.",
      "Soren|Você também está procurando alguma coisa?",
      "Edran|Depende. Você sabe o significado deste símbolo?",
      "Soren reconhece as sete linhas convergindo para um círculo vazio e mostra a moeda.",
      "Edran|Meu nome é Edran Varo. Encontrei uma referência a esta cripta em um manuscrito antigo.",
      "Edran examina a moeda. O desenho corresponde ao símbolo encontrado no manuscrito, inclusive nas pequenas irregularidades das linhas. Pergunta quem a entregou e como era o viajante; Soren descreve o homem, mas Edran não o reconhece nem tenta explicar a origem da moeda.",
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
      "Desperta sobressaltado, sentado na cama. O coração bate depressa, e os dedos procuram uma tranca que não existe no quarto. A palavra permanece nos lábios como algo que sempre soube, embora não reconheça.",
      "Na manhã seguinte, procura Edran na hospedaria e conta o ocorrido.",
      "Edran encontra a palavra isolada no manuscrito, ao lado do desenho de uma porta de bronze.",
      "Edran|Pode ser uma referência ao que os fundadores chamavam de primeira lembrança: o instante em que alguém reconhece fragmentos de outra existência, mas ainda não compreende o que recorda.",
      "Soren|Isso significa que eu vivi antes?",
      "Edran|É uma possibilidade. Não uma conclusão.",
      "Soren|E Véspera? O que significa?",
      "Edran|O registro está incompleto. Pode ser o nome de um acontecimento, de um lugar ou de algo que preferiram não descrever.",
      "Soren conta que a curandeira o aconselhou a abandonar os sonhos, pois procurar respostas poderia transformar inquietação em sofrimento. Edran não descarta o conselho. Pela primeira vez, reconhece que sua curiosidade talvez esteja levando outra pessoa a um risco que ele ainda não compreende.",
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
      "Naquela noite, Edran ouve um ruído discreto no quarto ao lado. Levanta-se e verifica a porta: está fechada, sem marcas de arrombamento. O corredor permanece vazio. Ao retornar à mesa, percebe que a disposição dos objetos mudou.",
      "O manuscrito continua aberto, mas sete grãos de sal negro repousam sobre a página que contém o símbolo. Ao lado há uma advertência escrita com tinta escura:",
      "Bilhete|A memória também pode ser uma armadilha.",
      "Edran chama o estalajadeiro, que nada sabe explicar. Verifica a bolsa, as fechaduras e o corredor mais uma vez. Não encontra resposta. Pela primeira vez, deseja não saber o que está escrito nas páginas."
    ]
  },
  {
    titulo: "7. Aqueles que Não Morrem",
    fundo: "ordem",
    falas: [
      "Em uma seção escrita muito depois dos primeiros registros, o manuscrito distingue os Renascidos dos mortos-vivos.",
      "A necromancia pode mover a carne, aprisionar uma vontade ou arrancar de um cadáver ecos de sua antiga identidade. O retorno descrito pela Ordem não exige que o corpo anterior se levante: a alma segue adiante e, em circunstâncias raras, encontra uma nova morada. O corpo antigo permanece morto.",
      "Edran|Alguns retornam sem qualquer recordação. Outros carregam apenas sensações: medo de uma canção, saudade de um idioma ou repulsa inexplicável por um rosto desconhecido.",
      "Soren|E aqueles que lembram de tudo?",
      "Edran|São os casos mais perigosos. Uma lembrança completa pode sufocar a identidade daquele que a recebe.",
      "O texto esclarece que os primeiros membros não utilizavam a palavra Renascidos. O termo surgiu em registros posteriores, quando estudiosos passaram a organizar os testemunhos e a formular explicações para um fenômeno que os fundadores jamais afirmaram compreender.",
      "Edran|Os fundadores preferiam chamar aqueles que retornavam de testemunhas.",
      "A última linha está escrita por outra mão, com caligrafia diferente:",
      "Manuscrito|Não confundam persistência com vitória. O que sobrevive à morte ainda pode ser ferido."
    ]
  }
);
