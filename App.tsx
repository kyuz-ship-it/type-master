
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { GameMode, GameStats, ThemeType, THEME_LABELS } from './types';
import { ArcadeMode } from './components/ArcadeMode';
import { PracticeMode } from './components/PracticeMode';

type AppState = 'HOME' | 'PLAYING' | 'RESULT';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<AppState>('HOME');
  const [mode, setMode] = useState<GameMode>(GameMode.ARCADE);
  const [theme, setTheme] = useState<ThemeType>('DAILY');
  const [lastStats, setLastStats] = useState<GameStats | null>(null);

  const startGame = (selectedMode: GameMode) => {
    setMode(selectedMode);
    setGameState('PLAYING');
  };

  const finishGame = (stats: GameStats) => {
    setLastStats(stats);
    setGameState('RESULT');
  };

  const returnHome = () => {
    setGameState('HOME');
    setLastStats(null);
  };

  return (
    <Layout>
      {gameState === 'HOME' && (
        <div className="flex flex-col items-center text-center space-y-10 w-full animate-in fade-in duration-700">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              당신의 타자 실력을 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                AI와 함께 단련하세요
              </span>
            </h2>
            <p className="text-slate-500 text-lg max-w-lg mx-auto">
              속도뿐만 아니라 정확도까지, 맞춤형 AI 문장으로 <br /> 재미있게 한글 타자를 연습해보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
            <button
              onClick={() => startGame(GameMode.ARCADE)}
              className="group relative bg-white p-8 rounded-2xl border-2 border-slate-100 hover:border-indigo-500 hover:shadow-2xl transition-all text-left overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">아케이드 모드</h3>
                <p className="text-slate-500 text-sm">떨어지는 단어를 빠르게 입력하여 높은 점수를 획득하세요.</p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-10 -mt-10 group-hover:bg-indigo-100 transition-colors"></div>
            </button>

            <button
              onClick={() => startGame(GameMode.PRACTICE)}
              className="group relative bg-white p-8 rounded-2xl border-2 border-slate-100 hover:border-violet-500 hover:shadow-2xl transition-all text-left overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">연습 모드</h3>
                <p className="text-slate-500 text-sm">긴 문장을 정확하게 입력하며 타자 타수를 늘려보세요.</p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-full -mr-10 -mt-10 group-hover:bg-violet-100 transition-colors"></div>
            </button>
          </div>

          <div className="w-full max-w-lg bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">테마 선택</p>
            <div className="flex flex-wrap justify-center gap-2">
              {(Object.keys(THEME_LABELS) as ThemeType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    theme === t 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {THEME_LABELS[t]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {gameState === 'PLAYING' && mode === GameMode.ARCADE && (
        <ArcadeMode theme={theme} onGameOver={finishGame} onQuit={returnHome} />
      )}

      {gameState === 'PLAYING' && mode === GameMode.PRACTICE && (
        <PracticeMode theme={theme} onComplete={finishGame} onQuit={returnHome} />
      )}

      {gameState === 'RESULT' && lastStats && (
        <div className="flex flex-col items-center space-y-8 w-full animate-in zoom-in duration-500">
          <div className="text-center">
            <h2 className="text-4xl font-black text-slate-900">결과 리포트</h2>
            <p className="text-slate-500">수고하셨습니다! 당신의 실력은 다음과 같습니다.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-center">
              <p className="text-xs font-bold text-indigo-400 uppercase mb-1">최고 타수</p>
              <p className="text-3xl font-black text-indigo-700">{lastStats.cpm}</p>
              <p className="text-xs text-indigo-500 mt-1">타/분</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-center">
              <p className="text-xs font-bold text-emerald-400 uppercase mb-1">정확도</p>
              <p className="text-3xl font-black text-emerald-700">{Math.round(lastStats.accuracy)}%</p>
              <p className="text-xs text-emerald-500 mt-1">평균치</p>
            </div>
            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 text-center">
              <p className="text-xs font-bold text-amber-400 uppercase mb-1">완료 수</p>
              <p className="text-3xl font-black text-amber-700">{lastStats.completedCount}</p>
              <p className="text-xs text-amber-500 mt-1">{mode === GameMode.ARCADE ? '단어' : '문장'}</p>
            </div>
            <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 text-center">
              <p className="text-xs font-bold text-rose-400 uppercase mb-1">최종 점수</p>
              <p className="text-3xl font-black text-rose-700">{lastStats.score}</p>
              <p className="text-xs text-rose-500 mt-1">포인트</p>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl w-full text-center border border-slate-200">
            <h4 className="font-bold text-slate-700 mb-2">한마디 총평</h4>
            <p className="italic text-slate-500 text-lg">
              {lastStats.cpm > 500 ? "당신은 진정한 한글 타자의 달인입니다! 정말 놀라운 속도예요." :
               lastStats.cpm > 300 ? "훌륭한 타자 실력을 가지고 계시네요. 조금만 더 연습하면 최고가 될 수 있습니다." :
               "기초를 튼튼히 다지고 계시군요. 꾸준히 연습하면 실력이 쑥쑥 늘어날 거예요!"}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => startGame(mode)}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              다시 도전하기
            </button>
            <button
              onClick={returnHome}
              className="px-8 py-3 bg-white text-slate-600 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all"
            >
              메뉴로 돌아가기
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
