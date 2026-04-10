@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-slate-950: #020617;
  --color-slate-900: #0f172a;
  --color-cyan-400: #22d3ee;
  --color-cyan-500: #06b6d4;
  --color-amber-500: #f59e0b;
  --color-red-500: #ef4444;
}

@layer base {
  body {
    @apply bg-slate-950 text-slate-50 antialiased overflow-hidden;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }
}

@layer components {
  .glass-panel {
    @apply backdrop-blur-xl bg-slate-900/60 border border-white/10 shadow-2xl;
  }
  
  .glass-card {
    @apply backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300;
  }

  .neon-glow-cyan {
    box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
  }

  .neon-glow-red {
    box-shadow: 0 0 15px rgba(239, 68, 68, 0.3);
  }

  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    @apply bg-transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    @apply bg-white/10 rounded-full hover:bg-white/20 transition-colors;
  }
}

/* Leaflet dark mode overrides */
body .leaflet-container {
  background: #020617;
}

body .leaflet-tile {
  filter: brightness(0.6) invert(1) contrast(3) hue-rotate(200deg) saturate(0.3) brightness(0.7);
}

body .leaflet-control-zoom {
  border: none;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
}

body .leaflet-control-zoom-in, body .leaflet-control-zoom-out {
  @apply bg-transparent text-white border-white/10;
}
