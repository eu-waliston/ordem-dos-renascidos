# A Ordem dos Renascidos

<p align="center"><img src="img/capa.jpg" alt="Capa de A Ordem dos Renascidos" width="280"></p>
<p align="center"><strong>Os Manuscritos do Véu · Volume I — O Despertar</strong><br>Segunda edição revisada · Fantasia sombria ambientada em Tamriel.</p>
<p align="center"><a href="https://drive.google.com/file/d/1tTTG-Cj3fZ99W3LdjG0_ydy7LNQqHPuR/view?usp=sharing">Ler a segunda edição em PDF</a> · <a href="#visual-novel">Jogar a visual novel</a></p>

---

## Sobre a obra

Em Skyrim, o antiquário Edran Varo encontra um manuscrito que não deveria existir. Em Kynesgrove, o ferreiro Soren começa a recordar uma vida que não reconhece como sua. Entre ruínas nórdicas, testemunhos esquecidos e uma porta que talvez nunca devesse ter sido aberta, os dois se aproximam de uma história enterrada há séculos.

**A Ordem dos Renascidos** é uma obra ficcional original ambientada em Tamriel e inspirada na atmosfera e na cosmologia de *The Elder Scrolls*. Seus personagens, manuscritos e acontecimentos são criações do autor; não constituem lore oficial do jogo.

> “A morte é uma porta. O esquecimento, seu verdadeiro guardião.”

## Duas formas de acompanhar a história

- **Livro em PDF:** segunda edição revisada do Volume I, com prólogo, quatro Partes e 26 capítulos.
- **Visual novel:** adaptação interativa com cenários, personagens, escolhas pontuais e salvamento local.

A visual novel foi alinhada à segunda edição revisada: preserva o prólogo, as quatro Partes e os 26 capítulos, incorporando as alterações de continuidade e os detalhes narrativos da nova edição. As escolhas oferecem pequenas variações de interação, sem alterar os acontecimentos centrais do manuscrito.

## Estrutura do Volume I

| Parte | Título | Capítulos |
|---|---|---:|
| Prólogo | O Homem que Morreu Duas Vezes | — |
| Parte I | O Despertar | 1–7 |
| Parte II | A Doutrina | 8–14 |
| Parte III | O Pecado | 15–20 |
| Parte IV | O Retorno | 21–26 |

### Personagens centrais

- **Edran Varo — O Antiquário:** estudioso de artefatos antigos, conduzido por um manuscrito que desafia os registros conhecidos.
- **Soren — O Ferreiro:** homem de Kynesgrove cujos sonhos começam a se transformar em lembranças de outra existência.
- **Os Sete Fundadores:** o Primeiro, a Vigília, o Sem-Nome, o Portador, a Cinzenta, o Peregrino e o Último.

## Visual novel

A experiência é executada diretamente no navegador, sem instalação de dependências.

| Ação | Controle |
|---|---|
| Avançar a narrativa | Clique na caixa de diálogo, Enter ou Espaço |
| Escolher uma opção | Clique no botão da escolha |
| Abrir/fechar histórico | Botão **Histórico** |
| Sair da visual novel | Esc ou botão **Sair** |
| Retomar de onde parou | Botão **Continuar leitura** |

O progresso é salvo no armazenamento local do navegador. Ele permanece no mesmo dispositivo e navegador; limpar os dados do site remove esse salvamento.

## Executar localmente

Não há etapa de build.

~~~bash
git clone https://github.com/eu-waliston/ordem-dos-renascidos.git
cd ordem-dos-renascidos
python3 -m http.server 8000
~~~

Acesse http://localhost:8000. Abrir index.html diretamente também funciona; o servidor local é recomendado para manter um comportamento consistente entre navegadores.

## Organização do projeto

~~~text
.
├── index.html
├── conto.html
├── README.md
├── css/style.css
├── historia/
│   ├── livro1.js   # Prólogo e Parte I — capítulos 1–7
│   ├── livro2.js   # Capítulos 8–14
│   ├── livro3.js   # Capítulos 15–20
│   └── livro4.js   # Capítulos 21–26
├── js/
│   ├── arte.js     # Personagens, símbolos e objetos em cena
│   └── engine.js   # Progressão, escolhas e salvamento
└── img/            # Capas, cenários, retratos e artes conceituais
~~~

## Tecnologias

HTML5 · CSS3 · JavaScript puro · SVG · armazenamento local do navegador · Google Fonts (Alegreya e Cormorant Garamond).

## Direção artística

Fantasia sombria de inspiração nórdica: pedra antiga, neve, névoa, azul-acinzentado, carvão e detalhes em bronze envelhecido. As artes e os símbolos ambientam a narrativa sem antecipar seus mistérios.

## Autor

**Waliston Euripedes**  
Projeto literário independente — *A Ordem dos Renascidos: Os Manuscritos do Véu, Volume I — O Despertar*.
