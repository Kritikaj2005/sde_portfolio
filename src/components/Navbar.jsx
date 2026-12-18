import React, { useState } from 'react';
import { Terminal, FileText, Menu, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function Navbar({ onOpenTerminal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#experience', num: '01' },
    { label: 'Projects', href: '#projects', num: '02' },
    { label: 'Skills', href: '#skills', num: '03' },
    { label: 'Education', href: '#leadership', num: '04' },
    { label: 'Contact', href: '#contact', num: '05' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#030712]/80 border-b border-white/[0.06] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <a 
            href="#hero" 
            className="flex items-center gap-3 group"
            onMouseEnter={() => soundEngine.playClick()}
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
              <div className="w-full h-full bg-[#070d1d] rounded-[10px] flex items-center justify-center">
                <span className="font-mono font-bold text-cyan-400 text-sm tracking-wider">KJ</span>
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-base text-white tracking-tight flex items-center gap-1.5">
                <span>Kritika Jain</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              </div>
              {/* <div className="text-[10px] font-mono text-slate-400 tracking-wider">IIT JODHPUR • EE</div> */}
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2 font-mono text-xs">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-white/[0.04] transition"
                onMouseEnter={() => soundEngine.playClick()}
              >
                <span className="text-cyan-500 font-bold mr-1">{item.num}.</span>
                {item.label}
              </a>
            ))}
          </div>

          {/* Action CTA buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => {
                soundEngine.playSuccess();
                onOpenTerminal();
              }}
              onMouseEnter={() => soundEngine.playClick()}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/70 text-slate-300 hover:border-purple-500/50 hover:text-purple-300 font-mono text-xs flex items-center gap-1.5 transition shadow-sm"
            >
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>CLI</span>
              <kbd className="text-[10px] bg-slate-800 px-1 py-0.5 rounded border border-slate-700 text-slate-400">~/</kbd>
            </button>

            <a
              href="/Kritika_Jain_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.playClick()}
              className="relative group overflow-hidden rounded-lg p-[1px] font-mono text-xs font-medium"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg group-hover:opacity-100 transition duration-300"></span>
              <span className="relative px-3.5 py-1.5 rounded-[7px] bg-[#070e1e] flex items-center gap-1.5 text-white transition group-hover:bg-transparent">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>Resume</span>
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setMobileOpen(!mobileOpen);
            }}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#070e1e]/95 backdrop-blur-2xl px-4 pt-3 pb-5 space-y-2 font-mono text-sm">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800/80 hover:text-cyan-400"
            >
              {item.num}. {item.label}
            </a>
          ))}
          <a
            href="/Kritika_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-cyan-400 hover:bg-slate-800/80"
          >
            <FileText className="w-4 h-4" />
            <span>Open Resume (PDF)</span>
          </a>
        </div>
      )}
    </nav>
  );
}
