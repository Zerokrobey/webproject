import React, { useState } from 'react';
import { Cpu, Zap, AlertTriangle, TrendingUp, ChevronLeft, ChevronRight, Box, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { time: '0h', depth: 0.2 },
  { time: '12h', depth: 0.8 },
  { time: '24h', depth: 2.1 },
  { time: '36h', depth: 3.5 },
  { time: '48h', depth: 4.2 },
  { time: '60h', depth: 3.8 },
  { time: '72h', depth: 3.2 },
];

export const RightSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [waterDepth, setWaterDepth] = useState(2.5);
  const [duration, setDuration] = useState(48);
  const [model, setModel] = useState<'rf' | 'xgb'>('xgb');

  const damageScore = (waterDepth * (duration / 24) * 1.5).toFixed(1);

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 360 : 64, x: 0 }}
      className="fixed right-4 top-24 bottom-24 z-40 glass-panel rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="p-4 border-bottom border-white/10 flex items-center justify-between">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="open"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-2 text-right"
            >
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">AI Simulation Engine</h2>
              <Cpu className="w-5 h-5 text-amber-500" />
            </motion.div>
          ) : (
            <motion.div
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex justify-center"
            >
              <Cpu className="w-5 h-5 text-amber-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* 3D Placeholder */}
            <div className="relative aspect-video rounded-xl bg-slate-950 border border-white/10 overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-32 h-32">
                  {/* CSS 3D Grid Animation */}
                  <div className="absolute inset-0 border border-cyan-500/30 rotate-x-45 animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-0 border border-cyan-500/20 rotate-x-45 scale-125 animate-[spin_15s_linear_infinite_reverse]" />
                  <div className="absolute bottom-0 left-0 right-0 bg-cyan-500/20 border-t border-cyan-400/50 transition-all duration-500" style={{ height: `${(waterDepth / 5) * 100}%` }} />
                  <Box className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-cyan-400/50" />
                </div>
              </div>
              <div className="absolute top-2 left-2 px-2 py-1 bg-slate-900/80 rounded border border-white/10 text-[8px] font-mono text-cyan-400 uppercase">
                WebGL Render: Active
              </div>
            </div>

            {/* Model Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Detection Backend</span>
                <span className="text-[10px] font-mono text-amber-500">ML-v4.2</span>
              </div>
              <div className="flex p-1 bg-white/5 rounded-lg border border-white/10">
                <button 
                  onClick={() => setModel('rf')}
                  className={cn(
                    "flex-1 py-1.5 text-[10px] font-bold rounded-md transition-all",
                    model === 'rf' ? "bg-white/10 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  Random Forest
                </button>
                <button 
                  onClick={() => setModel('xgb')}
                  className={cn(
                    "flex-1 py-1.5 text-[10px] font-bold rounded-md transition-all",
                    model === 'xgb' ? "bg-white/10 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  XGBoost
                </button>
              </div>
            </div>

            {/* Damage Calculator */}
            <div className="glass-card p-4 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Damage Engine</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase">Impact Score</p>
                  <p className="text-xl font-mono font-bold text-amber-500">{damageScore}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-medium">
                    <span className="text-slate-400">Water Depth</span>
                    <span className="text-white font-mono">{waterDepth}m</span>
                  </div>
                  <input 
                    type="range" min="0" max="5" step="0.1" 
                    value={waterDepth} onChange={(e) => setWaterDepth(parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-medium">
                    <span className="text-slate-400">Duration</span>
                    <span className="text-white font-mono">{duration}h</span>
                  </div>
                  <input 
                    type="range" min="6" max="168" step="6" 
                    value={duration} onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Trend Chart */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <TrendingUp className="w-3 h-3" />
                <span>Predicted Flood Trend</span>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorDepth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff20', borderRadius: '8px', fontSize: '10px' }}
                      itemStyle={{ color: '#22d3ee' }}
                    />
                    <Area type="monotone" dataKey="depth" stroke="#22d3ee" fillOpacity={1} fill="url(#colorDepth)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            {/* Sendai Framework */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <Shield className="w-3 h-3" />
                <span>Sendai Framework Metrics</span>
              </div>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Target A: Mortality Reduction</span>
                    <span className="text-[10px] font-mono text-cyan-400">82% Safe</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '82%' }}
                      className="h-full bg-cyan-500"
                    />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400">Target D: Infrastructure Damage</span>
                    <span className="text-[10px] font-mono text-amber-500">14% Risk</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '14%' }}
                      className="h-full bg-amber-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {isOpen && (
        <div className="p-4 border-t border-white/10 bg-slate-950/40">
          <button className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Generate Impact Report
          </button>
        </div>
      )}
    </motion.aside>
  );
};
