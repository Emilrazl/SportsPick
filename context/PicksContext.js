import React, { createContext, useContext, useState } from 'react';

const PicksContext = createContext();

export const usePicks = () => useContext(PicksContext);

const INITIAL_MATCHES = [
  {
    id: '1',
    league: 'Лига чемпионов',
    leagueIcon: '🏆',
    home: 'Реал Мадрид',
    away: 'Манчестер Сити',
    homeFlag: '🇪🇸',
    awayFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    time: '22:00',
    date: 'Сегодня',
    odds: { home: 2.10, draw: 3.40, away: 3.20 },
    status: 'upcoming',
    hot: true,
  },
  {
    id: '2',
    league: 'АПЛ',
    leagueIcon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    home: 'Арсенал',
    away: 'Ливерпуль',
    homeFlag: '🔴',
    awayFlag: '🔴',
    time: '17:30',
    date: 'Сегодня',
    odds: { home: 2.50, draw: 3.20, away: 2.70 },
    status: 'upcoming',
    hot: true,
  },
  {
    id: '3',
    league: 'Ла Лига',
    leagueIcon: '🇪🇸',
    home: 'Барселона',
    away: 'Атлетико',
    homeFlag: '🔵',
    awayFlag: '🔴',
    time: '20:00',
    date: 'Завтра',
    odds: { home: 1.85, draw: 3.60, away: 4.10 },
    status: 'upcoming',
    hot: false,
  },
  {
    id: '4',
    league: 'НБА',
    leagueIcon: '🏀',
    home: 'Лейкерс',
    away: 'Бостон',
    homeFlag: '💛',
    awayFlag: '🍀',
    time: '03:00',
    date: 'Сегодня',
    odds: { home: 1.95, draw: null, away: 1.85 },
    status: 'upcoming',
    hot: false,
    sport: 'basketball',
  },
  {
    id: '5',
    league: 'UFC',
    leagueIcon: '🥊',
    home: 'Ислам Махачев',
    away: 'Чарльз Оливейра',
    homeFlag: '🇷🇺',
    awayFlag: '🇧🇷',
    time: '05:00',
    date: 'Завтра',
    odds: { home: 1.55, draw: null, away: 2.45 },
    status: 'upcoming',
    hot: true,
    sport: 'mma',
  },
  {
    id: '6',
    league: 'РПЛ',
    leagueIcon: '🇷🇺',
    home: 'Зенит',
    away: 'ЦСКА',
    homeFlag: '🔵',
    awayFlag: '🔴',
    time: '19:00',
    date: 'Завтра',
    odds: { home: 1.70, draw: 3.50, away: 4.50 },
    status: 'upcoming',
    hot: false,
  },
  {
    id: '7',
    league: 'АПЛ',
    leagueIcon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    home: 'Манчестер Юнайтед',
    away: 'Челси',
    homeFlag: '🔴',
    awayFlag: '🔵',
    time: '15:00',
    date: 'Завтра',
    odds: { home: 2.80, draw: 3.10, away: 2.55 },
    status: 'upcoming',
    hot: false,
  },
];

const INITIAL_USERS = [
  { id: '1', name: 'Алексей К.', avatar: '🦁', points: 2840, correct: 47, total: 62, streak: 8 },
  { id: '2', name: 'Дмитрий В.', avatar: '🐯', points: 2610, correct: 43, total: 58, streak: 5 },
  { id: '3', name: 'Макс П.', avatar: '🦊', points: 2390, correct: 41, total: 57, streak: 3 },
  { id: '4', name: 'Ты', avatar: '⚡', points: 1250, correct: 18, total: 27, streak: 2, isMe: true },
  { id: '5', name: 'Иван С.', avatar: '🐺', points: 1180, correct: 17, total: 26, streak: 1 },
  { id: '6', name: 'Сергей Л.', avatar: '🦅', points: 980, correct: 14, total: 22, streak: 0 },
];

export const PicksProvider = ({ children }) => {
  const [matches] = useState(INITIAL_MATCHES);
  const [myPicks, setMyPicks] = useState([]);
  const [users] = useState(INITIAL_USERS);
  const [userPoints, setUserPoints] = useState(1250);
  const [userStreak, setUserStreak] = useState(2);
  const [userCorrect, setUserCorrect] = useState(18);

  const addPick = (match, selection) => {
    const existing = myPicks.find(p => p.matchId === match.id);
    if (existing) {
      setMyPicks(prev => prev.map(p =>
        p.matchId === match.id ? { ...p, selection } : p
      ));
    } else {
      const newPick = {
        id: Date.now().toString(),
        matchId: match.id,
        match,
        selection,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setMyPicks(prev => [newPick, ...prev]);
    }
  };

  const removePick = (pickId) => {
    setMyPicks(prev => prev.filter(p => p.id !== pickId));
  };

  const getPickForMatch = (matchId) => {
    return myPicks.find(p => p.matchId === matchId);
  };

  const simulateResult = (pickId) => {
    const won = Math.random() > 0.45;
    setMyPicks(prev => prev.map(p => {
      if (p.id !== pickId) return p;
      if (won) {
        setUserPoints(pts => pts + 150);
        setUserStreak(s => s + 1);
        setUserCorrect(c => c + 1);
      } else {
        setUserStreak(0);
      }
      return { ...p, status: won ? 'won' : 'lost' };
    }));
  };

  return (
    <PicksContext.Provider value={{
      matches, myPicks, users, userPoints, userStreak, userCorrect,
      addPick, removePick, getPickForMatch, simulateResult,
    }}>
      {children}
    </PicksContext.Provider>
  );
};
