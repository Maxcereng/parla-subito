/* =====================================================================
   js/quiz.js — Motor 500 ejercicios (S1-N1..S10-N5), Explicación por
                opción elegida, Píldoras tocables, Lecturas y Gramática
   ===================================================================== */

import {
  ITEMS_BANK,
  WEEKS_PLAN,
  BADGES_CATALOG,
  READINGS_BANK,
  GRAMMAR_MODULES
} from "./data.js";
import {
  appState,
  saveState,
  updateSrsItem,
  getDueItems,
  buildQuestionFromRealError,
  getOrderedNodes
} from "./state.js";
import {
  syncHeartsRegen,
  registerDailyActivity,
  getComboMultiplier,
  advanceQuestProgress,
  evaluateBadges
} from "./gamification.js";

let activeQuiz = null;
let onQuizFinishCallback = null;

export function setOnQuizFinish(cb) {
  onQuizFinishCallback = cb;
}

function pickBestItalianVoice() {
  const voices = window.speechSynthesis.getVoices();
  const itVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("it"));
  if (itVoices.length === 0) return null;

  const preferred = itVoices.find((v) =>
    /enhanced|premium|federica|luca|alice/i.test(v.name)
  );
  return preferred || itVoices[0];
}

export function speakItalian(text) {
  if (!("speechSynthesis" in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "it-IT";
    utter.rate = appState.profile.settings.ttsRate || 0.9;
    const bestVoice = pickBestItalianVoice();
    if (bestVoice) utter.voice = bestVoice;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestionInstance(item, isRetry = false) {
  if (item.type === "sentence_builder") {
    return {
      ...item,
      shuffledTokens: shuffleArray([...item.targetTokens, ...(item.extraTokens || [])]),
      isRetry
    };
  }

  // Emparejamos cada opción con su explicación individual antes de barajar
  const pairedOptions = item.options.map((text, idx) => ({
    text,
    note: (item.optionNotes && item.optionNotes[idx]) || item.note,
    isCorrect: idx === item.answer
  }));

  const shuffledPairs = shuffleArray(pairedOptions);

  return {
    ...item,
    shuffledOptions: shuffledPairs.map((p) => p.text),
    shuffledOptionNotes: shuffledPairs.map((p) => p.note),
    correctIndex: shuffledPairs.findIndex((p) => p.isCorrect),
    isRetry
  };
}

function buildQuestionPool(config) {
  let pool = [];

  if (config.mode === "srs") {
    pool = shuffleArray(getDueItems());
  } else if (config.mode === "real_errors") {
    pool = shuffleArray(appState.realErrors.map(buildQuestionFromRealError));
  } else if (config.mode === "sublevel") {
    // Exactamente los 10 ejercicios únicos de ese sub-nivel (ej. S1 + N1)
    const exactItems = ITEMS_BANK.filter(
      (it) => it.week === config.weekId && it.subLevel === config.subId && !it.isVulgar
    );
    pool = exactItems;
  } else if (config.mode === "cancha") {
    const canchaItems = ITEMS_BANK.filter((it) => it.modes.includes("cancha") && !it.isVulgar);
    pool = shuffleArray(canchaItems);
  } else if (config.mode === "noche") {
    const nocheItems = ITEMS_BANK.filter((it) => it.modes.includes("noche") && !it.isVulgar);
    pool = shuffleArray(nocheItems);
  } else if (config.mode === "parolacce") {
    const allowVulgar = appState.profile.settings.showVulgar;
    pool = shuffleArray(
      ITEMS_BANK.filter((it) => it.modes.includes("parolacce") && (allowVulgar || !it.isVulgar))
    );
  }

  return pool.slice(0, 10).map((it) => prepareQuestionInstance(it, false));
}

function extractWarmupPairs(questions) {
  const pairsMap = new Map();
  questions.forEach((q) => {
    if (q.glossary) {
      Object.entries(q.glossary).forEach(([itWord, esMeaning]) => {
        if (!pairsMap.has(itWord)) {
          pairsMap.set(itWord, esMeaning);
        }
      });
    }
  });

  const allPairs = Array.from(pairsMap.entries()).map(([it, es], idx) => ({
    id: `p_${idx}`,
    it,
    es
  }));

  return shuffleArray(allPairs).slice(0, 4);
}

function renderWarmupScreen() {
  const pairs = activeQuiz.warmupPairs;
  let selectedIt = null;
  let selectedEs = null;
  const matchedIds = new Set();

  const leftItems = shuffleArray(pairs);
  const rightItems = shuffleArray(pairs);

  const leftCol = document.getElementById("warmup-col-it");
  const rightCol = document.getElementById("warmup-col-es");
  const statusEl = document.getElementById("warmup-status");

  statusEl.textContent = "Toca una palabra en italiano y luego su significado en español.";

  function drawColumns() {
    leftCol.innerHTML = "";
    rightCol.innerHTML = "";

    leftItems.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn option-btn";
      btn.style.minHeight = "54px";
      btn.style.fontSize = "0.94rem";
      btn.textContent = `🇮🇹 ${item.it}`;

      if (matchedIds.has(item.id)) {
        btn.classList.add("correct");
        btn.disabled = true;
      } else if (selectedIt === item.id) {
        btn.style.borderColor = "var(--blue)";
        btn.style.borderWidth = "2px";
      }

      btn.addEventListener("click", () => {
        speakItalian(item.it);
        selectedIt = item.id;
        checkPairMatch();
      });
      leftCol.appendChild(btn);
    });

    rightItems.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn option-btn";
      btn.style.minHeight = "54px";
      btn.style.fontSize = "0.9rem";
      btn.textContent = item.es;

      if (matchedIds.has(item.id)) {
        btn.classList.add("correct");
        btn.disabled = true;
      } else if (selectedEs === item.id) {
        btn.style.borderColor = "var(--blue)";
        btn.style.borderWidth = "2px";
      }

      btn.addEventListener("click", () => {
        selectedEs = item.id;
        checkPairMatch();
      });
      rightCol.appendChild(btn);
    });
  }

  function checkPairMatch() {
    if (selectedIt && selectedEs) {
      if (selectedIt === selectedEs) {
        matchedIds.add(selectedIt);
        selectedIt = null;
        selectedEs = null;
        statusEl.textContent = `✅ ¡Bien! (${matchedIds.size}/${pairs.length} pares listos)`;
        drawColumns();

        if (matchedIds.size === pairs.length) {
          setTimeout(() => {
            activeQuiz.switchViewFn("view-quiz", true);
            renderCurrentQuestion();
          }, 420);
        }
      } else {
        statusEl.textContent = "❌ No coinciden, intenta otro par.";
        selectedIt = null;
        selectedEs = null;
        drawColumns();
      }
    } else {
      drawColumns();
    }
  }

  drawColumns();
}

export function startQuiz(config, switchViewFn, updateTopbarFn) {
  const minsLeft = syncHeartsRegen();
  updateTopbarFn();

  if (appState.profile.hearts <= 0 && config.mode !== "srs") {
    const goSrs = confirm(
      `Te quedaste sin corazones (próximo en ~${minsLeft} min). ¿Hacer un repaso SRS rápido para recuperar +2 ❤️?`
    );
    if (goSrs && getDueItems().length > 0) {
      config = { mode: "srs" };
    } else if (goSrs) {
      appState.profile.hearts = 2;
      saveState();
      updateTopbarFn();
    } else {
      return;
    }
  }

  const questions = buildQuestionPool(config);
  if (questions.length === 0) {
    alert("¡Estás al día! No tienes tarjetas vencidas por repasar ahorita.");
    return;
  }

  const warmupPairs = config.mode === "cancha" ? [] : extractWarmupPairs(questions);

  activeQuiz = {
    config,
    questions,
    warmupPairs,
    initialTotal: questions.length,
    index: 0,
    firstTryCorrect: 0,
    comboStreak: 0,
    earnedSessionXp: 0,
    mistakesMap: {},
    sessionBadges: [],
    answeredCurrent: false,
    startedAt: Date.now(),
    switchViewFn,
    updateTopbarFn
  };

  document.body.classList.add("in-quiz");

  if (warmupPairs.length >= 2) {
    switchViewFn("view-warmup", true);
    renderWarmupScreen();
  } else {
    switchViewFn("view-quiz", true);
    renderCurrentQuestion();
  }
}

/* =====================================================================
   LABORATORIO DE GRAMÁTICA (DRILLS INTERACTIVOS DE TRANSFORMACIÓN)
   ===================================================================== */
export function startGrammarDrill(moduleId, switchViewFn, updateTopbarFn) {
  const mod = GRAMMAR_MODULES.find((m) => m.id === moduleId);
  if (!mod || !mod.drills || mod.drills.length === 0) return;

  const questions = mod.drills.map((d, i) =>
    prepareQuestionInstance(
      {
        id: `${moduleId}_d${i}`,
        level: "GRAMÁTICA",
        week: "GRAM",
        topic: "gramatica",
        type: "sentence_builder",
        skill: "produccion",
        modes: ["grammar"],
        sceneSvg: `<div class="cultural-alert" style="margin:0;"><strong>${mod.tag}:</strong> ${mod.summary}</div>`,
        prompt: d.prompt,
        speak: d.speak,
        phonetic: d.phonetic,
        targetTokens: d.targetTokens,
        extraTokens: d.extraTokens,
        options: [d.speak],
        optionNotes: [d.note],
        answer: 0,
        note: d.note
      },
      false
    )
  );

  activeQuiz = {
    config: { mode: "grammar", moduleId },
    questions,
    warmupPairs: [],
    initialTotal: questions.length,
    index: 0,
    firstTryCorrect: 0,
    comboStreak: 0,
    earnedSessionXp: 0,
    mistakesMap: {},
    sessionBadges: [],
    answeredCurrent: false,
    startedAt: Date.now(),
    switchViewFn,
    updateTopbarFn
  };

  document.body.classList.add("in-quiz");
  switchViewFn("view-quiz", true);
  renderCurrentQuestion();
}

/* =====================================================================
   LECTURAS ESTILO CHAT / CRÓNICA CON MINI-QUIZ DE COMPRENSIÓN
   ===================================================================== */
export function startReadingSession(readingId, switchViewFn, updateTopbarFn) {
  const reading = READINGS_BANK.find((r) => r.id === readingId);
  if (!reading) return;

  const chatHtml = `
    <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78rem; font-weight:700; color:var(--blue); margin-bottom:6px;">${reading.tag} · ${reading.title}</div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${reading.messages
          .map(
            (m) => `
          <div style="align-self:${m.side === "right" ? "flex-end" : "flex-start"}; max-width:88%; background:${
              m.side === "right" ? "rgba(16,185,129,0.16)" : "var(--card)"
            }; border:1px solid var(--border); border-radius:12px; padding:8px 10px; font-size:0.88rem;">
            <div style="font-size:0.72rem; font-weight:700; color:var(--muted); margin-bottom:2px;">${m.sender}</div>
            <div>${m.text}</div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  `;

  const questions = reading.questions.map((rq, idx) =>
    prepareQuestionInstance(
      {
        id: `${readingId}_q${idx}`,
        level: "LECTURA",
        week: "READ",
        topic: "lectura",
        type: "mcq",
        skill: "comprension",
        modes: ["reading"],
        sceneSvg: chatHtml,
        prompt: `Pregunta ${idx + 1}/${reading.questions.length}: ${rq.prompt}`,
        speak: reading.messages[idx % reading.messages.length].text,
        phonetic: "",
        glossary: reading.glossary || {},
        options: rq.options,
        optionNotes: rq.optionNotes,
        answer: rq.answer,
        note: rq.optionNotes[rq.answer]
      },
      false
    )
  );

  activeQuiz = {
    config: { mode: "reading", readingId },
    questions,
    warmupPairs: [],
    initialTotal: questions.length,
    index: 0,
    firstTryCorrect: 0,
    comboStreak: 0,
    earnedSessionXp: 0,
    mistakesMap: {},
    sessionBadges: [],
    answeredCurrent: false,
    startedAt: Date.now(),
    switchViewFn,
    updateTopbarFn
  };

  document.body.classList.add("in-quiz");
  switchViewFn("view-quiz", true);
  renderCurrentQuestion();
}

function renderSentenceBuilder(q, optionsEl) {
  let chosenIndices = [];

  const answerSlot = document.createElement("div");
  answerSlot.style.minHeight = "56px";
  answerSlot.style.padding = "10px";
  answerSlot.style.borderRadius = "12px";
  answerSlot.style.border = "1.5px dashed var(--border)";
  answerSlot.style.background = "var(--bg)";
  answerSlot.style.display = "flex";
  answerSlot.style.flexWrap = "wrap";
  answerSlot.style.gap = "8px";
  answerSlot.style.alignItems = "center";

  const bankSlot = document.createElement("div");
  bankSlot.style.display = "flex";
  bankSlot.style.flexWrap = "wrap";
  bankSlot.style.gap = "8px";
  bankSlot.style.marginTop = "10px";

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "btn btn-primary";
  checkBtn.style.marginTop = "12px";
  checkBtn.textContent = "Comprobar frase ✔";

  function redrawBuilder() {
    answerSlot.innerHTML = "";
    if (chosenIndices.length === 0) {
      answerSlot.innerHTML = `<span class="muted" style="font-size:0.88rem;">Toca las palabras abajo en orden...</span>`;
    } else {
      chosenIndices.forEach((tokIdx, pos) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "stat-pill";
        chip.style.borderColor = "var(--blue)";
        chip.textContent = q.shuffledTokens[tokIdx];
        chip.disabled = activeQuiz.answeredCurrent;
        chip.addEventListener("click", () => {
          chosenIndices.splice(pos, 1);
          redrawBuilder();
        });
        answerSlot.appendChild(chip);
      });
    }

    bankSlot.innerHTML = "";
    q.shuffledTokens.forEach((word, tokIdx) => {
      const used = chosenIndices.includes(tokIdx);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "stat-pill";
      chip.style.minHeight = "44px";
      chip.style.padding = "8px 14px";
      chip.style.opacity = used ? "0.3" : "1";
      chip.disabled = used || activeQuiz.answeredCurrent;
      chip.textContent = word;
      chip.addEventListener("click", () => {
        chosenIndices.push(tokIdx);
        redrawBuilder();
      });
      bankSlot.appendChild(chip);
    });

    checkBtn.disabled = chosenIndices.length === 0 || activeQuiz.answeredCurrent;
  }

  checkBtn.addEventListener("click", () => {
    const builtSentence = chosenIndices.map((i) => q.shuffledTokens[i]).join(" ");
    const targetSentence = q.targetTokens.join(" ");
    const isCorrect = builtSentence === targetSentence;
    checkBtn.style.display = "none";
    finalizeQuestionResult(q, isCorrect, targetSentence, q.note);
  });

  optionsEl.appendChild(answerSlot);
  optionsEl.appendChild(bankSlot);
  optionsEl.appendChild(checkBtn);
  redrawBuilder();
}

function renderCurrentQuestion() {
  const q = activeQuiz.questions[activeQuiz.index];
  const total = activeQuiz.questions.length;
  activeQuiz.answeredCurrent = false;

  const pct = Math.round((activeQuiz.index / total) * 100);
  document.getElementById("quiz-progress-fill").style.width = `${pct}%`;
  document.getElementById("quiz-counter").textContent = `${activeQuiz.index + 1}/${total}`;

  const srsInfo = appState.srs[q.id];
  const boxLabel = srsInfo ? `Caja ${srsInfo.box}/5` : "Nueva";
  const mult = getComboMultiplier(activeQuiz.comboStreak);

  const metaEl = document.getElementById("quiz-meta");
  metaEl.innerHTML = `
    <span class="week-tag">${q.week} · ${q.level} · ${boxLabel}</span>
    <span class="week-tag">${q.type === "sentence_builder" ? "🧩 Armar/Conjugar" : q.skill === "produccion" ? "🗣️ Producción" : "👂 Comprensión"}</span>
    ${mult > 1 ? `<span class="week-tag retry-pill">⚡ Combo x${mult}</span>` : ""}
    ${q.isRetry ? `<span class="week-tag retry-pill">🔁 Repaso de error</span>` : ""}
  `;

  const sceneBox = document.getElementById("quiz-scene");
  if (q.sceneSvg) {
    sceneBox.innerHTML = q.sceneSvg;
    sceneBox.style.display = "block";
  } else {
    sceneBox.innerHTML = "";
    sceneBox.style.display = "none";
  }

  const isCancha = activeQuiz.config.mode === "cancha";
  const isSpoiler = q.skill === "produccion";

  document.getElementById("quiz-prompt").textContent = q.prompt;

  // Glosario tocable de vocablos (siempre disponible para traducir palabras sueltas al picarlas)
  const glossBox = document.getElementById("quiz-glossary");
  const glossTip = document.getElementById("quiz-glossary-tip");
  if (glossBox && glossTip) {
    glossTip.style.display = "none";
    glossTip.textContent = "";

    if (q.glossary && Object.keys(q.glossary).length > 0 && !isCancha) {
      glossBox.style.display = "flex";
      glossBox.innerHTML = Object.entries(q.glossary)
        .map(
          ([word, meaning]) =>
            `<button type="button" class="stat-pill" style="font-size:0.82rem; padding:4px 10px;" data-word="${word}" data-meaning="${meaning}">💡 ${word}</button>`
        )
        .join("");

      glossBox.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          const w = btn.getAttribute("data-word");
          const m = btn.getAttribute("data-meaning");
          glossTip.textContent = `🇮🇹 "${w}" = 🇲🇽 ${m}`;
          glossTip.style.display = "block";
          speakItalian(w);
        });
      });
    } else {
      glossBox.style.display = "none";
      glossBox.innerHTML = "";
    }
  }

  const phonEl = document.getElementById("quiz-phonetic");
  if (q.phonetic && !isSpoiler) {
    phonEl.textContent = `🗣️ Suena: "${q.phonetic}"`;
    phonEl.style.display = "inline-block";
  } else {
    phonEl.style.display = "none";
  }

  const speakBtn = document.getElementById("btn-speak");
  if (isSpoiler) {
    speakBtn.style.display = "none";
  } else {
    speakBtn.style.display = "inline-flex";
    speakBtn.style.minHeight = isCancha ? "62px" : "44px";
    speakBtn.style.width = isCancha ? "100%" : "auto";
    speakBtn.textContent = isCancha ? "🔊 ESCUCHAR EN CANCHA" : "🔊 Escuchar frase";
    speakBtn.onclick = () => speakItalian(q.speak);
  }

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";

  if (q.type === "sentence_builder") {
    renderSentenceBuilder(q, optionsEl);
  } else {
    q.shuffledOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn option-btn";
      if (isCancha) {
        btn.style.minHeight = "66px";
        btn.style.fontSize = "1.12rem";
      }
      btn.textContent = optText;
      btn.addEventListener("click", () => handleMcqAnswer(idx));
      optionsEl.appendChild(btn);
    });
  }

  const fbBox = document.getElementById("quiz-feedback");
  fbBox.className = "feedback-box";
  document.getElementById("btn-quiz-next").style.display = "none";
}

function handleMcqAnswer(selectedIndex) {
  if (activeQuiz.answeredCurrent) return;
  const q = activeQuiz.questions[activeQuiz.index];
  const isCorrect = selectedIndex === q.correctIndex;
  const optionButtons = document.querySelectorAll("#quiz-options .option-btn");

  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add("correct");
    if (idx === selectedIndex && !isCorrect) btn.classList.add("wrong");
  });

  // Explicación exclusiva de la opción puntual que tocó el usuario
  const chosenExplanation =
    (q.shuffledOptionNotes && q.shuffledOptionNotes[selectedIndex]) || q.note;

  finalizeQuestionResult(
    q,
    isCorrect,
    q.shuffledOptions[q.correctIndex],
    chosenExplanation
  );
}

function finalizeQuestionResult(q, isCorrect, correctAnswerText, explanationText) {
  if (activeQuiz.answeredCurrent) return;
  activeQuiz.answeredCurrent = true;

  const phonEl = document.getElementById("quiz-phonetic");
  if (q.phonetic) {
    phonEl.textContent = `🗣️ Suena: "${q.phonetic}"`;
    phonEl.style.display = "inline-block";
  }
  const speakBtn = document.getElementById("btn-speak");
  speakBtn.style.display = "inline-flex";
  speakBtn.style.width = "auto";
  speakBtn.style.minHeight = "44px";
  speakBtn.textContent = "🔊 Repetir pronunciación";
  speakBtn.onclick = () => speakItalian(q.speak);

  const fbBox = document.getElementById("quiz-feedback");
  const fbTitle = document.getElementById("fb-title");
  const fbNote = document.getElementById("fb-note");

  appState.stats.answered += 1;
  advanceQuestProgress("q_10_ans", 1);

  if (isCorrect) {
    activeQuiz.comboStreak += 1;
    const mult = getComboMultiplier(activeQuiz.comboStreak);
    const baseXp = q.isRetry ? 5 : 10;
    const gainedXp = Math.round(baseXp * mult);

    if (!q.isRetry) {
      activeQuiz.firstTryCorrect += 1;
      if (activeQuiz.config.mode !== "grammar" && activeQuiz.config.mode !== "reading") {
        updateSrsItem(q.id, true);
      }
    }

    const newBadges = evaluateBadges({ topic: q.topic, isCorrect: true });
    activeQuiz.sessionBadges.push(...newBadges);

    appState.stats.correct += 1;
    appState.profile.xp += gainedXp;
    activeQuiz.earnedSessionXp += gainedXp;

    const newBox = (appState.srs[q.id] && appState.srs[q.id].box) || 2;
    fbBox.className = "feedback-box show ok";
    fbTitle.textContent = q.isRetry
      ? `✅ ¡Corregida! (+${gainedXp} XP)`
      : `✅ ¡Eso es! (+${gainedXp} XP${mult > 1 ? ` · Combo x${mult}` : ""}${
          activeQuiz.config.mode !== "grammar" && activeQuiz.config.mode !== "reading"
            ? ` · Caja ${newBox}/5`
            : ""
        })`;
  } else {
    activeQuiz.comboStreak = 0;

    if (!q.isRetry && activeQuiz.config.mode !== "grammar" && activeQuiz.config.mode !== "reading") {
      updateSrsItem(q.id, false);
      activeQuiz.mistakesMap[q.id] = q;
    }

    if (appState.profile.hearts === 5) {
      appState.profile.lastHeartAt = Date.now();
    }
    appState.profile.hearts = Math.max(0, appState.profile.hearts - 1);

    const retryInstance = prepareQuestionInstance(q, true);
    const insertAt = Math.min(activeQuiz.questions.length, activeQuiz.index + 3);
    activeQuiz.questions.splice(insertAt, 0, retryInstance);

    fbBox.className = "feedback-box show err";
    fbTitle.textContent = `❌ Casi — Correcta: "${correctAnswerText}"`;
  }

  fbNote.textContent = explanationText;
  saveState();
  activeQuiz.updateTopbarFn();
  speakItalian(q.speak);

  const nextBtn = document.getElementById("btn-quiz-next");
  nextBtn.style.display = "flex";
  nextBtn.textContent =
    activeQuiz.index + 1 >= activeQuiz.questions.length ? "Ver resultados 🏆" : "Continuar →";
}

function finishQuiz() {
  const total = activeQuiz.initialTotal;
  const pct = Math.round((activeQuiz.firstTryCorrect / total) * 100);
  const passed = pct >= 80;
  const elapsedMin = Math.max(1, Math.round((Date.now() - activeQuiz.startedAt) / 60000));

  registerDailyActivity(elapsedMin);

  if (activeQuiz.config.mode === "srs") {
    appState.profile.hearts = Math.min(5, appState.profile.hearts + 2);
  }

  if (activeQuiz.config.mode === "grammar" || activeQuiz.config.mode === "reading") {
    advanceQuestProgress("q_grammar_or_read", 1);
  }

  const bonusXp = passed ? 25 : 5;
  appState.profile.xp += bonusXp;
  const totalSessionXp = activeQuiz.earnedSessionXp + bonusXp;

  // Desbloqueo secuencial de los 50 sub-niveles (S1-N1 .. S10-N5)
  if (activeQuiz.config.mode === "sublevel") {
    const nodeKey = `${activeQuiz.config.weekId}_${activeQuiz.config.subId}`;
    const prev = appState.subLevels[nodeKey] || { bestScore: 0, passed: false };
    appState.subLevels[nodeKey] = {
      bestScore: Math.max(prev.bestScore, pct),
      passed: prev.passed || passed
    };

    if (passed) {
      const nodes = getOrderedNodes();
      const nodeIdx = nodes.findIndex((n) => n.key === nodeKey);
      if (nodeIdx === (appState.profile.unlockedNodeIndex || 0) && nodeIdx + 1 < nodes.length) {
        appState.profile.unlockedNodeIndex = nodeIdx + 1;
        const nextNode = nodes[nodeIdx + 1];
        appState.profile.currentContentLevel = nextNode.subId;
        const nextWeekIdx = WEEKS_PLAN.findIndex((w) => w.id === nextNode.weekId);
        if (nextWeekIdx >= 0) appState.profile.unlockedWeekIndex = nextWeekIdx;
      }
    }
  }

  const endBadges = evaluateBadges({
    modeCompleted: passed ? activeQuiz.config.mode : null
  });
  const allNewBadges = [...new Set([...activeQuiz.sessionBadges, ...endBadges])];

  saveState();
  if (onQuizFinishCallback) onQuizFinishCallback();

  document.getElementById("res-emoji").textContent = passed ? "🏆" : "💪";
  document.getElementById("res-title").textContent = passed
    ? "¡Nivel superado (≥ 80%)!"
    : "Necesitas 80% para desbloquear el siguiente";
  document.getElementById("res-subtitle").textContent = passed
    ? `Acertaste ${activeQuiz.firstTryCorrect} de ${total} al primer intento.`
    : `Acertaste ${activeQuiz.firstTryCorrect} de ${total} (${pct}%) al primer intento. Las falladas bajaron a Caja 1.`;
  document.getElementById("res-score").textContent = `${pct}%`;
  document.getElementById("res-xp").textContent = `+${totalSessionXp} XP`;

  let extraHtml = "";
  if (allNewBadges.length > 0) {
    const badgesText = allNewBadges
      .map((bId) => {
        const b = BADGES_CATALOG.find((x) => x.id === bId);
        return b ? `${b.icon} <strong>${b.title}</strong>` : bId;
      })
      .join(" · ");
    extraHtml += `<div class="cultural-alert" style="margin-bottom:10px;">🎉 Logro desbloqueado: ${badgesText}</div>`;
  }

  const mistakesList = Object.values(activeQuiz.mistakesMap);
  const mistakesBox = document.getElementById("res-mistakes-box");
  if (mistakesList.length > 0) {
    mistakesBox.innerHTML =
      extraHtml +
      `<h3>Tarjetas enviadas a Caja 1 (repaso hoy):</h3>` +
      mistakesList
        .map(
          (m) => `
          <div style="padding:8px 0; border-bottom:1px solid var(--border); font-size:0.9rem;">
            <div><strong>${m.prompt}</strong></div>
            <div style="color:var(--green);">✔ ${m.speak}</div>
          </div>`
        )
        .join("");
  } else {
    mistakesBox.innerHTML =
      extraHtml + `<p class="muted" style="text-align:center;">¡Sesión perfecta al primer intento!</p>`;
  }

  const retryBtn = document.getElementById("btn-res-retry");
  retryBtn.style.display = passed ? "none" : "flex";
  const lastConfig = activeQuiz.config;
  const swFn = activeQuiz.switchViewFn;
  const tbFn = activeQuiz.updateTopbarFn;
  retryBtn.onclick = () => startQuiz(lastConfig, swFn, tbFn);

  activeQuiz = null;
  swFn("view-results", true);
}

export function bindQuizControls(switchViewFn, refreshAllFn) {
  document.getElementById("btn-quiz-next").addEventListener("click", () => {
    if (!activeQuiz) return;
    if (activeQuiz.index + 1 < activeQuiz.questions.length) {
      activeQuiz.index += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  });

  document.getElementById("btn-quiz-exit").addEventListener("click", () => {
    activeQuiz = null;
    document.body.classList.remove("in-quiz");
    refreshAllFn();
    switchViewFn("view-home");
  });

  const btnSkipWarmup = document.getElementById("btn-warmup-skip");
  if (btnSkipWarmup) {
    btnSkipWarmup.addEventListener("click", () => {
      if (!activeQuiz) return;
      activeQuiz.switchViewFn("view-quiz", true);
      renderCurrentQuestion();
    });
  }
}