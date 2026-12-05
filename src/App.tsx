import React, { useState, useEffect } from 'react';
import {
  AppState,
  loadInitialState,
  saveStateToStorage,
  createDefaultState,
  getTodayStr,
  getOrderedNodes,
  updateSrsEntry
} from './engine/state';
import {
  syncHeartsRegen,
  checkStreakStatusOnOpen,
  ensureDailyQuests,
  advanceQuestProgress,
  registerDailyActivity,
  evaluateBadges
} from './engine/gamification';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Topbar } from './components/Topbar';
import { HomeMap } from './components/HomeMap';
import { ModesView } from './components/ModesView';
import { VocabView } from './components/VocabView';
import { StudioView } from './components/StudioView';
import { ProfileView } from './components/ProfileView';
import { QuizSession, QuizConfig } from './components/QuizSession';

type TabView = 'home' | 'modes' | 'vocab' | 'studio' | 'profile';

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => {
    const initial = loadInitialState();
    checkStreakStatusOnOpen(initial);
    syncHeartsRegen(initial);
    ensureDailyQuests(initial);
    saveStateToStorage(initial);
    return initial;
  });

  const [activeTab, setActiveTab] = useState<TabView>('home');
  const [activeQuiz, setActiveQuiz] = useState<QuizConfig | null>(null);

  useEffect(() => {
    const theme = appState.profile.settings.theme || 'auto';
    const root = document.documentElement;
    if (theme === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
  }, [appState.profile.settings.theme]);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }, []);

  const mutateState = (updater: (draft: AppState) => void) => {
    setAppState((prev) => {
      const next: AppState = JSON.parse(JSON.stringify(prev));
      updater(next);
      saveStateToStorage(next);
      return next;
    });
  };

  const handleToggleTheme = () => {
    const order: ('auto' | 'light' | 'dark')[] = ['auto', 'light', 'dark'];
    mutateState((draft) => {
      const curr = draft.profile.settings.theme || 'auto';
      draft.profile.settings.theme = order[(order.indexOf(curr) + 1) % order.length];
    });
  };

  const handleClaimQuest = (questId: string) => {
    mutateState((draft) => {
      advanceQuestProgress(draft, questId, 1);
    });
  };

  const handleAddRealError = (heardIt: string, meaningEs: string, context: string) => {
    mutateState((draft) => {
      const newId = 'err_' + Date.now();
      draft.realErrors.push({
        id: newId,
        heardIt,
        meaningEs,
        context,
        createdAt: getTodayStr(),
        box: 1,
        nextReview: Date.now()
      });
      draft.srs[newId] = { box: 1, nextReview: Date.now(), hits: 0, misses: 0 };
      evaluateBadges(draft);
    });
  };

  const handleDeleteRealError = (id: string) => {
    mutateState((draft) => {
      draft.realErrors = draft.realErrors.filter((e) => e.id !== id);
      delete draft.srs[id];
    });
  };

  const handleCompleteSession = (summary: {
    config: QuizConfig;
    total: number;
    firstTryCorrect: number;
    xpEarned: number;
    results: { itemId: string; isCorrect: boolean; topic?: string }[];
  }) => {
    mutateState((draft) => {
      draft.profile.xp += summary.xpEarned;
      draft.stats.answered += summary.total;
      draft.stats.correct += summary.firstTryCorrect;

      summary.results.forEach((r) => {
        updateSrsEntry(draft, r.itemId, r.isCorrect);
        if (!r.isCorrect && draft.profile.hearts > 0) {
          draft.profile.hearts = Math.max(0, draft.profile.hearts - 1);
        }
        evaluateBadges(draft, { topic: r.topic, isCorrect: r.isCorrect });
      });

      const scorePct = Math.round((summary.firstTryCorrect / Math.max(1, summary.total)) * 100);
      if (summary.config.mode === 'sublevel' && summary.config.weekId && summary.config.subId) {
        const key = `${summary.config.weekId}_${summary.config.subId}`;
        const prevBest = draft.subLevels[key]?.bestScore || 0;
        const passed = scorePct >= 80 || Boolean(draft.subLevels[key]?.passed);
        draft.subLevels[key] = {
          bestScore: Math.max(prevBest, scorePct),
          passed
        };

        if (passed) {
          const nodes = getOrderedNodes();
          const currentIdx = nodes.findIndex((n) => n.key === key);
          if (currentIdx !== -1 && currentIdx >= (draft.profile.unlockedNodeIndex || 0)) {
            draft.profile.unlockedNodeIndex = Math.min(nodes.length - 1, currentIdx + 1);
          }
        }
      }

      if (summary.config.mode === 'srs') {
        draft.profile.hearts = Math.min(5, draft.profile.hearts + 2);
      }

      advanceQuestProgress(draft, 'q_10_ans', summary.total);
      if (summary.config.mode === 'grammar' || summary.config.mode === 'reading') {
        advanceQuestProgress(draft, 'q_grammar_or_read', 1);
      }

      registerDailyActivity(draft, 3);
      evaluateBadges(draft, { modeCompleted: summary.config.mode });
    });
  };

  return (
    <div className={activeQuiz ? 'in-quiz' : ''}>
      <Topbar state={appState} />

      <main className="container">
        {activeQuiz ? (
          <ErrorBoundary title="la sesión de práctica">
            <QuizSession
              state={appState}
              config={activeQuiz}
              onExit={() => setActiveQuiz(null)}
              onCompleteSession={handleCompleteSession}
            />
          </ErrorBoundary>
        ) : (
          <>
            {activeTab === 'home' && (
              <ErrorBoundary title="el Mapa y Quests">
                <HomeMap
                  state={appState}
                  onToggleTheme={handleToggleTheme}
                  onStartQuiz={(cfg) => setActiveQuiz(cfg)}
                  onClaimQuest={handleClaimQuest}
                />
              </ErrorBoundary>
            )}

            {activeTab === 'modes' && (
              <ErrorBoundary title="los Modos">
                <ModesView state={appState} onStartQuiz={(cfg) => setActiveQuiz(cfg)} />
              </ErrorBoundary>
            )}

            {activeTab === 'vocab' && (
              <ErrorBoundary title="el Vocabulario">
                <VocabView state={appState} onStartQuiz={(cfg) => setActiveQuiz(cfg)} />
              </ErrorBoundary>
            )}

            {activeTab === 'studio' && (
              <ErrorBoundary title="Studio y Gramática">
                <StudioView
                  state={appState}
                  onStartQuiz={(cfg) => setActiveQuiz(cfg)}
                  onAddRealError={handleAddRealError}
                  onDeleteRealError={handleDeleteRealError}
                />
              </ErrorBoundary>
            )}

            {activeTab === 'profile' && (
              <ErrorBoundary title="el Perfil">
                <ProfileView
                  state={appState}
                  onUpdateSettings={(partial) =>
                    mutateState((draft) => {
                      Object.assign(draft.profile.settings, partial);
                    })
                  }
                  onImportState={(imported) => {
                    saveStateToStorage(imported);
                    setAppState(imported);
                  }}
                  onResetAll={() => {
                    const fresh = createDefaultState();
                    ensureDailyQuests(fresh);
                    saveStateToStorage(fresh);
                    setAppState(fresh);
                    setActiveTab('home');
                  }}
                />
              </ErrorBoundary>
            )}
          </>
        )}
      </main>

      {!activeQuiz && (
        <nav className="bottom-nav" id="bottom-nav">
          <button
            type="button"
            className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <span className="nav-icon">🗺️</span>Gioco
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'modes' ? 'active' : ''}`}
            onClick={() => setActiveTab('modes')}
          >
            <span className="nav-icon">⚡</span>Modi
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'vocab' ? 'active' : ''}`}
            onClick={() => setActiveTab('vocab')}
          >
            <span className="nav-icon">📖</span>Vocab
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'studio' ? 'active' : ''}`}
            onClick={() => setActiveTab('studio')}
          >
            <span className="nav-icon">🧠</span>Studio
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="nav-icon">👤</span>Profilo
          </button>
        </nav>
      )}
    </div>
  );
}