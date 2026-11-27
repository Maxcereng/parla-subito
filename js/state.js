/* =====================================================================
   js/state.js — Estado persistente versionado, migraciones y motor SRS
   ===================================================================== */

import { ITEMS_BANK } from "./data.js";

export const STORAGE_KEY = "parla_subito_v1";
const DAY_MS = 24 * 60 * 60 * 1000;
const BOX_INTERVALS_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };

export function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultState() {
  return {
    version: 2,
    profile: {
      xp: 0,
      playerLevel: 1,
      currentContentLevel: "N1",
      unlockedWeekIndex: 0,
      hearts: 5,
      lastHeartAt: Date.now(),
      streak: 0,
      streakFreeze: true,
      lastPlayDate: null,
      settings: {
        theme: "auto",
        ttsRate: 0.9,
        showVulgar: false
      }
    },
    weeks: {},
    srs: {},
    realErrors: [],
    dailyQuests: null,
    badges: [],
    stats: {
      minutesToday: 0,
      minutesDate: getTodayStr(),
      totalMinutes: 0,
      answered: 0,
      correct: 0,
      weakCounts: {}
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const base = createDefaultState();

    // Fusión segura para conservar tu progreso previo de Sprint 1-3 sin perder datos
    return {
      ...base,
      ...parsed,
      version: 2,
      profile: {
        ...base.profile,
        ...(parsed.profile || {}),
        settings: {
          ...base.profile.settings,
          ...((parsed.profile && parsed.profile.settings) || {})
        }
      },
      stats: {
        ...base.stats,
        ...(parsed.stats || {})
      }
    };
  } catch (e) {
    return createDefaultState();
  }
}

export let appState = loadState();

export function replaceAppState(newState) {
  appState = newState;
  saveState();
}

export function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

/* =====================================================================
   MOTOR SRS (LEITNER 5 CAJAS) + CONVERSIÓN DE ERRORES REALES
   ===================================================================== */
export function updateSrsItem(itemId, isCorrect) {
  const current = appState.srs[itemId] || { box: 1, nextReview: 0, hits: 0, misses: 0 };
  let nextBox = current.box;

  if (isCorrect) {
    nextBox = Math.min(5, current.box + 1);
    current.hits += 1;
  } else {
    nextBox = 1;
    current.misses += 1;
    appState.stats.weakCounts[itemId] = (appState.stats.weakCounts[itemId] || 0) + 1;
  }

  const daysWait = BOX_INTERVALS_DAYS[nextBox] || 0;
  appState.srs[itemId] = {
    box: nextBox,
    nextReview: Date.now() + daysWait * DAY_MS,
    hits: current.hits,
    misses: current.misses
  };

  if (itemId.startsWith("err_")) {
    const realErr = appState.realErrors.find((e) => e.id === itemId);
    if (realErr) {
      realErr.box = nextBox;
      realErr.nextReview = appState.srs[itemId].nextReview;
    }
  }
}

export function buildQuestionFromRealError(errObj) {
  const distractorsPool = [
    "No pasa nada / tranquilo",
    "¿Dónde está la salida?",
    "Dame dos cervezas por favor",
    "Nos vemos mañana en la cancha",
    "¡Qué buen gol metiste!",
    "No tengo ni idea"
  ].filter((d) => d.toLowerCase() !== errObj.meaningEs.toLowerCase());

  // Mezcla rápida local sin dependencias circulares
  const shuffledDistractors = distractorsPool.sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [errObj.meaningEs, ...shuffledDistractors];

  return {
    id: errObj.id,
    level: "REAL",
    week: "REAL",
    topic: "oido_en_calle",
    type: "real_error",
    skill: "comprension",
    modes: ["srs", "real_errors"],
    prompt: `Oíste esto con tus amigos: "${errObj.heardIt}". ¿Qué significa?`,
    speak: errObj.heardIt,
    phonetic: errObj.heardIt,
    options,
    answer: 0,
    note: `Apuntado por ti el ${errObj.createdAt}: "${errObj.heardIt}" → ${errObj.meaningEs}.`
  };
}

export function getAllPlayableItems() {
  const realItems = appState.realErrors.map(buildQuestionFromRealError);
  return [...ITEMS_BANK, ...realItems];
}

export function getDueItems() {
  const now = Date.now();
  const allItems = getAllPlayableItems();
  return allItems.filter((item) => {
    if (item.isVulgar && !appState.profile.settings.showVulgar) return false;
    if (item.id.startsWith("err_")) {
      const srsEntry = appState.srs[item.id];
      if (!srsEntry) return true;
      return srsEntry.nextReview <= now;
    }
    const srsEntry = appState.srs[item.id];
    return srsEntry && srsEntry.nextReview <= now;
  });
}