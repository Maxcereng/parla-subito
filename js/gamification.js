/* =====================================================================
   js/gamification.js — Sprint 4: Combos, Vidas, Streak Freeze, Quests, Badges y Stats
   ===================================================================== */

import { ITEMS_BANK } from "./data.js";
import { appState, getTodayStr, saveState } from "./state.js";

const HEART_REGEN_MS = 20 * 60 * 1000; // 1 corazón cada 20 minutos
const MAX_HEARTS = 5;

/* =====================================================================
   1. REGENERACIÓN DE CORAZONES POR TIEMPO
   ===================================================================== */
export function syncHeartsRegen() {
  const p = appState.profile;
  if (p.hearts >= MAX_HEARTS) {
    p.lastHeartAt = Date.now();
    return 0;
  }

  const now = Date.now();
  const elapsed = now - (p.lastHeartAt || now);
  const gained = Math.floor(elapsed / HEART_REGEN_MS);

  if (gained > 0) {
    p.hearts = Math.min(MAX_HEARTS, p.hearts + gained);
    p.lastHeartAt = p.hearts >= MAX_HEARTS ? now : p.lastHeartAt + gained * HEART_REGEN_MS;
    saveState();
  }

  if (p.hearts >= MAX_HEARTS) return 0;
  return Math.max(1, Math.ceil((HEART_REGEN_MS - (now - p.lastHeartAt)) / 60000));
}

/* =====================================================================
   2. RACHA DIARIA Y STREAK FREEZE (1 DÍA DE PERDÓN)
   ===================================================================== */
export function checkStreakStatusOnOpen() {
  const p = appState.profile;
  if (!p.lastPlayDate) return;

  const today = getTodayStr();
  if (p.lastPlayDate === today) return;

  const lastMs = new Date(p.lastPlayDate + "T00:00:00").getTime();
  const todayMs = new Date(today + "T00:00:00").getTime();
  const diffDays = Math.round((todayMs - lastMs) / (24 * 60 * 60 * 1000));

  if (diffDays === 2 && p.streak > 0) {
    if (p.streakFreeze) {
      // El escudo absorbe el día perdido (ej. salida de noche con amigos)
      p.streakFreeze = false;
      p.lastPlayDate = new Date(todayMs - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      saveState();
    } else {
      p.streak = 0;
      saveState();
    }
  } else if (diffDays > 2) {
    p.streak = 0;
    saveState();
  }
}

export function registerDailyActivity(minutesSpent) {
  const today = getTodayStr();
  const p = appState.profile;

  if (appState.stats.minutesDate !== today) {
    appState.stats.minutesDate = today;
    appState.stats.minutesToday = 0;
  }

  appState.stats.minutesToday += minutesSpent;
  appState.stats.totalMinutes += minutesSpent;

  if (p.lastPlayDate !== today) {
    p.streak += 1;
    p.lastPlayDate = today;
    // Cada 5 días de racha recarga el Streak Freeze si estaba gastado
    if (p.streak % 5 === 0) {
      p.streakFreeze = true;
    }
  }
}

/* =====================================================================
   3. MULTIPLICADOR DE COMBO POR ACIERTOS SEGUIDOS
   ===================================================================== */
export function getComboMultiplier(streakInSession) {
  if (streakInSession >= 5) return 2.0;
  if (streakInSession >= 3) return 1.5;
  return 1.0;
}

/* =====================================================================
   4. QUESTS DIARIAS AUTOMÁTICAS
   ===================================================================== */
export function ensureDailyQuests() {
  const today = getTodayStr();
  if (appState.dailyQuests && appState.dailyQuests.date === today) {
    return appState.dailyQuests.items;
  }

  appState.dailyQuests = {
    date: today,
    items: [
      { id: "q_10_ans", text: "Responde 10 preguntas hoy", progress: 0, target: 10, xp: 20, claimed: false },
      { id: "q_false_friend", text: "Identifica 1 falso amigo o frase de calle", progress: 0, target: 1, xp: 15, claimed: false },
      { id: "q_real_life", text: "Reto real: usa 'Dai!' o 'Ci sta!' con un amigo", progress: 0, target: 1, xp: 25, claimed: false, manual: true }
    ]
  };
  saveState();
  return appState.dailyQuests.items;
}

export function advanceQuestProgress(questId, amount = 1) {
  const quests = ensureDailyQuests();
  const q = quests.find((item) => item.id === questId);
  if (!q || q.claimed) return;

  q.progress = Math.min(q.target, q.progress + amount);
  if (q.progress >= q.target && !q.claimed) {
    q.claimed = true;
    appState.profile.xp += q.xp;
  }
}

/* =====================================================================
   5. LOGROS / BADGES DESBLOQUEABLES
   ===================================================================== */
export function unlockBadge(badgeId) {
  if (!appState.badges.includes(badgeId)) {
    appState.badges.push(badgeId);
    return true;
  }
  return false;
}

export function evaluateBadges(context = {}) {
  const newlyUnlocked = [];
  if (context.topic === "futbol" && context.isCorrect && unlockBadge("first_che_gol")) {
    newlyUnlocked.push("first_che_gol");
  }
  if (appState.profile.streak >= 7 && unlockBadge("streak_7")) {
    newlyUnlocked.push("streak_7");
  }
  if (context.weekPassed === "S5" && unlockBadge("boss_s5")) {
    newlyUnlocked.push("boss_s5");
  }
  if (context.modeCompleted === "parolacce" && unlockBadge("no_bestemmia")) {
    newlyUnlocked.push("no_bestemmia");
  }
  if (appState.realErrors.length >= 3 && unlockBadge("street_spy")) {
    newlyUnlocked.push("street_spy");
  }
  if (context.weekPassed === "S10" && unlockBadge("boss_s10")) {
    newlyUnlocked.push("boss_s10");
  }
  return newlyUnlocked;
}

/* =====================================================================
   6. RESUMEN DE ESTADÍSTICAS Y PALABRAS DÉBILES
   ===================================================================== */
export function getStatsSummary() {
  const st = appState.stats;
  const today = getTodayStr();
  const minutesToday = st.minutesDate === today ? st.minutesToday : 0;
  const accuracy = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;

  let masteredCount = 0;
  Object.values(appState.srs).forEach((entry) => {
    if (entry.box >= 4) masteredCount += 1;
  });

  // Top 3 frases más falladas para mostrar en Perfil
  const weakList = Object.entries(st.weakCounts || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([itemId, misses]) => {
      const bankItem = ITEMS_BANK.find((it) => it.id === itemId);
      const realItem = appState.realErrors.find((it) => it.id === itemId);
      const label = bankItem ? bankItem.speak : realItem ? realItem.heardIt : itemId;
      return { label, misses };
    });

  return {
    minutesToday,
    totalMinutes: st.totalMinutes,
    accuracy,
    masteredCount,
    weakList
  };
}