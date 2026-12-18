import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function TerminalModal({ isOpen, onClose, onNavigate }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'banner', text: '==============================================================\n ★ KRITIKA JAIN // INTERACTIVE CLI\n ★ IIT Jodhpur EE | SDE Intern @ BNY (Summer 2026)\n==============================================================' },
    { type: 'info', text: "Type 'help' for a list of available commands." }
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim();
      if (!cmd) return;
      soundEngine.playClick();
      const lower = cmd.toLowerCase();

      const newHistory = [...history, { type: 'cmd', text: `> ${cmd}` }];

      switch (lower) {
        case 'help':
          newHistory.push({
            type: 'output',
            text: `Available Commands:
  whoami       - Display identity & overview
  skills       - List technical skill matrix
  exp          - List industrial internships 
  projects     - List key ML, Audio & Distributed projects
  education    - IIT Jodhpur academic focus & coursework
  por          - Leadership roles
  resume       - Open Resume PDF
  contact      - Show direct contact channels & email
  clear        - Clear terminal history
  exit         - Close terminal window`
          });
          break;
        case 'whoami':
          newHistory.push({ type: 'output', text: 'Kritika Jain | B.Tech EE @ IIT Jodhpur | SDE Intern @ BNY (Summer 2026).' });
          break;
        case 'skills':
          newHistory.push({ type: 'output', text: 'Languages: C++, Java, Python, JavaScript, TypeScript, SQL\nBackend: Spring Boot, FastAPI, Django, Node.js, OAuth2/JWT\nFrontend: React.js, Angular, Tailwind CSS\nAI & Data: LangChain4j, NumPy, Signal Processing (ICA), Elasticsearch, PostgreSQL, Oracle DB, Docker, Git' });
          break;
        case 'exp':
          newHistory.push({ type: 'output', text: '1. BNY (Summer 2026): SDE Intern (Java 21, Spring Boot, LangChain4j)\n2. Digital Alpha Platforms (Aug-Dec 2025): Full Stack Intern (Django, React, Nango, Zod)' });
          break;
        case 'projects':
          newHistory.push({ type: 'output', text: '• Blind Source Separation (FastICA Audio Decomposer)\n• SSO IITJ: SDK & JWT RBAC Platform\n• Speaker Recognition Engine (CNN Embeddings & WebSockets)' });
          break;
        case 'education':
          newHistory.push({ type: 'output', text: 'IIT Jodhpur (2023-Present): B.Tech in Electrical Engineering\nFocus Areas: Digital Systems, Statistical Signal Processing, Distributed Architectures & ML.' });
          break;
        case 'por':
          newHistory.push({ type: 'output', text: '• Core Member @ DevlUp Labs (IIT Jodhpur Open Source)\n• Assistant Head in Web Dev @ Prometeo\n• Student Representative @ BAI IITJ\n• Student Guide @ SWC IITJ' });
          break;
        case 'resume':
          window.open('/Kritika_Jain_Resume.pdf', '_blank', 'noopener,noreferrer');
          newHistory.push({ type: 'output', text: 'Opening /Kritika_Jain_Resume.pdf in a new tab...' });
          break;
        case 'contact':
          newHistory.push({ type: 'output', text: 'Email: kriti202jain@gmail.com\nLinkedIn: linkedin.com/in/kritika-jain\nGitHub: github.com/Kritikaj2005' });
          break;
        case 'clear':
          setHistory([]);
          setInput('');
          return;
        case 'exit':
          onClose();
          return;
        default:
          newHistory.push({ type: 'error', text: `Command not recognized: '${cmd}'. Type 'help' for available commands.` });
          break;
      }

      setHistory(newHistory);
      setInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl glass-card rounded-2xl border border-purple-500/40 shadow-2xl shadow-purple-500/20 overflow-hidden font-mono text-xs flex flex-col h-[520px]">
        
        {/* Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0a0f1d] border-b border-slate-800">
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80 transition"></button>
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-yellow-500 hover:opacity-80 transition"></button>
            <button className="w-3 h-3 rounded-full bg-green-500 hover:opacity-80 transition"></button>
            <span className="text-slate-400 text-xs ml-3 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              kritika@iitj-kernel-v2: ~/portfolio (zsh)
            </span>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2 bg-[#030712]/95 text-slate-300 select-text leading-relaxed">
          {history.map((item, idx) => (
            <div 
              key={idx} 
              className={`whitespace-pre-wrap ${
                item.type === 'banner' ? 'text-cyan-400 font-bold' :
                item.type === 'cmd' ? 'text-cyan-300 font-bold' :
                item.type === 'error' ? 'text-red-400' :
                item.type === 'info' ? 'text-yellow-300' : 'text-slate-300'
              }`}
            >
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#0a0f1d] border-t border-slate-800">
          <span className="text-cyan-400 font-bold">kritika@iitj:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="flex-1 bg-transparent text-white outline-none border-none font-mono text-xs focus:ring-0 placeholder-slate-600"
            placeholder="Type a command (e.g. help, skills, exp, projects, clear)..."
            autoComplete="off"
            spellCheck="false"
          />
        </div>

      </div>
    </div>
  );
}
