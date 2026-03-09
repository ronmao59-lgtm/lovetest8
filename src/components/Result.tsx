import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Share2, 
  RotateCcw, 
  Heart,
  Loader2,
  Check,
  Camera
} from 'lucide-react';
import * as d3 from 'd3';
import html2canvas from 'html2canvas';
import { DetailedReport } from '../services/geminiService';
import { getResultLevel, Dimension } from '../constants';
import { cn } from '../lib/utils';

interface ResultProps {
  score: number;
  dimensionScores: Record<Dimension, number>;
  report: DetailedReport | null;
  onRestart: () => void;
  isLoading: boolean;
  nickname: string;
}

export const Result: React.FC<ResultProps> = ({ score, dimensionScores, report, onRestart, isLoading, nickname }) => {
  const levelInfo = getResultLevel(score);
  const radarRef = useRef<SVGSVGElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const hasAutoScreenshotted = useRef(false);

  useEffect(() => {
    if (!radarRef.current || isLoading) return;

    const data = Object.entries(dimensionScores).map(([axis, value]) => ({
      axis,
      value: (value as number) / 30 // Normalize to 0-1
    }));

    const width = 300;
    const height = 300;
    const margin = 40;
    const radius = Math.min(width, height) / 2 - margin;

    const svg = d3.select(radarRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const angleStep = (Math.PI * 2) / data.length;

    // Draw background circles
    const levels = 5;
    for (let i = 1; i <= levels; i++) {
      const r = (radius / levels) * i;
      g.append("circle")
        .attr("r", r)
        .attr("fill", "none")
        .attr("stroke", "#f1f5f9")
        .attr("stroke-width", 1);
    }

    // Draw axes
    data.forEach((d, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", x)
        .attr("y2", y)
        .attr("stroke", "#f1f5f9")
        .attr("stroke-width", 1);

      // Labels
      const labelX = Math.cos(angle) * (radius + 20);
      const labelY = Math.sin(angle) * (radius + 20);
      g.append("text")
        .attr("x", labelX)
        .attr("y", labelY)
        .attr("text-anchor", "middle")
        .attr("alignment-baseline", "middle")
        .attr("font-size", "10px")
        .attr("fill", "#64748b")
        .text(d.axis);
    });

    // Draw the radar area
    const line = d3.lineRadial<any>()
      .radius(d => d.value * radius)
      .angle((d, i) => i * angleStep)
      .curve(d3.curveLinearClosed);

    g.append("path")
      .datum(data)
      .attr("d", line)
      .attr("fill", "rgba(244, 63, 94, 0.2)")
      .attr("stroke", "#f43f5e")
      .attr("stroke-width", 2);

    // Draw points
    data.forEach((d, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = Math.cos(angle) * (d.value * radius);
      const y = Math.sin(angle) * (d.value * radius);

      g.append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 3)
        .attr("fill", "#f43f5e");
    });

  }, [dimensionScores, isLoading]);

  const getDimensionLevel = (s: number) => {
    if (s <= 12) return { label: '低分', color: 'text-emerald-500', bar: 'bg-emerald-500' };
    if (s <= 18) return { label: '中分', color: 'text-blue-500', bar: 'bg-blue-500' };
    return { label: '高分', color: 'text-rose-500', bar: 'bg-rose-500' };
  };

  const handleShare = async () => {
    const shareData = {
      title: '伴侣占有欲测评',
      text: `我在伴侣占有欲测评中获得了 ${score} 分，等级为：${levelInfo.label}。快来测测你的占有欲指数吧！`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert('您的浏览器不支持直接分享，建议截图保存后发送给好友。');
      }
    } catch (err) {
      console.error('分享失败:', err);
    }
  };

  const handleScreenshot = async () => {
    if (!reportRef.current) return;
    
    try {
      // Small delay to ensure everything is rendered (especially the radar chart)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(reportRef.current, {
        scale: 2, // Higher quality
        useCORS: true,
        backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#f8fafc',
        logging: false,
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `${nickname}的占有欲测评报告.png`;
      link.click();
    } catch (err) {
      console.error('截图失败:', err);
      alert('截图失败，请重试');
    }
  };

  useEffect(() => {
    if (!isLoading && report && !hasAutoScreenshotted.current) {
      hasAutoScreenshotted.current = true;
      // Auto screenshot after a delay to ensure animations and radar are done
      const timer = setTimeout(() => {
        handleScreenshot();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, report]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div ref={reportRef} className="space-y-8 pb-8">
        {/* Image 1 Style Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 shadow-lg shadow-rose-200">
            <Heart className="w-10 h-10 text-white fill-current" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">测试结果</h1>
          <p className="text-slate-500 font-medium">亲爱的 <span className="text-rose-500 font-bold">{nickname}</span>，你对另外一半的占有欲是多少</p>
        </motion.div>

        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl shadow-slate-200 border border-slate-50 text-center space-y-6"
        >
          <div className="space-y-1">
            <div className="text-6xl md:text-7xl font-black text-rose-500 tracking-tighter">
              {score}
            </div>
            <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">
              总分 / 150 分
            </div>
          </div>

          <div className="inline-block px-6 py-2 rounded-full bg-rose-50 text-rose-500 font-black text-lg">
            {levelInfo.label.replace('占有欲', '占有型')}
          </div>

          <p className="text-slate-600 leading-relaxed max-w-lg mx-auto">
            {report?.coreTraits || levelInfo.description}
          </p>
        </motion.div>

        {/* Radar Chart Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200 border border-slate-50"
        >
          <h2 className="text-xl font-bold text-slate-800 text-center mb-8">五维分析图</h2>
          <div className="flex justify-center">
            <svg ref={radarRef} width="300" height="300" className="max-w-full h-auto"></svg>
          </div>
        </motion.div>

        {/* Image 2 Style Detailed Analysis */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 px-2">详细分析</h2>
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 bg-white rounded-[2rem] shadow-lg">
              <Loader2 className="w-8 h-8 text-rose-500 animate-spin mb-4" />
              <p className="text-slate-500">正在生成深度分析报告...</p>
            </div>
          ) : (
            Object.entries(dimensionScores).map(([dimension, s], idx) => {
              const dLevel = getDimensionLevel(s as number);
              return (
                <motion.div
                  key={dimension}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-slate-100 border border-slate-50 space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-800">{dimension}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-rose-500">{s}</span>
                      <span className={cn("text-sm font-bold", dLevel.color)}>({dLevel.label})</span>
                    </div>
                  </div>

                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full transition-all duration-1000", dLevel.bar)}
                      style={{ width: `${((s as number) / 30) * 100}%` }}
                    />
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {report?.dimensionAnalysis?.[dimension as Dimension] || "正在分析该维度的具体表现..."}
                  </p>

                  <div className="pt-4 border-t border-slate-50 text-[10px] text-slate-400 font-medium tracking-wider">
                    得分范围：6-12分 (低) | 13-18分 (中) | 19-30分 (高)
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Advice Section with Light Orange Background */}
        {report && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-50 rounded-[2.5rem] p-8 md:p-12 border border-orange-100 space-y-8"
          >
            <section>
              <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-2">
                <Check className="w-6 h-6" />
                相处建议
              </h3>
              <p className="text-orange-800 whitespace-pre-line leading-relaxed">
                {report.advice}
              </p>
            </section>

            <div className="h-px bg-orange-200/50" />

            <section>
              <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-2">
                <Check className="w-6 h-6" />
                自我调整指南
              </h3>
              <p className="text-orange-800 whitespace-pre-line leading-relaxed">
                {report.selfAdjustment}
              </p>
            </section>
          </motion.div>
        )}
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 no-print">
        <button
          onClick={onRestart}
          className="flex flex-col items-center gap-2 p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-md hover:shadow-lg transition-all group border border-slate-100 dark:border-slate-800"
        >
          <RotateCcw className="w-6 h-6 text-slate-400 group-hover:text-rose-500" />
          <span className="text-xs font-bold text-slate-500">重新测试</span>
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-2 p-6 bg-white dark:bg-slate-900 rounded-3xl shadow-md hover:shadow-lg transition-all group border border-slate-100 dark:border-slate-800"
        >
          <Share2 className="w-6 h-6 text-slate-400 group-hover:text-rose-500" />
          <span className="text-xs font-bold text-slate-500">分享测试</span>
        </button>
      </div>
    </div>
  );
};
