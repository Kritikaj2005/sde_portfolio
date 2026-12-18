import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import TerminalModal from './components/TerminalModal';
import ParticleCanvas from './components/ParticleCanvas';
import { Volume2, VolumeX, Terminal as TerminalIcon, ArrowUp, CheckCircle } from 'lucide-react';
import { soundEngine } from './utils/sound';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '' });
  const [liveTime, setLiveTime] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const isDark = theme === 'dark';

  const triggerToast = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3500);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted modes
    }
  }, [theme, isDark]);

  const toggleTheme = () => {
    soundEngine.playClick();
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    triggerToast(next === 'light' ? 'Clean Paper (Light) theme' : 'Dark Cyber theme');
  };

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLiveTime(now.toTimeString().split(' ')[0] + ' IST');
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Top scroll progress bar + active section tracking
  useEffect(() => {
    const sectionIds = ['hero', 'experience', 'projects', 'skills', 'leadership', 'contact'];

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      setScrollProgress(progress);

      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const triggerY = window.scrollY + 180;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cursor-following spotlight coordinates for .glass-card elements
  useEffect(() => {
    const handleMouseMove = (e) => {
      const card = e.target?.closest?.('.glass-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === '`' || e.key === '~') && !terminalOpen) {
        e.preventDefault();
        soundEngine.playSuccess();
        setTerminalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [terminalOpen]);

  const toggleSound = () => {
    const next = !soundEnabled;
    soundEngine.enabled = next;
    setSoundEnabled(next);
    if (next) {
      soundEngine.playSuccess();
      triggerToast('Audio Sound Effects: Enabled');
    } else {
      triggerToast('Audio Sound Effects: Muted');
    }
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 dark:bg-[#030712] dark:text-slate-200 font-sans antialiased min-h-screen relative overflow-x-hidden transition-colors duration-300">
      {/* Top Scroll Progress Line */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] pointer-events-none bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400 transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Background Interactive Particle Mesh */}
      <ParticleCanvas isDark={isDark} />

      {/* Grid Pattern and Subtle Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-70 dark:opacity-80"
        style={{
          backgroundSize: '40px 40px',
          backgroundImage: isDark
            ? `
              linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)
            `,
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 30%, rgba(6, 182, 212, 0.15) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 70%)'
            : 'radial-gradient(circle at 50% 20%, rgba(6, 182, 212, 0.09) 0%, rgba(99, 102, 241, 0.05) 45%, transparent 70%)',
        }}
      />

      {/* Navigation */}
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 sm:space-y-36 pt-8 pb-24">
        <Hero onOpenTerminal={() => setTerminalOpen(true)} onOpenContact={() => setContactOpen(true)} />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
        <Contact
          onNotify={triggerToast}
          isMessageOpen={contactOpen}
          onOpenMessage={() => setContactOpen(true)}
          onCloseMessage={() => setContactOpen(false)}
        />

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800/80 pt-10 pb-6 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Designed & Engineered by <strong className="text-slate-900 dark:text-white">Kritika Jain</strong> • IIT Jodhpur
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-slate-500">
                TIME: <span className="text-cyan-600 dark:text-cyan-400">{liveTime}</span>
              </span>
              <span className="text-slate-500">
                MODE: <span className="text-emerald-600 dark:text-emerald-400">{isDark ? 'DARK CYBER' : 'CLEAN PAPER'}</span>
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating HUD Controls */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={toggleSound}
          className="glass-card px-3.5 py-2.5 rounded-full flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 shadow-lg transition-all duration-300"
          title="Toggle UI Sound FX"
        >
          <span className="relative flex h-2 w-2">
            {soundEnabled && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${soundEnabled ? 'bg-cyan-500' : 'bg-slate-400 dark:bg-slate-600'}`} />
          </span>
          {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-400 dark:text-slate-500" />}
          <span className="hidden sm:inline">SFX: {soundEnabled ? 'ON' : 'OFF'}</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playSuccess();
            setTerminalOpen(true);
          }}
          className="glass-card p-3 rounded-full text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 shadow-lg transition-all duration-300"
          title="Open Interactive CLI Terminal (~)"
        >
          <TerminalIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        </button>

        <a
          href="#hero"
          onClick={() => soundEngine.playClick()}
          className="glass-card p-3 rounded-full text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 shadow-lg transition-all duration-300"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </a>
      </div>

      {/* Interactive CLI Terminal Drawer */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigate={(target) => {
          const el = document.querySelector(target);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-20 right-6 z-50 glass-card px-4 py-3 rounded-xl border-cyan-500/40 text-cyan-700 dark:text-cyan-300 font-mono text-xs shadow-xl flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
