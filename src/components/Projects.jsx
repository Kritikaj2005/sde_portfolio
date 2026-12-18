import React, { useState } from 'react';
import { Waves, ShieldCheck, Mic, Cpu, Layers, Globe, Github } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'bss',
      category: 'ml',
      title: 'Blind Source Separation (ICA)',
      tagline: 'SIGNAL PROCESSING & ML',
      icon: Waves,
      iconColor: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/20',
      description: 'Interactive web application for uploading mixed multi-speaker audio signals with real-time waveform visualization. Implemented FastICA in FastAPI using NumPy and Soundfile to extract and isolate original voice and background sources.',
      tech: ['React', 'Python', 'Tailwind CSS', 'FastAPI', 'NumPy', 'Soundfile', 'Matplotlib'],
      github: 'https://github.com/Kritikaj2005',
    },
    {
      id: 'sso',
      category: 'systems',
      title: 'SSO IITJ: SDK & JWT Auth',
      tagline: 'DISTRIBUTED AUTH & SECURITY',
      icon: ShieldCheck,
      iconColor: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20',
      description: 'Robust centralized single sign-on authentication platform using OAuth2 and OpenID Connect for IIT Jodhpur apps. Integrates JWT stateless authentication with Role-Based Access Control (RBAC) for fault-tolerant session handling.',
      tech: ['Python', 'FastAPI', 'JWT', 'OAuth2', 'PostgreSQL', 'RBAC'],
      github: 'https://github.com/Kritikaj2005',
    },
    {
      id: 'speaker',
      category: 'ml',
      title: 'Speaker Recognition Engine',
      tagline: 'DEEP LEARNING & AUDIO STREAMING',
      icon: Mic,
      iconColor: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
      description: 'Full-stack real-time speaker identification system utilizing a CNN embedding model and cosine similarity for high-accuracy audio classification. Features React/TypeScript frontend with FastAPI and WebSockets for live streaming.',
      tech: ['Python', 'FastAPI', 'React.js', 'TypeScript', 'WebSockets', 'Docker', 'GitHub Actions'],
      github: 'https://github.com/Kritikaj2005',
    },
    {
      id: 'bny-case',
      category: 'systems',
      title: 'Autonomous Self-Healing System',
      tagline: 'ENTERPRISE RESILIENCE ARCHITECTURE',
      icon: Cpu,
      iconColor: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20',
      description: 'Multi-stage ML inference pipeline with LangChain4j and Elasticsearch for automated failure correlation, cascading fault isolation, and Maker-Checker incident dashboard with 95% confidence threshold auto-fix triggers.',
      tech: ['Java 21', 'Spring Boot', 'LangChain4j', 'Elasticsearch', 'OAuth2'],
      badge: 'BNY CORE',
    },
    {
      id: 'complisun',
      category: 'fullstack',
      title: 'Complisun Regulatory Platform',
      tagline: 'ENTERPRISE FULL-STACK & SYNC',
      icon: Layers,
      iconColor: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 border-cyan-200 dark:border-cyan-500/20',
      description: 'Real-time search engine for Policies and Agreements, class-based Django REST APIs, and automated Nango HubSpot synchronization pipelines with type-safe Zod validation.',
      tech: ['Django REST', 'React.js', 'TypeScript', 'Docker', 'Nango'],
      badge: 'DIGITAL ALPHA',
    },
    {
      id: 'prometeo-web',
      category: 'fullstack',
      title: 'Prometeo Web Experience',
      tagline: 'HIGH-CONCURRENCY EVENT PORTAL',
      icon: Globe,
      iconColor: 'text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-500/10 border-pink-200 dark:border-pink-500/20',
      description: "Official web platform for IIT Jodhpur's National Technical and Entrepreneurial Fest. Managed registrations, dynamic event scheduling, team collaboration, and responsive animations for thousands of attendees.",
      tech: ['React', 'Tailwind CSS', 'REST API', 'Git'],
      badge: 'IIT JODHPUR',
    },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 tracking-wider">02 // FEATURED CODEBASE</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">Highlighted Projects</h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs">
          {[
            { id: 'all', label: 'All' },
            { id: 'ml', label: 'AI / Signal' },
            { id: 'fullstack', label: 'Full-Stack' },
            { id: 'systems', label: 'Systems' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                soundEngine.playClick();
                setFilter(btn.id);
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                filter === btn.id
                  ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-sm dark:shadow-none'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((proj) => {
          const Icon = proj.icon;
          return (
            <div
              key={proj.id}
              className="glass-card rounded-2xl p-6 glass-card-hover flex flex-col justify-between transition-all duration-300 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl border ${proj.iconColor} group-hover:scale-110 transition`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cyan-600 dark:hover:text-cyan-400 transition"
                        title="View Source on GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {proj.badge && (
                      <span className="text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                        {proj.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-semibold">{proj.tagline}</div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition">
                    {proj.title}
                  </h3>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
