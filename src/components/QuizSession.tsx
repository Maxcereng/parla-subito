import React, { useState, useMemo, useEffect } from 'react';
import { ITEMS_BANK, GRAMMAR_MODULES, READINGS_BANK } from '../data/data.js';
import { AppState, getDueItems } from '../engine/state';
import { speakItalian } from '../engine/tts';

export interface QuizConfig {
  mode: string;
  weekId?: string;
  subId?: string;
  grammarId?: string;
  readingId?: string;
}

interface QuizSessionProps {
  state: AppState;
  config: QuizConfig;
  onExit: () => void;
  onCompleteSession: (summary: {
    config: QuizConfig;
    total: number;
    firstTryCorrect: number;
    xpEarned: number;
    results: { itemId: string; isCorrect: boolean; topic?: string }[];
  }) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeStr(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/[¿?¡!.,;:"]/g, '')
    .replace(/\s+/g, ' ');
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const QuizSession: React.FC<QuizSessionProps> = ({
  state,
  config,
  onExit,
  onCompleteSession
}) => {
  const ttsRate = state.profile.settings.ttsRate || 0.9;

  const { items, readingContext } = useMemo(() => {
    if (config.mode === 'sublevel' && config.weekId && config.subId) {
      const list = ITEMS_BANK.filter(
        (it: any) => it.week === config.weekId && it.subLevel === config.subId
      );
      return { items: list.slice(0, 10), readingContext: null };
    }
    if (config.mode === 'grammar' && config.grammarId) {
      const mod = GRAMMAR_MODULES.find((m: any) => m.id === config.grammarId);
      return { items: mod ? mod.drills : [], readingContext: null };
    }
    if (config.mode === 'reading' && config.readingId) {
      const r: any = READINGS_BANK.find((rd: any) => rd.id === config.readingId);
      return { items: r ? r.questions : [], readingContext: r || null };
    }
    if (config.mode === 'srs') {
      const due = getDueItems(state);
      const pool = due.length > 0 ? due : shuffle(ITEMS_BANK).slice(0, 10);
      return { items: pool.slice(0, 10), readingContext: null };
    }
    if (config.mode === 'real_errors') {
      const realItems = state.realErrors.map((err) => ({
        id: err.id,
        topic: err.context,
        type: 'mcq',
        prompt: `¿Qué significa "${err.heardIt}"?`,
        speak: err.heardIt,
        options: shuffle([err.meaningEs, '¡Qué buen partido!', 'Vamos a pedir la cuenta', 'No tengo ni idea']),
        answer: err.meaningEs,
        note: `Frase guardada en contexto: ${err.context}`
      }));
      return { items: shuffle(realItems).slice(0, 10), readingContext: null };
    }
    if (config.mode === 'cancha') {
      const list = ITEMS_BANK.filter((it: any) => it.topic === 'futbol');
      return { items: shuffle(list).slice(0, 10), readingContext: null };
    }
    if (config.mode === 'noche') {
      const list = ITEMS_BANK.filter((it: any) => ['fiesta', 'noche', 'bar'].includes(it.topic));
      return { items: shuffle(list).slice(0, 10), readingContext: null };
    }
    if (config.mode === 'parolacce') {
      const list = ITEMS_BANK.filter((it: any) => it.isVulgar || it.topic === 'parolacce');
      const fallback = list.length > 0 ? list : shuffle(ITEMS_BANK).slice(0, 10);
      return { items: shuffle(fallback).slice(0, 10), readingContext: null };
    }
    return { items: shuffle(ITEMS_BANK).slice(0, 10), readingContext: null };
  }, [config, state]);

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [builtTokens, setBuiltTokens] = useState<{ token: string; bankIdx: number }[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [results, setResults] = useState<{ itemId: string; isCorrect: boolean; topic?: string }[]>([]);
  const [finished, setFinished] = useState(false);
  const [activeHint, setActiveHint] = useState<{ term: string; translation: string } | null>(null);

  const current: any = items && items.length > 0 ? items[idx] : null;
  const isBuilder = Boolean(current && (current.type === 'builder' || Array.isArray(current.tokens)));

  const correctAnswerText = useMemo(() => {
    if (!current) return '';
    if (typeof current.answer === 'number' && Array.isArray(current.options)) {
      return String(current.options[current.answer] ?? '');
    }
    if (Array.isArray(current.answer)) {
      return current.answer.join(' ');
    }
    return String(current.answer ?? '');
  }, [current]);

  const isListeningChallenge = useMemo(() => {
    if (!current) return false;
    const promptStr = String(current.prompt || '');
    return (
      current.type === 'audio' ||
      current.skill === 'escucha' ||
      current.skill === 'listening' ||
      promptStr.includes('👂') ||
      /^escucha\b/i.test(promptStr.trim())
    );
  }, [current]);

  // Detecta si `speak` / `phonetic` contienen la respuesta correcta en italiano (e.g. "Tutto a posto, tu?")
  const doesSpeakRevealAnswer = useMemo(() => {
    if (!current || isListeningChallenge) return false;
    const normSpeak = normalizeStr(String(current.speak || ''));
    const normAns = normalizeStr(correctAnswerText);
    const normPhon = normalizeStr(String(current.phonetic || '').replace(/-/g, ''));
    if (!normAns) return false;
    if (normSpeak && (normSpeak === normAns || normSpeak.includes(normAns) || normAns.includes(normSpeak))) {
      return true;
    }
    if (normPhon && (normPhon === normAns || normPhon.includes(normAns))) {
      return true;
    }
    return false;
  }, [current, correctAnswerText, isListeningChallenge]);

  // Frase en italiano que aparece entre comillas en el enunciado (si existe, para poder escucharla sin spoilear la respuesta)
  const quotedPromptItalian = useMemo(() => {
    if (!current) return null;
    const match = String(current.prompt || '').match(/'([^']+)'/);
    return match ? match[1] : null;
  }, [current]);

  // Reproduce el audio automáticamente al llegar a un ejercicio de escucha pura
  useEffect(() => {
    if (current && isListeningChallenge && current.speak && selected === null && !finished) {
      speakItalian(current.speak, ttsRate);
    }
  }, [idx, current, isListeningChallenge, selected, finished, ttsRate]);

  // Diccionario seguro de vocablos subrayables en el enunciado (excluye el término si el ejercicio pregunta justo qué significa ese término)
  const safeGlossaryEntries = useMemo(() => {
    if (!current || !current.glossary || typeof current.glossary !== 'object') return [];
    const promptLower = String(current.prompt || '').toLowerCase();
    const normAns = normalizeStr(correctAnswerText);

    return Object.entries(current.glossary)
      .filter(([term, translation]) => {
        const tLower = term.toLowerCase().trim();
        const normTrans = normalizeStr(String(translation));
        // Evitar spoilear si la pregunta dice: "Aquí 'Prego' significa:" o si la traducción es la respuesta misma
        if (promptLower.includes(`'${tLower}' significa`) || promptLower.includes(`"${tLower}" significa`)) {
          return false;
        }
        if (normAns && (normTrans === normAns || normAns.includes(normTrans))) {
          return false;
        }
        return tLower.length > 1;
      })
      .sort((a, b) => b[0].length - a[0].length);
  }, [current, correctAnswerText]);

  // Renderiza el prompt con subrayado punteado en los vocablos del glosario del ejercicio
  const renderAnnotatedPrompt = (promptText: string) => {
    if (safeGlossaryEntries.length === 0) return promptText;

    const pattern = new RegExp(
      `(${safeGlossaryEntries.map(([term]) => escapeRegex(term)).join('|')})`,
      'gi'
    );
    const parts = promptText.split(pattern);

    return parts.map((part, i) => {
      const matchedEntry = safeGlossaryEntries.find(
        ([term]) => term.toLowerCase() === part.toLowerCase()
      );
      if (!matchedEntry) return <React.Fragment key={i}>{part}</React.Fragment>;

      const [, translation] = matchedEntry;
      const isSelectedHint = activeHint?.term.toLowerCase() === part.toLowerCase();

      return (
        <span
          key={i}
          role="button"
          tabIndex={0}
          onClick={() =>
            setActiveHint(
              isSelectedHint ? null : { term: part, translation: String(translation) }
            )
          }
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setActiveHint(
                isSelectedHint ? null : { term: part, translation: String(translation) }
              );
            }
          }}
          title={`Toca para ver traducción: ${String(translation)}`}
          style={{
            borderBottom: '2px dashed var(--accent)',
            paddingBottom: '1px',
            cursor: 'pointer',
            color: isSelectedHint ? 'var(--accent)' : 'inherit',
            transition: 'color 0.15s ease'
          }}
        >
          {part}
        </span>
      );
    });
  };

  const shuffledOptions = useMemo(() => {
    if (!current) return [];
    if (isBuilder) {
      const rawTokens = Array.isArray(current.tokens)
        ? current.tokens
        : correctAnswerText.split(/\s+/).filter(Boolean);
      return shuffle(rawTokens);
    }
    const opts = Array.isArray(current.options) ? current.options : [correctAnswerText];
    return shuffle(opts);
  }, [current, correctAnswerText, isBuilder]);

  if (!items || items.length === 0 || !current) {
    return (
      <section className="view active">
        <div className="card">
          <h2>No hay ejercicios disponibles en este modo todavía.</h2>
          <button className="btn btn-primary" type="button" onClick={onExit}>
            Volver
          </button>
        </div>
      </section>
    );
  }

  const registerOutcome = (userAnswer: string, ok: boolean, originalOptIdx: number | null = null) => {
    setSelected(userAnswer);
    setSelectedIdx(originalOptIdx);
    setIsCorrect(ok);

    if (current.speak) {
      speakItalian(current.speak, ttsRate);
    }

    const mult = combo >= 4 ? 2 : combo >= 2 ? 1.5 : 1;
    const gained = ok ? Math.round(10 * mult) : 0;

    if (ok) {
      setCombo((c) => c + 1);
      setXpEarned((x) => x + gained);
      setFirstTryCorrect((f) => f + 1);
    } else {
      setCombo(0);
    }

    setResults((prev) => [
      ...prev,
      { itemId: current.id || `${config.readingId || config.mode}_${idx}`, isCorrect: ok, topic: current.topic }
    ]);
  };

  const handleSelectOption = (opt: string) => {
    if (selected !== null) return;
    const ok = normalizeStr(opt) === normalizeStr(correctAnswerText);
    const origIdx = Array.isArray(current.options)
      ? current.options.findIndex((o: string) => normalizeStr(String(o)) === normalizeStr(opt))
      : null;
    registerOutcome(opt, ok, origIdx !== null && origIdx >= 0 ? origIdx : null);
  };

  const handleCheckBuilder = () => {
    if (selected !== null || builtTokens.length === 0) return;
    const builtStr = builtTokens.map((b) => b.token).join(' ');
    const ok = normalizeStr(builtStr) === normalizeStr(correctAnswerText);
    registerOutcome(builtStr, ok, null);
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setSelected(null);
      setSelectedIdx(null);
      setBuiltTokens([]);
      setIsCorrect(null);
      setActiveHint(null);
    } else {
      setFinished(true);
      onCompleteSession({
        config,
        total: items.length,
        firstTryCorrect,
        xpEarned,
        results
      });
    }
  };

  if (finished) {
    const scorePct = Math.round((firstTryCorrect / items.length) * 100);
    const passed = scorePct >= 80;

    return (
      <section className="view active">
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem' }}>{passed ? '🏆' : '💪'}</div>
          <h1>{passed ? 'Sessione completata!' : 'Quasi ci siamo!'}</h1>
          <p className="muted">
            {config.mode === 'sublevel'
              ? passed
                ? 'Sub-nivel desbloqueado. ¡Buen trabajo!'
                : 'Necesitas al menos 80% para desbloquear el siguiente nivel.'
              : 'Progreso guardado en tu historial.'}
          </p>
          <div className="stats-grid" style={{ marginTop: '14px' }}>
            <div className="stat-box">
              <div className="stat-val">{scorePct}%</div>
              <div className="muted">Precisione</div>
            </div>
            <div className="stat-box">
              <div className="stat-val">+{xpEarned} XP</div>
              <div className="muted">XP guadagnati</div>
            </div>
          </div>
          <button className="btn btn-primary" type="button" style={{ marginTop: '14px' }} onClick={onExit}>
            Torna alla Mappa
          </button>
        </div>
      </section>
    );
  }

  const progressPct = Math.round(((idx + (selected ? 1 : 0)) / items.length) * 100);
  const usedBankIndices = new Set(builtTokens.map((b) => b.bankIdx));

  const specificOptionNote =
    selectedIdx !== null && Array.isArray(current.optionNotes) ? current.optionNotes[selectedIdx] : null;
  const feedbackDetail = specificOptionNote || current.note;

  const storyMessages = readingContext
    ? readingContext.messages || readingContext.lines || []
    : [];

  // ¿Qué texto puede reproducir el botón Ascolta antes de responder sin hacer spoiler?
  const preAnswerSpeakText = doesSpeakRevealAnswer ? quotedPromptItalian : current.speak;
  const hidePhoneticBeforeAnswer = selected === null && (isListeningChallenge || doesSpeakRevealAnswer);

  return (
    <section className="view active">
      <div className="quiz-header">
        <button className="stat-pill" type="button" onClick={onExit} aria-label="Esci">
          ✕
        </button>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="muted">
          {idx + 1}/{items.length}
        </span>
      </div>

      {readingContext && (
        <div className="card" style={{ marginBottom: '12px', background: 'var(--bg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span className="week-tag">{readingContext.tag}</span>
            <span className="muted" style={{ fontSize: '0.75rem' }}>Toca un mensaje para oírlo 🔊</span>
          </div>
          <h3 style={{ margin: '8px 0 10px' }}>{readingContext.title}</h3>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              maxHeight: '280px',
              overflowY: 'auto',
              paddingRight: '4px'
            }}
          >
            {storyMessages.map((msg: any, i: number) => {
              const textIt = msg.text || msg.it || '';
              const sender = msg.sender || msg.speaker || '';
              const isRight = msg.side === 'right';
              return (
                <div
                  key={i}
                  onClick={() => speakItalian(textIt, ttsRate)}
                  style={{
                    alignSelf: isRight ? 'flex-end' : 'flex-start',
                    maxWidth: '90%',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    background: isRight ? 'rgba(59, 130, 246, 0.16)' : 'var(--card)',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    lineHeight: 1.4
                  }}
                >
                  {sender && (
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '2px' }}>
                      {sender} 🔊
                    </div>
                  )}
                  <div>{textIt}</div>
                  {msg.es && (
                    <div className="muted" style={{ fontSize: '0.8rem', marginTop: '3px' }}>
                      {msg.es}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {readingContext.glossary && Object.keys(readingContext.glossary).length > 0 && (
            <details style={{ marginTop: '10px', fontSize: '0.82rem' }}>
              <summary style={{ cursor: 'pointer', color: 'var(--accent)', fontWeight: 600 }}>
                📖 Glosario de la historia ({Object.keys(readingContext.glossary).length} palabras)
              </summary>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {Object.entries(readingContext.glossary).map(([term, def]) => (
                  <span key={term} className="stat-pill" style={{ fontSize: '0.78rem' }}>
                    <strong>{term}:</strong>&nbsp;{String(def)}
                  </span>
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
          {current.week && <span className="week-tag">{current.week} · {current.subLevel || ''}</span>}
          {current.topic && <span className="week-tag">{current.topic}</span>}
          {isListeningChallenge && <span className="week-tag">🎧 Ascolto</span>}
          {combo >= 2 && <span className="week-tag">🔥 Combo x{combo >= 4 ? '2' : '1.5'}</span>}
        </div>

        <div className="quiz-prompt">{renderAnnotatedPrompt(String(current.prompt || ''))}</div>

        {safeGlossaryEntries.length > 0 && (
          <div style={{ marginTop: '6px' }}>
            {activeHint ? (
              <div
                onClick={() => setActiveHint(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: 'rgba(59, 130, 246, 0.14)',
                  border: '1px dashed var(--accent)',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                <span>📖 <strong>{activeHint.term}</strong> → {activeHint.translation}</span>
                <span className="muted" style={{ fontSize: '0.72rem' }}>✕</span>
              </div>
            ) : (
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                💡 Toca las palabras subrayadas con rayas para ver su traducción
              </div>
            )}
          </div>
        )}

        {/* En modo escucha pura ocultamos la fonética hasta que el usuario responda */}
        {isListeningChallenge && selected === null ? (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', margin: '12px 0' }}>
            {current.speak && (
              <>
                <button
                  className="btn btn-primary"
                  type="button"
                  style={{ width: 'auto', padding: '10px 18px' }}
                  onClick={() => speakItalian(current.speak, ttsRate)}
                >
                  🔊 Ascolta l'audio
                </button>
                <button
                  className="stat-pill"
                  type="button"
                  onClick={() => speakItalian(current.speak, 0.65)}
                  title="Escuchar más despacio"
                >
                  🐢 Lento
                </button>
              </>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', margin: '8px 0' }}>
            {!hidePhoneticBeforeAnswer && current.phonetic ? (
              <div className="phonetic" style={{ margin: 0 }}>{current.phonetic}</div>
            ) : (
              <span />
            )}
            {(selected !== null ? current.speak : preAnswerSpeakText) && (
              <button
                className="speak-btn"
                type="button"
                onClick={() => speakItalian(selected !== null ? current.speak : preAnswerSpeakText, ttsRate)}
              >
                🔊 Ascolta
              </button>
            )}
          </div>
        )}

        {isBuilder ? (
          <div>
            <div
              style={{
                minHeight: '52px',
                padding: '10px',
                borderRadius: '10px',
                border: '1px dashed var(--border)',
                background: 'var(--bg)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                marginBottom: '12px'
              }}
            >
              {builtTokens.length === 0 ? (
                <span className="muted" style={{ fontSize: '0.85rem' }}>
                  Toca las palabras de abajo en orden...
                </span>
              ) : (
                builtTokens.map((item, bIdx) => (
                  <button
                    key={bIdx}
                    type="button"
                    className="stat-pill"
                    disabled={selected !== null}
                    onClick={() =>
                      setBuiltTokens((prev) => prev.filter((_, idxToRemove) => idxToRemove !== bIdx))
                    }
                  >
                    {item.token}
                  </button>
                ))
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              {shuffledOptions.map((tok: string, i: number) => {
                const isUsed = usedBankIndices.has(i);
                return (
                  <button
                    key={i}
                    type="button"
                    className="stat-pill"
                    disabled={selected !== null || isUsed}
                    style={{ opacity: isUsed ? 0.35 : 1 }}
                    onClick={() => setBuiltTokens((prev) => [...prev, { token: tok, bankIdx: i }])}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>

            {selected === null && (
              <button
                type="button"
                className="btn btn-primary"
                disabled={builtTokens.length === 0}
                onClick={handleCheckBuilder}
              >
                Verifica frase ✔
              </button>
            )}
          </div>
        ) : (
          <div className="options-list">
            {shuffledOptions.map((opt: string, i: number) => {
              const isAnswer = normalizeStr(opt) === normalizeStr(correctAnswerText);
              let extraClass = '';
              if (selected !== null) {
                if (isAnswer) extraClass = 'correct';
                else if (opt === selected) extraClass = 'wrong';
              }

              return (
                <button
                  key={i}
                  type="button"
                  className={`btn option-btn ${extraClass}`}
                  disabled={selected !== null}
                  onClick={() => handleSelectOption(opt)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected !== null && (
        <>
          <div className={`feedback-box ${isCorrect ? 'correct' : 'wrong'}`} style={{ display: 'block' }}>
            <div className="feedback-title">{isCorrect ? '✅ ¡Esatto!' : `❌ Risposta: ${correctAnswerText}`}</div>
            {current.speak && (
              <div style={{ fontSize: '0.88rem', marginTop: '4px', fontWeight: 600 }}>
                🗣️ “{current.speak}” {current.phonetic ? `(${current.phonetic})` : ''}
              </div>
            )}
            {feedbackDetail && <div className="feedback-note">{feedbackDetail}</div>}
          </div>
          <button className="btn btn-primary" type="button" style={{ marginTop: '12px' }} onClick={handleNext}>
            {idx + 1 < items.length ? 'Continua →' : 'Vedi risultati 🏆'}
          </button>
        </>
      )}
    </section>
  );
};