import React from 'react';
import { Bot, GitMerge, ShieldCheck, RefreshCw, Search, Boxes } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 tracking-wider">01 // INDUSTRIAL EXPERIENCE</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">Engineering Impact</h2>
        </div>
        <p className="text-sm font-mono text-slate-600 dark:text-slate-400 max-w-md">
          Designing production-scale distributed platforms, AI self-healing workflows, and full-stack enterprise integrations.
        </p>
      </div>

      <div className="space-y-8">
        {/* CARD 1: BNY */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 glass-card-hover transition-all duration-300">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Software Development Engineer Intern</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/40 text-xs font-mono font-medium">
                  SUMMER 2026
                </span>
              </div>
              <div className="text-lg font-display font-semibold text-cyan-600 dark:text-cyan-400 mt-1 flex items-center gap-2">
                <span>BNY (Bank of New York)</span>
              </div>
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 self-start">
              MAY 2026 – JULY 2026
            </div>
          </div>

          <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20 shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">AI-Powered Autonomous Self-Healing Platform:</strong> Developed an end-to-end intelligent recovery architecture capable of real-time error detection, automated root-cause analysis (RCA), and self-healing across distributed production microservices.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 shrink-0">
                <GitMerge className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">Multi-Stage ML Pipeline Inference:</strong> Engineered semantic log analysis with failure correlation, automated fix execution, and cascading fault isolation algorithms to accelerate incident diagnosis and mean time to resolution (MTTR).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">Automated Remediation & Governance:</strong> Built OAuth2 secured workflows with a Maker-Checker approval model and interactive ops dashboard for incident monitoring, enforcing a strict 95% confidence threshold prior to production execution.
              </span>
            </li>
          </ul>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-2">TECH STACK:</span>
            {['Java 21', 'Spring Boot', 'LangChain4j', 'Elasticsearch', 'Oracle DB', 'Angular', 'OAuth2'].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-cyan-700 dark:text-cyan-300 text-xs font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* CARD 2: DIGITAL ALPHA PLATFORMS */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 glass-card-hover transition-all duration-300">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Full Stack Engineer Intern</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/40 text-xs font-mono font-medium">
                  REMOTE
                </span>
              </div>
              <div className="text-lg font-display font-semibold text-cyan-600 dark:text-cyan-400 mt-1 flex items-center gap-2">
                <span>Digital Alpha Platforms</span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">• Complisun Core Platform</span>
              </div>
            </div>
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 self-start">
              AUGUST 2025 – DECEMBER 2025
            </div>
          </div>

          <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 shrink-0">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">Scalable Backend Data Sync Integrations:</strong> Engineered robust data sync pipelines using Nango for HubSpot Contacts, Companies, and Deals, supported by Zod validation, modular mappers, and Node.js ESM fixes for end-to-end type-safe synchronization.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20 shrink-0">
                <Search className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">Enterprise Search & Class-Based Django REST API:</strong> Built full-stack features for Complisun, including real-time search capabilities for compliance Policies, Procedures, and Agreements, alongside class-based REST APIs with full CRUD workflows.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1.5 p-1 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shrink-0">
                <Boxes className="w-3.5 h-3.5" />
              </div>
              <span>
                <strong className="text-slate-900 dark:text-white">Dev/Prod Architecture & Frontend Modularization:</strong> Architected structured dev/prod environments with Docker and initiated frontend component integration across Complisun modules, improving usability, load performance, and code maintainability.
              </span>
            </li>
          </ul>

          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-2">TECH STACK:</span>
            {['Django REST', 'React.js', 'TypeScript', 'Node.js', 'Docker', 'Nango & Zod', 'Python'].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-cyan-700 dark:text-cyan-300 text-xs font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
