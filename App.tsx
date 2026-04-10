import React, { useState } from 'react';
import { Search, Filter, Layers, Database, Radio, CloudRain, Thermometer, Map as MapIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const datasets = [
  { id: 'sar', name: 'Sentinel-1A/C SAR', icon: Radio, color: 'text-cyan-400', desc: 'Water expansion detection' },
  { id: 'imerg', name: 'GPM IMERG', icon: CloudRain, color: 'text-blue-400', desc: 'Precipitation data' },
  { id: 'modis', name: 'MODIS/Aqua', icon: Thermometer, color: 'text-orange-400', desc: 'Surface temperature' },
];

const infrastructure = [
  { id: 'hospitals', name: 'Hospitals' },
  { id: 'schools', name: 'Schools' },
  { id: 'roads', name: 'Road Networks' },
  { id: 'telecom', name: 'Telecom Hubs' },
];

export const LeftSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeDatasets, setActiveDatasets] = useState<string[]>(['sar']);

  const toggleDataset = (id: string) => {
    setActiveDatasets(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 320 : 64 }}
      className="fixed left-4 top-24 bottom-24 z-40 glass-panel rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="p-4 border-bottom border-white/10 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="open"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-2"
            >
              <Database className="w-5 h-5 text-cyan-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">Earthdata Search</h2>
            </motion.div>
          ) : (
            <motion.div
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex justify-center"
            >
              <Database className="w-5 h-5 text-cyan-400" />
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
        >
          {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search regions or coordinates..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>

            {/* Data Sources */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <Layers className="w-3 h-3" />
                <span>Satellite Data Overlays</span>
              </div>
              <div className="space-y-2">
                {datasets.map(ds => (
                  <button
                    key={ds.id}
                    onClick={() => toggleDataset(ds.id)}
                    className={cn(
                      "w-full glass-card p-3 rounded-xl flex items-start gap-3 text-left group",
                      activeDatasets.includes(ds.id) && "border-cyan-500/50 bg-cyan-500/5"
                    )}
                  >
                    <div className={cn("p-2 rounded-lg bg-slate-800 border border-white/5", ds.color)}>
                      <ds.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{ds.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{ds.desc}</p>
                    </div>
                    <div className={cn(
                      "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                      activeDatasets.includes(ds.id) ? "border-cyan-500 bg-cyan-500" : "border-white/20"
                    )}>
                      {activeDatasets.includes(ds.id) && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Infrastructure */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <MapIcon className="w-3 h-3" />
                <span>OSM Infrastructure</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {infrastructure.map(item => (
                  <label 
                    key={item.id}
                    className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5 cursor-pointer hover:bg-white/10 transition-colors"
                  >
                    <input type="checkbox" className="w-3 h-3 accent-cyan-500" />
                    <span className="text-[10px] font-medium text-slate-300">{item.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {isOpen && (
        <div className="p-4 border-t border-white/10 bg-slate-950/40">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Active Filters</span>
            <span className="text-[10px] font-mono text-cyan-400">{activeDatasets.length} Layers</span>
          </div>
          <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-lg shadow-cyan-500/20">
            Apply Configuration
          </button>
        </div>
      )}
    </motion.aside>
  );
};
