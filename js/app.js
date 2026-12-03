/* =====================================================================
   js/app.js — Controlador principal (Mapa S1-S10 x N1-N5, Gramática,
               Lecturas Chat/Crónica, Quests explicadas y Humor/Memes IT)
   ===================================================================== */

import {
  WEEKS_PLAN,
  SUBLEVELS_META,
  BADGES_CATALOG,
  GRAMMAR_MODULES,
  READINGS_BANK,
  MEMES_HUMOR_BANK
} from "./data.js";
import {
  appState,
  saveState,
  replaceAppState,
  createDefaultState,
  getTodayStr,
  getDueItems,
  getOrderedNodes,
  getNextUnlockedNode,
  validateRealPhrase,
  deleteRealError
} from "./state.js";
import {
  syncHeartsRegen,
  checkStreakStatusOnOpen,
  ensureDailyQuests,
  advanceQuestProgress,
  evaluateBadges,
  getStatsSummary
} from "./gamification.js";
import {
  startQuiz,
  startGrammarDrill,
  startReadingSession,
  speakItalian,
  setOnQuizFinish,
  bindQuizControls
} from "./quiz.js";

function applyTheme(themePref) {
  const root = document.documentElement;
  if (themePref === "auto") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", themePref);
  }
  const btn = document.getElementById("btn-theme-toggle");
  if (btn) {
    const labels = { auto: "☀️ Sol", light: "🌙 Noche", dark: "🌓 Auto" };
    btn.textContent = labels[themePref] || "🌓 Tema";
  }
}

function updateTopbar() {
  syncHeartsRegen();
  const p = appState.profile;
  p.playerLevel = Math.floor((p.xp || 0) / 100) + 1;

  const nextNode = getNextUnlockedNode();
  document.getElementById("badge-level").textContent = `Nv.${p.playerLevel} · ${nextNode.weekId}-${nextNode.subId}`;
  document.getElementById("badge-xp").textContent = `⚡ ${p.xp} XP`;
  document.getElementById("badge-streak").textContent = `🔥 ${p.streak}d ${p.streakFreeze ? "❄️" : ""}`;
  document.getElementById("badge-hearts").textContent = `❤️ ${p.hearts}`;

  const dueCount = getDueItems().length;
  const dueBadge = document.getElementById("srs-due-badge");
  if (dueBadge) dueBadge.textContent = dueCount;

  const startBtn = document.getElementById("btn-start-quick");
  if (startBtn) {
    startBtn.textContent = `▶ Continuar ${nextNode.weekId} · ${nextNode.subId} (10 ejercicios)`;
  }
}

function switchView(viewId, hideNav = false) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  if (hideNav) {
    document.body.classList.add("in-quiz");
  } else {
    document.body.classList.remove("in-quiz");
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewId);
    });
  }
  window.scrollTo(0, 0);
}

/* =====================================================================
   RENDERIZADO DE QUESTS DIARIAS (CON SIGNIFICADO, EJEMPLO Y AUDIO)
   ===================================================================== */
function renderQuests() {
  const returned = ensureDailyQuests();
  const list = Array.isArray(returned) ? returned : (appState.dailyQuests?.items || appState.dailyQuests || []);
  const container = document.getElementById("quests-list");
  if (!container) return;

  container.innerHTML = list
    .map(
      (q) => `
    <div style="padding:10px 0; border-bottom:1px solid var(--border); display:flex; flex-direction:column; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div style="font-size:0.94rem; font-weight:700;">${q.claimed ? "✅" : "🎯"} ${q.text}</div>
        <span class="week-tag" style="white-space:nowrap;">+${q.xp} XP</span>
      </div>
      ${q.meaning ? `<div class="muted" style="font-size:0.84rem; line-height:1.35;">💡 ${q.meaning}</div>` : ""}
      ${q.example ? `<div style="font-size:0.82rem; color:var(--text); background:var(--bg); padding:6px 8px; border-radius:8px; border:1px solid var(--border);">📌 <em>${q.example}</em></div>` : ""}
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:2px;">
        <span class="muted" style="font-size:0.8rem;">Progreso: ${q.progress}/${q.target}</span>
        <div style="display:flex; gap:6px; align-items:center;">
          ${q.speak ? `<button type="button" class="stat-pill" data-quest-speak="${q.speak}" style="font-size:0.8rem; padding:4px 10px;">🔊 Oír</button>` : ""}
          ${
            q.manual && !q.claimed
              ? `<button type="button" class="stat-pill" data-claim-quest="${q.id}" style="border-color:var(--green); color:var(--green); font-size:0.8rem; padding:4px 10px;">¡Hecho! ✔</button>`
              : ""
          }
        </div>
      </div>
    </div>`
    )
    .join("");

  container.querySelectorAll("[data-quest-speak]").forEach((btn) => {
    btn.addEventListener("click", () => speakItalian(btn.getAttribute("data-quest-speak")));
  });

  container.querySelectorAll("[data-claim-quest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      advanceQuestProgress(btn.getAttribute("data-claim-quest"), 1);
      saveState();
      refreshAll();
    });
  });
}

/* =====================================================================
   RENDERIZADO DEL MAPA DE 10 SEMANAS x 5 SUB-NIVELES (N1..N5)
   ===================================================================== */
function renderWeeksMap() {
  const list = document.getElementById("weeks-list");
  if (!list) return;
  list.innerHTML = "";

  const orderedNodes = getOrderedNodes();
  const maxUnlockedIdx = appState.profile.unlockedNodeIndex || 0;

  WEEKS_PLAN.forEach((w) => {
    const passedCount = SUBLEVELS_META.filter(
      (sub) => appState.subLevels[`${w.id}_${sub.id}`]?.passed
    ).length;

    const firstNodeIdx = orderedNodes.findIndex((n) => n.weekId === w.id && n.subId === "N1");
    const isWeekUnlocked = firstNodeIdx <= maxUnlockedIdx;

    const card = document.createElement("div");
    card.className = "week-card";
    card.style.flexDirection = "column";
    card.style.alignItems = "stretch";
    card.style.gap = "10px";
    if (!isWeekUnlocked) card.style.opacity = "0.58";

    const subButtonsHtml = SUBLEVELS_META.map((sub) => {
      const nodeKey = `${w.id}_${sub.id}`;
      const nodeIdx = orderedNodes.findIndex((n) => n.key === nodeKey);
      const unlocked = nodeIdx <= maxUnlockedIdx;
      const info = appState.subLevels[nodeKey] || { bestScore: 0, passed: false };
      const isCurrent = nodeIdx === maxUnlockedIdx;

      let statusIcon = "🔒";
      if (info.passed) statusIcon = "✅";
      else if (isCurrent) statusIcon = "▶️";
      else if (unlocked) statusIcon = "🟢";

      return `
        <button
          type="button"
          class="btn option-btn"
          data-week="${w.id}"
          data-sub="${sub.id}"
          ${unlocked ? "" : "disabled"}
          style="min-height:48px; padding:8px 10px; display:flex; justify-content:space-between; align-items:center; font-size:0.86rem; ${
            isCurrent ? "border-color:var(--green); border-width:2px;" : ""
          }"
        >
          <span><strong>${sub.id}</strong> · ${sub.label.replace(/^N\d\s·\s/, "")}</span>
          <span style="white-space:nowrap; font-size:0.8rem;">${info.bestScore > 0 ? `${info.bestScore}% ` : ""}${statusIcon}</span>
        </button>
      `;
    }).join("");

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
        <div>
          <span class="week-tag">${w.id} · ${passedCount}/5 completados</span>
          <h3 style="margin:6px 0 2px;">${w.title}</h3>
          <p class="muted" style="margin:0; font-size:0.86rem;">${w.desc}</p>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:6px; margin-top:2px;">
        ${subButtonsHtml}
      </div>
    `;

    card.querySelectorAll("button[data-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const weekId = btn.getAttribute("data-week");
        const subId = btn.getAttribute("data-sub");
        startQuiz({ mode: "sublevel", weekId, subId }, switchView, updateTopbar);
      });
    });

    list.appendChild(card);
  });
}

/* =====================================================================
   RENDERIZADO DE LA PESTAÑA GRAMÁTICA (MECÁNICA DEL IDIOMA + DRILLS)
   ===================================================================== */
function renderGrammarView() {
  const container = document.getElementById("grammar-modules-list");
  if (!container) return;

  container.innerHTML = GRAMMAR_MODULES.map(
    (mod) => `
    <div class="card" style="margin-bottom:12px;">
      <span class="week-tag">${mod.tag}</span>
      <h3 style="margin:8px 0 4px;">${mod.title}</h3>
      <p class="muted" style="margin:0 0 10px; font-size:0.88rem;">${mod.summary}</p>
      <ul style="margin:0 0 12px; padding-left:18px; display:flex; flex-direction:column; gap:6px; font-size:0.88rem; line-height:1.4;">
        ${mod.rules.map((r) => `<li>${r}</li>`).join("")}
      </ul>
      <button type="button" class="btn btn-primary" data-grammar-drill="${mod.id}">
        🧩 Practicar esta regla (${mod.drills.length} ejercicios)
      </button>
    </div>
  `
  ).join("");

  container.querySelectorAll("[data-grammar-drill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      startGrammarDrill(btn.getAttribute("data-grammar-drill"), switchView, updateTopbar);
    });
  });
}

/* =====================================================================
   RENDERIZADO DE LECTURAS ESTILO CHAT / CRÓNICA (DENTRO DE MODOS)
   ===================================================================== */
function renderReadingsList() {
  const container = document.getElementById("readings-list");
  if (!container) return;

  container.innerHTML = READINGS_BANK.map(
    (r) => `
    <div class="week-card" style="flex-direction:column; align-items:stretch; gap:8px;">
      <div>
        <span class="week-tag">${r.tag}</span>
        <h3 style="margin:6px 0 2px;">${r.title}</h3>
        <p class="muted" style="margin:0; font-size:0.85rem;">Conversación cotidiana con palabras tocables y mini-quiz de ${r.questions.length} preguntas.</p>
      </div>
      <button type="button" class="btn btn-secondary" data-reading-id="${r.id}">
        📖 Leer y hacer mini-quiz
      </button>
    </div>
  `
  ).join("");

  container.querySelectorAll("[data-reading-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      startReadingSession(btn.getAttribute("data-reading-id"), switchView, updateTopbar);
    });
  });
}

/* =====================================================================
   RENDERIZADO DE "OÍ ALGO" + HUMOR Y MEMES ITALIANOS
   ===================================================================== */
function renderRealErrorsList() {
  const listEl = document.getElementById("real-errors-list");
  if (!listEl) return;

  if (appState.realErrors.length === 0) {
    listEl.innerHTML = `<p class="muted" style="font-size:0.9rem;">Aún no has guardado frases reales. ¡Apunta la próxima palabra nueva que escuches!</p>`;
  } else {
    listEl.innerHTML = appState.realErrors
      .slice()
      .reverse()
      .map(
        (err) => `
        <div class="week-card" style="padding:10px 12px;">
          <div style="flex:1; padding-right:8px;">
            <span class="week-tag">${err.context} · Caja ${err.box || 1}/5</span>
            <div style="font-weight:700; margin-top:4px;">"${err.heardIt}"</div>
            <div class="muted" style="font-size:0.86rem;">→ ${err.meaningEs}</div>
          </div>
          <div style="display:flex; gap:6px; align-items:center;">
            <button class="stat-pill" type="button" data-say="${err.heardIt}" aria-label="Escuchar">🔊</button>
            <button class="stat-pill" type="button" data-del-err="${err.id}" aria-label="Borrar frase" style="border-color:var(--red); color:var(--red);">🗑️</button>
          </div>
        </div>`
      )
      .join("");

    listEl.querySelectorAll("button[data-say]").forEach((btn) => {
      btn.addEventListener("click", () => speakItalian(btn.getAttribute("data-say")));
    });

    listEl.querySelectorAll("button[data-del-err]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-err");
        deleteRealError(id);
        refreshAll();
      });
    });
  }

  // Renderizar tarjetas de Humor y Memes Italianos
  const memesEl = document.getElementById("memes-humor-list");
  if (memesEl) {
    memesEl.innerHTML = MEMES_HUMOR_BANK.map(
      (m) => `
      <div class="week-card" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="week-tag">${m.badge}</span>
          <button type="button" class="stat-pill" data-meme-speak="${m.speak}" style="font-size:0.8rem; padding:4px 10px;">🔊 Oír remate</button>
        </div>
        <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:10px; font-size:0.86rem;">
          <div class="muted" style="margin-bottom:4px;">${m.memeTop}</div>
          <div style="font-weight:800; color:var(--blue); font-size:0.95rem;">${m.memeBottom}</div>
          <div style="margin-top:6px; font-style:italic;">🇮🇹 "${m.punchlineIt}"</div>
        </div>
        <div class="muted" style="font-size:0.84rem; line-height:1.38;">💡 ${m.explanation}</div>
      </div>
    `
    ).join("");

    memesEl.querySelectorAll("[data-meme-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakItalian(btn.getAttribute("data-meme-speak")));
    });
  }
}

function renderProfileAndStats() {
  const stats = getStatsSummary();
  document.getElementById("stat-min-today").textContent = `${stats.minutesToday} min`;
  document.getElementById("stat-accuracy").textContent = `${stats.accuracy}%`;
  document.getElementById("stat-mastered").textContent = `${stats.masteredCount}`;
  document.getElementById("stat-total-min").textContent = `${stats.totalMinutes} min`;

  const weakEl = document.getElementById("weak-topics-list");
  if (stats.weakList.length === 0) {
    weakEl.innerHTML = `<p class="muted" style="font-size:0.88rem;">Sin puntos débiles críticos registrados aún.</p>`;
  } else {
    weakEl.innerHTML = stats.weakList
      .map((w) => `<span class="stat-pill" style="margin:3px;">⚠️ ${w.label} (${w.misses} fallos)</span>`)
      .join("");
  }

  const badgesGrid = document.getElementById("badges-grid");
  const unlockedSet = new Set(appState.badges || []);
  badgesGrid.innerHTML = BADGES_CATALOG.map((b) => {
    const isUnlocked = unlockedSet.has(b.id);
    return `
      <div class="week-card" style="opacity:${isUnlocked ? "1" : "0.45"}; padding:10px;">
        <div>
          <div style="font-size:1.35rem;">${b.icon} <strong>${b.title}</strong></div>
          <div class="muted" style="font-size:0.82rem; margin-top:2px;">${b.desc}</div>
        </div>
        <span>${isUnlocked ? "✅" : "🔒"}</span>
      </div>`;
  }).join("");

  const rateInput = document.getElementById("input-tts-rate");
  const rateLabel = document.getElementById("tts-rate-label");
  if (rateInput && rateLabel) {
    rateInput.value = appState.profile.settings.ttsRate || 0.9;
    rateLabel.textContent = `${rateInput.value}x`;
  }
  const vulgarCheck = document.getElementById("toggle-vulgar");
  if (vulgarCheck) vulgarCheck.checked = !!appState.profile.settings.showVulgar;
}

function refreshAll() {
  updateTopbar();
  renderQuests();
  renderWeeksMap();
  renderGrammarView();
  renderReadingsList();
  renderRealErrorsList();
  renderProfileAndStats();
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      refreshAll();
      switchView(btn.dataset.view);
    });
  });

  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const order = ["auto", "light", "dark"];
    const curr = appState.profile.settings.theme || "auto";
    const next = order[(order.indexOf(curr) + 1) % order.length];
    appState.profile.settings.theme = next;
    saveState();
    applyTheme(next);
  });

  document.getElementById("btn-start-quick").addEventListener("click", () => {
    const nextNode = getNextUnlockedNode();
    startQuiz(
      { mode: "sublevel", weekId: nextNode.weekId, subId: nextNode.subId },
      switchView,
      updateTopbar
    );
  });

  document.getElementById("btn-mode-srs").addEventListener("click", () =>
    startQuiz({ mode: "srs" }, switchView, updateTopbar)
  );
  document.getElementById("btn-mode-cancha").addEventListener("click", () =>
    startQuiz({ mode: "cancha" }, switchView, updateTopbar)
  );
  document.getElementById("btn-mode-noche").addEventListener("click", () =>
    startQuiz({ mode: "noche" }, switchView, updateTopbar)
  );
  document.getElementById("btn-mode-parolacce").addEventListener("click", () =>
    startQuiz({ mode: "parolacce" }, switchView, updateTopbar)
  );

  document.getElementById("btn-save-real-error").addEventListener("click", () => {
    const itInput = document.getElementById("input-real-it");
    const esInput = document.getElementById("input-real-es");
    const ctxInput = document.getElementById("input-real-ctx");

    const check = validateRealPhrase(itInput.value, esInput.value);
    if (!check.ok) {
      alert(`⚠️ ${check.reason}`);
      return;
    }

    const cleanIt = itInput.value.trim();
    const cleanEs = esInput.value.trim();
    const newId = "err_" + Date.now();

    appState.realErrors.push({
      id: newId,
      heardIt: cleanIt,
      meaningEs: cleanEs,
      context: ctxInput.value,
      createdAt: getTodayStr(),
      box: 1,
      nextReview: Date.now()
    });
    appState.srs[newId] = { box: 1, nextReview: Date.now(), hits: 0, misses: 0 };

    evaluateBadges();
    saveState();

    itInput.value = "";
    esInput.value = "";
    refreshAll();
    speakItalian(cleanIt);
  });

  document.getElementById("btn-practice-real-errors").addEventListener("click", () => {
    if (appState.realErrors.length === 0) {
      alert("Primero guarda al menos 1 frase real arriba.");
      return;
    }
    startQuiz({ mode: "real_errors" }, switchView, updateTopbar);
  });

  document.getElementById("input-tts-rate").addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    appState.profile.settings.ttsRate = val;
    document.getElementById("tts-rate-label").textContent = `${val}x`;
    saveState();
  });

  document.getElementById("btn-test-tts").addEventListener("click", () => {
    speakItalian("Ciao raga! Ci sta, stasera andiamo in discoteca a ballare!");
  });

  document.getElementById("toggle-vulgar").addEventListener("change", (e) => {
    appState.profile.settings.showVulgar = e.target.checked;
    saveState();
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const dataStr = JSON.stringify(appState, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parla-subito-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btn-import-json").addEventListener("click", () => {
    document.getElementById("input-import-file").click();
  });

  document.getElementById("input-import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!imported.profile || !imported.srs) throw new Error("Formato inválido");
        replaceAppState(imported);
        applyTheme(appState.profile.settings.theme || "auto");
        refreshAll();
        alert("✅ Progreso restaurado con éxito.");
      } catch (err) {
        alert("❌ El archivo JSON no es válido.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset-all").addEventListener("click", () => {
    if (confirm("¿Seguro que quieres borrar todo tu progreso y reiniciar desde S1-N1?")) {
      replaceAppState(createDefaultState());
      applyTheme("auto");
      refreshAll();
      switchView("view-home");
    }
  });

  document.getElementById("btn-res-home").addEventListener("click", () => {
    refreshAll();
    switchView("view-home");
  });

  bindQuizControls(switchView, refreshAll);
  setOnQuizFinish(refreshAll);
}

function registerServiceWorker() {
  const statusEl = document.getElementById("offline-status");
  if (!("serviceWorker" in navigator)) {
    if (statusEl) statusEl.textContent = "ℹ️ Modo navegador estándar";
    return;
  }

  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      if (statusEl) statusEl.textContent = "✅ Listo para usar sin internet (Offline activo)";
    })
    .catch(() => {
      if (statusEl) statusEl.textContent = "⚠️ Abre con internet 1 vez para activar modo offline";
    });
}

document.addEventListener("DOMContentLoaded", () => {
  checkStreakStatusOnOpen();
  applyTheme(appState.profile.settings.theme || "auto");
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
  bindEvents();
  refreshAll();
  registerServiceWorker();
});