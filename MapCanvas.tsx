import React from 'react';
import { Shield, User, ChevronDown, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl"
    >
      <div className="glass-panel rounded-2xl px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30 neon-glow-cyan">
            <Shield className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">TerraResilience OS</h1>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400/70">Earthdata Edition v2.4</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Global Risk Level:</span>
            </div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Elevated (MODERATE)</span>
          </div>

          <div className="h-8 w-px bg-white/10" />

          <div className="flex items-center gap-3 cursor-pointer group relative">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-white">Dr. Sarah Chen</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Lead Scientist</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
              <User className="w-5 h-5 text-slate-300" />
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            
            {/* Dropdown Simulation */}
            <div className="absolute top-full right-0 mt-2 w-48 glass-panel rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 overflow-hidden">
              <div className="p-2 border-b border-white/10 bg-white/5">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 py-1">Switch Role</p>
              </div>
              <div className="p-1">
                <button className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors">Admin Console</button>
                <button className="w-full text-left px-3 py-2 text-xs text-cyan-400 bg-cyan-500/10 rounded-lg transition-colors">Lead Scientist</button>
                <button className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors">Field Agent</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
