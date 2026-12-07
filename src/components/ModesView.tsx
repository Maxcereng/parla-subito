import React from 'react';
import { READINGS_BANK } from '../data/data.js';
import { AppState, getDueItems } from '../engine/state';

interface ModesViewProps {
  state: AppState;
  onStartQuiz: (config: { mode: string; readingId?: string }) => void;
}

export const ModesView: React.FC<ModesViewProps> = ({ state, onStartQuiz }) => {
  const dueCount = getDueItems(state).length;

  return (
    <section className="view active">
      <h1>Modi di Situazione</h1>
      <p className="muted">Allenati in base a dove ti trovi adesso.</p>

      <div className="card">
        <span className="week-tag">Ripasso intelligente</span>
        <h2 style={{ margin: '6px 0' }}>🔁 Ripasso SRS ({dueCount} da fare)</h2>
        <p className="muted">Ripassa le schede in sospeso e recupera +2 ❤️ alla fine.</p>
        <button className="btn btn-primary" type="button" onClick={() => onStartQuiz({ mode: 'srs' })}>
          Inizia Ripasso SRS
        </button>
      </div>

      <div className="card">
        <span className="week-tag">Trappole Español ↔ Italiano</span>
        <h2 style={{ margin: '6px 0' }}>🎭 False Friends (Falsos Amigos)</h2>
        <p className="muted">Evita confusiones clásicas como burro, salire, caldo, guardare o largo.</p>
        <button className="btn btn-primary" type="button" onClick={() => onStartQuiz({ mode: 'false_friends' })}>
          Gioca ai False Friends
        </button>
      </div>

      <div className="card">
        <span className="week-tag">Modo Campo</span>
        <h2 style={{ margin: '6px 0' }}>⚽ Calcio con gli amici</h2>
        <p className="muted">Tasti XXL, alto contrasto e frasi vere da partitella.</p>
        <button className="btn btn-secondary" type="button" onClick={() => onStartQuiz({ mode: 'cancha' })}>
          Entra in Modo Campo
        </button>
      </div>

      <div className="card">
        <span className="week-tag">Modo Serata & Festa</span>
        <h2 style={{ margin: '6px 0' }}>🍻 Bar, discoteca, cicchetti, sigarette e musica</h2>
        <p className="muted">Ordinare da bere, accendino, ballare, gossip e serata fuori.</p>
        <button className="btn btn-secondary" type="button" onClick={() => onStartQuiz({ mode: 'noche' })}>
          Entra in Modo Serata
        </button>
      </div>

      <h2 style={{ marginTop: '18px' }}>📖 Letture veloci (Chat e Cronaca)</h2>
      <p className="muted">Leggi chat reali con parole cliccabili e fai il mini-quiz.</p>
      <div className="weeks-grid" style={{ marginBottom: '14px' }}>
        {READINGS_BANK.map((r: any) => (
          <div
            key={r.id}
            className="week-card"
            style={{ flexDirection: 'column', alignItems: 'stretch', gap: '8px' }}
          >
            <div>
              <span className="week-tag">{r.tag}</span>
              <h3 style={{ margin: '6px 0 2px' }}>{r.title}</h3>
              <p className="muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                Conversación cotidiana con palabras tocables y mini-quiz de {r.questions.length} preguntas.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onStartQuiz({ mode: 'reading', readingId: r.id })}
            >
              📖 Leer y hacer mini-quiz
            </button>
          </div>
        ))}
      </div>

      <div className="card">
        <span className="week-tag">Comprensione reale</span>
        <h2 style={{ margin: '6px 0' }}>🤬 Parolacce + alternative sicure</h2>
        <p className="muted">Capisci cosa dicono in campo senza metterti nei guai.</p>
        <button className="btn btn-secondary" type="button" onClick={() => onStartQuiz({ mode: 'parolacce' })}>
          Allena comprensione
        </button>
      </div>
    </section>
  );
};