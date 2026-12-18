import React from 'react';
import { Award, GraduationCap } from 'lucide-react';

export default function Leadership() {
  const roles = [
    {
      role: 'Core Member',
      org: 'DevlUp Labs',
      detail: 'Open-source community at IIT Jodhpur',
      accent: 'text-cyan-600 dark:text-cyan-400',
    },
    {
      role: 'Assistant Head, Web Development',
      org: 'Prometeo',
      detail: 'Technical & entrepreneurial fest, IIT Jodhpur',
      accent: 'text-purple-600 dark:text-purple-400',
    },
    {
      role: 'Student Representative (UG 1st Year)',
      org: 'BAI',
      detail: 'Board of Academic Interaction, IIT Jodhpur',
      accent: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      role: 'Student Guide (UG 2nd Year)',
      org: 'SWC',
      detail: 'Student Wellbeing Committee, IIT Jodhpur',
      accent: 'text-blue-600 dark:text-blue-400',
    },
  ];

  const coursework = [
    'Data Structures & Algorithms',
    'Pattern Recognition & ML',
    'Signals & Systems',
    'Computer Org & Architecture',
    'Digital Design',
    'Embedded Systems',
    'Communication Systems',
    'Intro to Computer Science',
  ];

  return (
    <section id="leadership" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-5">
        <div>
          <div className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 tracking-wider">04 // BACKGROUND</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">Education & Leadership</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compact Education Card */}
        <div className="glass-card rounded-2xl p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-purple-600 dark:text-purple-400 font-mono text-xs font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>EDUCATION</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/70 px-2.5 py-0.5 rounded-md border border-cyan-200 dark:border-cyan-500/30">
                2023 – PRESENT
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-xl">Indian Institute of Technology, Jodhpur</h3>
              <p className="text-sm font-mono text-cyan-600 dark:text-cyan-400 mt-0.5">B.Tech in Electrical Engineering</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tracking-wider">RELEVANT COURSEWORK</div>
            <div className="flex flex-wrap gap-1.5">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Leadership / POR Card */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-semibold">
            <Award className="w-4 h-4" />
            <span>POSITIONS OF RESPONSIBILITY</span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
            {roles.map((item) => (
              <div key={item.role} className="py-3 first:pt-1 last:pb-0 flex items-start justify-between gap-4">
                <div>
                  <div className="font-display font-semibold text-slate-900 dark:text-white text-sm sm:text-base">{item.role}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{item.detail}</div>
                </div>
                <span className={`text-xs font-mono shrink-0 ${item.accent}`}>{item.org}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
