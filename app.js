/* ============================================================
   Estratigrafía & Paleontología — App logic
   ============================================================ */

/* ---------- Helpers ---------- */

/** Normaliza texto para comparación tolerante: minúsculas, sin acentos, sin signos. */
function normalize(s) {
  if (!s) return "";
  return s
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickRandomDifferent(arr, prev) {
  if (arr.length <= 1) return arr[0];
  let pick;
  do {
    pick = pickRandom(arr);
  } while (pick === prev);
  return pick;
}

/* ---------- Mode switching ---------- */

const modeNav = document.getElementById("modeNav");
const views = document.querySelectorAll(".view");

modeNav.addEventListener("click", (e) => {
  const btn = e.target.closest(".mode-btn");
  if (!btn) return;
  const mode = btn.dataset.mode;
  document.querySelectorAll(".mode-btn").forEach((b) =>
    b.classList.toggle("active", b === btn),
  );
  views.forEach((v) =>
    v.classList.toggle("active", v.dataset.view === mode),
  );
  // Lazy init when switching
  if (mode === "flashcards") flashcards.refresh();
  if (mode === "fossil-test") fossilTest.ensureStarted();
  if (mode === "concept-quiz") conceptQuiz.ensureStarted();
  if (mode === "timeline") timeline.render();
});

/* ============================================================
   FLASHCARDS
   ============================================================ */

const flashcards = (() => {
  const card = document.getElementById("flashcard");
  const flashQ = document.getElementById("flashQ");
  const flashA = document.getElementById("flashA");
  const flashImgWrap = document.getElementById("flashImgWrap");
  const counter = document.getElementById("flashCounter");
  const deckSel = document.getElementById("deckSelect");

  let deck = [];
  let idx = 0;

  function buildDeck(kind) {
    let cards = [];
    if (kind === "all" || kind === "fossils") {
      cards = cards.concat(
        FOSSILS.map((f) => ({
          type: "fossil",
          q: "¿Qué fósil es y de qué período?",
          a: `${f.name}<small>${f.period} · ${f.era}</small>`,
          images: f.images,
        })),
      );
    }
    if (kind === "all" || kind === "concepts") {
      cards = cards.concat(
        CONCEPT_CARDS.map((c) => ({ type: "concept", q: c.q, a: c.a })),
      );
    }
    if (kind === "all" || kind === "eras") {
      cards = cards.concat(
        ERA_CARDS.map((c) => ({ type: "era", q: c.q, a: c.a })),
      );
    }
    return shuffle(cards);
  }

  function render() {
    if (deck.length === 0) {
      flashQ.textContent = "Sin tarjetas";
      flashA.innerHTML = "";
      flashImgWrap.innerHTML = "";
      counter.textContent = "0 / 0";
      return;
    }
    const c = deck[idx];
    flashImgWrap.innerHTML = "";
    if (c.images) {
      const img = document.createElement("img");
      img.src = pickRandom(c.images);
      img.alt = "Fósil";
      flashImgWrap.appendChild(img);
    }
    flashQ.textContent = c.q;
    flashA.innerHTML = c.a;
    card.classList.remove("flipped");
    counter.textContent = `${idx + 1} / ${deck.length}`;
  }

  function refresh() {
    deck = buildDeck(deckSel.value);
    idx = 0;
    render();
  }

  card.addEventListener("click", () => card.classList.toggle("flipped"));
  document.getElementById("flashFlip").addEventListener("click", (e) => {
    e.stopPropagation();
    card.classList.toggle("flipped");
  });
  document.getElementById("flashNext").addEventListener("click", (e) => {
    e.stopPropagation();
    idx = (idx + 1) % deck.length;
    render();
  });
  document.getElementById("flashPrev").addEventListener("click", (e) => {
    e.stopPropagation();
    idx = (idx - 1 + deck.length) % deck.length;
    render();
  });
  document.getElementById("shuffleBtn").addEventListener("click", () => {
    deck = shuffle(deck);
    idx = 0;
    render();
  });
  deckSel.addEventListener("change", refresh);

  // Keyboard navigation when in flashcards view
  document.addEventListener("keydown", (e) => {
    const view = document.querySelector('.view[data-view="flashcards"]');
    if (!view.classList.contains("active")) return;
    // Don't intercept if user is typing in an input
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight") { idx = (idx + 1) % deck.length; render(); }
    else if (e.key === "ArrowLeft") { idx = (idx - 1 + deck.length) % deck.length; render(); }
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); card.classList.toggle("flipped"); }
  });

  return { refresh };
})();

/* ============================================================
   FOSSIL IDENTIFICATION TEST
   ============================================================ */

const fossilTest = (() => {
  const imgWrap = document.getElementById("ftImgWrap");
  const form = document.getElementById("ftForm");
  const nameInput = document.getElementById("ftName");
  const periodInput = document.getElementById("ftPeriod");
  const feedback = document.getElementById("ftFeedback");
  const nextBtn = document.getElementById("ftNext");
  const restartBtn = document.getElementById("ftRestart");
  const progress = document.getElementById("ftProgress");
  const scoreEl = document.getElementById("ftScore");

  let queue = [];
  let idx = 0;
  let score = 0;
  let started = false;
  let lastImageByFossil = {};

  function pickImage(fossil) {
    const prev = lastImageByFossil[fossil.id];
    const img = pickRandomDifferent(fossil.images, prev);
    lastImageByFossil[fossil.id] = img;
    return img;
  }

  function start() {
    queue = shuffle(FOSSILS.slice());
    idx = 0;
    score = 0;
    started = true;
    render();
  }

  function ensureStarted() {
    if (!started) start();
  }

  function render() {
    if (idx >= queue.length) {
      // Finished — restart cycle but show summary briefly
      imgWrap.innerHTML = `<div style="padding:40px;text-align:center;color:var(--accent);font-size:1.1rem;">
        ¡Has terminado!<br><strong>${score} de ${queue.length} aciertos</strong>
      </div>`;
      form.style.display = "none";
      feedback.classList.remove("show");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = "Volver a empezar";
      progress.textContent = `${queue.length} / ${queue.length}`;
      scoreEl.textContent = `Aciertos: ${score}`;
      return;
    }
    const fossil = queue[idx];
    imgWrap.innerHTML = "";
    const img = document.createElement("img");
    img.src = pickImage(fossil);
    img.alt = "Fósil para identificar";
    imgWrap.appendChild(img);
    form.style.display = "flex";
    nameInput.value = "";
    periodInput.value = "";
    nameInput.disabled = false;
    periodInput.disabled = false;
    feedback.classList.remove("show", "good", "bad", "partial");
    nextBtn.classList.add("hidden");
    progress.textContent = `${idx + 1} / ${queue.length}`;
    scoreEl.textContent = `Aciertos: ${score}`;
    nameInput.focus();
  }

  function checkAnswer() {
    const fossil = queue[idx];
    const userName = normalize(nameInput.value);
    const userPeriod = normalize(periodInput.value);

    const validNames = fossil.aliases.map(normalize);
    const nameOk = validNames.some((n) => n && (userName === n || userName.includes(n) || n.includes(userName)));

    // Period accepted: exact period (jurasico, cretacico...) OR the era (mesozoico)
    const validPeriods = [
      normalize(fossil.period),
      normalize(fossil.era),
    ];
    const periodOk = validPeriods.some(
      (p) => p && (userPeriod === p || userPeriod.includes(p) || (PERIOD_TO_ERA[userPeriod] === fossil.era && validPeriods.includes(normalize(fossil.era)))),
    );
    // Allow giving the period name when era is correct era for that period
    const userEraFromPeriod = PERIOD_TO_ERA[userPeriod];
    const eraOk = periodOk || (userEraFromPeriod && userEraFromPeriod === fossil.era);

    let cls, html;
    if (nameOk && eraOk) {
      score++;
      cls = "good";
      html = `<strong>¡Correcto!</strong> ${fossil.name} — ${fossil.period} (${fossil.era}).`;
    } else if (nameOk || eraOk) {
      cls = "partial";
      const correctParts = [];
      if (!nameOk) correctParts.push(`Nombre correcto: <strong>${fossil.name}</strong>`);
      if (!eraOk) correctParts.push(`Período: <strong>${fossil.period}</strong> (${fossil.era})`);
      html = `<strong>Casi.</strong> ${correctParts.join(" · ")}`;
    } else {
      cls = "bad";
      html = `<strong>Incorrecto.</strong> Era <strong>${fossil.name}</strong> — ${fossil.period} (${fossil.era}).`;
    }
    feedback.className = `feedback show ${cls}`;
    feedback.innerHTML = html;
    nameInput.disabled = true;
    periodInput.disabled = true;
    nextBtn.classList.remove("hidden");
    scoreEl.textContent = `Aciertos: ${score}`;
    nextBtn.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    checkAnswer();
  });
  nextBtn.addEventListener("click", () => {
    if (idx >= queue.length) {
      start();
    } else {
      idx++;
      render();
    }
    nextBtn.textContent = "Siguiente →";
  });
  restartBtn.addEventListener("click", start);

  return { ensureStarted };
})();

/* ============================================================
   CONCEPT QUIZ (open answers, tolerant matching)
   ============================================================ */

/** Banco de preguntas con palabras clave válidas (todas las que deben aparecer). */
const CONCEPT_QUIZ_BANK = [
  {
    q: "¿Qué dice el principio de superposición de estratos?",
    keywords: [["antiguo", "antigua", "abajo", "inferior"], ["reciente", "encima", "arriba", "superior"]],
    answer: "En una secuencia de estratos, el inferior es más antiguo que el superior (excepto en un pliegue tumbado).",
  },
  {
    q: "¿Qué dice el principio de horizontalidad?",
    keywords: [["horizontal"], ["deposit", "forman", "capa", "estrat"]],
    answer: "Los estratos se depositan formando capas horizontales.",
  },
  {
    q: "¿Qué dice el principio de sucesión de fenómenos?",
    keywords: [["fenomeno", "suceso", "afecta", "deform"], ["posterior", "despues", "recient"]],
    answer: "Todo fenómeno geológico que afecta a un estrato es posterior a la formación de ese estrato.",
  },
  {
    q: "¿Cuál es la excepción al principio de superposición?",
    keywords: [["pliegue tumbado", "tumbado", "pliegue"]],
    answer: "El pliegue tumbado: invierte el orden estratigráfico.",
  },
  {
    q: "Define estrato",
    keywords: [["capa"], ["sediment", "roca"]],
    answer: "Capa de roca sedimentaria formada por la acumulación de sedimentos.",
  },
  {
    q: "Define fósil",
    keywords: [["resto", "señal", "huella", "vestigio"], ["ser vivo", "organismo", "vida"]],
    answer: "Resto o señal de un ser vivo del pasado conservado en las rocas.",
  },
  {
    q: "¿Qué es una icnita?",
    keywords: [["huella", "rastro", "pisada", "traza"]],
    answer: "Huella o rastro dejado por un ser vivo (fósil traza).",
  },
  {
    q: "¿Qué es un fósil guía?",
    keywords: [["abundante", "extinto", "extinta", "corto", "corta"], ["edad", "fech", "datar", "datacion", "tiempo"]],
    answer: "Fósil abundante, ya extinto, de vida corta y edad conocida; permite datar el estrato.",
  },
  {
    q: "¿En qué se basa la datación absoluta?",
    keywords: [["isotop", "radiac", "radiomet", "desintegr"]],
    answer: "En la medida de isótopos radiactivos y su desintegración.",
  },
  {
    q: "¿Qué es el periodo de semidesintegración?",
    keywords: [["mitad"], ["tiempo", "tarda"], ["isotop", "atom", "desintegr"]],
    answer: "Tiempo que tarda la mitad de los isótopos en desintegrarse.",
  },
  {
    q: "¿Con qué procedimiento conocemos las fechas absolutas?",
    keywords: [["radiomet", "radiac", "isotop"]],
    answer: "Datación radiométrica (isótopos radiactivos).",
  },
  {
    q: "¿Cuándo empieza a contarse la edad en un fósil con datación absoluta?",
    keywords: [["muerte", "morir", "fallec"]],
    answer: "Desde la muerte del organismo.",
  },
  {
    q: "¿Cuándo empieza a contarse la edad de una roca magmática?",
    keywords: [["solidif", "enfri", "cristaliz"]],
    answer: "Desde la solidificación del magma.",
  },
  {
    q: "Hace cuántos millones de años empezó el Paleozoico (aprox.)",
    keywords: [["541", "540"]],
    answer: "Hace 541 M.a.",
  },
  {
    q: "Hace cuántos millones de años terminó el Paleozoico (aprox.)",
    keywords: [["252", "251"]],
    answer: "Hace 252 M.a.",
  },
  {
    q: "Hace cuántos millones de años terminó el Mesozoico (aprox.)",
    keywords: [["66", "65"]],
    answer: "Hace 66 M.a.",
  },
  {
    q: "¿Qué es una intrusión magmática?",
    keywords: [["magma"], ["penetra", "atraviesa", "introduce", "solidif", "intruye", "entre"]],
    answer: "Magma que penetra entre rocas preexistentes y se solidifica.",
  },
  {
    q: "¿Qué es un anticlinal?",
    keywords: [["pliegue", "forma a", "convex"], ["antig", "centro", "nucleo"]],
    answer: "Pliegue en forma de A; las capas más antiguas quedan en el centro.",
  },
  {
    q: "¿Qué es un sinclinal?",
    keywords: [["pliegue", "forma u", "concav"], ["recient", "centro", "nucleo"]],
    answer: "Pliegue en forma de U; las capas más recientes quedan en el centro.",
  },
  {
    q: "¿Qué es la erosión?",
    keywords: [["desgast", "arrastr", "destru"], ["roca", "suelo", "terreno", "agente"]],
    answer: "Desgaste y arrastre de las rocas y el suelo por agentes geológicos.",
  },
];

const conceptQuiz = (() => {
  const qEl = document.getElementById("cqQuestion");
  const form = document.getElementById("cqForm");
  const ans = document.getElementById("cqAnswer");
  const feedback = document.getElementById("cqFeedback");
  const nextBtn = document.getElementById("cqNext");
  const restartBtn = document.getElementById("cqRestart");
  const progress = document.getElementById("cqProgress");
  const scoreEl = document.getElementById("cqScore");

  let queue = [];
  let idx = 0;
  let score = 0;
  let started = false;

  function start() {
    queue = shuffle(CONCEPT_QUIZ_BANK.slice());
    idx = 0;
    score = 0;
    started = true;
    render();
  }

  function ensureStarted() {
    if (!started) start();
  }

  function render() {
    if (idx >= queue.length) {
      qEl.innerHTML = `<strong>¡Test completado!</strong> ${score} de ${queue.length} aciertos`;
      form.style.display = "none";
      feedback.classList.remove("show");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = "Volver a empezar";
      progress.textContent = `${queue.length} / ${queue.length}`;
      scoreEl.textContent = `Aciertos: ${score}`;
      return;
    }
    const item = queue[idx];
    qEl.textContent = item.q;
    form.style.display = "flex";
    ans.value = "";
    ans.disabled = false;
    feedback.classList.remove("show", "good", "bad", "partial");
    nextBtn.classList.add("hidden");
    progress.textContent = `${idx + 1} / ${queue.length}`;
    scoreEl.textContent = `Aciertos: ${score}`;
    ans.focus();
  }

  function checkAnswer() {
    const item = queue[idx];
    const user = normalize(ans.value);
    if (!user) return;

    // Each entry of keywords is a group: at least one alternative from each group must match.
    const groupsMatched = item.keywords.map((group) =>
      group.some((kw) => user.includes(normalize(kw))),
    );
    const allOk = groupsMatched.every(Boolean);
    const someOk = groupsMatched.some(Boolean);

    let cls, html;
    if (allOk) {
      score++;
      cls = "good";
      html = `<strong>¡Correcto!</strong><br>${item.answer}`;
    } else if (someOk) {
      cls = "partial";
      html = `<strong>Incompleto.</strong> Falta algún elemento clave.<br><em>${item.answer}</em>`;
    } else {
      cls = "bad";
      html = `<strong>Incorrecto.</strong><br>${item.answer}`;
    }
    feedback.className = `feedback show ${cls}`;
    feedback.innerHTML = html;
    ans.disabled = true;
    nextBtn.classList.remove("hidden");
    scoreEl.textContent = `Aciertos: ${score}`;
    nextBtn.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    checkAnswer();
  });
  nextBtn.addEventListener("click", () => {
    if (idx >= queue.length) {
      start();
    } else {
      idx++;
      render();
    }
    nextBtn.textContent = "Siguiente →";
  });
  restartBtn.addEventListener("click", start);

  return { ensureStarted };
})();

/* ============================================================
   TIMELINE
   ============================================================ */

const timeline = (() => {
  let rendered = false;
  function render() {
    if (rendered) return;
    document.querySelectorAll(".era-fossils").forEach((ul) => {
      const era = ul.dataset.era;
      const matches = FOSSILS.filter((f) => f.era === era);
      // Sort: stratigraphic period order within era
      const periodOrder = [
        "Cámbrico", "Ordovícico", "Silúrico", "Devónico", "Carbonífero", "Pérmico",
        "Triásico", "Jurásico", "Cretácico",
        "Paleoceno", "Eoceno", "Oligoceno", "Mioceno", "Plioceno",
      ];
      matches.sort((a, b) => {
        const ai = periodOrder.indexOf(a.period);
        const bi = periodOrder.indexOf(b.period);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      });
      ul.innerHTML = matches
        .map(
          (f) => `
        <li>
          <img src="${f.images[0]}" alt="${f.name}">
          <div>
            <span class="fname">${f.name}</span>
            <span class="fperiod">${f.period}</span>
          </div>
        </li>
      `,
        )
        .join("");
    });
    rendered = true;
  }
  return { render };
})();

/* ============================================================
   Init
   ============================================================ */
flashcards.refresh();
