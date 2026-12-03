/* =====================================================================
   js/gamification.js — Corazones, Racha, Combos, Quests explicadas y Badges
   ===================================================================== */

import { ITEMS_BANK } from "./data.js";
import { appState, saveState, getTodayStr } from "./state.js";

const HEART_REGEN_MS = 30 * 60 * 1000;

export function syncHeartsRegen() {
  const p = appState.profile;
  if (p.hearts >= 5) {
    p.lastHeartAt = Date.now();
    return 0;
  }
  const now = Date.now();
  const elapsed = now - (p.lastHeartAt || now);
  const gained = Math.floor(elapsed / HEART_REGEN_MS);

  if (gained > 0) {
    p.hearts = Math.min(5, p.hearts + gained);
    p.lastHeartAt = p.hearts >= 5 ? now : (p.lastHeartAt || now) + gained * HEART_REGEN_MS;
    saveState();
  }
  const remMs = HEART_REGEN_MS - ((now - (p.lastHeartAt || now)) % HEART_REGEN_MS);
  return Math.max(1, Math.ceil(remMs / 60000));
}

export function checkStreakStatusOnOpen() {
  const p = appState.profile;
  const today = getTodayStr();
  if (!p.lastPlayDate || p.lastPlayDate === today) return;

  const last = new Date(p.lastPlayDate + "T00:00:00");
  const curr = new Date(today + "T00:00:00");
  const diffDays = Math.round((curr - last) / (24 * 60 * 60 * 1000));

  if (diffDays === 2 && p.streakFreeze && p.streak > 0) {
    p.streakFreeze = false;
    p.lastPlayDate = new Date(curr.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    saveState();
  } else if (diffDays > 1) {
    p.streak = 0;
    saveState();
  }
}

export function registerDailyActivity(minutesSpent = 2) {
  const p = appState.profile;
  const today = getTodayStr();

  if (appState.stats.minutesDate !== today) {
    appState.stats.minutesDate = today;
    appState.stats.minutesToday = 0;
  }
  appState.stats.minutesToday += minutesSpent;
  appState.stats.totalMinutes += minutesSpent;

  if (p.lastPlayDate !== today) {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    p.streak = p.lastPlayDate === yesterday ? p.streak + 1 : 1;
    p.lastPlayDate = today;
  }

  evaluateBadges();
}

export function getComboMultiplier(comboStreak) {
  if (comboStreak >= 5) return 2.0;
  if (comboStreak >= 3) return 1.5;
  return 1.0;
}

const REAL_WORLD_QUESTS_POOL = [
  {
    text: "Reto real: Suelta 'Ci sta!' o 'Ci sto!' hoy",
    speak: "Ci sta! Dai, ci sto!",
    meaning: "'Ci sta!' = me late / tiene sentido. 'Ci sto!' = le entro / me apunto.",
    example: "Cuando tus amigos armen plan para salir o jugar: 'Ci sto, andiamo!'"
  },
  {
    text: "Reto real: Responde 'Figurati!' cuando te den las gracias",
    speak: "Figurati!",
    meaning: "'Figurati!' = de nada / ni lo menciones / cómo crees.",
    example: "Si alguien te dice 'Grazie mille!', suéltalo con una sonrisa en vez de 'prego'."
  },
  {
    text: "Reto real: Usa 'Dai raga!' o 'Che figata!' con amigos",
    speak: "Dai raga, che figata!",
    meaning: "'Dai raga!' = ¡dale chavos / venga! · 'Che figata!' = ¡qué chingón / qué pasada!",
    example: "En pleno partido para animar al equipo o al ver una jugada buenísima."
  },
  {
    text: "Reto real: Abre una plática con 'Allora, che si fa stasera?'",
    speak: "Allora, che si fa stasera?",
    meaning: "'Allora' = entonces / bueno · 'che si fa stasera?' = ¿qué se hace esta noche?",
    example: "En el grupo de WhatsApp o al salir de clase un viernes por la tarde."
  },
  {
    text: "Reto real: Pide algo en barra diciendo 'Ci fai... per favore?'",
    speak: "Ciao, ci fai due birre per favore?",
    meaning: "'Ci fai...?' = ¿nos pones / nos sirves...? (súper natural en bares de Italia).",
    example: "En la barra al pedir cervezas, cafés o unos shots ('cicchetti')."
  }
];

export function ensureDailyQuests() {
  const today = getTodayStr();
  if (
    appState.dailyQuests &&
    appState.dailyQuests.date === today &&
    Array.isArray(appState.dailyQuests.list)
  ) {
    return appState.dailyQuests.list;
  }

  const dayIndex = new Date().getDate() % REAL_WORLD_QUESTS_POOL.length;
  const realChallenge = REAL_WORLD_QUESTS_POOL[dayIndex];

  appState.dailyQuests = {
    date: today,
    list: [
      {
        id: "q_10_ans",
        text: "Responde 10 ejercicios hoy",
        meaning: "Completa un sub-nivel completo (N1 a N5) para mantener activo tu SRS.",
        target: 10,
        progress: 0,
        xp: 25,
        claimed: false
      },
      {
        id: "q_grammar_or_read",
        text: "Completa 1 lectura o drill de Gramática",
        meaning: "Entrena la estructura real del idioma en la pestaña Gramática o Modos.",
        target: 1,
        progress: 0,
        xp: 25,
        claimed: false
      },
      {
        id: "q_real_phrase",
        text: realChallenge.text,
        speak: realChallenge.speak,
        meaning: realChallenge.meaning,
        example: realChallenge.example,
        target: 1,
        progress: 0,
        xp: 35,
        claimed: false,
        manual: true
      }
    ]
  };
  saveState();
  return appState.dailyQuests.list;
}

export function advanceQuestProgress(questId, amount = 1) {
  const list = ensureDailyQuests();
  const q = list.find((item) => item.id === questId);
  if (!q || q.claimed) return;

  q.progress = Math.min(q.target, q.progress + amount);
  if (q.progress >= q.target && !q.claimed) {
    q.claimed = true;
    appState.profile.xp += q.xp;
  }
}

export function evaluateBadges(context = {}) {
  const unlocked = new Set(appState.badges || []);
  const newlyEarned = [];

  function grant(id) {
    if (!unlocked.has(id)) {
      unlocked.add(id);
      newlyEarned.push(id);
    }
  }

  if (context.topic === "futbol" && context.isCorrect) grant("first_che_gol");
  if (appState.profile.streak >= 7) grant("streak_7");

  const s5Complete = ["N1", "N2", "N3", "N4", "N5"].every(
    (sub) => appState.subLevels && appState.subLevels[`S5_${sub}`]?.passed
  );
  if (s5Complete || (appState.weeks.S5 && appState.weeks.S5.passed)) grant("boss_s5");

  if (context.modeCompleted === "parolacce") grant("no_bestemmia");
  if ((appState.realErrors || []).length >= 3) grant("street_spy");
  if ((appState.profile.unlockedNodeIndex || 0) >= 49 && appState.subLevels?.S10_N5?.passed) {
    grant("boss_s10");
  }

  appState.badges = Array.from(unlocked);
  return newlyEarned;
}

export function getStatsSummary() {
  const today = getTodayStr();
  const minutesToday = appState.stats.minutesDate === today ? appState.stats.minutesToday : 0;
  const totalMinutes = appState.stats.totalMinutes || 0;
  const answered = appState.stats.answered || 0;
  const correct = appState.stats.correct || 0;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  let masteredCount = 0;
  Object.values(appState.srs || {}).forEach((entry) => {
    if (entry.box >= 4) masteredCount += 1;
  });

  const weakEntries = Object.entries(appState.stats.weakCounts || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const weakList = weakEntries.map(([id, misses]) => {
    const item = ITEMS_BANK.find((it) => it.id === id);
    const realErr = (appState.realErrors || []).find((e) => e.id === id);
    const label = item ? item.speak : realErr ? realErr.heardIt : id;
    return { label, misses };
  });

  return { minutesToday, totalMinutes, accuracy, masteredCount, weakList };
}