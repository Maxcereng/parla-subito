import React from 'react';
import { WEEKS_PLAN, SUBLEVELS_META } from '../data/data.js';
import { AppState, getOrderedNodes, getNextUnlockedNode } from '../engine/state';
import { ensureDailyQuests } from '../engine/gamification';
import { speakItalian } from '../engine/tts';

interface HomeMapProps {
  state: AppState;
  onToggleTheme: () => void;
  onStartQuiz: (config: { mode: string; weekId?: string; subId?: string }) => void;
  onClaimQuest: (questId: string) => void;
}

export const HomeMap: React.FC<HomeMapProps> = ({
  state,
  onToggleTheme,
  onStartQuiz,
  onClaimQuest
}) => {
  const nextNode = getNextUnlockedNode(state);
  const { list: quests } = ensureDailyQuests(state);
  const orderedNodes = getOrderedNodes();
  const maxUnlockedIdx = state.profile.unlockedNodeIndex || 0;
  const ttsRate = state.profile.settings.ttsRate || 0.9;

  const themeLabels: Record<string, string> = {
    auto: '☀️ Sol',
    light: '🌙 Noche',
    dark: '🌓 Auto'
  };

  return (
    <section className="view active">
      <div className="card hero-card">
        <div className="row-between">
          <div>
            <h1>Ciao! Pronto per 3 min?</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>500 esercizi · S1–S10 × N1–N5</p>
          </div>
          <button className="stat-pill" type="button" onClick={onToggleTheme}>
            {themeLabels[state.profile.settings.theme] || '🌓 Tema'}
          </button>
        </div>

        <button
          className="btn btn-primary"
          type="button"
          style={{ marginTop: '12px' }}
          onClick={() => onStartQuiz({ mode: 'sublevel', weekId: nextNode.weekId, subId: nextNode.subId })}
        >
          ▶ Continuar {nextNode.weekId} · {nextNode.subId} (10 ejercicios)
        </button>

        <div className="offline-pill">
          ✅ Arquitectura React PWA activa (Offline automático)
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>🎯 Sfide di oggi (Quests)</h2>
        <div>
          {quests.map((q) => (
            <div
              key={q.id}
              style={{
                padding: '10px 0',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 700 }}>
                  {q.claimed ? '✅' : '🎯'} {q.text}
                </div>
                <span className="week-tag" style={{ whiteSpace: 'nowrap' }}>+{q.xp} XP</span>
              </div>

              {q.meaning && (
                <div className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.35 }}>
                  💡 {q.meaning}
                </div>
              )}

              {q.example && (
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text)',
                    background: 'var(--bg)',
                    padding: '6px 8px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)'
                  }}
                >
                  📌 <em>{q.example}</em>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                <span className="muted" style={{ fontSize: '0.8rem' }}>
                  Progreso: {q.progress}/{q.target}
                </span>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {q.speak && (
                    <button
                      type="button"
                      className="stat-pill"
                      style={{ fontSize: '0.8rem', padding: '4px 10px' }}
                      onClick={() => speakItalian(q.speak!, ttsRate)}
                    >
                      🔊 Oír
                    </button>
                  )}
                  {q.manual && !q.claimed && (
                    <button
                      type="button"
                      className="stat-pill"
                      style={{ borderColor: 'var(--green)', color: 'var(--green)', fontSize: '0.8rem', padding: '4px 10px' }}
                      onClick={() => onClaimQuest(q.id)}
                    >
                      ¡Hecho! ✔
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2>Mappa di 10 settimane</h2>
      <div className="weeks-grid">
        {WEEKS_PLAN.map((w: any) => {
          const passedCount = SUBLEVELS_META.filter(
            (sub: any) => state.subLevels[`${w.id}_${sub.id}`]?.passed
          ).length;

          const firstNodeIdx = orderedNodes.findIndex((n) => n.weekId === w.id && n.subId === 'N1');
          const isWeekUnlocked = firstNodeIdx <= maxUnlockedIdx;

          return (
            <div
              key={w.id}
              className="week-card"
              style={{
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: '10px',
                opacity: isWeekUnlocked ? 1 : 0.58
              }}
            >
              <div>
                <span className="week-tag">{w.id} · {passedCount}/5 completados</span>
                <h3 style={{ margin: '6px 0 2px' }}>{w.title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>{w.desc}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '2px' }}>
                {SUBLEVELS_META.map((sub: any) => {
                  const nodeKey = `${w.id}_${sub.id}`;
                  const nodeIdx = orderedNodes.findIndex((n) => n.key === nodeKey);
                  const unlocked = nodeIdx <= maxUnlockedIdx;
                  const info = state.subLevels[nodeKey] || { bestScore: 0, passed: false };
                  const isCurrent = nodeIdx === maxUnlockedIdx;

                  let statusIcon = '🔒';
                  if (info.passed) statusIcon = '✅';
                  else if (isCurrent) statusIcon = '▶️';
                  else if (unlocked) statusIcon = '🟢';

                  return (
                    <button
                      key={nodeKey}
                      type="button"
                      className="btn option-btn"
                      disabled={!unlocked}
                      onClick={() => onStartQuiz({ mode: 'sublevel', weekId: w.id, subId: sub.id })}
                      style={{
                        minHeight: '48px',
                        padding: '8px 10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.86rem',
                        borderColor: isCurrent ? 'var(--green)' : undefined,
                        borderWidth: isCurrent ? '2px' : undefined
                      }}
                    >
                      <span>
                        <strong>{sub.id}</strong> · {sub.label.replace(/^N\d\s·\s/, '')}
                      </span>
                      <span style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}>
                        {info.bestScore > 0 ? `${info.bestScore}% ` : ''}{statusIcon}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};