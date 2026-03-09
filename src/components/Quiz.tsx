import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Question } from '../constants';
import { cn } from '../lib/utils';

interface QuizProps {
  questions: Question[];
  currentIdx: number;
  answers: Record<number, number>;
  onAnswer: (questionId: number, score: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export const Quiz: React.FC<QuizProps> = ({
  questions,
  currentIdx,
  answers,
  onAnswer,
  onPrev,
  onNext,
  onSubmit
}) => {
  const currentQuestion = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const selectedScore = answers[currentQuestion.id];

  const handleOptionClick = (score: number) => {
    onAnswer(currentQuestion.id, score);
    
    // Auto-advance or auto-submit with a slight delay for visual feedback
    setTimeout(() => {
      if (currentIdx < questions.length - 1) {
        onNext();
      } else {
        onSubmit();
      }
    }, 400);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-slate-500">
            进度 {currentIdx + 1} / {questions.length}
          </span>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-rose-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
        >
          <div className="mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium mb-4">
              {currentQuestion.dimension}
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="space-y-3 mt-8">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionClick(option.score)}
                className={cn(
                  "w-full p-4 md:p-5 text-left rounded-2xl border-2 transition-all flex items-center justify-between group",
                  selectedScore === option.score
                    ? "border-rose-500 bg-rose-50 text-rose-700"
                    : "border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-slate-100 text-slate-600"
                )}
              >
                <span className="font-medium">{option.text}</span>
                {selectedScore === option.score && (
                  <div className="w-6 h-6 rounded-full bg-rose-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 gap-4">
        <button
          onClick={onPrev}
          disabled={currentIdx === 0}
          className={cn(
            "flex-1 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all",
            currentIdx === 0
              ? "text-slate-300 cursor-not-allowed"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          <ChevronLeft className="w-5 h-5" />
          上一题
        </button>

        {currentIdx === questions.length - 1 ? (
          <button
            onClick={onSubmit}
            disabled={!selectedScore}
            className={cn(
              "flex-[2] py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-200",
              !selectedScore
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-rose-500 text-white hover:bg-rose-600"
            )}
          >
            完成测试并生成报告
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={!selectedScore}
            className={cn(
              "flex-1 py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all",
              !selectedScore
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-slate-800 text-white hover:bg-slate-900"
            )}
          >
            下一题
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};
