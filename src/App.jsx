import React from 'react';
import { Github, Linkedin, Mail, ExternalLink, Terminal, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans antialiased selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* Background Animated Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-cyan-500/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-cyan-400 font-bold text-xl tracking-wide flex items-center gap-2">
            <Sparkles size={20} className="text-cyan-400" />
            SSR
          </span>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-800/30 text-cyan-400 text-xs font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for New Projects
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
              Saurav Sugreev <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Rupnar</span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed font-light">
              AI Solutions Architect & Web Developer. <br />
              Bridging complex hardware logic with high-speed scalable software to build intelligent systems.
            </p>

            <div className="flex gap-4 pt-4">
              <a href="#projects" className="px-7 py-3.5 bg-cyan-500 text-black rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all font-semibold">
                View My Work
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:text-cyan-400 transition-all text-white">
                <Github size={24} />
              </a>
            </div>
          </div>

          {/* Profile Image with Neon Border */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
            <div className="relative w-full h-full rounded-full p-1 border-2 border-cyan-500/30 border-dashed animate-[spin_12s_linear_infinite]">
              <img 
                src="/profile.jpg" 
                alt="Saurav Profile" 
                className="w-full h-full object-cover rounded-full animate-[spin_12s_linear_infinite_reverse]"
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 border-t border-white/5">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            About Me
          </h2>
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/20 transition-colors shadow-lg">
            <p className="text-slate-300 leading-relaxed text-justify mb-8 font-light text-lg">
              Currently pursuing a BS in Electronic Systems at IIT Madras. I specialize in designing and deploying intelligent systems that seamlessly connect real-world logic with digital interfaces.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-cyan-300">Python</span>
              <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-cyan-300">React / Vite</span>
              <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-cyan-300">Generative AI</span>
              <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-cyan-300">WebSockets</span>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 border-t border-white/5">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            Selected Works
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Titan AI (Link Swapped) */}
            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                  <Terminal size={28} />
                </div>
                <a href="https://r5aurabh.vercel.app/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
                  <ExternalLink size={24} />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">AI Bot Titan</h3>
              <p className="text-base text-slate-400 mb-6 h-20 font-light leading-relaxed">
                A next-gen conversational agent engineered to automate complex tasks and solve logical puzzles naturally.
              </p>
              <div className="text-sm font-medium text-cyan-600/80 tracking-wide uppercase">NLP • AI • Python</div>
            </div>

            {/* Pungy (Link Swapped) */}
            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                  <Terminal size={28} />
                </div>
                <a href="https://nexus-chat-live-1.preview.emergentagent.com/?utm_source=share" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-indigo-400 transition-colors">
                  <ExternalLink size={24} />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">Pungy Chat</h3>
              <p className="text-base text-slate-400 mb-6 h-20 font-light leading-relaxed">
                A high-speed, real-time anonymous stranger chat platform built for seamless and secure global networking.
              </p>
              <div className="text-sm font-medium text-indigo-600/80 tracking-wide uppercase">WebSockets • React • Real-Time</div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
