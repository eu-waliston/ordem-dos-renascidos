(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "ordem-renascidos";
  const groups = [
    { title: "Prólogo", range: "A abertura", start: 0, end: 0 },
    { title: "Parte I — O Despertar", range: "Capítulos 1–7", start: 1, end: 7 },
    { title: "Parte II — A Doutrina", range: "Capítulos 8–14", start: 8, end: 14 },
    { title: "Parte III — O Pecado", range: "Capítulos 15–20", start: 15, end: 20 },
    { title: "Parte IV — O Retorno", range: "Capítulos 21–26", start: 21, end: 26 }
  ];

  let chapterIndex = 0;
  let lineIndex = 0;
  let branchQueue = [];
  let history = [];
  let choiceOpen = false;
  let isClosing = false;

  const getSave = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!value || !Number.isInteger(value.chapterIndex)) return null;
      return value;
    } catch {
      return null;
    }
  };

  const save = (completed = false) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        chapterIndex,
        lineIndex,
        completed,
        updatedAt: new Date().toISOString()
      }));
    } catch {
      // O jogo continua funcionando mesmo quando o navegador bloqueia o armazenamento local.
    }
  };

  const getCurrentChapter = () => window.HISTORIA[chapterIndex];

  function updateReadingStatus() {
    const saved = getSave();
    const continueButton = $("continuar");
    const status = $("status-historia");

    if (saved && saved.completed) {
      continueButton.hidden = true;
      status.textContent = "Segunda edição · Volume I concluído · 26 capítulos percorridos";
      return;
    }

    continueButton.hidden = !saved;
    if (saved) {
      const current = window.HISTORIA[saved.chapterIndex];
      status.textContent = current
        ? "Progresso salvo · " + current.titulo
        : "Segunda edição revisada · Prólogo + 26 capítulos disponíveis";
    } else {
      status.textContent = "Segunda edição revisada · Prólogo + 26 capítulos disponíveis";
    }
  }

  function renderChapterBrowser() {
    const container = $("capitulos");
    if (!container) return;

    container.replaceChildren();

    groups.forEach((group) => {
      const section = document.createElement("section");
      section.className = "chapter-group";

      const heading = document.createElement("h3");
      const title = document.createElement("span");
      const range = document.createElement("small");
      title.textContent = group.title;
      range.textContent = group.range;
      heading.append(title, range);

      const list = document.createElement("ol");
      list.className = "chapter-list";

      for (let index = group.start; index <= group.end; index += 1) {
        const chapter = window.HISTORIA[index];
        if (!chapter) continue;

        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "chapter-card";
        button.addEventListener("click", () => openChapter(index));

        const number = document.createElement("span");
        number.className = "chapter-number";
        number.textContent = index === 0 ? "✧" : String(index).padStart(2, "0");

        const name = document.createElement("span");
        name.className = "chapter-name";
        name.textContent = chapter.titulo.replace(/^\d+\.\s*/, "");

        const arrow = document.createElement("span");
        arrow.className = "chapter-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";

        button.append(number, name, arrow);
        item.append(button);
        list.append(item);
      }

      section.append(heading, list);
      container.append(section);
    });
  }

  function openChapter(index, resumeAt = 0) {
    const chapter = window.HISTORIA[index];
    if (!chapter || !Array.isArray(chapter.falas) || chapter.falas.length === 0) return;

    chapterIndex = index;
    lineIndex = Math.max(0, Math.min(resumeAt, chapter.falas.length - 1));
    branchQueue = [];
    history = [];
    choiceOpen = false;
    isClosing = false;

    $("jogo").hidden = false;
    $("log").hidden = true;
    $("escolhas").replaceChildren();
    $("titulo").textContent = chapter.titulo;
    $("fundo").className = "scene-bg " + (chapter.fundo || "cripta");
    document.body.style.overflow = "hidden";

    Palco.limpar();
    renderLine(chapter.falas[lineIndex]);
    $("caixa").focus();
    save(false);
  }

  function renderLine(line) {
    $("escolhas").replaceChildren();
    choiceOpen = false;

    if (line && typeof line === "object" && Array.isArray(line.escolha)) {
      choiceOpen = true;
      Palco.mostrar("", "Escolha como prosseguir.", chapterIndex);

      line.escolha.forEach(([label, lines]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.addEventListener("click", () => {
          Palco.completar();
          branchQueue = Array.isArray(lines) ? [...lines] : [];
          choiceOpen = false;
          advance();
        });
        $("escolhas").append(button);
      });

      save(false);
      return;
    }

    const text = String(line ?? "");
    const separator = text.indexOf("|");
    const speaker = separator < 0 ? "" : text.slice(0, separator).trim();
    const dialogue = separator < 0 ? text : text.slice(separator + 1).trim();

    $("nome").textContent = speaker;
    $("texto").className = speaker ? "dialogue-text" : "dialogue-text narrator";
    Palco.mostrar(speaker, dialogue, chapterIndex);
    history.push((speaker ? speaker + ": " : "") + dialogue);
    save(false);
  }

  function advance() {
    if (isClosing || choiceOpen) return;
    if (Palco.completar()) return;

    if (branchQueue.length > 0) {
      renderLine(branchQueue.shift());
      return;
    }

    const chapter = getCurrentChapter();
    if (lineIndex < chapter.falas.length - 1) {
      lineIndex += 1;
      renderLine(chapter.falas[lineIndex]);
      return;
    }

    if (chapterIndex < window.HISTORIA.length - 1) {
      openChapter(chapterIndex + 1);
      return;
    }

    finishVolume();
  }

  function finishVolume() {
    isClosing = true;
    Palco.completar();
    save(true);
    $("titulo").textContent = "Fim do Volume I — O Despertar";
    $("nome").textContent = "O manuscrito foi fechado";
    $("texto").textContent = "Você percorreu o prólogo e os 26 capítulos de A Ordem dos Renascidos. O ciclo pode ter mudado de guardião, mas nem todas as lembranças encontraram repouso.";
    $("leitor").textContent = $("texto").textContent;
    $("escolhas").replaceChildren();

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Voltar ao arquivo";
    button.addEventListener("click", closeGame);
    $("escolhas").append(button);

    updateReadingStatus();
  }

  function closeGame() {
    Palco.completar();
    $("jogo").hidden = true;
    document.body.style.overflow = "";
    isClosing = false;
    updateReadingStatus();
  }

  function startFromBeginning() {
    openChapter(0);
  }

  function continueReading() {
    const saved = getSave();
    if (!saved || saved.completed || !window.HISTORIA[saved.chapterIndex]) {
      startFromBeginning();
      return;
    }
    openChapter(saved.chapterIndex, saved.lineIndex || 0);
  }

  $("novo").addEventListener("click", startFromBeginning);
  $("novo-secundario").addEventListener("click", startFromBeginning);
  $("continuar").addEventListener("click", continueReading);

  $("caixa").addEventListener("click", advance);
  $("sair").addEventListener("click", closeGame);

  $("hist").addEventListener("click", () => {
    const panel = $("log");
    panel.hidden = !panel.hidden;
    panel.textContent = history.join("\n\n");
  });

  $("jogo").addEventListener("click", (event) => {
    if (event.target.closest("button, #log, .dialogue-box")) return;
    if (event.target.closest("#palco")) advance();
  });

  document.addEventListener("keydown", (event) => {
    if ($("jogo").hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeGame();
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button")) {
      event.preventDefault();
      advance();
    }
  });

  renderChapterBrowser();
  updateReadingStatus();
})();
