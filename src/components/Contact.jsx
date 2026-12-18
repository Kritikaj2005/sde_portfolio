import React, { useState, useEffect } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  MessageSquare,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';

// Get a free access key for kriti202jain@gmail.com at https://web3forms.com
// and set VITE_WEB3FORMS_ACCESS_KEY in .env.
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

export default function Contact({ onNotify, isMessageOpen, onOpenMessage, onCloseMessage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!isMessageOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onCloseMessage?.();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMessageOpen, onCloseMessage]);

  const copyText = (text, label) => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(text);
    onNotify?.(`${label} copied to clipboard!`);
  };

  const openModal = () => {
    soundEngine.playClick();
    setStatus({ type: '', text: '' });
    onOpenMessage?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const mailtoUrl = `mailto:kriti202jain@gmail.com?subject=${encodeURIComponent(
        formData.subject + ' - From ' + formData.name
      )}&body=${encodeURIComponent(
        'From: ' + formData.name + ' (' + formData.email + ')\n\n' + formData.message
      )}`;
      window.open(mailtoUrl, '_blank');
      setStatus({
        type: 'error',
        text: 'Web3Forms key not configured yet — opened your email client as a fallback.',
      });
      onNotify?.('Add Web3Forms key in .env to send directly');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Portfolio Contact Form',
          name: formData.name,
          email: formData.email,
          replyto: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        soundEngine.playSuccess();
        setFormData({ name: '', email: '', subject: '', message: '' });
        setStatus({ type: 'success', text: 'Message sent successfully! Thanks for reaching out.' });
        onNotify?.('Message sent to Kritika!');
      } else {
        soundEngine.playAlert();
        setStatus({ type: 'error', text: result.message || 'Failed to send message. Please try again.' });
        onNotify?.('Failed to send message');
      }
    } catch {
      soundEngine.playAlert();
      setStatus({ type: 'error', text: 'Network error while sending. Please email kriti202jain@gmail.com directly.' });
      onNotify?.('Network error while sending');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-5">
        <div>
          <div className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 tracking-wider">05 // GET IN TOUCH</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">Contact</h2>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-mono font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.02] transition self-start sm:self-auto"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Send a Message</span>
        </button>
      </div>

      {/* Minimal Icon Row: Email, LinkedIn, GitHub */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2.5 hover:border-cyan-500/40 transition group">
          <button
            type="button"
            onClick={openModal}
            className="flex items-center gap-2 text-sm font-mono text-slate-700 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition"
            title="Send a message to kriti202jain@gmail.com"
          >
            <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Email</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <button
            type="button"
            onClick={() => copyText('kriti202jain@gmail.com', 'Email')}
            className="text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
            title="Copy kriti202jain@gmail.com"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>

        <a
          href="https://linkedin.com/in/kritika-jain"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm font-mono text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/40 transition"
          title="LinkedIn"
        >
          <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/Kritikaj2005"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm font-mono text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 transition"
          title="GitHub"
        >
          <Github className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>GitHub</span>
        </a>
      </div>

      {/* Message Modal Popup */}
      {isMessageOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 dark:bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMessage?.();
          }}
        >
          <div className="w-full max-w-lg glass-card rounded-2xl p-6 sm:p-7 border-cyan-500/30 shadow-2xl space-y-5 relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">Send a Message</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mt-1">
                  Messages go straight to kriti202jain@gmail.com.
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseMessage}
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                aria-label="Close message modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-700 dark:text-slate-300">YOUR NAME / ORG</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex / Acme Corp"
                    className="w-full bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-sans text-sm focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-700 dark:text-slate-300">REPLY EMAIL</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-sans text-sm focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-700 dark:text-slate-300">SUBJECT</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Engineering Role / Project Collaboration / Chat"
                  className="w-full bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-sans text-sm focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-700 dark:text-slate-300">MESSAGE BODY</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Kritika, I came across your portfolio and would love to discuss..."
                  className="w-full bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-sans text-sm focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:focus:ring-cyan-400 transition"
                />
              </div>

              {status.text && (
                <div
                  className={`p-3 rounded-xl border text-xs font-mono flex items-start gap-2 ${
                    status.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-500/40 text-red-700 dark:text-red-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-mono font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
