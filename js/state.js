/* =====================================================================
   js/state.js — Estado persistente v3 (50 sub-niveles S1-N1..S10-N5 + SRS)
   ===================================================================== */

import { ITEMS_BANK, WEEKS_PLAN, SUBLEVELS_META } from "./data.js";

export const STORAGE_KEY = "parla_subito_v1";
const DAY_MS = 24 * 60 * 60 * 1000;
const BOX_INTERVALS_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };

export function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function getOrderedNodes() {
  const nodes = [];
  WEEKS_PLAN.forEach((w) => {
    SUBLEVELS_META.forEach((sub) => {
      nodes.push({
        key: `${w.id}_${sub.id}`,
        weekId: w.id,
        subId: sub.id,
        weekTitle: w.title,
        subLabel: sub.label
      });
    });
  });
  return nodes;
}

export function createDefaultState() {
  return {
    version: 3,
    profile: {
      xp: 0,
      playerLevel: 1,
      currentContentLevel: "N1",
      unlockedWeekIndex: 0,
      unlockedNodeIndex: 0,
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
    subLevels: {},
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

    const merged = {
      ...base,
      ...parsed,
      version: 3,
      profile: {
        ...base.profile,
        ...(parsed.profile || {}),
        settings: {
          ...base.profile.settings,
          ...((parsed.profile && parsed.profile.settings) || {})
        }
      },
      subLevels: parsed.subLevels || {},
      stats: {
        ...base.stats,
        ...(parsed.stats || {})
      }
    };

    // Migración suave: si el usuario ya tenía unlockedWeekIndex > 0 y no tenía unlockedNodeIndex
    if (
      typeof parsed.profile?.unlockedNodeIndex !== "number" &&
      typeof parsed.profile?.unlockedWeekIndex === "number" &&
      parsed.profile.unlockedWeekIndex > 0
    ) {
      merged.profile.unlockedNodeIndex = Math.min(49, parsed.profile.unlockedWeekIndex * 5);
    }

    return merged;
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
  appState.updatedAt = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

export function getNextUnlockedNode() {
  const nodes = getOrderedNodes();
  const idx = Math.min(nodes.length - 1, Math.max(0, appState.profile.unlockedNodeIndex || 0));
  return { ...nodes[idx], index: idx };
}

/* =====================================================================
   VALIDACIÓN Y BORRADO DE FRASES REALES ("OÍ ALGO")
   ===================================================================== */
export function validateRealPhrase(heardIt, meaningEs) {
  const cleanIt = heardIt.trim();
  const cleanEs = meaningEs.trim();

  const hasLettersIt = /[a-zA-ZàèéìòóùÀÈÉÌÒÓÙ]{2,}/.test(cleanIt);
  const hasLettersEs = /[a-zA-ZáéíóúñÁÉÍÓÚÑ]{2,}/.test(cleanEs);
  const notRepeatedChars = !/^(.)\1{3,}$/.test(cleanIt.replace(/\s+/g, ""));

  if (!hasLettersIt || !notRepeatedChars || cleanIt.length > 80) {
    return { ok: false, reason: "Escribe una palabra o frase real en italiano (ej. 'Che sfiga!' o 'Ci sta')." };
  }
  if (!hasLettersEs || cleanEs.length > 100) {
    return { ok: false, reason: "Agrega un significado claro en español (ej. '¡Qué mala suerte!')." };
  }
  const duplicate = appState.realErrors.some(
    (e) => e.heardIt.toLowerCase() === cleanIt.toLowerCase()
  );
  if (duplicate) {
    return { ok: false, reason: "Esa frase ya la tienes guardada en tu lista." };
  }
  return { ok: true };
}

export function deleteRealError(errorId) {
  appState.realErrors = appState.realErrors.filter((e) => e.id !== errorId);
  delete appState.srs[errorId];
  if (appState.stats && appState.stats.weakCounts) {
    delete appState.stats.weakCounts[errorId];
  }
  saveState();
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

  const shuffledDistractors = distractorsPool.sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [errObj.meaningEs, ...shuffledDistractors];

  return {
    id: errObj.id,
    level: "REAL",
    week: "REAL",
    topic: errObj.context || "calle",
    type: "real_error",
    skill: "comprension",
    modes: ["srs", "real_errors"],
    prompt: `Oíste esto (${errObj.context || "calle"}): "${errObj.heardIt}". ¿Qué significa?`,
    speak: errObj.heardIt,
    phonetic: errObj.heardIt,
    options,
    optionNotes: [
      `¡Exacto! Lo apuntaste el ${errObj.createdAt}: "${errObj.heardIt}" = ${errObj.meaningEs}.`,
      "Incorrecto: ese no es el significado que guardaste para esta frase.",
      "Incorrecto: revisa tu libreta de 'Oí algo'.",
      "Incorrecto: esa es otra expresión cotidiana."
    ],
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