import { WEEKS_PLAN, SUBLEVELS_META, ITEMS_BANK } from '../data/data.js';
import { VOCAB_BANK } from '../data/vocab';
import { FALSE_FRIENDS_BANK } from '../data/falseFriends';

const STORAGE_KEY = 'parla_subito_state_v2';
const LEGACY_KEYS = ['parla_subito_state_v1', 'parla_subito_state'];

export interface QuestItem {
  id: string;
  text: string;
  speak?: string;
  meaning?: string;
  example?: string;
  target: number;
  progress: number;
  xp: number;
  claimed: boolean;
  manual?: boolean;
}

export interface RealErrorItem {
  id: string;
  heardIt: string;
  meaningEs: string;
  context: string;
  createdAt: string;
  box: number;
  nextReview: number;
}

export interface AppState {
  profile: {
    xp: number;
    playerLevel: number;
    streak: number;
    streakFreeze: boolean;
    lastPlayDate: string | null;
    hearts: number;
    lastHeartAt: number;
    unlockedNodeIndex: number;
    settings: {
      theme: 'auto' | 'light' | 'dark';
      ttsRate: number;
      showVulgar: boolean;
    };
  };
  subLevels: Record<string, { bestScore: number; passed: boolean }>;
  weeks: Record<string, { passed?: boolean }>;
  srs: Record<string, { box: number; nextReview: number; hits: number; misses: number }>;
  realErrors: RealErrorItem[];
  badges: string[];
  dailyQuests: {
    date: string;
    list: QuestItem[];
  };
  stats: {
    minutesDate: string;
    minutesToday: number;
    totalMinutes: number;
    answered: number;
    correct: number;
    weakCounts: Record<string, number>;
  };
}

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultState(): AppState {
  return {
    profile: {
      xp: 0,
      playerLevel: 1,
      streak: 0,
      streakFreeze: true,
      lastPlayDate: null,
      hearts: 5,
      lastHeartAt: Date.now(),
      unlockedNodeIndex: 0,
      settings: {
        theme: 'auto',
        ttsRate: 0.9,
        showVulgar: true
      }
    },
    subLevels: {},
    weeks: {},
    srs: {},
    realErrors: [],
    badges: [],
    dailyQuests: {
      date: '',
      list: []
    },
    stats: {
      minutesDate: getTodayStr(),
      minutesToday: 0,
      totalMinutes: 0,
      answered: 0,
      correct: 0,
      weakCounts: {}
    }
  };
}

/**
 * Repara cualquier estado previo o corrupto de localStorage sin perder progreso
 */
export function migrateAndSanitizeState(raw: any): AppState {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const profile = raw.profile || {};
  const settings = profile.settings || {};

  const sanitized: AppState = {
    profile: {
      xp: Number(profile.xp) || 0,
      playerLevel: Number(profile.playerLevel) || 1,
      streak: Number(profile.streak) || 0,
      streakFreeze: profile.streakFreeze !== undefined ? Boolean(profile.streakFreeze) : true,
      lastPlayDate: typeof profile.lastPlayDate === 'string' ? profile.lastPlayDate : null,
      hearts: typeof profile.hearts === 'number' ? Math.min(5, Math.max(0, profile.hearts)) : 5,
      lastHeartAt: Number(profile.lastHeartAt) || Date.now(),
      unlockedNodeIndex: Number(profile.unlockedNodeIndex) || 0,
      settings: {
        theme: ['auto', 'light', 'dark'].includes(settings.theme) ? settings.theme : 'auto',
        ttsRate: Number(settings.ttsRate) || 0.9,
        showVulgar: settings.showVulgar !== undefined ? Boolean(settings.showVulgar) : true
      }
    },
    subLevels: raw.subLevels && typeof raw.subLevels === 'object' ? raw.subLevels : {},
    weeks: raw.weeks && typeof raw.weeks === 'object' ? raw.weeks : {},
    srs: raw.srs && typeof raw.srs === 'object' ? raw.srs : {},
    realErrors: Array.isArray(raw.realErrors) ? raw.realErrors : [],
    badges: Array.isArray(raw.badges) ? raw.badges : [],
    dailyQuests: {
      date: typeof raw.dailyQuests?.date === 'string' ? raw.dailyQuests.date : '',
      list: Array.isArray(raw.dailyQuests?.list) ? raw.dailyQuests.list : []
    },
    stats: {
      minutesDate: typeof raw.stats?.minutesDate === 'string' ? raw.stats.minutesDate : getTodayStr(),
      minutesToday: Number(raw.stats?.minutesToday) || 0,
      totalMinutes: Number(raw.stats?.totalMinutes) || 0,
      answered: Number(raw.stats?.answered) || 0,
      correct: Number(raw.stats?.correct) || 0,
      weakCounts: raw.stats?.weakCounts && typeof raw.stats.weakCounts === 'object' ? raw.stats.weakCounts : {}
    }
  };

  return sanitized;
}

export function loadInitialState(): AppState {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    if (current) return migrateAndSanitizeState(JSON.parse(current));

    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const migrated = migrateAndSanitizeState(JSON.parse(legacyRaw));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Si el JSON está corrupto, iniciar limpio
  }
  return createDefaultState();
}

export function saveStateToStorage(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar si Safari está en modo privado estricto
  }
}

export interface OrderedNode {
  key: string;
  weekId: string;
  subId: string;
  index: number;
}

export function getOrderedNodes(): OrderedNode[] {
  const nodes: OrderedNode[] = [];
  WEEKS_PLAN.forEach((w: any) => {
    SUBLEVELS_META.forEach((sub: any) => {
      nodes.push({
        key: `${w.id}_${sub.id}`,
        weekId: w.id,
        subId: sub.id,
        index: nodes.length
      });
    });
  });
  return nodes;
}

export function getNextUnlockedNode(state: AppState): OrderedNode {
  const nodes = getOrderedNodes();
  const idx = Math.min(Math.max(0, state.profile.unlockedNodeIndex || 0), nodes.length - 1);
  return nodes[idx];
}

export function getDueItems(state: AppState) {
  const now = Date.now();
  const dueFromBank = ITEMS_BANK.filter((item: any) => {
    const entry = state.srs[item.id];
    return entry && entry.nextReview <= now;
  });
  const dueFromReal = state.realErrors
    .filter((err) => (err.nextReview || 0) <= now)
    .map((err) => ({
      id: err.id,
      week: 'REAL',
      subLevel: 'N1',
      topic: err.context,
      type: 'mcq',
      prompt: `¿Qué significa "${err.heardIt}"?`,
      speak: err.heardIt,
      options: [err.meaningEs, '¡Qué buen partido!', 'Vamos a pedir la cuenta', 'No tengo ni idea'],
      answer: err.meaningEs,
      note: `Frase guardada en contexto: ${err.context}`
    }));
    const allVocabMeanings = VOCAB_BANK.map((v) => v.es);
  const dueFromVocab = VOCAB_BANK.filter((entry) => {
    const s = state.srs[entry.id];
    return s && s.nextReview <= now;
  }).map((entry) => {
    const itLabel =
      entry.kind === 'verb'
        ? entry.infinitive
        : entry.kind === 'noun'
          ? `${entry.article}${entry.article.endsWith("'") ? '' : ' '}${entry.it}`
          : entry.it;
    const distractors = allVocabMeanings
      .filter((m) => m !== entry.es)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return {
      id: entry.id,
      topic: entry.category,
      type: 'mcq',
      prompt: `¿Qué significa '${itLabel}' en español?`,
      speak: itLabel,
      options: [entry.es, ...distractors].sort(() => Math.random() - 0.5),
      answer: entry.es,
      note: `Ejemplo: "${entry.exampleIt}" (${entry.exampleEs})`
    };
  });

  const allFfMeanings = FALSE_FRIENDS_BANK.map((f) => f.itMeaning);
  const dueFromFalseFriends = FALSE_FRIENDS_BANK.filter((ff) => {
    const s = state.srs[ff.id];
    return s && s.nextReview <= now;
  }).map((ff) => {
    const cleanTrap =
      ff.esLookalike.toLowerCase() !== ff.itMeaning.toLowerCase()
        ? ff.esLookalike
        : `${ff.esLookalike} (trampa)`;
    const others = allFfMeanings
      .filter((m) => m.toLowerCase() !== ff.itMeaning.toLowerCase() && m.toLowerCase() !== cleanTrap.toLowerCase())
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    return {
      id: ff.id,
      topic: ff.category,
      type: 'mcq',
      prompt: `🎭 ¡Cuidado con la trampa! En italiano, '${ff.it}' significa:`,
      speak: ff.it,
      options: [ff.itMeaning, cleanTrap, ...others].sort(() => Math.random() - 0.5),
      answer: ff.itMeaning,
      note: `⚠️ '${ff.it}' = ${ff.itMeaning} (NO "${ff.esLookalike}", que en italiano se dice "${ff.esLookalikeInIt}").`
    };
  });

  return [...dueFromReal, ...dueFromBank, ...dueFromVocab, ...dueFromFalseFriends];

  return [...dueFromReal, ...dueFromBank];
}

export function updateSrsEntry(state: AppState, itemId: string, isCorrect: boolean): void {
  const intervalsMs = [0, 4 * 3600e3, 24 * 3600e3, 3 * 86400e3, 7 * 86400e3, 21 * 86400e3];
  const prev = state.srs[itemId] || { box: 1, nextReview: Date.now(), hits: 0, misses: 0 };

  if (isCorrect) {
    const nextBox = Math.min(5, (prev.box || 1) + 1);
    state.srs[itemId] = {
      box: nextBox,
      nextReview: Date.now() + intervalsMs[nextBox],
      hits: (prev.hits || 0) + 1,
      misses: prev.misses || 0
    };
  } else {
    state.srs[itemId] = {
      box: 1,
      nextReview: Date.now() + intervalsMs[1],
      hits: prev.hits || 0,
      misses: (prev.misses || 0) + 1
    };
    state.stats.weakCounts[itemId] = (state.stats.weakCounts[itemId] || 0) + 1;
  }

  const realIdx = state.realErrors.findIndex((e) => e.id === itemId);
  if (realIdx !== -1) {
    state.realErrors[realIdx].box = state.srs[itemId].box;
    state.realErrors[realIdx].nextReview = state.srs[itemId].nextReview;
  }
}

export function validateRealPhrase(itText: string, esText: string): { ok: boolean; reason?: string } {
  const it = (itText || '').trim();
  const es = (esText || '').trim();
  if (it.length < 2) return { ok: false, reason: 'Escribe la frase o palabra en italiano.' };
  if (es.length < 2) return { ok: false, reason: 'Escribe qué significa en español.' };
  return { ok: true };
}