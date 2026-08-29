import React, { useState } from 'react';
import { Home, User, FolderGit2, Mail, Terminal, ExternalLink, Github, Sparkles } from 'lucide-react';

export default function App() {
  // Ye state track karegi ki konsi slide/page dikhani hai
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-slate-200 font-sans antialiased overflow-hidden selection:bg-cyan-500/30">
      
      {/* 🌟 Custom Animation CSS */}
      <style>{`
        @keyframes slideFade {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slide { animation: slideFade 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #06b6d440; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #06b6d480; }
      `}</style>

      {/* Background Animated Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* 🚀 Sleek Sidebar Navigation */}
      <nav className="relative z-50 w-20 md:w-24 h-full bg-[#0a0a0a]/80 backdrop-blur-xl border-r border-white/5 flex flex-col items-center py-8 justify-between shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
        
        <div className="text-cyan-400 p-3 bg-cyan-500/10 rounded-xl cursor-default">
          <Sparkles size={28} />
        </div>

        <div className="flex flex-col gap-8 w-full items-center">
          <NavButton id="home" icon={<Home size={24} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Home" />
          <NavButton id="about" icon={<User size={24} />} activeTab={activeTab} setActiveTab={setActiveTab} label="About" />
          <NavButton id="projects" icon={<FolderGit2 size={24} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Work" />
          <NavButton id="contact" icon={<Mail size={24} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Contact" />
        </div>

        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors p-3 hover:bg-white/5 rounded-xl">
          <Github size={24} />
        </a>
      </nav>

      {/* 💻 Main Content Area */}
      <main className="flex-1 relative z-10 overflow-y-auto overflow-x-hidden p-6 md:p-16 flex items-center justify-center">
        {/* 'key' prop forces React to replay the animation every time the tab changes */}
        <div key={activeTab} className="w-full max-w-5xl animate-slide">
          {activeTab === 'home' && <HomeSection setActiveTab={setActiveTab} />}
          {activeTab === 'about' && <AboutSection />}
          {activeTab === 'projects' && <ProjectsSection />}
          {activeTab === 'contact' && <ContactSection />}
        </div>
      </main>

    </div>
  );
}

// ================= COMPONENT: SIDEBAR BUTTON =================
function NavButton({ id, icon, activeTab, setActiveTab, label }) {
  const isActive = activeTab === id;
  return (
    <button 
      onClick={() => setActiveTab(id)}
      className={`group relative p-3 rounded-xl transition-all duration-300 w-14 h-14 flex items-center justify-center
        ${isActive ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] scale-110' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'}`}
    >
      {icon}
      {/* Tooltip on Hover */}
      <span className="absolute left-16 bg-black border border-white/10 text-white text-xs px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl">
        {label}
      </span>
    </button>
  );
}

// ================= COMPONENT: HOME SLIDE =================
function HomeSection({ setActiveTab }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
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
          <button onClick={() => setActiveTab('projects')} className="px-7 py-3.5 bg-cyan-500 text-black rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all font-semibold">
            View My Work
          </button>
        </div>
      </div>

      <div className="relative w-64 h-64 md:w-[400px] md:h-[400px] group flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
        <div className="relative w-full h-full rounded-full p-1 border-2 border-cyan-500/30 border-dashed animate-[spin_15s_linear_infinite]">
          <img 
            src="/profile.jpg" 
            alt="Saurav Profile" 
            className="w-full h-full object-cover rounded-full animate-[spin_15s_linear_infinite_reverse]"
          />
        </div>
      </div>
    </div>
  );
}

// ================= COMPONENT: ABOUT SLIDE =================
function AboutSection() {
  return (
    <div className="w-full">
      <h2 className="text-4xl font-bold text-white mb-8">About Me</h2>
      <div className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 shadow-2xl backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[80px] rounded-full pointer-events-none"></div>
        <p className="text-slate-300 leading-relaxed text-justify mb-10 font-light text-xl">
          Currently pursuing a BS in Electronic Systems at IIT Madras. I specialize in designing and deploying intelligent systems that seamlessly connect real-world logic with digital interfaces. My architecture ensures high performance and reliability across platforms.
        </p>
        <div className="flex flex-wrap gap-4">
          <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-cyan-300">Python</span>
          <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-cyan-300">React / Vite</span>
          <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-cyan-300">Generative AI</span>
          <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-cyan-300">WebSockets</span>
        </div>
      </div>
    </div>
  );
}

// ================= COMPONENT: PROJECTS SLIDE =================
function ProjectsSection() {
  return (
    <div className="w-full">
      <h2 className="text-4xl font-bold text-white mb-8">Selected Works</h2>
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Titan AI */}
        <div className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:-translate-y-2 transition-all duration-500 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-cyan-500/10 rounded-2xl text-cyan-400">
                <Terminal size={32} />
              </div>
              <a href="https://r5aurabh.vercel.app/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors bg-white/5 p-2 rounded-full hover:bg-cyan-500/20">
                <ExternalLink size={20} />
              </a>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">AI Bot Titan</h3>
            <p className="text-base text-slate-400 mb-8 font-light leading-relaxed min-h-[80px]">
              A next-gen conversational agent engineered to automate complex tasks and solve logical puzzles naturally.
            </p>
            <div className="flex gap-2">
              <span className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md text-cyan-600/90 tracking-wide uppercase">NLP</span>
              <span className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md text-cyan-600/90 tracking-wide uppercase">AI</span>
              <span className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md text-cyan-600/90 tracking-wide uppercase">Python</span>
            </div>
          </div>
        </div>

        {/* Pungy */}
        <div className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/40 hover:-translate-y-2 transition-all duration-500 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-indigo-500/10 rounded-2xl text-indigo-400">
                <Terminal size={32} />
              </div>
              <a href="https://nexus-chat-live-1.preview.emergentagent.com/?utm_source=share" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-indigo-400 transition-colors bg-white/5 p-2 rounded-full hover:bg-indigo-500/20">
                <ExternalLink size={20} />
              </a>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">Pungy Chat</h3>
            <p className="text-base text-slate-400 mb-8 font-light leading-relaxed min-h-[80px]">
              A high-speed, real-time anonymous stranger chat platform built for seamless and secure global networking.
            </p>
            <div className="flex gap-2">
              <span className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md text-indigo-400/90 tracking-wide uppercase">WebSockets</span>
              <span className="text-xs font-semibold px-3 py-1 bg-white/5 rounded-md text-indigo-400/90 tracking-wide uppercase">React</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ================= COMPONENT: CONTACT SLIDE =================
function ContactSection() {
  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <div className="inline-block p-5 bg-cyan-500/10 rounded-full text-cyan-400 mb-8">
        <Mail size={48} />
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Let's Build Something.</h2>
      <p className="text-slate-400 mb-12 font-light text-xl leading-relaxed">
        Currently open for new opportunities, collaborations, and discussions around System Architecture and Generative AI.
      </p>
      <a href="mailto:contact@example.com" className="inline-block px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)]">
        Say Hello
      </a>
    </div>
  );
}
