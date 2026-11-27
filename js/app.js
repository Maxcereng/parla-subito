window.onerror = (msg, url, line) => alert("Error: " + msg + " (Línea " + line + ")");
/* =====================================================================
   js/app.js — Controlador principal de vistas, Quests, Badges y Estadísticas
   ===================================================================== */

import { WEEKS_PLAN, BADGES_CATALOG } from "./data.js";
import {
  appState,
  saveState,
  replaceAppState,
  createDefaultState,
  getTodayStr,
  getDueItems,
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
  speakItalian,
  bindQuizControls,
  setOnQuizFinish
} from "./quiz.js";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btnQuick = document.getElementById("btn-quick-theme");
  if (btnQuick) {
    btnQuick.textContent = theme === "sun" ? "🌙 Oscuro" : "☀️ Sol";
  }
}

function renderTopbar() {
  syncHeartsRegen();
  const p = appState.profile;
  p.playerLevel = Math.floor(p.xp / 100) + 1;

  document.getElementById("ui-level").textContent = `Nv. ${p.playerLevel} · ${p.currentContentLevel}`;
  document.getElementById("ui-xp").textContent = `⚡ ${p.xp} XP`;
  document.getElementById("ui-streak").textContent = `🔥 ${p.streak}d ${p.streakFreeze ? "❄️" : ""}`;
  document.getElementById("ui-hearts").textContent = `❤️ ${p.hearts}`;
}

function renderSrsDashboard() {
  const due = getDueItems();
  const srsBtn = document.getElementById("btn-start-srs");
  const dueCountEl = document.getElementById("ui-due-count");

  if (due.length > 0) {
    srsBtn.style.display = "flex";
    dueCountEl.textContent = due.length;
  } else {
    srsBtn.style.display = "none";
  }

  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  Object.values(appState.srs).forEach((entry) => {
    if (counts[entry.box] !== undefined) counts[entry.box] += 1;
  });

  const boxesEl = document.getElementById("ui-leitner-boxes");
  const labels = ["Caja 1", "Caja 2", "Caja 3", "Caja 4", "Dominadas"];
  boxesEl.innerHTML = [1, 2, 3, 4, 5]
    .map(
      (b, idx) => `
      <div class="box-pill">
        <strong>${counts[b]}</strong>
        <span>${labels[idx]}</span>
      </div>`
    )
    .join("");
}

function renderDailyQuests() {
  const quests = ensureDailyQuests();
  const container = document.getElementById("ui-quests-list");
  if (!container) return;

  container.innerHTML = quests
    .map((q) => {
      const done = q.claimed || q.progress >= q.target;
      return `
        <div class="quest-row">
          <div>
            <div style="font-weight:700; font-size:0.93rem;">${done ? "✅" : "🎯"} ${q.text}</div>
            <div class="muted" style="font-size:0.82rem;">Progreso: ${q.progress}/${q.target} · +${q.xp} XP</div>
          </div>
          ${
            q.manual && !done
              ? `<button type="button" class="btn week-btn btn-primary" data-claim-quest="${q.id}">¡Hecho!</button>`
              : `<span class="week-tag">${done ? "Lista" : `${q.progress}/${q.target}`}</span>`
          }
        </div>`;
    })
    .join("");

  container.querySelectorAll("button[data-claim-quest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      advanceQuestProgress(btn.getAttribute("data-claim-quest"), 1);
      saveState();
      refreshAllViews();
    });
  });
}

function renderWeeksMap() {
  const container = document.getElementById("ui-weeks-list");
  container.innerHTML = "";

  WEEKS_PLAN.forEach((w, idx) => {
    const isUnlocked = idx <= appState.profile.unlockedWeekIndex;
    const isCurrent = idx === appState.profile.unlockedWeekIndex;
    const weekData = appState.weeks[w.id] || { bestScore: 0, passed: false };

    const div = document.createElement("div");
    div.className = `week-item ${isUnlocked ? "" : "locked"} ${isCurrent ? "current" : ""}`;

    div.innerHTML = `
      <div>
        <span class="week-tag">${w.id} · ${w.level} ${weekData.passed ? "✅" : ""}</span>
        <h3 style="font-size:1rem; margin-bottom:2px;">${w.title}</h3>
        <div class="muted" style="font-size:0.84rem;">${w.desc}</div>
        ${weekData.bestScore > 0 ? `<div style="font-size:0.8rem; font-weight:700; margin-top:4px;">Mejor puntaje: ${weekData.bestScore}%</div>` : ""}
      </div>
      <button type="button" class="btn ${isCurrent ? "btn-primary" : ""} week-btn" ${isUnlocked ? "" : "disabled"} data-week="${w.id}">
        ${isUnlocked ? (weekData.passed ? "Repasar" : "Jugar") : "🔒"}
      </button>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll("button[data-week]").forEach((btn) => {
    btn.addEventListener("click", () => {
      startQuiz({ mode: "week", weekId: btn.getAttribute("data-week") }, switchView, renderTopbar);
    });
  });
}

function renderRealErrors() {
  const list = document.getElementById("ui-errors-list");
  const count = document.getElementById("ui-error-count");
  const practiceBtn = document.getElementById("btn-practice-errors");

  count.textContent = appState.realErrors.length;
  practiceBtn.style.display = appState.realErrors.length > 0 ? "inline-flex" : "none";
  list.innerHTML = "";

  if (appState.realErrors.length === 0) {
    list.innerHTML = `<p class="muted">Aún no apuntas frases reales. Úsalo cuando salgas o juegues fútbol.</p>`;
    return;
  }

  appState.realErrors
    .slice()
    .reverse()
    .forEach((item) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:1.05rem;">🇮🇹 ${item.heardIt}</strong>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="stat-pill" data-say="${item.heardIt.replace(/"/g, "&quot;")}" aria-label="Escuchar frase">🔊</button>
            <span class="week-tag">Caja ${item.box}/5</span>
            <button type="button" class="stat-pill" data-del="${item.id}" aria-label="Eliminar frase">🗑️</button>
          </div>
        </div>
        <div class="muted" style="margin-top:4px;">🇲🇽 ${item.meaningEs} · <em>${item.context || "calle"}</em></div>
      `;
      list.appendChild(card);
    });

  list.querySelectorAll("button[data-say]").forEach((btn) => {
    btn.addEventListener("click", () => speakItalian(btn.getAttribute("data-say")));
  });

  list.querySelectorAll("button[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteRealError(btn.getAttribute("data-del"));
      refreshAllViews();
    });
  });
}

function renderStatsAndBadges() {
  const stats = getStatsSummary();
  const statsEl = document.getElementById("ui-stats-grid");
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="card" style="margin:0; padding:12px;">
        <div class="muted" style="font-size:0.8rem;">Minutos hoy / total</div>
        <strong style="font-size:1.2rem;">${stats.minutesToday}m / ${stats.totalMinutes}m</strong>
      </div>
      <div class="card" style="margin:0; padding:12px;">
        <div class="muted" style="font-size:0.8rem;">Precisión global</div>
        <strong style="font-size:1.2rem;">${stats.accuracy}%</strong>
      </div>
      <div class="card" style="margin:0; padding:12px;">
        <div class="muted" style="font-size:0.8rem;">Frases dominadas</div>
        <strong style="font-size:1.2rem; color:var(--green);">${stats.masteredCount}</strong>
      </div>
      <div class="card" style="margin:0; padding:12px;">
        <div class="muted" style="font-size:0.8rem;">Racha / Escudo</div>
        <strong style="font-size:1.2rem;">${appState.profile.streak}d ${appState.profile.streakFreeze ? "❄️" : "—"}</strong>
      </div>
    `;
  }

  const weakEl = document.getElementById("ui-weak-words");
  if (weakEl) {
    if (stats.weakList.length === 0) {
      weakEl.innerHTML = `<p class="muted" style="margin:6px 0 0 0;">Sin frases débiles registradas todavía.</p>`;
    } else {
      weakEl.innerHTML = stats.weakList
        .map(
          (w) =>
            `<div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--border); font-size:0.9rem;">
              <span>🇮🇹 <strong>${w.label}</strong></span>
              <span class="muted">${w.misses} fallos</span>
            </div>`
        )
        .join("");
    }
  }

  const badgesEl = document.getElementById("ui-badges-grid");
  if (badgesEl) {
    badgesEl.innerHTML = BADGES_CATALOG.map((b) => {
      const earned = appState.badges.includes(b.id);
      return `
        <div class="badge-card ${earned ? "earned" : "locked"}">
          <div style="font-size:1.6rem; margin-bottom:4px;">${b.icon}</div>
          <strong>${b.title}</strong>
          <div class="muted" style="font-size:0.78rem; margin-top:2px;">${b.desc}</div>
        </div>`;
    }).join("");
  }
}

export function refreshAllViews() {
  renderTopbar();
  renderSrsDashboard();
  renderDailyQuests();
  renderWeeksMap();
  renderRealErrors();
  renderStatsAndBadges();
}

export function switchView(targetId, keepQuizBody = false) {
  if (!keepQuizBody) {
    document.body.classList.remove("in-quiz");
  }
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

  document.getElementById(targetId).classList.add("active");
  const activeBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);
  if (activeBtn) activeBtn.classList.add("active");
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.getAttribute("data-target")));
  });

  document.getElementById("btn-quick-theme").addEventListener("click", () => {
    const next = appState.profile.settings.theme === "sun" ? "dark" : "sun";
    appState.profile.settings.theme = next;
    document.getElementById("sel-theme").value = next;
    saveState();
    applyTheme(next);
  });

  const selTheme = document.getElementById("sel-theme");
  selTheme.value = appState.profile.settings.theme;
  selTheme.addEventListener("change", (e) => {
    appState.profile.settings.theme = e.target.value;
    saveState();
    applyTheme(e.target.value);
  });

  const selRate = document.getElementById("sel-tts-rate");
  if (selRate) {
    selRate.value = String(appState.profile.settings.ttsRate || 0.9);
    selRate.addEventListener("change", (e) => {
      appState.profile.settings.ttsRate = parseFloat(e.target.value);
      saveState();
      speakItalian("Ciao, andiamo a giocare!");
    });
  }

  const chkVulgar = document.getElementById("chk-vulgar");
  chkVulgar.checked = appState.profile.settings.showVulgar;
  chkVulgar.addEventListener("change", (e) => {
    appState.profile.settings.showVulgar = e.target.checked;
    saveState();
    renderSrsDashboard();
  });

  document.getElementById("btn-start-mission").addEventListener("click", () => {
    const currentWeek = WEEKS_PLAN[appState.profile.unlockedWeekIndex];
    startQuiz({ mode: "week", weekId: currentWeek.id }, switchView, renderTopbar);
  });

  document.getElementById("btn-start-srs").addEventListener("click", () =>
    startQuiz({ mode: "srs" }, switchView, renderTopbar)
  );
  document.getElementById("btn-practice-errors").addEventListener("click", () =>
    startQuiz({ mode: "real_errors" }, switchView, renderTopbar)
  );
  document.getElementById("btn-mode-cancha").addEventListener("click", () =>
    startQuiz({ mode: "cancha" }, switchView, renderTopbar)
  );
  document.getElementById("btn-mode-noche").addEventListener("click", () =>
    startQuiz({ mode: "noche" }, switchView, renderTopbar)
  );
  document.getElementById("btn-mode-parolacce").addEventListener("click", () =>
    startQuiz({ mode: "parolacce" }, switchView, renderTopbar)
  );

  document.getElementById("btn-res-home").addEventListener("click", () => {
    document.body.classList.remove("in-quiz");
    refreshAllViews();
    switchView("view-home");
  });

  document.getElementById("form-real-error").addEventListener("submit", (e) => {
    e.preventDefault();
    const heard = document.getElementById("inp-heard").value.trim();
    const meaning = document.getElementById("inp-meaning").value.trim();
    const context = document.getElementById("sel-error-context").value;

    const check = validateRealPhrase(heard, meaning);
    if (!check.ok) {
      alert(check.reason);
      return;
    }

    const newId = "err_" + Date.now();
    appState.realErrors.push({
      id: newId,
      heardIt: heard,
      meaningEs: meaning,
      context,
      createdAt: getTodayStr(),
      box: 1,
      nextReview: Date.now()
    });

    appState.srs[newId] = { box: 1, nextReview: Date.now(), hits: 0, misses: 0 };
    evaluateBadges();
    saveState();

    document.getElementById("inp-heard").value = "";
    document.getElementById("inp-meaning").value = "";
    refreshAllViews();
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parla-subito-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btn-import").addEventListener("click", () => {
    document.getElementById("file-import").click();
  });

  document.getElementById("file-import").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported && imported.profile) {
          replaceAppState(Object.assign(createDefaultState(), imported));
          applyTheme(appState.profile.settings.theme);
          refreshAllViews();
          alert("Progreso importado correctamente.");
        }
      } catch (err) {
        alert("El archivo JSON no es válido.");
      }
    };
    reader.readAsText(file);
  });

  bindQuizControls(switchView, refreshAllViews);
  setOnQuizFinish(refreshAllViews);
}

function registerSW() {
  const statusEl = document.getElementById("ui-sw-status");
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => {
        statusEl.textContent = "✅ Listo para usar sin internet (Offline activo)";
      })
      .catch(() => {
        statusEl.textContent = "⚠️ Abre por HTTPS para activar modo offline";
      });
  }
}

function initApp() {
  checkStreakStatusOnOpen();
  ensureDailyQuests();
  applyTheme(appState.profile.settings.theme);
  bindEvents();
  refreshAllViews();
  registerSW();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }
}

initApp();