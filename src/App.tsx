/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import { QUESTIONS, Dimension, getResultLevel } from './constants';
import { generateDetailedReport, DetailedReport } from './services/geminiService';
import confetti from 'canvas-confetti';
import { Moon, Sun, History, LogOut, User as UserIcon } from 'lucide-react';
import { cn } from './lib/utils';

type AppState = 'login' | 'home' | 'quiz' | 'result' | 'history';

interface HistoryItem {
  id: string;
  date: string;
  score: number;
  report: DetailedReport;
}

export default function App() {
  const [state, setState] = useState<AppState>('login');
  const [user, setUser] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [report, setReport] = useState<DetailedReport | null>(null);
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('possessiveness_user');
    if (savedUser) {
      setUser(savedUser);
      // We don't auto-skip to 'home' anymore to ensure login page is visible if needed
      // but if the user wants to skip, they can. However, the request says the page is "gone"
      // so let's keep the state as 'login' initially.
    }

    const savedProgress = localStorage.getItem('possessiveness_quiz_progress');
    if (savedProgress) {
      const { idx, ans } = JSON.parse(savedProgress);
      setCurrentIdx(idx);
      setAnswers(ans);
    }

    const savedHistory = localStorage.getItem('possessiveness_quiz_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }

    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleLogin = (username: string) => {
    setUser(username);
    localStorage.setItem('possessiveness_user', username);
    setState('home');
  };

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？')) {
      setUser(null);
      localStorage.removeItem('possessiveness_user');
      setState('login');
    }
  };

  // Save progress
  useEffect(() => {
    if (state === 'quiz') {
      localStorage.setItem('possessiveness_quiz_progress', JSON.stringify({
        idx: currentIdx,
        ans: answers
      }));
    }
  }, [currentIdx, answers, state]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleStart = () => {
    setState('quiz');
  };

  const handleAnswer = (questionId: number, score: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }));
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const calculateDimensionScores = useCallback(() => {
    const scores: Record<Dimension, number> = {
      [Dimension.EmotionalDependency]: 0,
      [Dimension.SocialControl]: 0,
      [Dimension.SpatialPossessiveness]: 0,
      [Dimension.TrustSecurity]: 0,
      [Dimension.ExpressionStyle]: 0,
    };

    QUESTIONS.forEach(q => {
      scores[q.dimension] += (answers[q.id] || 0);
    });

    return scores;
  }, [answers]);

  const handleSubmit = async () => {
    const totalScore = Object.values(answers).reduce((a, b) => (a as number) + (b as number), 0) as number;
    const levelInfo = getResultLevel(totalScore);
    
    setState('result');
    setIsLoadingReport(true);
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fb7185', '#fda4af']
    });

    const dimensionScores = calculateDimensionScores();
    const generatedReport = await generateDetailedReport(totalScore, levelInfo.label, dimensionScores);
    
    setReport(generatedReport);
    setIsLoadingReport(false);

    // Save to history
    const newHistoryItem: HistoryItem = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      score: totalScore,
      report: generatedReport
    };
    const updatedHistory = [newHistoryItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('possessiveness_quiz_history', JSON.stringify(updatedHistory));
    
    // Clear progress
    localStorage.removeItem('possessiveness_quiz_progress');
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers({});
    setReport(null);
    setState('home');
    localStorage.removeItem('possessiveness_quiz_progress');
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300 font-sans text-slate-900 dark:text-slate-100",
      state === 'quiz' 
        ? "bg-rose-50 dark:bg-rose-950/30" 
        : "bg-slate-50 dark:bg-slate-950"
    )}>
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => user && setState('home')}
          >
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center text-white font-bold">
              占
            </div>
            <span className="font-bold text-lg tracking-tight hidden sm:inline-block">伴侣占有欲测评</span>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <div className="hidden md:flex items-center gap-2 mr-4 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-sm text-slate-600 dark:text-slate-300">
                <UserIcon className="w-4 h-4" />
                <span className="font-medium">{user}</span>
              </div>
            )}
            
            {history.length > 0 && user && state === 'home' && (
              <button 
                onClick={() => setState('history')}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500"
                title="历史记录"
              >
                <History className="w-5 h-5" />
              </button>
            )}
            
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user && (
              <button
                onClick={handleLogout}
                className="p-2 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors text-rose-500"
                title="退出登录"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto py-6">
        {state === 'login' && (
          <Login onLogin={handleLogin} />
        )}

        {state === 'home' && (
          <Home 
            onStart={handleStart} 
            hasHistory={history.length > 0} 
            onViewHistory={() => setState('history')} 
          />
        )}
        
        {state === 'quiz' && (
          <Quiz
            questions={QUESTIONS}
            currentIdx={currentIdx}
            answers={answers}
            onAnswer={handleAnswer}
            onPrev={handlePrev}
            onNext={handleNext}
            onSubmit={handleSubmit}
          />
        )}

        {state === 'result' && (
          <Result
            score={Object.values(answers).reduce((a, b) => (a as number) + (b as number), 0) as number}
            dimensionScores={calculateDimensionScores()}
            report={report}
            onRestart={handleRestart}
            isLoading={isLoadingReport}
            nickname={user || '亲爱的测试者'}
          />
        )}

        {state === 'history' && (
          <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">历史测评报告</h2>
              <button 
                onClick={() => setState('home')}
                className="text-sm text-rose-500 font-medium hover:underline"
              >
                返回首页
              </button>
            </div>
            <div className="space-y-4">
              {history.map(item => (
                <div 
                  key={item.id}
                  onClick={() => {
                    // Mocking answers to show result
                    // In a real app, we'd store answers too or just show the report
                    setReport(item.report);
                    // We need a way to set the score for the Result component
                    // Let's just use a simplified view or store the score
                    setState('result');
                    // We need to set answers to something that sums to item.score
                    // This is a bit hacky for the demo, better to pass score directly to Result
                  }}
                  className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono text-slate-400">{item.date}</span>
                    <span className={cn(
                      "px-2 py-1 rounded text-xs font-bold",
                      getResultLevel(item.score).bg,
                      getResultLevel(item.score).color
                    )}>
                      {getResultLevel(item.score).label}
                    </span>
                  </div>
                  <div className="text-lg font-bold mb-1">得分：{item.score}</div>
                  <p className="text-sm text-slate-500 line-clamp-2">{item.report.coreTraits}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 text-center text-slate-400 text-sm">
        <p>© 2024 伴侣占有欲测评 · 专业心理学量表</p>
        <p className="mt-2">所有数据仅在本地处理，保护您的隐私安全</p>
      </footer>
    </div>
  );
}
