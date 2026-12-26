// Cena: {titulo, fundo: portal|capa|cripta|quarto|sonho, falas: ["Nome|texto" ou "texto" (narrador), {escolha:[["rótulo",[falas]]]}]}
window.HISTORIA = window.HISTORIA || [];
HISTORIA.push(
    {
        titulo: "Prólogo: O Homem que Morreu Duas Vezes", fundo: "cripta", falas: [
            "Naquela noite, os mortos não permaneceram em silêncio.",
            "Sob uma fortificação esquecida de Skyrim, um homem ajoelhado reconhecia cada pedra, embora jurasse nunca ter estado ali.",
            "Figura sem rosto|Você demorou.", "Viajante|Quem é você?", "Figura sem rosto|Você já me perguntou isso.", "Figura sem rosto|Abra.",
            "Viajante|O sarcófago está vazio.", "Figura sem rosto|Não. O sarcófago nunca esteve vazio.",
            "Sete pilares revelam inscrições. Entre elas, o viajante encontra o nome que foi enterrado com seu primeiro corpo.",
            "Figura sem rosto|Eles estão acordando.", "Viajante|Quantos?", "Figura sem rosto|Todos."]
    },
    {
        titulo: "1. O Manuscrito sob a Pedra", fundo: "portal", falas: [
            "Ao norte de Ivarstead, o antiquário Edran Varo recebe uma carta sem remetente: sete linhas convergindo para um círculo vazio.",
            "Edran|“Procure a pedra que não projeta sombra.” Quem me mandaria isto?",
            { escolha: [["Examinar o desenho", ["Edran|Não é brasão de Jarl nem marca de culto aos dragões."]], ["Procurar a pedra", ["Edran|Só há um jeito de saber se a carta mente."]]] },
            "Sob as ruínas de uma torre, ele encontra uma laje negra e, numa caixa de ferro, um manuscrito.",
            "Manuscrito|A morte é uma porta; o esquecimento, seu guardião.",
            "Ao copiar o símbolo, Edran repete sem saber um gesto que a Ordem proibira havia séculos."]
    },
    {
        titulo: "2. O Homem que Sonhava com Outra Vida", fundo: "sonho", falas: [
            "Em Kynesgrove, o ferreiro Soren acorda com fuligem nas mãos e gosto de cinzas na boca.",
            "Soren|Torres brancas, um mar sem lua... e uma mulher me chamando por um nome que não é meu.",
            "Curandeira|Você tem ouvido vozes?", "Soren|Não de fora. Vêm de dentro, como se esperassem há muito tempo.",
            "Dias depois, um desconhecido deixa sobre a bancada uma moeda marcada com sete linhas.",
            "Estranho|Certas lembranças não devem ser ignoradas. Nem perseguidas sem cautela.",
            "Soren|O que isso significa?", "Estranho|Voltarei quando for necessário."]
    },
    {
        titulo: "3. Os Sete Nomes", fundo: "quarto", falas: [
            "Durante quarenta noites, Edran traduz o manuscrito.",
            "Edran|O Primeiro, a Vigília, o Sem-Nome, o Portador, a Cinzenta, o Peregrino e o Último.",
            "Edran|Os nomes foram raspados. Não são honrarias: são funções.",
            "Manuscrito|Sete testemunhos repousam onde nenhum corpo foi sepultado. Não procurem o que permanece sob a oitava pedra.",
            "Edran|Isto não é só um registro. Alguém quer levar um leitor até lá."]
    },
    {
        titulo: "4. A Cripta sem Mortos", fundo: "cripta", falas: [
            "O estranho conduz Soren a uma encosta onde a neve não se acumula. Soren reconhece cada degrau.",
            "Sete nichos vazios. Um oitavo, selado.", "Estranho|Os nichos não guardam corpos. Guardam testemunhos.",
            { escolha: [["Tocar a oitava placa", ["Atrás da parede, uma criança ri. O estranho empalidece.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]], ["Hesitar", ["A mão de Soren se move como se lembrasse sozinha, e toca a pedra. Uma criança ri.", "Estranho|Não toque outra vez. Nem tudo que retorna é uma alma."]]] },
            "O estranho some entre as árvores. Na entrada, um viajante examina as inscrições.",
            "Soren|Você também procura alguma coisa?", "Edran|Depende. Sabe o que significa este símbolo?",
            "Soren mostra a moeda.", "Edran|Onde conseguiu isso? Sou Edran Varo. Procure-me na hospedaria amanhã."]
    },
    {
        titulo: "5. A Primeira Lembrança", fundo: "sonho", falas: [
            "Mãos jovens, cobertas de sangue, fecham uma porta de bronze. Sete pessoas gritam para que ele não a tranque.",
            "Soren|Véspera...", "Edran|A palavra está aqui, ao lado do desenho de uma porta de bronze.",
            "Edran|Os fundadores chamariam isso de primeira lembrança.", "Soren|Então eu vivi antes?",
            "Edran|Talvez exista em você algo muito mais antigo que seu nascimento.", "Soren|E Véspera?", "Edran|Ainda não sei. O registro está incompleto."]
    },
    {
        titulo: "6. O Símbolo sob a Cinza", fundo: "quarto", falas: [
            "Edran remove a fuligem da moeda.", "Edran|“Lembra sem possuir.”", "Soren|Quem a deixou sabia que eu encontraria você?",
            "Edran|Talvez. Ou alguém esperou muito tempo para que chegássemos aqui.",
            "Mais tarde, sobre o manuscrito, num quarto fechado: sete grãos de sal negro.",
            "Bilhete|A memória também pode ser uma armadilha.", "Pela primeira vez, Edran deseja não saber o que está escrito."]
    },
    {
        titulo: "7. Aqueles que Não Morrem", fundo: "ordem", falas: [
            "Edran|Renascido não é morto-vivo. A necromancia move a carne; aqui, a alma segue e encontra nova morada.",
            "Edran|Uma lembrança completa pode sufocar quem a recebe.", "Soren|Quer dizer que o outro pode tomar o meu lugar?",
            "Edran|Os fundadores preferiam chamar quem retornava de testemunha.",
            "Manuscrito|Não confundam persistência com vitória. O que sobrevive à morte ainda pode ser ferido."]
    }
);
