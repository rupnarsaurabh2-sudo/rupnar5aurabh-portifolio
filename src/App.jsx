import React from 'react';
import { Github, Linkedin, Mail, ExternalLink, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-300 font-mono selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* Background Animated Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-cyan-400 font-bold text-xl tracking-tighter">&lt;SSR /&gt;</span>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-cyan-400 transition-colors">~/about</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">~/projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">~/contact</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 text-xs font-semibold tracking-widest">
              <Terminal size={14} />
              SYSTEM.STATUS: ONLINE
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Saurav Sugreev <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Rupnar</span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              AI Solutions Architect & Web Developer. <br />
              Bridging complex hardware logic with high-speed scalable software.
            </p>

            <div className="flex gap-4 pt-4">
              <a href="#projects" className="px-6 py-3 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-black transition-all font-semibold">
                Init_Projects()
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all text-white">
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Profile Image with Neon Border */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative w-full h-full rounded-full p-1 border-2 border-cyan-500/30 border-dashed animate-[spin_10s_linear_infinite]">
              <img 
                src="/profile.jpg" 
                alt="Saurav Profile" 
                className="w-full h-full object-cover rounded-full animate-[spin_10s_linear_infinite_reverse]"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 border-t border-white/5">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="text-cyan-400">01.</span> About
          </h2>
          <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-colors">
            <p className="text-slate-400 leading-relaxed text-justify mb-6">
              Currently pursuing a BS in Electronic Systems at IIT Madras. I specialize in designing and deploying intelligent systems that seamlessly connect real-world logic with digital interfaces.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-black/50 border border-white/10 rounded text-xs text-cyan-300">Python</span>
              <span className="px-3 py-1 bg-black/50 border border-white/10 rounded text-xs text-cyan-300">React / Vite</span>
              <span className="px-3 py-1 bg-black/50 border border-white/10 rounded text-xs text-cyan-300">Generative AI</span>
              <span className="px-3 py-1 bg-black/50 border border-white/10 rounded text-xs text-cyan-300">WebSockets</span>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 border-t border-white/5">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="text-cyan-400">02.</span> Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Titan AI */}
            <div className="group p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/50 transition-all">
              <div className="flex justify-between items-start mb-4">
                <Terminal className="text-cyan-400" size={32} />
                <a href="https://nexus-chat-live-1.preview.emergentagent.com/?utm_source=share" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
                  <ExternalLink size={20} />
                </a>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">AI Bot Titan</h3>
              <p className="text-sm text-slate-400 mb-4 h-20">
                A next-gen conversational agent engineered to automate complex tasks and solve logical puzzles naturally.
              </p>
              <div className="text-xs font-semibold text-cyan-600/80">NLP • AI • Python</div>
            </div>

            {/* Pungy */}
            <div className="group p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/50 transition-all">
              <div className="flex justify-between items-start mb-4">
                <Terminal className="text-indigo-400" size={32} />
                <a href="https://r5aurabh.vercel.app/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
                  <ExternalLink size={20} />
                </a>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">Pungy Chat</h3>
              <p className="text-sm text-slate-400 mb-4 h-20">
                A high-speed, real-time anonymous stranger chat platform built for seamless and secure global networking.
              </p>
              <div className="text-xs font-semibold text-indigo-600/80">WebSockets • React • Real-Time</div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
