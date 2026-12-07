import { ITEMS_BANK } from '../data/data.js';
import { AppState, getTodayStr, QuestItem } from './state';
import { VOCAB_BANK } from '../data/vocab';
import { FALSE_FRIENDS_BANK } from '../data/falseFriends';

const HEART_REGEN_MS = 30 * 60 * 1000;

const REAL_WORLD_QUESTS_POOL = [
  {
    text: "Reto real: Suelta 'Ci sta!' o 'Ci sto!' hoy",
    speak: 'Ci sta! Dai, ci sto!',
    meaning: "'Ci sta!' = me late / tiene sentido. 'Ci sto!' = le entro / me apunto.",
    example: "Cuando tus amigos armen plan para salir o jugar: 'Ci sto, andiamo!'"
  },
  {
    text: "Reto real: Responde 'Figurati!' cuando te den las gracias",
    speak: 'Figurati!',
    meaning: "'Figurati!' = de nada / ni lo menciones / cómo crees.",
    example: "Si alguien te dice 'Grazie mille!', suéltalo con una sonrisa en vez de 'prego'."
  },
  {
    text: "Reto real: Usa 'Dai raga!' o 'Che figata!' con amigos",
    speak: 'Dai raga, che figata!',
    meaning: "'Dai raga!' = ¡dale chavos / venga! · 'Che figata!' = ¡qué chingón / qué pasada!",
    example: 'En pleno partido para animar al equipo o al ver una jugada buenísima.'
  },
  {
    text: "Reto real: Abre una plática con 'Allora, che si fa stasera?'",
    speak: 'Allora, che si fa stasera?',
    meaning: "'Allora' = entonces / bueno · 'che si fa stasera?' = ¿qué se hace esta noche?",
    example: 'En el grupo de WhatsApp o al salir de clase un viernes por la tarde.'
  },
  {
    text: "Reto real: Pide algo en barra diciendo 'Ci fai... per favore?'",
    speak: 'Ciao, ci fai due birre per favore?',
    meaning: "'Ci fai...?' = ¿nos pones / nos sirves...? (súper natural en bares de Italia).",
    example: "En la barra al pedir cervezas, cafés o unos shots ('cicchetti')."
  }
];

export function syncHeartsRegen(state: AppState): boolean {
  const p = state.profile;
  if (p.hearts >= 5) {
    p.lastHeartAt = Date.now();
    return false;
  }
  const now = Date.now();
  const elapsed = now - (p.lastHeartAt || now);
  const gained = Math.floor(elapsed / HEART_REGEN_MS);

  if (gained > 0) {
    p.hearts = Math.min(5, p.hearts + gained);
    p.lastHeartAt = p.hearts >= 5 ? now : (p.lastHeartAt || now) + gained * HEART_REGEN_MS;
    return true;
  }
  return false;
}

export function checkStreakStatusOnOpen(state: AppState): boolean {
  const p = state.profile;
  const today = getTodayStr();
  if (!p.lastPlayDate || p.lastPlayDate === today) return false;

  const last = new Date(p.lastPlayDate + 'T00:00:00');
  const curr = new Date(today + 'T00:00:00');
  const diffDays = Math.round((curr.getTime() - last.getTime()) / (24 * 60 * 60 * 1000));

  if (diffDays === 2 && p.streakFreeze && p.streak > 0) {
    p.streakFreeze = false;
    p.lastPlayDate = new Date(curr.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    return true;
  } else if (diffDays > 1) {
    p.streak = 0;
    return true;
  }
  return false;
}

export function ensureDailyQuests(state: AppState): { list: QuestItem[]; changed: boolean } {
  const today = getTodayStr();
  if (state.dailyQuests && state.dailyQuests.date === today && Array.isArray(state.dailyQuests.list) && state.dailyQuests.list.length > 0) {
    return { list: state.dailyQuests.list, changed: false };
  }

  const dayIndex = new Date().getDate() % REAL_WORLD_QUESTS_POOL.length;
  const realChallenge = REAL_WORLD_QUESTS_POOL[dayIndex];

  state.dailyQuests = {
    date: today,
    list: [
      {
        id: 'q_10_ans',
        text: 'Responde 10 ejercicios hoy',
        meaning: 'Completa un sub-nivel completo (N1 a N5) para mantener activo tu SRS.',
        target: 10,
        progress: 0,
        xp: 25,
        claimed: false
      },
      {
        id: 'q_grammar_or_read',
        text: 'Completa 1 lectura o drill de Gramática',
        meaning: 'Entrena la estructura real del idioma en la pestaña Studio o Modi.',
        target: 1,
        progress: 0,
        xp: 25,
        claimed: false
      },
      {
        id: 'q_real_phrase',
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
  return { list: state.dailyQuests.list, changed: true };
}

export function advanceQuestProgress(state: AppState, questId: string, amount = 1): void {
  const { list } = ensureDailyQuests(state);
  const q = list.find((item) => item.id === questId);
  if (!q || q.claimed) return;

  q.progress = Math.min(q.target, q.progress + amount);
  if (q.progress >= q.target && !q.claimed) {
    q.claimed = true;
    state.profile.xp += q.xp;
  }
}

export function registerDailyActivity(state: AppState, minutesSpent = 2): void {
  const p = state.profile;
  const today = getTodayStr();

  if (state.stats.minutesDate !== today) {
    state.stats.minutesDate = today;
    state.stats.minutesToday = 0;
  }
  state.stats.minutesToday += minutesSpent;
  state.stats.totalMinutes += minutesSpent;

  if (p.lastPlayDate !== today) {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    p.streak = p.lastPlayDate === yesterday ? p.streak + 1 : 1;
    p.lastPlayDate = today;
  }
}

export function evaluateBadges(state: AppState, context: { topic?: string; isCorrect?: boolean; modeCompleted?: string } = {}): void {
  const unlocked = new Set(state.badges || []);

  if (context.topic === 'futbol' && context.isCorrect) unlocked.add('first_che_gol');
  if (state.profile.streak >= 7) unlocked.add('streak_7');

  const s5Complete = ['N1', 'N2', 'N3', 'N4', 'N5'].every((sub) => state.subLevels?.[`S5_${sub}`]?.passed);
  if (s5Complete || state.weeks?.S5?.passed) unlocked.add('boss_s5');

  if (context.modeCompleted === 'parolacce') unlocked.add('no_bestemmia');
  if ((state.realErrors || []).length >= 3) unlocked.add('street_spy');
  if ((state.profile.unlockedNodeIndex || 0) >= 49 && state.subLevels?.S10_N5?.passed) {
    unlocked.add('boss_s10');
  }

  state.badges = Array.from(unlocked);
}

export function getStatsSummary(state: AppState) {
  const today = getTodayStr();
  const minutesToday = state.stats.minutesDate === today ? state.stats.minutesToday : 0;
  const totalMinutes = state.stats.totalMinutes || 0;
  const answered = state.stats.answered || 0;
  const correct = state.stats.correct || 0;
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  let masteredCount = 0;
  Object.values(state.srs || {}).forEach((entry) => {
    if (entry.box >= 4) masteredCount += 1;
  });

  const weakEntries = Object.entries(state.stats.weakCounts || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const weakList = weakEntries.map(([id, misses]) => {
    const item = ITEMS_BANK.find((it: any) => it.id === id);
    const realErr = (state.realErrors || []).find((e) => e.id === id);
    const vocabItem = VOCAB_BANK.find((v) => v.id === id);
    const ffItem = FALSE_FRIENDS_BANK.find((f) => f.id === id);

    const label = item
      ? item.speak
      : realErr
        ? realErr.heardIt
        : vocabItem
          ? vocabItem.kind === 'verb'
            ? vocabItem.infinitive
            : vocabItem.it
          : ffItem
            ? `${ffItem.it} (false friend)`
            : id;
    return { label, misses };
  });

  return { minutesToday, totalMinutes, accuracy, masteredCount, weakList };
}