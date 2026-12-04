import React, { useRef } from 'react';
import { BADGES_CATALOG } from '../data/data.js';
import { AppState, getTodayStr, migrateAndSanitizeState } from '../engine/state';
import { getStatsSummary } from '../engine/gamification';
import { speakItalian } from '../engine/tts';

interface ProfileViewProps {
  state: AppState;
  onUpdateSettings: (partial: Partial<AppState['profile']['settings']>) => void;
  onImportState: (newState: AppState) => void;
  onResetAll: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  state,
  onUpdateSettings,
  onImportState,
  onResetAll
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const stats = getStatsSummary(state);
  const unlockedSet = new Set(state.badges || []);
  const ttsRate = state.profile.settings.ttsRate || 0.9;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `parla-subito-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (!parsed.profile || !parsed.srs) throw new Error('Formato inválido');
        onImportState(migrateAndSanitizeState(parsed));
        alert('✅ Progreso restaurado con éxito.');
      } catch {
        alert('❌ El archivo JSON no es válido.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="view active">
      <h1>Profilo e Impostazioni</h1>
      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-val">{stats.minutesToday} min</div>
          <div className="muted">Oggi (meta 10-15)</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{stats.accuracy}%</div>
          <div className="muted">Precisione</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{stats.masteredCount}</div>
          <div className="muted">Padroneggiate (4-5)</div>
        </div>
        <div className="stat-box">
          <div className="stat-val">{stats.totalMinutes} min</div>
          <div className="muted">Tempo totale</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>⚠️ Punti deboli rilevati</h3>
        {stats.weakList.length === 0 ? (
          <p className="muted" style={{ fontSize: '0.88rem' }}>Sin puntos débiles críticos registrados aún.</p>
        ) : (
          <div>
            {stats.weakList.map((w, idx) => (
              <span key={idx} className="stat-pill" style={{ margin: '3px' }}>
                ⚠️ {w.label} ({w.misses} fallos)
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>🏅 Traguardi sbloccati</h3>
        <div className="weeks-grid">
          {BADGES_CATALOG.map((b: any) => {
            const isUnlocked = unlockedSet.has(b.id);
            return (
              <div key={b.id} className="week-card" style={{ opacity: isUnlocked ? 1 : 0.45, padding: '10px' }}>
                <div>
                  <div style={{ fontSize: '1.35rem' }}>
                    {b.icon} <strong>{b.title}</strong>
                  </div>
                  <div className="muted" style={{ fontSize: '0.82rem', marginTop: '2px' }}>{b.desc}</div>
                </div>
                <span>{isUnlocked ? '✅' : '🔒'}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>⚙️ Audio e Contenuti</h3>
        <label className="field-label" htmlFor="input-tts-rate">
          Velocità voce italiana: <strong>{ttsRate}x</strong>
        </label>
        <input
          type="range"
          id="input-tts-rate"
          min="0.65"
          max="1.15"
          step="0.05"
          value={ttsRate}
          onChange={(e) => onUpdateSettings({ ttsRate: parseFloat(e.target.value) })}
          style={{ width: '100%', margin: '8px 0' }}
        />
        <button
          className="btn btn-secondary"
          type="button"
          style={{ marginBottom: '12px' }}
          onClick={() => speakItalian('Ciao raga! Ci sta, stasera andiamo in discoteca a ballare!', ttsRate)}
        >
          🔊 Prova voce italiana
        </button>

        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={!!state.profile.settings.showVulgar}
            onChange={(e) => onUpdateSettings({ showVulgar: e.target.checked })}
            style={{ width: '20px', height: '20px' }}
          />
          Includi parolacce nel modulo comprensione
        </label>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>💾 Backup Offline (JSON)</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" type="button" onClick={handleExport}>
            ⬇ Esporta
          </button>
          <button className="btn btn-secondary" type="button" onClick={() => fileInputRef.current?.click()}>
            ⬆ Importa
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
        </div>
        <button
          className="btn btn-danger"
          type="button"
          style={{ marginTop: '10px' }}
          onClick={() => {
            if (confirm('¿Seguro que quieres borrar todo tu progreso y reiniciar desde S1-N1?')) {
              onResetAll();
            }
          }}
        >
          🗑️ Azzera progressi
        </button>
      </div>
    </section>
  );
};