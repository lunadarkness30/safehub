// =========================================================================
// SafeHub — Główny silnik aplikacji (app.js)
// Automatycznie wczytuje dane z plików w folderze data/*.js
// =========================================================================

// Bezpieczny kontener na dane z osobnych plików data/*.js
const DATA = (window.SAFEHUB_DATA = window.SAFEHUB_DATA || {});

const MODULES_BHP = DATA.bhp || {};
const MODULES_RODO = DATA.rodo || {};
const MODULES_EXT = DATA.rozszerzone || {};
const MODULES_EXTRA = DATA.extra || {}; // miejsce na przyszłe sekcje, np. Cyberbezpieczeństwo!
const GLOSSARY = DATA.encyklopedia || [];
const STORIES = DATA.historie || [];

// Połączona mapa wszystkich modułów lekcyjnych
const ALL_MODULES = {
  ...MODULES_BHP,
  ...MODULES_RODO,
  ...MODULES_EXT,
  ...MODULES_EXTRA
};

// Rejestr testów (łatwo dopisać kolejne z data/*.js)
const QUIZ_DEFS = [
  ...(DATA.quizzes || [])
];

// Lista kluczy modułów do śledzenia postępu "przeczytane"
const READ_KEYS = [
  ...Object.keys(MODULES_BHP),
  ...Object.keys(MODULES_RODO),
  ...Object.keys(MODULES_EXT),
  ...Object.keys(MODULES_EXTRA),
  ...(GLOSSARY.length ? ["glossary"] : [])
];

// =========================================================================
// 1. STAN APLIKACJI I LOCALSTORAGE (z bezpiecznym łączeniem danych)
// =========================================================================
const STORE_KEY = "safehub_state_v1";

function createDefaultState() {
  const readObj = {};
  READ_KEYS.forEach(k => (readObj[k] = false));
  const quizObj = {};
  QUIZ_DEFS.forEach(q => (quizObj[q.key] = null));

  return {
    view: "home",
    dark: false,
    read: readObj,
    storiesDone: {},
    quizzes: quizObj
  };
}

function loadState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      ...base,
      ...parsed,
      read: { ...base.read, ...(parsed.read || {}) },
      storiesDone: { ...(parsed.storiesDone || {}) },
      quizzes: { ...base.quizzes, ...(parsed.quizzes || {}) }
    };
  } catch (e) {
    return base;
  }
}

let state = loadState();
let activeStoryIdx = 0;
let activeQuiz = null;

const container = document.getElementById("viewContainer");
const navEl = document.getElementById("dynamicNav");

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (e) {}
  updateProgressAndNav();
}

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2400);
}

// =========================================================================
// 2. DYNAMICZNE MENU BOCZNE I POSTĘP
// =========================================================================
const collapsedGroups = {};

function buildNav() {
  if (!navEl) return;

  const groupHtml = (groupId, title, itemsHtml, defaultCollapsed = true) => {
    if (!itemsHtml) return "";
    const isCollapsed =
      collapsedGroups[groupId] !== undefined ? collapsedGroups[groupId] : defaultCollapsed;
    return `
      <div class="nav-group ${isCollapsed ? "collapsed" : ""}" data-group="${groupId}">
        <button class="nav-group-toggle" type="button" data-toggle-group="${groupId}">
          <span>${title}</span>
          <span class="nav-chevron">▾</span>
        </button>
        <div class="nav-group-body">
          ${itemsHtml}
        </div>
      </div>
    `;
  };

  const modBtn = (key, mod) => `
    <button class="nav-item" data-view="${key}">
      <span>${mod.navLabel || mod.title}</span>
      <span class="nav-check" id="chk_${key}">○</span>
    </button>
  `;

  const bhpHtml = Object.entries(MODULES_BHP).map(([k, m]) => modBtn(k, m)).join("");
  const rodoHtml = Object.entries(MODULES_RODO).map(([k, m]) => modBtn(k, m)).join("");
  const extHtml = Object.entries(MODULES_EXT).map(([k, m]) => modBtn(k, m)).join("");
  const extraHtml = Object.entries(MODULES_EXTRA).map(([k, m]) => modBtn(k, m)).join("");

  const glossHtml = GLOSSARY.length
    ? `<button class="nav-item" data-view="glossary"><span>📖 Encyklopedia (${GLOSSARY.length})</span><span class="nav-check" id="chk_glossary">○</span></button>`
    : "";

  const storiesHtml = STORIES.length
    ? `<button class="nav-item" data-view="stories"><span>🎬 Historie z życia (${STORIES.length})</span><span class="nav-check" id="chk_stories">0/${STORIES.length}</span></button>`
    : "";

  const quizzesHtml = QUIZ_DEFS.map(q => `
    <button class="nav-item" data-view="quiz_${q.key}">
      <span>${q.navLabel || q.title}</span>
      <span class="nav-check" id="chk_quiz_${q.key}">—</span>
    </button>
  `).join("");

  navEl.innerHTML = [
    `<div class="nav-group"><button class="nav-item" data-view="home"><span>🏠 Strona główna</span></button></div>`,
    groupHtml("bhp", `Część 1: BHP (${Object.keys(MODULES_BHP).length})`, bhpHtml, true),
    groupHtml("rodo", `Część 2: RODO (${Object.keys(MODULES_RODO).length})`, rodoHtml, true),
    groupHtml("ext", `Część 3: Rozszerzone (${Object.keys(MODULES_EXT).length})`, extHtml, true),
    groupHtml("extra", `Część 4: Cyberbezpieczeństwo (${Object.keys(MODULES_EXTRA).length})`, extraHtml, true),
    groupHtml("glossary_grp", "Baza Wiedzy", glossHtml, false),
    groupHtml("stories", "Praktyka", storiesHtml, false),
    groupHtml("tests", "Testy i Raport", quizzesHtml + `<button class="nav-item" data-view="report"><span>📄 Raport i Podsumowanie</span></button>`, false)
  ].join("");

  navEl.querySelectorAll(".nav-group-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.toggleGroup;
      const group = btn.closest(".nav-group");
      if (!group) return;
      const willCollapse = !group.classList.contains("collapsed");
      group.classList.toggle("collapsed", willCollapse);
      collapsedGroups[id] = willCollapse;
    });
  });

  navEl.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => go(btn.dataset.view));
  });
}

function calcProgress() {
  const r = READ_KEYS.filter(k => state.read[k]).length;
  const s = Object.keys(state.storiesDone).length;
  const q = QUIZ_DEFS.filter(def => state.quizzes[def.key] !== null && state.quizzes[def.key] !== undefined).length;
  const total = READ_KEYS.length + STORIES.length + QUIZ_DEFS.length;
  return total === 0 ? 0 : Math.round(((r + s + q) / total) * 100);
}

function updateProgressAndNav() {
  const pct = calcProgress();
  const pctEl = document.getElementById("globalPct");
  const barEl = document.getElementById("globalBar");
  if (pctEl) pctEl.textContent = pct + "%";
  if (barEl) barEl.style.width = pct + "%";

  READ_KEYS.forEach(k => {
    const el = document.getElementById("chk_" + k);
    if (!el) return;
    if (state.read[k]) {
      el.textContent = "✓";
      el.classList.add("done");
    } else {
      el.textContent = "○";
      el.classList.remove("done");
    }
  });

  const sEl = document.getElementById("chk_stories");
  if (sEl) {
    const sCount = Object.keys(state.storiesDone).length;
    sEl.textContent = `${sCount}/${STORIES.length}`;
    sEl.classList.toggle("done", STORIES.length > 0 && sCount === STORIES.length);
  }

  QUIZ_DEFS.forEach(q => {
    const el = document.getElementById("chk_quiz_" + q.key);
    if (!el) return;
    const res = state.quizzes[q.key];
    if (res !== null && res !== undefined) {
      el.textContent = `${res.pct}%`;
      el.classList.add("done");
    } else {
      el.textContent = "—";
      el.classList.remove("done");
    }
  });

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === state.view);
  });
}

function go(view) {
  state.view = view;
  activeQuiz = null;
  saveState();
  const sb = document.getElementById("sidebar");
  if (sb) sb.classList.remove("open");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// 3. RENDERERY WIDOKÓW
// =========================================================================
function render() {
  document.body.classList.toggle("dark", !!state.dark);
  updateProgressAndNav();
  const v = state.view;

  if (v === "home") return renderHome();
  if (ALL_MODULES[v]) return renderLesson(v, ALL_MODULES[v]);
  if (v === "glossary") return renderGlossary();
  if (v === "stories") return renderStories();
  if (v.startsWith("quiz_")) {
    const key = v.replace("quiz_", "");
    const def = QUIZ_DEFS.find(q => q.key === key);
    if (def) return startOrRenderQuiz(def);
  }
  if (v === "report") return renderReport();
  return renderHome();
}

function renderHome() {
  const pct = calcProgress();
  const readCount = READ_KEYS.filter(k => state.read[k]).length;
  const totalQuestions = QUIZ_DEFS.reduce((acc, q) => acc + (q.questions ? q.questions.length : 0), 0);
  const firstKey = Object.keys(ALL_MODULES)[0];
  const partsCount = [MODULES_BHP, MODULES_RODO, MODULES_EXT, MODULES_EXTRA].filter(
    grp => Object.keys(grp).length > 0
  ).length;

  container.innerHTML = `
    <div class="card">
      <span class="eyebrow">SafeHub • Platforma Edukacyjna</span>
      <h1>BHP, RODO i Compliance — Kurs Interaktywny</h1>
      <p class="muted">Nowoczesna baza wiedzy podzielona na osobne moduły tematyczne, encyklopedię pojęć, scenariusze z życia oraz testy końcowe. Cały postęp zapisuje się lokalnie w przeglądarce.</p>
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-num">${partsCount}</div><div class="stat-lbl">Części kursu</div></div>
        <div class="stat-card"><div class="stat-num">${Object.keys(ALL_MODULES).length}</div><div class="stat-lbl">Modułów wiedzy</div></div>
        <div class="stat-card"><div class="stat-num">${GLOSSARY.length}</div><div class="stat-lbl">Haseł w encyklopedii</div></div>
        <div class="stat-card"><div class="stat-num">${STORIES.length}</div><div class="stat-lbl">Historii z życia</div></div>
        <div class="stat-card"><div class="stat-num">${totalQuestions}</div><div class="stat-lbl">Pytań w testach</div></div>
        <div class="stat-card"><div class="stat-num">${pct}%</div><div class="stat-lbl">Postęp (${readCount}/${READ_KEYS.length})</div></div>
      </div>
      <div class="info-box teal">
        <strong>Bezpieczeństwo postępu:</strong> Twoje wyniki zapisują się automatycznie. W lewym menu na dole możesz w każdej chwili pobrać kopię zapasową (<strong>Eksportuj JSON</strong>) i wczytać ją później.
      </div>
      <div class="btn-row">
        ${firstKey ? `<button class="btn btn-primary" onclick="go('${firstKey}')">Rozpocznij naukę →</button>` : ""}
        ${STORIES.length ? `<button class="btn btn-outline" onclick="go('stories')">Historie z życia (${STORIES.length})</button>` : ""}
        <button class="btn btn-outline" onclick="go('report')">Zobacz raport</button>
      </div>
    </div>
  `;
}

function renderLesson(key, mod) {
  const done = !!state.read[key];
  const enrichedHtml = highlightGlossaryTerms(mod.html || "");
  container.innerHTML = `
    <div class="card">
      ${mod.eyebrow ? `<span class="eyebrow">${mod.eyebrow}</span>` : ""}
      <h1>${mod.title}</h1>
      ${enrichedHtml}
      <div class="btn-row">
        <button class="btn ${done ? "btn-accent" : "btn-primary"}" id="markReadBtn">
          ${done ? "✓ Moduł zaliczony jako przeczytany" : "Oznacz moduł jako przeczytany"}
        </button>
        ${mod.nextView ? `<button class="btn btn-outline" onclick="go('${mod.nextView}')">${mod.nextLabel || "Następny moduł →"}</button>` : ""}
      </div>
    </div>
  `;
  document.getElementById("markReadBtn").addEventListener("click", () => {
    state.read[key] = true;
    saveState();
    toast("Moduł oznaczony jako przeczytany!");
    renderLesson(key, mod);
  });
}

// Bezpiecznie wyszukuje hasła z Encyklopedii w treści lekcji i dodaje dymki
function highlightGlossaryTerms(html) {
  if (!GLOSSARY.length || !html) return html;

  // Wyciągamy krótkie nazwy/skróty przed nawiasem (np. "ORZ", "NDS", "PUODO", "LOTO")
  const entries = [];
  GLOSSARY.forEach(g => {
    const shortTerm = g.t.split("(")[0].trim();
    if (shortTerm.length >= 3) {
      entries.push({ term: shortTerm, def: `${g.t} — ${g.d}` });
    }
  });
  // Najdłuższe najpierw, aby np. "NDSCh" miało pierwszeństwo przed "NDS"
  entries.sort((a, b) => b.term.length - a.term.length);

  const escapeAttr = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const escapeReg = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const temp = document.createElement("div");
  temp.innerHTML = html;

  const walker = document.createTreeWalker(temp, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (["H1", "H2", "H3", "TH", "CODE", "BUTTON", "SCRIPT", "STYLE"].includes(tag)) {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.classList && parent.classList.contains("gloss-tip")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const textNodes = [];
  let n;
  while ((n = walker.nextNode())) textNodes.push(n);

  textNodes.forEach(node => {
    let text = node.nodeValue;
    let changed = false;

    for (const e of entries) {
      const re = new RegExp(`(?<![A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż0-9])(${escapeReg(e.term)})(?![A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż0-9])`, "g");
      if (re.test(text)) {
        text = text.replace(re, `<span class="gloss-tip" tabindex="0" data-def="${escapeAttr(e.def)}">$1</span>`);
        changed = true;
        break; // jedno najdłuższe dopasowanie na fragment, żeby nie zagnieżdżać spanów
      }
    }

    if (changed) {
      const wrap = document.createElement("span");
      wrap.innerHTML = text;
      node.replaceWith(...wrap.childNodes);
    }
  });

  return temp.innerHTML;
}

function renderGlossary() {
  const done = !!state.read.glossary;
  const cats = [...new Set(GLOSSARY.map(g => g.c))];

  container.innerHTML = `
    <div class="card">
      <span class="eyebrow">Baza Wiedzy</span>
      <h1>Encyklopedia Pojęć (${GLOSSARY.length} haseł)</h1>
      <input class="search-bar" id="glossSearch" type="search" placeholder="Wpisz szukane pojęcie (np. ewakuacja, IOD, LOTO, AI Act, BDO, RKO)...">
      <div class="filter-pills">
        <button class="pill active" data-cat="ALL">Wszystkie (${GLOSSARY.length})</button>
        ${cats.map(c => `<button class="pill" data-cat="${c}">${c}</button>`).join("")}
      </div>
      <div id="glossList"></div>
      <div class="btn-row">
        <button class="btn ${done ? "btn-accent" : "btn-primary"}" id="markGloss">
          ${done ? "✓ Encyklopedia zaliczona" : "Oznacz Encyklopedię jako przejrzaną"}
        </button>
        ${STORIES.length ? `<button class="btn btn-outline" onclick="go('stories')">Dalej: Historie z życia →</button>` : ""}
      </div>
    </div>
  `;

  let cat = "ALL";
  const listEl = document.getElementById("glossList");
  const searchEl = document.getElementById("glossSearch");

  function draw() {
    const q = searchEl.value.trim().toLowerCase();
    const items = GLOSSARY.filter(
      g => (cat === "ALL" || g.c === cat) && (g.t.toLowerCase().includes(q) || g.d.toLowerCase().includes(q))
    );
    listEl.innerHTML = items.length
      ? items.map(g => `
          <div class="glossary-card">
            <div class="glossary-head">
              <span class="glossary-term">${g.t}</span>
              <span class="tag">${g.c}</span>
            </div>
            <div class="muted" style="color:var(--text-main);font-size:14.2px;">${g.d}</div>
          </div>
        `).join("")
      : `<p class="muted">Brak wyników dla „${q}”.</p>`;
  }

  draw();
  searchEl.addEventListener("input", draw);
  document.querySelectorAll(".pill").forEach(p =>
    p.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      cat = p.dataset.cat;
      draw();
    })
  );
  document.getElementById("markGloss").addEventListener("click", () => {
    state.read.glossary = true;
    saveState();
    toast("Encyklopedia oznaczona jako przejrzana!");
    renderGlossary();
  });
}

function renderStories() {
  if (!STORIES.length) {
    container.innerHTML = `<div class="card"><h1>Historie z życia</h1><p class="muted">Brak wczytanych scenariuszy (sprawdź plik <code>data/historie.js</code>).</p></div>`;
    return;
  }

  const s = STORIES[activeStoryIdx] || STORIES[0];
  const tabs = STORIES.map((st, idx) => `
    <button class="story-tab ${idx === activeStoryIdx ? "active" : ""} ${state.storiesDone[st.id] ? "done" : ""}" data-idx="${idx}">
      #${idx + 1} ${state.storiesDone[st.id] ? "✓" : ""}
    </button>
  `).join("");

  container.innerHTML = `
    <div class="card">
      <span class="eyebrow">Praktyka • Scenariusze Decyzyjne (${Object.keys(state.storiesDone).length}/${STORIES.length})</span>
      <h1>Historie z życia: Co robisz?</h1>
      <div class="story-tabs">${tabs}</div>

      <div class="info-box teal">
        <span class="tag" style="margin-bottom:6px;display:inline-block;">${s.tag || "Scenariusz"}</span>
        <h2 style="margin:4px 0 8px;">${s.title}</h2>
        <p style="margin:0;">${s.intro}</p>
      </div>

      <div id="storyStage"></div>
    </div>
  `;

  document.querySelectorAll(".story-tab").forEach(b =>
    b.addEventListener("click", () => {
      activeStoryIdx = Number(b.dataset.idx);
      renderStories();
    })
  );

  const stage = document.getElementById("storyStage");
  function renderStep(options, titleText, isStep2) {
    const letters = ["A", "B", "C", "D"];
    stage.innerHTML = `
      ${titleText ? `<h3>${titleText}</h3>` : ""}
      <div class="choice-list">
        ${options.map((o, i) => `
          <button class="choice-btn" data-i="${i}">
            <span class="choice-letter">${letters[i] || i + 1}</span>
            <span>${o.t}</span>
          </button>
        `).join("")}
      </div>
      <div id="storyFb"></div>
    `;
    stage.querySelectorAll(".choice-btn").forEach(btn =>
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.i);
        const chosen = options[i];
        stage.querySelectorAll(".choice-btn").forEach((b, j) => {
          b.disabled = true;
          if (options[j].ok) b.classList.add("correct");
          else if (j === i) b.classList.add("wrong");
        });
        const fbEl = document.getElementById("storyFb");
        const canAdvance = s.step2 && !isStep2;
        if (!canAdvance) {
          state.storiesDone[s.id] = chosen.ok ? "ok" : "done";
          saveState();
        }
        const firstQuiz = QUIZ_DEFS[0] ? `quiz_${QUIZ_DEFS[0].key}` : "report";
        fbEl.innerHTML = `
          <div class="feedback ${chosen.ok ? "ok" : "bad"}">
            <strong class="fb-head">${chosen.ok ? "✓ Dobra decyzja!" : "✗ Ryzykowny wybór"}</strong>
            ${chosen.fb}
          </div>
          <div class="btn-row">
            ${canAdvance
              ? `<button class="btn btn-accent" id="goStep2">Przejdź do etapu 2 →</button>`
              : activeStoryIdx < STORIES.length - 1
                ? `<button class="btn btn-primary" id="nextStory">Następna historia (#${activeStoryIdx + 2}) →</button>`
                : `<button class="btn btn-primary" onclick="go('${firstQuiz}')">Przejdź do Testów →</button>`}
          </div>
        `;
        if (canAdvance) {
          document.getElementById("goStep2").addEventListener("click", () => renderStep(s.step2.options, s.step2.q, true));
        } else if (activeStoryIdx < STORIES.length - 1) {
          document.getElementById("nextStory").addEventListener("click", () => {
            activeStoryIdx++;
            renderStories();
          });
        }
      })
    );
  }
  renderStep(s.options, "Twoja decyzja:", false);
}

function startOrRenderQuiz(def) {
  const { key, title, questions: list, isTF } = def;
  if (!activeQuiz || activeQuiz.key !== key) {
    activeQuiz = { key, title, list, idx: 0, score: 0, answered: false, isTF };
  }
  const qz = activeQuiz;

  if (!qz.list || !qz.list.length) {
    container.innerHTML = `<div class="card"><h1>${title}</h1><p class="muted">Brak pytań w tym teście.</p></div>`;
    return;
  }

  if (qz.idx >= qz.list.length) {
    const pct = Math.round((qz.score / qz.list.length) * 100);
    state.quizzes[key] = { score: qz.score, total: qz.list.length, pct };
    saveState();
    container.innerHTML = `
      <div class="card">
        <span class="eyebrow">Wynik Testu</span>
        <h1>${qz.title}</h1>
        <div class="stat-grid">
          <div class="stat-card"><div class="stat-num">${qz.score}/${qz.list.length}</div><div class="stat-lbl">Poprawne odpowiedzi</div></div>
          <div class="stat-card"><div class="stat-num">${pct}%</div><div class="stat-lbl">Wynik procentowy</div></div>
          <div class="stat-card"><div class="stat-num">${pct >= 75 ? "ZAL." : "POWT."}</div><div class="stat-lbl">${pct >= 75 ? "Bardzo dobry wynik" : "Warto powtórzyć"}</div></div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="retryQuizBtn">Rozwiąż test ponownie</button>
          <button class="btn btn-accent" onclick="go('report')">Przejdź do Raportu →</button>
          <button class="btn btn-outline" onclick="go('home')">Strona główna</button>
        </div>
      </div>
    `;
    document.getElementById("retryQuizBtn").addEventListener("click", () => {
      activeQuiz = null;
      startOrRenderQuiz(def);
    });
    return;
  }

  const item = qz.list[qz.idx];
  const opts = isTF ? ["Prawda", "Fałsz"] : item.opts;
  const correctIdx = isTF ? (item.a ? 0 : 1) : item.a;
  const letters = ["A", "B", "C", "D"];

  container.innerHTML = `
    <div class="card">
      <span class="eyebrow">Test Interaktywny</span>
      <h1>${qz.title}</h1>
      <div class="quiz-meta">
        <span>Pytanie ${qz.idx + 1} z ${qz.list.length}</span>
        <span>Wynik bieżący: ${qz.score} pkt</span>
      </div>
      <h2 style="margin-top:8px;color:var(--text-main);">${item.q}</h2>
      <div class="choice-list" id="quizChoices">
        ${opts.map((o, i) => `
          <button class="choice-btn" data-i="${i}">
            <span class="choice-letter">${letters[i] || i + 1}</span>
            <span>${o}</span>
          </button>
        `).join("")}
      </div>
      <div id="quizFb"></div>
    </div>
  `;

  document.querySelectorAll("#quizChoices .choice-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      if (qz.answered) return;
      qz.answered = true;
      const i = Number(btn.dataset.i);
      const ok = i === correctIdx;
      if (ok) qz.score++;
      document.querySelectorAll("#quizChoices .choice-btn").forEach((b, j) => {
        b.disabled = true;
        if (j === correctIdx) b.classList.add("correct");
        else if (j === i) b.classList.add("wrong");
      });
      document.getElementById("quizFb").innerHTML = `
        <div class="feedback ${ok ? "ok" : "bad"}">
          <strong class="fb-head">${ok ? "✓ Poprawna odpowiedź!" : "✗ Błędna odpowiedź"}</strong>
          ${item.exp}
        </div>
        <div class="btn-row">
          <button class="btn btn-primary" id="nextQ">${qz.idx + 1 < qz.list.length ? "Następne pytanie →" : "Zobacz wynik końcowy →"}</button>
        </div>
      `;
      document.getElementById("nextQ").addEventListener("click", () => {
        qz.idx++;
        qz.answered = false;
        startOrRenderQuiz(def);
      });
    })
  );
}

function renderReport() {
  const pct = calcProgress();
  const readCount = READ_KEYS.filter(k => state.read[k]).length;
  const storiesCount = Object.keys(state.storiesDone).length;

  const quizRows = QUIZ_DEFS.map(q => {
    const res = state.quizzes[q.key];
    return `<tr><td>${q.title}</td><td>${res ? `${res.score}/${res.total} (${res.pct}%)` : "—"}</td></tr>`;
  }).join("");

  const textLines = [
    "=== RAPORT UKOŃCZENIA: SAFEHUB ===",
    `Data wygenerowania: ${new Date().toLocaleDateString("pl-PL")}`,
    `Całkowity postęp kursu: ${pct}%`,
    `Przeczytane moduły i encyklopedia: ${readCount}/${READ_KEYS.length}`,
    `Ukończone historie z życia: ${storiesCount}/${STORIES.length}`,
    ...QUIZ_DEFS.map(q => {
      const r = state.quizzes[q.key];
      return r ? `${q.title}: ${r.score}/${r.total} (${r.pct}%)` : `${q.title}: nie rozwiązano`;
    })
  ];

  container.innerHTML = `
    <div class="card">
      <span class="eyebrow">Podsumowanie Kursu</span>
      <h1>Raport Postępu i Wyników</h1>
      <div class="stat-grid">
        <div class="stat-card"><div class="stat-num">${pct}%</div><div class="stat-lbl">Całkowity postęp</div></div>
        <div class="stat-card"><div class="stat-num">${readCount}/${READ_KEYS.length}</div><div class="stat-lbl">Moduły + Encyklopedia</div></div>
        <div class="stat-card"><div class="stat-num">${storiesCount}/${STORIES.length}</div><div class="stat-lbl">Historie z życia</div></div>
      </div>

      ${QUIZ_DEFS.length ? `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Test</th><th>Wynik</th></tr></thead>
            <tbody>${quizRows}</tbody>
          </table>
        </div>
      ` : ""}

      <h3>Tekst raportu do skopiowania:</h3>
      <textarea id="reportArea" readonly style="width:100%;height:190px;padding:12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-subtle);color:var(--text-main);font-family:monospace;font-size:13px;">${textLines.join("\n")}</textarea>

      <div class="btn-row">
        <button class="btn btn-accent" id="copyBtn">Kopiuj raport do schowka</button>
        <button class="btn btn-primary" onclick="window.print()">Drukuj / Zapisz jako PDF</button>
        <button class="btn btn-outline" onclick="go('home')">Wróć na stronę główną</button>
      </div>
    </div>
  `;

  document.getElementById("copyBtn").addEventListener("click", () => {
    const area = document.getElementById("reportArea");
    area.select();
    try {
      document.execCommand("copy");
      toast("Raport skopiowany do schowka!");
    } catch (e) {
      toast("Zaznacz tekst i naciśnij Ctrl+C.");
    }
  });
}

// =========================================================================
// 4. OBSŁUGA ZDARZEŃ, EKSPORT/IMPORT JSON I RESET
// =========================================================================
const mobileBtn = document.getElementById("mobileMenuBtn");
if (mobileBtn) {
  mobileBtn.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
}

const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    state.dark = !state.dark;
    saveState();
    render();
  });
}

const exportBtn = document.getElementById("exportStateBtn");
if (exportBtn) {
  exportBtn.addEventListener("click", () => {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `safehub_postep_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("Wyeksportowano postęp do pliku JSON!");
    } catch (e) {
      toast("Nie udało się wyeksportować pliku.");
    }
  });
}

const importBtn = document.getElementById("importStateBtn");
const importInput = document.getElementById("importFileInput");
if (importBtn && importInput) {
  importBtn.addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const base = createDefaultState();
        const imported = JSON.parse(reader.result);
        state = {
          ...base,
          ...imported,
          read: { ...base.read, ...(imported.read || {}) },
          storiesDone: { ...(imported.storiesDone || {}) },
          quizzes: { ...base.quizzes, ...(imported.quizzes || {}) }
        };
        saveState();
        render();
        toast("Postęp został pomyślnie wczytany!");
      } catch (err) {
        toast("Błąd: nieprawidłowy plik JSON.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });
}

const resetModal = document.getElementById("resetModal");
const openReset = document.getElementById("openReset");
const cancelReset = document.getElementById("cancelReset");
const confirmReset = document.getElementById("confirmReset");

if (openReset && resetModal) {
  openReset.addEventListener("click", () => resetModal.classList.add("open"));
}
if (cancelReset && resetModal) {
  cancelReset.addEventListener("click", () => resetModal.classList.remove("open"));
}
if (confirmReset && resetModal) {
  confirmReset.addEventListener("click", () => {
    resetModal.classList.remove("open");
    state = createDefaultState();
    activeQuiz = null;
    saveState();
    render();
    toast("Cały postęp został wyczyszczony.");
  });
}

// Start aplikacji
buildNav();
render();
