
import React, { useState, useEffect, useRef } from 'react';
import { ThemeType, GameStats } from '../types';
import { fetchSentences } from '../services/geminiService';

interface PracticeModeProps {
  theme: ThemeType;
  onComplete: (stats: GameStats) => void;
  onQuit: () => void;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({ theme, onComplete, onQuit }) => {
  const [sentences, setSentences] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [totalStrokes, setTotalStrokes] = useState(0);
  const [errors, setErrors] = useState(0);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const fetched = await fetchSentences(theme, 5);
      setSentences(fetched);
      setLoading(false);
    };
    init();
  }, [theme]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!startTime) setStartTime(Date.now());
    
    if (e.key === 'Enter') {
      const currentSentence = sentences[currentIndex];
      const isMatch = inputValue.trim() === currentSentence;

      if (isMatch) {
        const nextIndex = currentIndex + 1;
        setTotalStrokes(prev => prev + currentSentence.length);
        
        if (nextIndex >= sentences.length) {
          const duration = (Date.now() - (startTime || Date.now())) / 60000; // in minutes
          onComplete({
            score: totalStrokes + currentSentence.length,
            level: 1,
            accuracy: Math.max(0, 100 - (errors / totalStrokes) * 100),
            cpm: Math.floor((totalStrokes + currentSentence.length) / (duration || 1)),
            completedCount: sentences.length
          });
        } else {
          setCurrentIndex(nextIndex);
          setInputValue('');
        }
      } else {
        setErrors(prev => prev + 1);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-20">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium">문장을 생성하는 중입니다...</p>
      </div>
    );
  }

  const currentSentence = sentences[currentIndex];
  
  // Highlighting current progress
  const renderSentence = () => {
    return currentSentence.split('').map((char, i) => {
      let colorClass = "text-slate-400";
      if (i < inputValue.length) {
        colorClass = inputValue[i] === char ? "text-indigo-600 font-semibold" : "text-red-500 font-semibold bg-red-100";
      }
      return <span key={i} className={colorClass}>{char}</span>;
    });
  };

  return (
    <div className="w-full flex flex-col space-y-8 max-w-2xl">
      <div className="flex justify-between items-center text-sm font-semibold text-slate-500">
        <span>문장 {currentIndex + 1} / {sentences.length}</span>
        <button onClick={onQuit} className="hover:text-red-500">그만하기</button>
      </div>

      <div className="bg-slate-50 p-8 rounded-2xl border-2 border-slate-100 shadow-inner">
        <div className="text-2xl md:text-3xl leading-relaxed tracking-wide min-h-[100px] break-keep">
          {renderSentence()}
        </div>
      </div>

      <div className="space-y-4">
        <input
          autoFocus
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="여기에 문장을 입력하고 Enter를 누르세요"
          className="w-full text-xl py-4 px-6 rounded-xl border-2 border-indigo-100 focus:border-indigo-500 outline-none shadow-sm transition-all"
        />
        <div className="flex justify-center gap-2">
            <span className="text-xs text-slate-400">팁: 정확하게 똑같이 입력하고 Enter 키를 눌러주세요.</span>
        </div>
      </div>
    </div>
  );
};
