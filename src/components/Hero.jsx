import React, { useState, useEffect } from 'react';
import { FolderGit2, Briefcase, Terminal, FileText, Github, Linkedin, Mail, Cpu, Sparkles, Layers } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function Hero({ onOpenTerminal, onOpenContact }) {
  const roles = [
  'scalable full-stack web apps.',
  'intelligent, AI-powered workflows.',
  'resilient backend architectures.',
  'secure auth and API platforms.'
];

  const [roleIdx, setRoleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState('stack');

  useEffect(() => {
    let timer;
    const current = roles[roleIdx];

    if (isDeleting) {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(current.substring(0, displayedText.length - 1));
        }, 30);
      } else {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }
    } else {
      if (displayedText.length < current.length) {
        timer = setTimeout(() => {
          setDisplayedText(current.substring(0, displayedText.length + 1));
        }, 65);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIdx]);

  const activeFile =
    activeTab === 'stack' ? 'stack.ts' : activeTab === 'focus' ? 'focus.json' : 'status.sh';

  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Hero Text & Bio */}
        <div className="lg:col-span-7 space-y-6">

          {/* Holographic Status Badge
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card border-cyan-500/30 text-xs font-mono text-cyan-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="tracking-wide">IIT JODHPUR &apos;27 • FULL-STACK &amp; AI</span>
          </div> */}

          {/* Headline */}
          <div className="space-y-3">
            <h2 className="text-sm sm:text-base font-mono font-medium text-slate-400">
              Hi, I&apos;m
            </h2>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-tight">
              Kritika <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">Jain</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-300 min-h-[40px]">
              <span>I build</span>
              <span className="text-cyan-400 border-r-2 border-cyan-400 pr-1 animate-pulse">
                {displayedText}

              </span>
            </div>
          </div>

          {/* Intro Paragraph */}
          <p className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-sans">
            Early-career full-stack and AI developer from{' '}
            <span className="text-slate-200 font-semibold">IIT Jodhpur</span> building clean,
            scalable web apps and intelligent systems. Fresh into the industry with hands-on
            internship experience, a bias for ownership, and a habit of turning tricky problems
            into reliable products.
          </p>

          {/* Tech Tag Cloud */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> Java 21 &amp; Spring Boot
            </span>
            <span className="px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-500/30 text-purple-300 font-mono text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> LangChain4j &amp; ML
            </span>
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-500/30 text-blue-300 font-mono text-xs flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> React • TypeScript • FastAPI
            </span>
          </div>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              onClick={() => soundEngine.playSuccess()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>Explore Projects</span>
            </a>

            <a
              href="#experience"
              onClick={() => soundEngine.playClick()}
              className="px-6 py-3 rounded-xl glass-card text-slate-200 hover:text-cyan-400 font-mono font-medium text-xs sm:text-sm flex items-center gap-2 border border-slate-700/80 hover:border-cyan-500/50 hover:bg-slate-800/60 transition"
            >
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span>View Experience</span>
            </a>

            <a
              href="/Kritika_Jain_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playClick()}
              className="px-5 py-3 rounded-xl glass-card text-slate-200 hover:text-emerald-400 font-mono font-medium text-xs sm:text-sm flex items-center gap-2 border border-slate-700/80 hover:border-emerald-500/50 hover:bg-slate-800/60 transition"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Resume</span>
            </a>

            <button
              onClick={() => {
                soundEngine.playSuccess();
                onOpenTerminal();
              }}
              className="px-4 py-3 rounded-xl glass-card text-purple-300 hover:text-purple-200 font-mono text-xs sm:text-sm flex items-center gap-2 border border-purple-500/30 hover:border-purple-400 transition"
            >
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="hidden sm:inline">Launch CLI</span>
            </button>
          </div>

          {/* Social Quick Links */}
          <div className="flex items-center gap-5 pt-4 text-slate-400">
            <span className="text-xs font-mono text-slate-500">CONNECT:</span>
            <a
              href="https://github.com/Kritikaj2005"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-110 transition"
              onMouseEnter={() => soundEngine.playClick()}
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/kritika-jain"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 hover:scale-110 transition"
              onMouseEnter={() => soundEngine.playClick()}
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenContact?.();
              }}
              onMouseEnter={() => soundEngine.playClick()}
              className="hover:text-cyan-400 hover:scale-110 transition"
              title="Send a Message"
            >
              <Mail className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Right Hero Interactive Code Card */}
        <div className="lg:col-span-5">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 opacity-30 group-hover:opacity-60 blur-xl transition duration-700" />

            <div className="relative glass-card rounded-2xl p-5 sm:p-6 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2">
                    kritika.jain // {activeFile}
                  </span>
                </div>
                {/* <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                  ● OPEN TO ROLES
                </span> */}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                {[
                  { id: 'stack', label: 'stack.ts' },
                  { id: 'focus', label: 'focus.json' },
                  { id: 'status', label: 'status.sh' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTab(tab.id);
                    }}
                    className={`px-2.5 py-1 rounded-md border transition ${
                      activeTab === tab.id
                        ? 'bg-cyan-950/70 text-cyan-300 border-cyan-500/40'
                        : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#020617] border border-slate-800/90 min-h-[168px] flex items-center">
                {activeTab === 'stack' && (
                  <pre className="text-xs sm:text-[13px] font-mono leading-relaxed text-slate-300 overflow-x-auto">
                    <code>
                      <span className="text-purple-400">export const</span>{' '}
                      <span className="text-cyan-300">coreStack</span> = {'{\n'}
                      {'  '}
                      <span className="text-emerald-400">frontend</span>:{' '}
                      <span className="text-amber-300">
                        [&quot;React&quot;, &quot;TypeScript&quot;, &quot;Angular&quot;, &quot;Tailwind&quot;]
                      </span>
                      ,{'\n'}
                      {'  '}
                      <span className="text-emerald-400">backend</span>:{' '}
                      <span className="text-amber-300">
                        [&quot;Java 21&quot;, &quot;Spring Boot&quot;, &quot;FastAPI&quot;, &quot;Django&quot;]
                      </span>
                      ,{'\n'}
                      {'  '}
                      <span className="text-emerald-400">aiAndData</span>:{' '}
                      <span className="text-amber-300">
                        [&quot;LangChain4j&quot;, &quot;Python ML&quot;, &quot;SQL&quot;, &quot;Elasticsearch&quot;]
                      </span>
                      ,{'\n'}
                      {'  '}
                      <span className="text-emerald-400">infra</span>:{' '}
                      <span className="text-amber-300">
                        [&quot;Docker&quot;, &quot;OAuth2 / JWT&quot;, &quot;Git&quot;]
                      </span>
                      {'\n'}
                      {'};'}
                    </code>
                  </pre>
                )}

                {activeTab === 'focus' && (
                  <pre className="text-xs sm:text-[13px] font-mono leading-relaxed text-slate-300 overflow-x-auto">
                    <code>
                      {'{\n'}
                      {'  '}
                      <span className="text-cyan-300">&quot;role&quot;</span>:{' '}
                      <span className="text-amber-300">&quot;Full-Stack &amp; AI Developer&quot;</span>,{'\n'}
                      {'  '}
                      <span className="text-cyan-300">&quot;mindset&quot;</span>:{' '}
                      <span className="text-amber-300">
                        &quot;clean APIs, crisp UIs, real reliability&quot;
                      </span>
                      ,{'\n'}
                      {'  '}
                      <span className="text-cyan-300">&quot;strengths&quot;</span>: [
                      <span className="text-amber-300">&quot;fast ramp-up&quot;</span>,{' '}
                      <span className="text-amber-300">&quot;end-to-end ownership&quot;</span>,{' '}
                      <span className="text-amber-300">&quot;practical problem solving&quot;</span>]
                      {'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}

                {activeTab === 'status' && (
                  <pre className="text-xs sm:text-[13px] font-mono leading-relaxed text-slate-300 overflow-x-auto">
                    <code>
                      <div className="-mt-0.5">
                     <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 inline-block">
                  ● OPEN TO WORK

                </span>
                </div>
                      {'\n'}
                      <span className="text-cyan-300">GRAD BATCH</span>=
                      <span className="text-amber-300">&quot;2027&quot;</span>
                      {'\n'}
                      <span className="text-cyan-300">OPEN_TO</span>=
                      <span className="text-amber-300">&quot;full-time/part-time/intern &amp; full-stack/SDE roles&quot;</span>
                      {'\n'}
                      <span className="text-cyan-300">VIBE</span>=
                      <span className="text-amber-300">&quot;curious, dedicated, ship-ready&quot;</span>
                    </code>
                  </pre>
                )}
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-1">
                <span>click tabs to inspect</span>
                <a href="#projects" className="text-cyan-400 hover:underline">
                  View projects &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
