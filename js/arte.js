// Elenco, símbolo e objetos da visual novel.
// O Viajante usa a silhueta visual de Soren, mas permanece sem nome no prólogo.
window.Palco = (() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;
  let finalText = "";

  function sigilPaths(cx, cy, radius, innerRadius, color) {
    const paths = [];
    for (let i = 0; i < 7; i += 1) {
      const angle = -Math.PI / 2 + (i * Math.PI * 2) / 7;
      const x1 = cx + Math.cos(angle) * innerRadius;
      const y1 = cy + Math.sin(angle) * innerRadius;
      const x2 = cx + Math.cos(angle) * radius;
      const y2 = cy + Math.sin(angle) * radius;
      paths.push('<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>');
    }
    return '<g fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round">' +
      paths.join("") +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + innerRadius + '" stroke-width="2.5"/>' +
      '</g>';
  }

  function hoodedFigure(accent, faceless) {
    const face = faceless
      ? '<path d="M112 111 Q160 62 208 111 L198 213 Q160 242 122 213Z" fill="#020407"/>'
      : '<path d="M125 124 Q160 102 195 124 L188 197 Q160 217 132 197Z" fill="#10151b"/>';
    return '<svg viewBox="0 0 320 560" role="img" aria-label="' + (faceless ? "Presença encapuzada sem rosto" : "Figura encapuzada") + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="cloak-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#293443"/><stop offset=".55" stop-color="#111821"/><stop offset="1" stop-color="#05080d"/></linearGradient></defs>' +
      '<path d="M104 205 Q72 249 38 530 Q160 570 282 530 Q248 249 216 205 Q196 229 160 233 Q124 229 104 205Z" fill="url(#cloak-shade)" stroke="' + accent + '" stroke-opacity=".45" stroke-width="3"/>' +
      '<path d="M100 206 Q73 78 160 34 Q247 78 220 206 Q201 168 190 121 Q174 93 160 92 Q146 93 130 121 Q119 168 100 206Z" fill="#101720" stroke="' + accent + '" stroke-opacity=".55" stroke-width="3"/>' +
      face +
      '<path d="M110 217 Q160 262 210 217" fill="none" stroke="' + accent + '" stroke-opacity=".55" stroke-width="3"/>' +
      '<path d="M160 235 L160 510" stroke="' + accent + '" stroke-opacity=".25" stroke-width="2"/>' +
      sigilPaths(160, 330, 38, 11, accent) +
      '<path d="M72 285 Q160 330 248 285" fill="none" stroke="' + accent + '" stroke-opacity=".22" stroke-width="2"/>' +
      '</svg>';
  }

  const cast = {
    "Soren": { side: "left", src: "soren.webp", portrait: "soren" },
    "Edran": { side: "right", src: "edran.webp", portrait: "edran" },
    "Viajante": { side: "left", src: "soren.webp", memory: true },
    "A Presença": { side: "right", kind: "shadow", svg: hoodedFigure("#9eacc0", true) },
    "Estranho": { side: "right", kind: "generic", svg: hoodedFigure("#9a916e", true) },
    "Curandeira": { side: "right", kind: "generic", svg: hoodedFigure("#9b9e82", false) },
    "Maeric": { side: "right", kind: "generic", svg: hoodedFigure("#9a806b", true) },
    "O Primeiro": { side: "left", kind: "generic", svg: hoodedFigure("#b49a70", true) },
    "A Vigília": { side: "right", kind: "generic", svg: hoodedFigure("#9bacc0", true) },
    "O Sem-Nome": { side: "left", kind: "generic", svg: hoodedFigure("#7d8792", true) },
    "O Portador": { side: "right", kind: "generic", svg: hoodedFigure("#a78a69", true) },
    "A Cinzenta": { side: "left", kind: "generic", svg: hoodedFigure("#a7a9a5", true) },
    "O Peregrino": { side: "right", kind: "generic", svg: hoodedFigure("#8297a8", true) },
    "O Último": { side: "left", kind: "generic", svg: hoodedFigure("#b49a70", true) }
  };

  const sigil = '<svg viewBox="0 0 200 200" aria-hidden="true">' + sigilPaths(100, 100, 83, 23, "#c1a47b") + '</svg>';

  function objectMarkup(text) {
    if (/sal negro/i.test(text)) {
      return '<svg viewBox="0 0 200 150" aria-hidden="true"><g fill="#10151c" stroke="#9aa9b8" stroke-width="2"><path d="M22 112L38 61L54 104Z"/><path d="M67 120L82 38L103 116Z"/><path d="M113 117L132 52L151 115Z"/><path d="M148 122L164 77L181 124Z"/></g></svg>';
    }
    if (/moeda/i.test(text)) {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="82" fill="#92784d" stroke="#d3bb8c" stroke-width="7"/>' + sigilPaths(100, 100, 65, 18, "#241d14") + '</svg>';
    }
    if (/oitavo nicho|oitavo lugar|placa lisa|ausência deliberada/i.test(text)) {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M34 190V82Q100 -12 166 82V190Z" fill="#111922" stroke="#8793a1" stroke-width="6"/><rect x="65" y="74" width="70" height="116" rx="2" fill="#202a35" stroke="#9ba6b2" stroke-width="3"/><path d="M76 85H124M76 178H124" stroke="#596675" stroke-width="1.5"/></svg>';
    }
    if (/sarcófago|túmulo|sepulcro/i.test(text)) {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M58 20H142L171 63L145 181H55L29 63Z" fill="#283443" stroke="#9caec0" stroke-width="4"/><path d="M100 31V172" stroke="#687b8d" stroke-width="2"/>' + sigilPaths(100, 100, 34, 10, "#c0a77f") + '</svg>';
    }
    if (/porta|passagem/i.test(text)) {
      return '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M30 190V82Q100 -12 170 82V190Z" fill="#111922" stroke="#a88c68" stroke-width="6"/><path d="M100 42V190" stroke="#5f5141" stroke-width="3"/>' + sigilPaths(100, 112, 44, 13, "#c4ab83") + '</svg>';
    }
    if (/manuscrito|página|livro/i.test(text)) {
      return '<svg viewBox="0 0 200 170" aria-hidden="true"><path d="M18 28L98 43L182 28V143L100 160L18 143Z" fill="#b7a27e" stroke="#463a2c" stroke-width="4"/><path d="M100 43V160M34 62L83 71M34 87L83 96M34 112L83 121M117 71L166 62M117 96L166 87M117 121L166 112" stroke="#5c4c36" stroke-width="3"/>' + sigilPaths(143, 96, 23, 7, "#57462f") + '</svg>';
    }
    if (/símbolo|sete linhas|pilares|círculo vazio/i.test(text)) return sigil;
    return "";
  }

  function showActor(name) {
    const entry = cast[name];
    if (!entry) return null;

    const slot = $("ator-" + (entry.side === "left" ? "e" : "d"));
    const classNames = ["ator", entry.side === "left" ? "actor-left" : "actor-right"];
    if (entry.kind) classNames.push(entry.kind);
    if (entry.memory) classNames.push("memory");
    slot.className = classNames.join(" ");
    slot.dataset.name = name;

    if (entry.src) {
      slot.innerHTML = '<img src="img/' + entry.src + '" alt="' + name + '">';
    } else {
      slot.innerHTML = entry.svg;
    }
    return entry;
  }

  function completeTyping() {
    if (!timer) return false;
    clearInterval(timer);
    timer = null;
    $("texto").textContent = finalText;
    return true;
  }

  function show(name, text) {
    completeTyping();

    const entry = name ? showActor(name) : null;
    if (entry) {
      for (const side of ["e", "d"]) {
        const slot = $("ator-" + side);
        const isSpeaker = (entry.side === "left" && side === "e") || (entry.side === "right" && side === "d");
        slot.classList.toggle("dim", !isSpeaker);
      }
      $("caixa").className = "dialogue-box speaker-" + entry.side;
    } else if (name) {
      $("caixa").className = "dialogue-box speaker-narration";
    } else {
      $("caixa").className = "dialogue-box";
      $("ator-e").classList.remove("dim");
      $("ator-d").classList.remove("dim");
    }

    $("nome").textContent = name || "";
    $("leitor").textContent = (name ? name + ": " : "") + text;
    $("objeto").innerHTML = objectMarkup(text);

    const portrait = $("retrato");
    if (entry && entry.portrait) {
      portrait.hidden = false;
      portrait.src = "img/" + entry.portrait + expressionIndex(entry.portrait, text) + ".jpg";
      portrait.alt = "Retrato de " + name;
    } else {
      portrait.hidden = true;
      portrait.removeAttribute("src");
      portrait.alt = "";
    }

    finalText = text;
    $("texto").textContent = "";
    if (reducedMotion || !text) {
      $("texto").textContent = text;
      return;
    }

    let visible = 0;
    timer = window.setInterval(() => {
      visible += 1;
      $("texto").textContent = text.slice(0, visible);
      if (visible >= text.length) completeTyping();
    }, 17);
  }

  function expressionIndex(character, text) {
    if (/!/.test(text)) return character === "soren" ? 1 : 2;
    if (/não sei|talvez|hesit|não compreendo/i.test(text)) return character === "soren" ? 2 : 3;
    if (/\?/.test(text)) return character === "soren" ? 3 : 1;
    return 0;
  }

  function clearStage() {
    completeTyping();
    ["e", "d"].forEach((side) => {
      const slot = $("ator-" + side);
      slot.innerHTML = "";
      slot.className = "ator " + (side === "e" ? "actor-left" : "actor-right");
      delete slot.dataset.name;
    });
    $("objeto").innerHTML = "";
    $("nome").textContent = "";
    $("texto").textContent = "";
    $("retrato").hidden = true;
    $("retrato").removeAttribute("src");
  }

  return {
    mostrar: show,
    limpar: clearStage,
    completar: completeTyping
  };
})();
