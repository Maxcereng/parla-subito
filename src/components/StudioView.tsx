import React, { useState } from 'react';
import { GRAMMAR_MODULES, MEMES_HUMOR_BANK } from '../data/data.js';
import { AppState, validateRealPhrase } from '../engine/state';
import { speakItalian } from '../engine/tts';

interface StudioViewProps {
  state: AppState;
  onStartQuiz: (config: { mode: string; grammarId?: string }) => void;
  onAddRealError: (heardIt: string, meaningEs: string, context: string) => void;
  onDeleteRealError: (id: string) => void;
}

export const StudioView: React.FC<StudioViewProps> = ({
  state,
  onStartQuiz,
  onAddRealError,
  onDeleteRealError
}) => {
  const [heardIt, setHeardIt] = useState('');
  const [meaningEs, setMeaningEs] = useState('');
  const [context, setContext] = useState('cancha');
  const ttsRate = state.profile.settings.ttsRate || 0.9;

  const handleSave = () => {
    const check = validateRealPhrase(heardIt, meaningEs);
    if (!check.ok) {
      alert(`⚠️ ${check.reason}`);
      return;
    }
    onAddRealError(heardIt.trim(), meaningEs.trim(), context);
    speakItalian(heardIt.trim(), ttsRate);
    setHeardIt('');
    setMeaningEs('');
  };

  return (
    <section className="view active">
      <h1>Studio & Strada</h1>
      <p className="muted">La meccanica vera dell'italiano + le frasi che senti dal vivo.</p>

      <h2>🧠 Meccanica dell'Italiano</h2>
      <div>
        {GRAMMAR_MODULES.map((mod: any) => (
          <div key={mod.id} className="card" style={{ marginBottom: '12px' }}>
            <span className="week-tag">{mod.tag}</span>
            <h3 style={{ margin: '8px 0 4px' }}>{mod.title}</h3>
            <p className="muted" style={{ margin: '0 0 10px', fontSize: '0.88rem' }}>{mod.summary}</p>
            <ul
              style={{
                margin: '0 0 12px',
                paddingLeft: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '0.88rem',
                lineHeight: 1.4
              }}
            >
              {mod.rules.map((r: string, idx: number) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartQuiz({ mode: 'grammar', grammarId: mod.id })}
            >
              🧩 Practicar esta regla ({mod.drills.length} ejercicios)
            </button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: '22px' }}>⚡ Ho sentito qualcosa (Oí algo)</h2>
      <p className="muted">Segna parole nuove sentite con gli amici: diventano schede SRS.</p>
      <div className="card">
        <label className="field-label" htmlFor="input-real-it">Cosa hai sentito in italiano?</label>
        <input
          className="input"
          id="input-real-it"
          type="text"
          value={heardIt}
          onChange={(e) => setHeardIt(e.target.value)}
          placeholder="Es. Che sfiga! / Accendino / Ci sta"
        />

        <label className="field-label" htmlFor="input-real-es" style={{ marginTop: '10px' }}>Cosa significa?</label>
        <input
          className="input"
          id="input-real-es"
          type="text"
          value={meaningEs}
          onChange={(e) => setMeaningEs(e.target.value)}
          placeholder="Es. ¡Qué mala suerte! / Encendedor"
        />

        <label className="field-label" htmlFor="input-real-ctx" style={{ marginTop: '10px' }}>Contesto</label>
        <select
          className="input"
          id="input-real-ctx"
          value={context}
          onChange={(e) => setContext(e.target.value)}
        >
          <option value="cancha">⚽ Campo / Calcio</option>
          <option value="noche">🍻 Bar / Discoteca / Festa</option>
          <option value="uni">🎓 Università</option>
          <option value="calle">🗣️ Strada / Amici</option>
        </select>

        <button className="btn btn-primary" type="button" style={{ marginTop: '14px' }} onClick={handleSave}>
          💾 Salva e crea scheda
        </button>
      </div>

      <h3>Le mie frasi salvate</h3>
      <div className="weeks-grid">
        {state.realErrors.length === 0 ? (
          <p className="muted" style={{ fontSize: '0.9rem' }}>
            Aún no has guardado frases reales. ¡Apunta la próxima palabra nueva que escuches!
          </p>
        ) : (
          state.realErrors
            .slice()
            .reverse()
            .map((err) => (
              <div key={err.id} className="week-card" style={{ padding: '10px 12px' }}>
                <div style={{ flex: 1, paddingRight: '8px' }}>
                  <span className="week-tag">{err.context} · Caja {err.box || 1}/5</span>
                  <div style={{ fontWeight: 700, marginTop: '4px' }}>"{err.heardIt}"</div>
                  <div className="muted" style={{ fontSize: '0.86rem' }}>→ {err.meaningEs}</div>
                </div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <button
                    className="stat-pill"
                    type="button"
                    aria-label="Escuchar"
                    onClick={() => speakItalian(err.heardIt, ttsRate)}
                  >
                    🔊
                  </button>
                  <button
                    className="stat-pill"
                    type="button"
                    aria-label="Borrar frase"
                    style={{ borderColor: 'var(--red)', color: 'var(--red)' }}
                    onClick={() => onDeleteRealError(err.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
        )}
      </div>

      <button
        className="btn btn-secondary"
        type="button"
        style={{ marginTop: '12px' }}
        onClick={() => {
          if (state.realErrors.length === 0) {
            alert('Primero guarda al menos 1 frase real arriba.');
            return;
          }
          onStartQuiz({ mode: 'real_errors' });
        }}
      >
        🎯 Allena le mie frasi
      </button>

      <h2 style={{ marginTop: '22px' }}>😂 Umorismo e Meme Italiani</h2>
      <p className="muted">Capisci il sarcasmo, le battute e i meme classici da WhatsApp.</p>
      <div className="weeks-grid">
        {MEMES_HUMOR_BANK.map((m: any) => (
          <div
            key={m.id}
            className="week-card"
            style={{ flexDirection: 'column', alignItems: 'stretch', gap: '8px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="week-tag">{m.badge}</span>
              <button
                type="button"
                className="stat-pill"
                style={{ fontSize: '0.8rem', padding: '4px 10px' }}
                onClick={() => speakItalian(m.speak, ttsRate)}
              >
                🔊 Oír remate
              </button>
            </div>
            <div
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '10px',
                fontSize: '0.86rem'
              }}
            >
              <div className="muted" style={{ marginBottom: '4px' }}>{m.memeTop}</div>
              <div style={{ fontWeight: 800, color: 'var(--blue)', fontSize: '0.95rem' }}>{m.memeBottom}</div>
              <div style={{ marginTop: '6px', fontStyle: 'italic' }}>🇮🇹 "{m.punchlineIt}"</div>
            </div>
            <div className="muted" style={{ fontSize: '0.84rem', lineHeight: 1.38 }}>
              💡 {m.explanation}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};