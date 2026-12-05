import React, { useState, useMemo } from 'react';
import {
  VOCAB_BANK,
  VOCAB_CATEGORIES,
  VocabCategory,
  VocabEntry,
  VerbVocabItem
} from '../data/vocab';
import { AppState } from '../engine/state';
import { speakItalian } from '../engine/tts';
import { QuizConfig } from './QuizSession';

interface VocabViewProps {
  state: AppState;
  onStartQuiz: (cfg: QuizConfig) => void;
}

const PAGE_SIZE = 50;

const PRONOUN_LABELS: { key: keyof VerbVocabItem['present']; label: string }[] = [
  { key: 'io', label: 'io' },
  { key: 'tu', label: 'tu' },
  { key: 'lui_lei', label: 'lui / lei' },
  { key: 'noi', label: 'noi' },
  { key: 'voi', label: 'voi' },
  { key: 'loro', label: 'loro' }
];

export const VocabView: React.FC<VocabViewProps> = ({ state, onStartQuiz }) => {
  const ttsRate = state.profile.settings.ttsRate || 0.9;

  const [category, setCategory] = useState<VocabCategory | 'all'>('all');
  const [subMode, setSubMode] = useState<'list' | 'flashcards'>('list');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedVerbId, setExpandedVerbId] = useState<string | null>(null);
  const [verbTense, setVerbTense] = useState<'present' | 'passatoProssimo'>('present');

  // Estado para modo Flashcards
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCAB_BANK.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const head = item.kind === 'verb' ? item.infinitive : item.it;
      return (
        head.toLowerCase().includes(q) ||
        item.es.toLowerCase().includes(q) ||
        item.exampleIt.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const visibleItems = useMemo(
    () => filteredList.slice(0, visibleCount),
    [filteredList, visibleCount]
  );

  const handleCategoryChange = (nextCat: VocabCategory | 'all') => {
    setCategory(nextCat);
    setVisibleCount(PAGE_SIZE);
    setCardIdx(0);
    setFlipped(false);
  };

  const renderNounOrAdjCard = (item: Exclude<VocabEntry, VerbVocabItem>) => {
    const displayHead =
      item.kind === 'noun'
        ? `${item.article}${item.article.endsWith("'") ? '' : ' '}${item.it}`
        : item.it;

    return (
      <div key={item.id} className="card" style={{ padding: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '1.85rem', lineHeight: 1 }}>{item.emoji}</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.12rem' }}>{displayHead}</strong>
                {item.kind === 'noun' && (
                  <span
                    className="week-tag"
                    style={{
                      marginBottom: 0,
                      color: item.gender === 'f' ? '#f472b6' : '#38bdf8'
                    }}
                  >
                    {item.gender === 'f' ? 'fem. (la)' : 'masc. (il)'}
                  </span>
                )}
              </div>
              <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: '0.96rem', marginTop: '2px' }}>
                {item.es}
              </div>
              {item.kind === 'noun' && (
                <div className="muted" style={{ fontSize: '0.8rem', marginTop: '2px' }}>
                  Plural: <strong>{item.plural}</strong>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            className="speak-btn"
            onClick={() => speakItalian(displayHead, ttsRate)}
            aria-label={`Escuchar ${displayHead}`}
          >
            🔊
          </button>
        </div>

        <div
          onClick={() => speakItalian(item.exampleIt, ttsRate)}
          style={{
            marginTop: '10px',
            padding: '8px 10px',
            borderRadius: '10px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            fontSize: '0.86rem'
          }}
        >
          <div>🗣️ “{item.exampleIt}”</div>
          <div className="muted" style={{ fontSize: '0.8rem', marginTop: '2px' }}>
            {item.exampleEs}
          </div>
        </div>
      </div>
    );
  };

  const renderVerbCard = (verb: VerbVocabItem) => {
    const isExpanded = expandedVerbId === verb.id;
    const conjSet = verb[verbTense];

    return (
      <div key={verb.id} className="card" style={{ padding: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '1.85rem', lineHeight: 1 }}>{verb.emoji}</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '1.15rem' }}>{verb.infinitive}</strong>
                <span className="week-tag" style={{ marginBottom: 0 }}>{verb.type}</span>
                <span
                  className="week-tag"
                  style={{
                    marginBottom: 0,
                    color: verb.auxiliary === 'essere' ? '#f59e0b' : '#38bdf8'
                  }}
                >
                  aux: {verb.auxiliary}
                </span>
              </div>
              <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: '0.96rem', marginTop: '2px' }}>
                {verb.es}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="speak-btn"
            onClick={() => speakItalian(verb.infinitive, ttsRate)}
          >
            🔊
          </button>
        </div>

        <div
          onClick={() => speakItalian(verb.exampleIt, ttsRate)}
          style={{
            marginTop: '10px',
            padding: '8px 10px',
            borderRadius: '10px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            fontSize: '0.86rem'
          }}
        >
          <div>🗣️ “{verb.exampleIt}”</div>
          <div className="muted" style={{ fontSize: '0.8rem', marginTop: '2px' }}>
            {verb.exampleEs}
          </div>
        </div>

        <button
          type="button"
          className="btn"
          style={{ marginTop: '10px', minHeight: '38px', padding: '6px 12px', fontSize: '0.86rem' }}
          onClick={() => setExpandedVerbId(isExpanded ? null : verb.id)}
        >
          {isExpanded ? 'Ocultar conjugaciones ▲' : 'Ver conjugaciones (Presente / Passato) ▼'}
        </button>

        {isExpanded && (
          <div
            style={{
              marginTop: '10px',
              padding: '10px',
              borderRadius: '12px',
              background: 'var(--bg)',
              border: '1px solid var(--border)'
            }}
          >
            <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
              <button
                type="button"
                className={`stat-pill ${verbTense === 'present' ? 'badge-level' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setVerbTense('present')}
              >
                Presente
              </button>
              <button
                type="button"
                className={`stat-pill ${verbTense === 'passatoProssimo' ? 'badge-level' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => setVerbTense('passatoProssimo')}
              >
                Passato Prossimo
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }}>
              {PRONOUN_LABELS.map(({ key, label }) => {
                const form = conjSet[key];
                const speakForm = `${label.split('/')[0].trim()} ${form.replace('/a', '').replace('/e', '')}`;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => speakItalian(speakForm, ttsRate)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '7px 9px',
                      borderRadius: '8px',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontSize: '0.83rem',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <span className="muted" style={{ fontSize: '0.78rem' }}>{label}</span>
                    <strong>{form} 🔊</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  const activeFlashcard = filteredList.length > 0 ? filteredList[cardIdx % filteredList.length] : null;
  const remainingCount = filteredList.length - visibleItems.length;

  return (
    <section className="view active">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <div>
            <h1>📖 Vocabolario</h1>
            <p className="muted" style={{ margin: 0 }}>
              {VOCAB_BANK.length} palabras y verbos esenciales con audio y conjugación
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: 'auto', minHeight: '42px', padding: '8px 12px', fontSize: '0.86rem' }}
            onClick={() => onStartQuiz({ mode: 'vocab', topic: category === 'all' ? undefined : category })}
          >
            ⚡ Practicar
          </button>
        </div>

        {/* Selector Explorador vs Flashcards */}
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <button
            type="button"
            className={`btn ${subMode === 'list' ? 'btn-primary' : ''}`}
            style={{ minHeight: '40px', padding: '8px', fontSize: '0.9rem' }}
            onClick={() => setSubMode('list')}
          >
            📋 Catálogo ({filteredList.length})
          </button>
          <button
            type="button"
            className={`btn ${subMode === 'flashcards' ? 'btn-primary' : ''}`}
            style={{ minHeight: '40px', padding: '8px', fontSize: '0.9rem' }}
            onClick={() => {
              setSubMode('flashcards');
              setFlipped(false);
            }}
          >
            🃏 Flashcards
          </button>
        </div>

        {/* Buscador */}
        <div style={{ marginTop: '10px' }}>
          <input
            type="text"
            placeholder="Buscar en italiano o español (ej. chiave, tomar, caffè)..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
              setCardIdx(0);
            }}
            style={{ marginBottom: 0 }}
          />
        </div>

        {/* Filtros por categoría */}
        <div
          style={{
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            paddingTop: '10px',
            paddingBottom: '2px'
          }}
        >
          {VOCAB_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`stat-pill ${category === cat.id ? 'badge-level' : ''}`}
              style={{ whiteSpace: 'nowrap', fontSize: '0.82rem' }}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredList.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p className="muted">No se encontraron palabras con “{search}”.</p>
        </div>
      ) : subMode === 'flashcards' && activeFlashcard ? (
        <div className="card" style={{ textAlign: 'center', padding: '22px 16px' }}>
          <div className="muted" style={{ fontSize: '0.82rem', marginBottom: '10px' }}>
            Tarjeta {(cardIdx % filteredList.length) + 1} de {filteredList.length} · Toca la tarjeta para voltear
          </div>

          <div
            onClick={() => {
              const nextFlip = !flipped;
              setFlipped(nextFlip);
              const textToSpeak =
                activeFlashcard.kind === 'verb'
                  ? activeFlashcard.infinitive
                  : activeFlashcard.kind === 'noun'
                    ? `${activeFlashcard.article} ${activeFlashcard.it}`
                    : activeFlashcard.it;
              speakItalian(textToSpeak, ttsRate);
            }}
            style={{
              minHeight: '210px',
              padding: '20px 16px',
              borderRadius: '16px',
              background: flipped ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg)',
              border: `2px solid ${flipped ? 'var(--green)' : 'var(--border)'}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: '3rem' }}>{activeFlashcard.emoji}</div>

            {!flipped ? (
              <>
                <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>
                  {activeFlashcard.kind === 'verb'
                    ? activeFlashcard.infinitive
                    : activeFlashcard.kind === 'noun'
                      ? `${activeFlashcard.article}${activeFlashcard.article.endsWith("'") ? '' : ' '}${activeFlashcard.it}`
                      : activeFlashcard.it}
                </div>
                <span className="week-tag">Toca para ver significado y ejemplo</span>
              </>
            ) : (
              <>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--green)' }}>
                  {activeFlashcard.es}
                </div>
                {activeFlashcard.kind === 'noun' && (
                  <div className="muted" style={{ fontSize: '0.85rem' }}>
                    Plural: <strong>{activeFlashcard.plural}</strong> ({activeFlashcard.gender === 'f' ? 'femenino' : 'masculino'})
                  </div>
                )}
                {activeFlashcard.kind === 'verb' && (
                  <div className="muted" style={{ fontSize: '0.85rem' }}>
                    io <strong>{activeFlashcard.present.io}</strong> · passato: <strong>{activeFlashcard.passatoProssimo.io}</strong>
                  </div>
                )}
                <div style={{ fontSize: '0.9rem', marginTop: '4px' }}>
                  🗣️ “{activeFlashcard.exampleIt}”
                  <div className="muted" style={{ fontSize: '0.8rem' }}>{activeFlashcard.exampleEs}</div>
                </div>
              </>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCardIdx((i) => (i - 1 + filteredList.length) % filteredList.length);
                setFlipped(false);
              }}
            >
              ← Anterior
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setCardIdx((i) => (i + 1) % filteredList.length);
                setFlipped(false);
              }}
            >
              Siguiente →
            </button>
          </div>
        </div>
      ) : (
        <div>
          {visibleItems.map((item) =>
            item.kind === 'verb' ? renderVerbCard(item) : renderNounOrAdjCard(item)
          )}

          {remainingCount > 0 && (
            <div className="card" style={{ textAlign: 'center' }}>
              <p className="muted" style={{ marginBottom: '10px' }}>
                Mostrando {visibleItems.length} de {filteredList.length} entradas
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Cargar {Math.min(PAGE_SIZE, remainingCount)} más ({remainingCount} restantes) ↓
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};