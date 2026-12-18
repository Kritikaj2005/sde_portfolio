import React, { useState, useEffect, useRef } from 'react';
import { Waves, Activity, Mic, Key, Play, Pause, AlertTriangle, Sparkles, Terminal, Radio, UserX, Code } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function LiveTechLab({ onNotify }) {
  const [activeTab, setActiveTab] = useState('bss');

  // BSS States
  const [bssRunning, setBssRunning] = useState(true);
  const mixedRef = useRef(null);
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);

  // BNY States
  const [bnyLogs, setBnyLogs] = useState([
    { type: 'info', text: '[2026-05-12 14:02:10.104] [INFO] [ElasticsearchAgent] Ingesting telemetry from 48 distributed microservice nodes...' },
    { type: 'status', text: '[2026-05-12 14:02:12.441] [STATUS] All services nominal. Health index: 99.98%. Zero cascading locks detected.' },
    { type: 'ai', text: '[2026-05-12 14:02:15.918] [AI-WATCHDOG] Ready for anomaly triage. Click "Inject Fault" to simulate live failure.' }
  ]);
  const [bnyStages, setBnyStages] = useState({
    s1: { title: 'Elasticsearch Log Monitor', active: false, alert: false },
    s2: { title: 'LangChain4j Root-Cause Engine', active: false, alert: false },
    s3: { title: 'Confidence Validation', active: false, alert: false },
    s4: { title: 'Automated Remediation', active: false, alert: false },
  });

  // Speaker States
  const speakerCanvasRef = useRef(null);
  const [speakerScore, setSpeakerScore] = useState('97.2%');
  const [speakerVerdict, setSpeakerVerdict] = useState('✓ VERIFIED: KRITIKA JAIN');
  const [speakerMetric, setSpeakerMetric] = useState('0.9842');
  const [speakerVerified, setSpeakerVerified] = useState(true);

  // SSO States
  const [selectedRole, setSelectedRole] = useState('admin');
  const roleProfiles = {
    admin: {
      sub: "kritika.jain@iitj.ac.in",
      name: "Kritika Jain",
      institute: "Indian Institute of Technology, Jodhpur",
      roles: ["CORE_DEVELOPER", "DEVLUP_LEAD", "SYSTEM_ADMIN"],
      permissions: ["iitj:portal:read", "iitj:apps:write", "iitj:oauth:manage"],
      exp: 1790000000
    },
    student_rep: {
      sub: "kritika.jain@iitj.ac.in",
      name: "Kritika Jain",
      institute: "Indian Institute of Technology, Jodhpur",
      roles: ["STUDENT_REP_BAI", "STUDENT_GUIDE_SWC"],
      permissions: ["iitj:bai:review", "iitj:academic:feedback", "iitj:portal:read"],
      exp: 1790000000
    },
    student: {
      sub: "kritika.jain@iitj.ac.in",
      name: "Kritika Jain",
      institute: "Indian Institute of Technology, Jodhpur",
      roles: ["UG_STUDENT_EE"],
      permissions: ["iitj:courses:view", "iitj:grades:read", "iitj:portal:read"],
      exp: 1790000000
    }
  };

  // BSS Waveform Rendering
  useEffect(() => {
    let animId;
    let phase = 0;

    const render = () => {
      const m = mixedRef.current;
      const s1 = s1Ref.current;
      const s2 = s2Ref.current;
      if (m && s1 && s2) {
        [m, s1, s2].forEach(c => {
          if (c.width !== c.clientWidth) {
            c.width = c.clientWidth;
            c.height = c.clientHeight;
          }
        });

        const w = m.width;
        const h = m.height;
        const mCtx = m.getContext('2d');
        const s1Ctx = s1.getContext('2d');
        const s2Ctx = s2.getContext('2d');

        // Draw Mixed
        mCtx.clearRect(0, 0, w, h);
        mCtx.beginPath();
        mCtx.strokeStyle = '#f87171';
        mCtx.lineWidth = 2;
        for (let x = 0; x < w; x++) {
          const t = (x / w) * 10 + phase;
          const y = (h / 2) + Math.sin(t * 1.5) * 18 + Math.cos(t * 4.2) * 12 + (Math.random() - 0.5) * 4;
          if (x === 0) mCtx.moveTo(x, y);
          else mCtx.lineTo(x, y);
        }
        mCtx.stroke();

        // Draw S1
        s1Ctx.clearRect(0, 0, w, h);
        s1Ctx.beginPath();
        s1Ctx.strokeStyle = '#22d3ee';
        s1Ctx.lineWidth = 2;
        for (let x = 0; x < w; x++) {
          const t = (x / w) * 10 + phase;
          const y = (h / 2) + Math.sin(t * 1.5) * 22;
          if (x === 0) s1Ctx.moveTo(x, y);
          else s1Ctx.lineTo(x, y);
        }
        s1Ctx.stroke();

        // Draw S2
        s2Ctx.clearRect(0, 0, w, h);
        s2Ctx.beginPath();
        s2Ctx.strokeStyle = '#c084fc';
        s2Ctx.lineWidth = 2;
        for (let x = 0; x < w; x++) {
          const t = (x / w) * 10 + phase;
          const y = (h / 2) + Math.cos(t * 4.2) * 16;
          if (x === 0) s2Ctx.moveTo(x, y);
          else s2Ctx.lineTo(x, y);
        }
        s2Ctx.stroke();
      }

      if (bssRunning) {
        phase += 0.05;
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [bssRunning]);

  // Speaker Waveform Rendering
  useEffect(() => {
    let animId;
    let phase = 0;

    const render = () => {
      const c = speakerCanvasRef.current;
      if (c) {
        if (c.width !== c.clientWidth) {
          c.width = c.clientWidth;
          c.height = c.clientHeight;
        }
        const ctx = c.getContext('2d');
        const w = c.width;
        const h = c.height;

        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;

        for (let x = 0; x < w; x++) {
          const t = (x / w) * 14 + phase;
          const y = (h / 2) + Math.sin(t * 2) * (h / 3) * Math.sin(t * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      phase += 0.08;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleInjectFault = () => {
    soundEngine.playAlert();
    const time = new Date().toISOString().substring(11, 23);
    setBnyLogs(prev => [
      ...prev,
      { type: 'alert', text: `[${time}] [ALERT: DEADLOCK] Microservice Pod 'trade-settlement-node-7' unresponsive. Cascading queue latency > 820ms!` },
      { type: 'warn', text: `[${time}] [ES-INGEST] Semantic clustering: 142 error traces match pattern 'OracleDB connection pool exhausted'.` },
      { type: 'ai', text: `[${time}] [LANGCHAIN4J] Synthesizing remediation plan: Isolate node, scale connection pool to 256, execute warm restart.` }
    ]);
    setBnyStages({
      s1: { title: 'ANOMALY DETECTED (503)', active: true, alert: true },
      s2: { title: 'INFERRING RCA...', active: true, alert: false },
      s3: { title: 'Confidence Validation', active: false, alert: false },
      s4: { title: 'Automated Remediation', active: false, alert: false },
    });
    onNotify?.('Incident Injected! Click "Auto-Heal System" to trigger autonomous recovery.');
  };

  const handleAutoHeal = () => {
    soundEngine.playSuccess();
    const time = new Date().toISOString().substring(11, 23);
    setBnyLogs(prev => [
      ...prev,
      { type: 'ai', text: `[${time}] [MAKER-CHECKER] Confidence score: 98.7% (>95% threshold). Automated approval granted.` },
      { type: 'status', text: `[${time}] [AUTONOMOUS-FIX] Patch applied: DB pool resized -> Pod restarted cleanly -> Latency: 14ms.` },
      { type: 'status', text: `[${time}] [STATUS: RECOVERED] System fully operational. Zero downtime.` }
    ]);
    setBnyStages({
      s1: { title: 'Elasticsearch Monitor (Healthy)', active: false, alert: false },
      s2: { title: 'RCA Model: Validated', active: false, alert: false },
      s3: { title: 'Confidence: 98.7% ✓', active: true, alert: false },
      s4: { title: 'Automated Patch Deployed ✓', active: true, alert: false },
    });
    onNotify?.('BNY Auto-Fix Pipeline executed with 98.7% confidence!');
  };

  const handleSpeakerTest = (type) => {
    if (type === 'kritika') {
      soundEngine.playSuccess();
      setSpeakerScore('97.2%');
      setSpeakerVerdict('✓ VERIFIED: KRITIKA JAIN');
      setSpeakerMetric('0.9842');
      setSpeakerVerified(true);
      onNotify?.('Speaker Verified: Kritika Jain (Cosine Match: 0.9842)');
    } else {
      soundEngine.playAlert();
      setSpeakerScore('42.1%');
      setSpeakerVerdict('✗ UNKNOWN SPEAKER (NO MATCH)');
      setSpeakerMetric('0.4210');
      setSpeakerVerified(false);
      onNotify?.('Unknown Speaker: Below 0.8500 threshold.');
    }
  };

  return (
    <section id="demos" className="space-y-8 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="text-xs font-mono font-bold text-purple-400 tracking-wider">02 // INTERACTIVE TECHNOLOGY PLAYGROUND</div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">Live Systems & ML Simulator</h2>
        </div>
        <p className="text-sm font-mono text-slate-400 max-w-md">
          Interact live with simulated replicas of Kritika's core ML, Signal Processing, and Distributed Architecture projects.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap gap-2.5 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 font-mono text-xs sm:text-sm">
        {[
          { id: 'bss', label: '1. Blind Source Separation', icon: Waves },
          { id: 'bny', label: '2. BNY AI Self-Healing', icon: Activity },
          { id: 'speaker', label: '3. Speaker CNN Recognition', icon: Mic },
          { id: 'sso', label: '4. SSO IITJ & RBAC Token', icon: Key },
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id);
              }}
              className={`flex-1 min-w-[160px] py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 ${
                active 
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
        
        {/* TAB 1: BSS */}
        {activeTab === 'bss' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-cyan-950 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                  FASTICA ALGORITHM • NUMPY • FASTAPI • REACT
                </div>
                <h3 className="text-2xl font-display font-bold text-white mt-2">Independent Component Analysis (ICA) Audio Waveform Decomposer</h3>
                <p className="text-slate-400 text-sm mt-1">Simulates separating a mixed multi-speaker audio recording into isolated vocal and ambient tracks in real-time.</p>
              </div>
              
              <button
                onClick={() => {
                  setBssRunning(!bssRunning);
                  soundEngine.playSuccess();
                  onNotify?.(bssRunning ? 'Simulation Paused' : 'FastICA Unmixing Matrix Active');
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/30 transition self-start sm:self-auto"
              >
                {bssRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{bssRunning ? 'Pause Simulation' : 'Simulate Separation'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-red-400 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    INPUT: Mixed Audio Signal
                  </span>
                  <span className="text-slate-500">2 Sources</span>
                </div>
                <canvas ref={mixedRef} className="w-full h-24 bg-slate-900/60 rounded-lg" />
                <div className="text-[11px] font-mono text-slate-400 flex justify-between">
                  <span>Signal: X = AS</span>
                  <span>44.1 kHz</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    OUTPUT 1: Voice Source
                  </span>
                  <span className="text-cyan-400 font-bold">READY</span>
                </div>
                <canvas ref={s1Ref} className="w-full h-24 bg-slate-900/60 rounded-lg" />
                <div className="text-[11px] font-mono text-slate-400 flex justify-between">
                  <span>Kurtosis Max</span>
                  <span className="text-cyan-400">SNR: +28.4 dB</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-purple-300 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                    OUTPUT 2: Background
                  </span>
                  <span className="text-purple-400 font-bold">READY</span>
                </div>
                <canvas ref={s2Ref} className="w-full h-24 bg-slate-900/60 rounded-lg" />
                <div className="text-[11px] font-mono text-slate-400 flex justify-between">
                  <span>W ≈ A⁻¹</span>
                  <span className="text-purple-400">Purity: 96.2%</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-4 text-slate-300">
                <span className="text-slate-400">ICA Iterations:</span>
                <span className="text-cyan-400 font-bold">14 / 200</span>
                <span className="text-slate-400">Tolerance:</span>
                <span className="text-purple-400 font-bold">1e-5 (Reached)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Code className="w-4 h-4 text-cyan-400" />
                <span>FastAPI • NumPy • Soundfile • React</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BNY */}
        {activeTab === 'bny' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-purple-950 border border-purple-500/30 text-[11px] font-mono text-purple-300">
                  LANGCHAIN4J • SPRING BOOT • ELASTICSEARCH • AUTONOMOUS RCA
                </div>
                <h3 className="text-2xl font-display font-bold text-white mt-2">BNY Autonomous AI Self-Healing & RCA Engine</h3>
                <p className="text-slate-400 text-sm mt-1">Live simulation of automated production error detection, semantic failure correlation, and 95% confidence auto-fix execution.</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handleInjectFault}
                  className="px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-white font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-red-500/25 transition"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Inject Fault</span>
                </button>
                <button
                  onClick={handleAutoHeal}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Auto-Heal System</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400">STAGE 1: DETECTION</div>
                <div className={`text-xs font-mono font-bold ${bnyStages.s1.alert ? 'text-red-400 animate-pulse' : 'text-cyan-300'}`}>{bnyStages.s1.title}</div>
                <div className="text-[11px] text-slate-400 mt-1">Real-time anomalous pattern clustering across distributed pods.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400">STAGE 2: RCA INFERENCE</div>
                <div className="text-xs font-mono font-bold text-purple-300">{bnyStages.s2.title}</div>
                <div className="text-[11px] text-slate-400 mt-1">Semantic correlation & fault isolation mapping.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400">STAGE 3: MAKER-CHECKER</div>
                <div className="text-xs font-mono font-bold text-yellow-300">{bnyStages.s3.title}</div>
                <div className="text-[11px] text-slate-400 mt-1">Enforcing &gt;95% threshold for production execution.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono text-slate-400">STAGE 4: RECOVERY</div>
                <div className="text-xs font-mono font-bold text-emerald-300">{bnyStages.s4.title}</div>
                <div className="text-[11px] text-slate-400 mt-1">Zero-downtime hotfix & thread pool reset applied.</div>
              </div>
            </div>

            <div className="rounded-xl bg-[#020617] border border-slate-800 font-mono text-xs overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-b border-slate-800 text-slate-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-white text-[11px]">BNY Incident Operations Log Stream (Live)</span>
                </div>
                <span className="text-emerald-400 flex items-center gap-1.5 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  POLLING SERVICES
                </span>
              </div>

              <div className="p-4 space-y-1.5 h-44 overflow-y-auto text-[11px] leading-relaxed text-slate-300">
                {bnyLogs.map((log, i) => (
                  <div 
                    key={i} 
                    className={
                      log.type === 'alert' ? 'text-red-400 font-bold' :
                      log.type === 'warn' ? 'text-yellow-400' :
                      log.type === 'ai' ? 'text-purple-300' :
                      log.type === 'status' ? 'text-emerald-400' : 'text-slate-500'
                    }
                  >
                    {log.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SPEAKER */}
        {activeTab === 'speaker' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-blue-950 border border-blue-500/30 text-[11px] font-mono text-blue-300">
                  CNN EMBEDDINGS • COSINE SIMILARITY • WEBSOCKETS • FASTAPI
                </div>
                <h3 className="text-2xl font-display font-bold text-white mt-2">Real-Time Speaker Identification Neural Classifier</h3>
                <p className="text-slate-400 text-sm mt-1">Live simulation of audio streaming over WebSockets, deep CNN embedding vector extraction, and cosine distance speaker verification.</p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleSpeakerTest('kritika')}
                  className="px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 font-mono text-xs flex items-center gap-1.5"
                >
                  <Mic className="w-3.5 h-3.5" /> Sample 1 (Kritika)
                </button>
                <button
                  onClick={() => handleSpeakerTest('unknown')}
                  className="px-4 py-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/50 hover:bg-purple-500/30 font-mono text-xs flex items-center gap-1.5"
                >
                  <UserX className="w-3.5 h-3.5" /> Sample 2 (Unknown)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                    WebSocket Audio Stream (16kHz PCM)
                  </span>
                  <span className="text-cyan-400">STREAM ACTIVE</span>
                </div>
                <canvas ref={speakerCanvasRef} className="w-full h-28 bg-slate-900/80 rounded-lg" />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>ResNet-CNN Backbone</span>
                  <span>128-d Latent</span>
                </div>
              </div>

              <div className="md:col-span-5 p-5 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-4">
                <div className="text-xs font-mono text-slate-400">COSINE SIMILARITY SCORE</div>
                
                <div className="flex items-end gap-3">
                  <div className="text-4xl font-display font-extrabold text-cyan-400">{speakerScore}</div>
                  <div className={`text-xs font-mono font-semibold mb-1 ${speakerVerified ? 'text-emerald-400' : 'text-red-400'}`}>
                    {speakerVerdict}
                  </div>
                </div>

                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${speakerVerified ? 'bg-gradient-to-r from-cyan-500 to-emerald-400' : 'bg-red-500'}`} 
                    style={{ width: speakerScore }}
                  />
                </div>

                <div className="text-xs font-mono space-y-1.5 pt-2 border-t border-slate-800 text-slate-400">
                  <div className="flex justify-between">
                    <span>Cosine Metric:</span>
                    <span className="text-white">{speakerMetric}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Classification Threshold:</span>
                    <span className="text-slate-300">0.8500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Inference Latency:</span>
                    <span className="text-cyan-300">32ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SSO */}
        {activeTab === 'sso' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-950 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
                  OAUTH2 • OPENID CONNECT • JWT • FASTAPI • POSTGRESQL
                </div>
                <h3 className="text-2xl font-display font-bold text-white mt-2">Centralized SSO IITJ & Role-Based Access Control (RBAC)</h3>
                <p className="text-slate-400 text-sm mt-1">Interactive JWT token inspector with stateless RBAC claims and cryptographic signature validation across IIT Jodhpur apps.</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400">Simulate Role:</span>
                <select
                  value={selectedRole}
                  onChange={(e) => {
                    soundEngine.playClick();
                    setSelectedRole(e.target.value);
                    onNotify?.(`JWT RBAC Claims updated to: ${e.target.value.toUpperCase()}`);
                  }}
                  className="bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-xs rounded-lg px-3 py-2 outline-none focus:border-cyan-400"
                >
                  <option value="admin">Core Admin (DevlUp Labs)</option>
                  <option value="student_rep">Student Representative (BAI)</option>
                  <option value="student">UG Student (IIT Jodhpur)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span className="text-cyan-400">ENCODED JWT BEARER TOKEN</span>
                  <span className="text-emerald-400">ALGORITHM: RS256</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg text-slate-400 break-all text-[11px] leading-relaxed select-all">
                  <span className="text-red-400">eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9</span>.
                  <span className="text-purple-400">{btoa(JSON.stringify(roleProfiles[selectedRole])).replace(/=/g, '')}</span>.
                  <span className="text-cyan-400">k9Fz8M_w3Qx2n9L...SignatureVerified</span>
                </div>
                <div className="text-[10px] text-slate-500">Color legend: <span className="text-red-400">Header</span> • <span className="text-purple-400">Claims Payload</span> • <span className="text-cyan-400">Signature</span></div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-2">
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span className="text-purple-300">DECODED STATELESS RBAC PAYLOAD</span>
                  <span className="text-emerald-400">VALID SESSION</span>
                </div>
                <pre className="p-3 bg-slate-900 rounded-lg text-cyan-300 text-[11px] overflow-x-auto">
                  {JSON.stringify(roleProfiles[selectedRole], null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
