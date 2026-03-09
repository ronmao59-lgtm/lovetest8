import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, Clock, ArrowRight, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

interface HomeProps {
  onStart: () => void;
  hasHistory: boolean;
  onViewHistory: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStart, hasHistory, onViewHistory }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-rose-50 text-rose-500">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
          伴侣占有欲深度测评
        </h1>
        
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          占有欲是爱情的调味剂，还是关系的枷锁？通过 30 道专业心理学题目，
          从五个核心维度深度剖析你在亲密关系中的占有欲程度，探索更健康的相处模式。
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          <div className="flex flex-col items-center p-4 rounded-xl bg-slate-50 border border-slate-100">
            <Clock className="w-5 h-5 text-slate-400 mb-2" />
            <span className="text-sm font-medium text-slate-700">预计 10 分钟</span>
          </div>
          <div className="flex flex-col items-center p-4 rounded-xl bg-slate-50 border border-slate-100">
            <ShieldCheck className="w-5 h-5 text-slate-400 mb-2" />
            <span className="text-sm font-medium text-slate-700">30 道精选题</span>
          </div>
          <div className="hidden md:flex flex-col items-center p-4 rounded-xl bg-slate-50 border border-slate-100">
            <Lock className="w-5 h-5 text-slate-400 mb-2" />
            <span className="text-sm font-medium text-slate-700">隐私本地存储</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStart}
            className="w-full sm:w-auto px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-semibold text-lg shadow-lg shadow-rose-200 transition-all flex items-center justify-center gap-2 group"
          >
            开始测试
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          {hasHistory && (
            <button
              onClick={onViewHistory}
              className="w-full sm:w-auto px-10 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-full font-semibold text-lg transition-all"
            >
              查看历史报告
            </button>
          )}
        </div>

        <div className="mt-16 pt-8 border-t border-slate-100">
          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
            <Lock className="w-4 h-4" />
            <span>隐私承诺：所有测试数据仅存储在您的本地浏览器，我们不会上传任何个人信息。</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
