
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { WordItem, GameStats, ThemeType } from '../types';
import { fetchWords } from '../services/geminiService';

interface ArcadeModeProps {
  theme: ThemeType;
  onGameOver: (stats: GameStats) => void;
  onQuit: () => void;
}

export const ArcadeMode: React.FC<ArcadeModeProps> = ({ theme, onGameOver, onQuit }) => {
  const [words, setWords] = useState<WordItem[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [score, setScore] = useState(0);
  const [life, setLife] = useState(5);
  const [level, setLevel] = useState(1);
  const [loading, setLoading] = useState(true);
  const [gameTime, setGameTime] = useState(0);
  const wordPool = useRef<string[]>([]);
  const requestRef = useRef<number>();
  const lastSpawnTime = useRef<number>(0);
  const startTime = useRef<number>(Date.now());

  const spawnWord = useCallback(() => {
    if (wordPool.current.length === 0) return;
    const randomIndex = Math.floor(Math.random() * wordPool.current.length);
    const text = wordPool.current[randomIndex];
    const newWord: WordItem = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      x: Math.random() * 80 + 10, // 10% to 90%
      y: -5,
      speed: (0.5 + Math.random() * 0.5) * (1 + level * 0.1)
    };
    setWords(prev => [...prev, newWord]);
  }, [level]);

  const updateGame = useCallback(() => {
    setWords(prev => {
      let filtered = prev.map(w => ({ ...w, y: w.y + w.speed }));
      const lostWords = filtered.filter(w => w.y > 100);
      if (lostWords.length > 0) {
        setLife(l => Math.max(0, l - lostWords.length));
        return filtered.filter(w => w.y <= 100);
      }
      return filtered;
    });

    const now = Date.now();
    if (now - lastSpawnTime.current > Math.max(800, 2000 - level * 150)) {
      spawnWord();
      lastSpawnTime.current = now;
    }

    setGameTime(Math.floor((Date.now() - startTime.current) / 1000));
    requestRef.current = requestAnimationFrame(updateGame);
  }, [level, spawnWord]);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const fetched = await fetchWords(theme, 30);
      wordPool.current = fetched;
      setLoading(false);
      startTime.current = Date.now();
      requestRef.current = requestAnimationFrame(updateGame);
    };
    init();
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [theme]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (life <= 0) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      onGameOver({
        score,
        level,
        accuracy: 100, // Not perfectly tracked in arcade
        cpm: Math.floor((score * 60) / (gameTime || 1)),
        completedCount: score
      });
    }
    if (score > level * 10) {
      setLevel(l => l + 1);
    }
  }, [life, score, level, gameTime, onGameOver]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.trim();
    setInputValue(val);

    const targetIndex = words.findIndex(w => w.text === val);
    if (targetIndex !== -1) {
      setWords(prev => prev.filter((_, i) => i !== targetIndex));
      setScore(s => s + 1);
      setInputValue('');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-20">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium">단어를 생성하는 중입니다...</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col h-[500px]">
      <div className="flex justify-between mb-4 items-center">
        <div className="flex gap-4">
          <div className="bg-indigo-50 px-3 py-1 rounded-full text-indigo-700 font-bold">점수: {score}</div>
          <div className="bg-amber-50 px-3 py-1 rounded-full text-amber-700 font-bold">레벨: {level}</div>
          <div className="bg-red-50 px-3 py-1 rounded-full text-red-700 font-bold">생명: {'❤️'.repeat(life)}</div>
        </div>
        <button onClick={onQuit} className="text-slate-400 hover:text-red-500 text-sm font-semibold">그만하기</button>
      </div>

      <div className="relative flex-1 bg-slate-900 rounded-xl overflow-hidden border-4 border-slate-800 shadow-inner">
        {words.map(word => (
          <div
            key={word.id}
            className="absolute px-3 py-1 bg-white/10 text-white rounded-md backdrop-blur-sm border border-white/20 whitespace-nowrap shadow-lg transition-transform duration-100"
            style={{
              left: `${word.x}%`,
              top: `${word.y}%`,
              transform: 'translateX(-50%)'
            }}
          >
            {word.text}
          </div>
        ))}
      </div>

      <div className="mt-6">
        <input
          autoFocus
          type="text"
          value={inputValue}
          onChange={handleInput}
          placeholder="여기에 입력하세요..."
          className="w-full text-center py-4 text-2xl border-b-4 border-indigo-500 outline-none focus:bg-indigo-50 transition-colors rounded-t-lg"
        />
      </div>
    </div>
  );
};
