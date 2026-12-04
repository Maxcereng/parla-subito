import React from 'react';
import { AppState, getNextUnlockedNode } from '../engine/state';

interface TopbarProps {
  state: AppState;
}

export const Topbar: React.FC<TopbarProps> = ({ state }) => {
  const p = state.profile;
  const playerLevel = Math.floor((p.xp || 0) / 100) + 1;
  const nextNode = getNextUnlockedNode(state);

  return (
    <header className="topbar" id="topbar">
      <div className="stat-pill level">Nv.{playerLevel} · {nextNode.weekId}-{nextNode.subId}</div>
      <div className="stat-pill xp">⚡ {p.xp} XP</div>
      <div className="stat-pill streak">🔥 {p.streak}d {p.streakFreeze ? '❄️' : ''}</div>
      <div className="stat-pill hearts">❤️ {p.hearts}</div>
    </header>
  );
};