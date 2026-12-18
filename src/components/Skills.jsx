import React from 'react';
import { Code2, Server, Layout, Database } from 'lucide-react';

export default function Skills() {
  const categories = [
    {
      title: 'Languages',
      subtitle: 'Core Programming',
      icon: Code2,
      iconStyle: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/20',
      tagStyle: 'bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-300',
      items: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'Backend & APIs',
      subtitle: 'Server & Auth',
      icon: Server,
      iconStyle: 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/20',
      tagStyle: 'bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-500/30 text-purple-700 dark:text-purple-300',
      items: ['Spring Boot', 'FastAPI', 'Django', 'Node.js', 'OAuth2 / JWT', 'WebSockets'],
    },
    {
      title: 'Frontend',
      subtitle: 'Web Interfaces',
      icon: Layout,
      iconStyle: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20',
      tagStyle: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
      items: ['React.js', 'Angular', 'Tailwind CSS', 'HTML5 & CSS3'],
    },
    {
      title: 'AI, Databases & DevOps',
      subtitle: 'Data, Search & Infra',
      icon: Database,
      iconStyle: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20',
      tagStyle: 'bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300',
      items: [
        'LangChain4j',
        'NumPy',
        'Signal Processing (ICA)',
        'Elasticsearch',
        'PostgreSQL',
        'Oracle DB',
        'Docker',
        'Git',
      ],
    },
  ];

  return (
    <section id="skills" className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">03 // TECHNICAL ARSENAL</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">Technical Skills</h2>
        </div>
        <p className="text-sm font-mono text-slate-600 dark:text-slate-400 max-w-md">
          Core languages, full-stack frameworks, databases, and ML/signal tools used in production.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg border ${cat.iconStyle}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">{cat.title}</h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{cat.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {cat.items.map((item) => (
                  <span key={item} className={`px-3 py-1.5 rounded-xl border font-mono text-xs ${cat.tagStyle}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
