import React, { useState } from 'react';
import { Home, User, FolderGit2, Mail, Terminal, ExternalLink, Github, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="relative min-h-screen bg-[#070708] text-slate-200 font-sans antialiased overflow-x-hidden selection:bg-cyan-500/30 flex items-center justify-center p-4 md:p-8">
      
      {/* 🌊 Liquid & Floating Animations */}
      <style>{`
        @keyframes waterFloat {
          0%, 100% { transform: translateY(-50%) translateY(0px); }
          50% { transform: translateY(-50%) translateY(-8px); }
        }
        @keyframes slideFade {
          0% { opacity: 0; transform: translateY(16px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-float-dock {
          animation: waterFloat 6s ease-in-out infinite;
        }
        .animate-slide {
          animation: slideFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .water-glass {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.1);
        }
      `}</style>

      {/* Ambient Fluid Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-500/10 blur-[130px] animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* 💧 Mini Floating Glass Dock (Sidebar) */}
      <aside className="fixed left-4 md:left-8 top-1/2 z-50 animate-float-dock hidden sm:flex flex-col items-center gap-3 p-2.5 rounded-full water-glass">
        
        {/* Brand Icon */}
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 mb-1">
          <Sparkles size={18} />
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col gap-2">
          <DockBtn id="home" icon={<Home size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Home" />
          <DockBtn id="about" icon={<User size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="About" />
          <DockBtn id="projects" icon={<FolderGit2 size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Work" />
          <DockBtn id="contact" icon={<Mail size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Contact" />
        </div>

        {/* Github Link */}
        <div className="pt-2 border-t border-white/10 mt-1">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all">
            <Github size={18} />
          </a>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex sm:hidden items-center gap-2 p-2 rounded-full water-glass">
        <DockBtn id="home" icon={<Home size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Home" />
        <DockBtn id="about" icon={<User size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="About" />
        <DockBtn id="projects" icon={<FolderGit2 size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Work" />
        <DockBtn id="contact" icon={<Mail size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Contact" />
      </div>

      {/* 🚀 Main Sliding Display Area */}
      <main className="relative z-10 w-full max-w-4xl sm:pl-20 md:pl-24 py-12 flex items-center justify-center min-h-[85vh]">
        <div key={activeTab} className="w-full animate-slide">
          {activeTab === 'home' && <HomeSection setActiveTab={setActiveTab} />}
          {activeTab === 'about' && <AboutSection />}
          {activeTab === 'projects' && <ProjectsSection />}
          {activeTab === 'contact' && <ContactSection />}
        </div>
      </main>

    </div>
  );
}

// ================= DOCK BUTTON WITH WATER DROPLET GLOW =================
function DockBtn({ id, icon, activeTab, setActiveTab, label }) {
  const isActive = activeTab === id;
  return (
    <button 
      onClick={() => setActiveTab(id)}
      className={`group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
        ${isActive 
          ? 'bg-gradient-to-tr from-cyan-500 to-indigo-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.6)] scale-105' 
          : 'text-slate-400 hover:text-white hover:bg-white/10'}`}
    >
      {icon}
      {/* Floating Tooltip */}
      <span className="absolute left-14 bg-black/90 backdrop-blur-md border border-white/10 text-white text-xs font-medium px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl">
        {label}
      </span>
    </button>
  );
}

// ================= SLIDE 1: HOME =================
function HomeSection({ setActiveTab }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 text-xs font-semibold tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Online & Ready to Build
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Saurav Sugreev <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
            Rupnar
          </span>
        </h1>
        
        <p className="text-base sm:text-lg text-slate-400 max-w-md mx-auto md:mx-0 font-light leading-relaxed">
          AI Solutions Architect & Web Developer. Connecting hardware logic with scalable web applications.
        </p>

        <div className="pt-2 flex justify-center md:justify-start">
          <button 
            onClick={() => setActiveTab('projects')} 
            className="px-7 py-3 bg-white text-black font-semibold rounded-full hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] transition-all"
          >
            Explore My Work →
          </button>
        </div>
      </div>

      <div className="relative w-56 h-56 md:w-80 md:h-80 group flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full blur-2xl opacity-25 group-hover:opacity-40 transition-opacity duration-700"></div>
        <div className="relative w-full h-full rounded-full p-1 border-2 border-cyan-500/30 border-dashed animate-[spin_20s_linear_infinite]">
          <img 
            src="/profile.jpg" 
            alt="Saurav Profile" 
            className="w-full h-full object-cover rounded-full animate-[spin_20s_linear_infinite_reverse]"
          />
        </div>
      </div>
    </div>
  );
}

// ================= SLIDE 2: ABOUT =================
function AboutSection() {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
      <div className="p-8 rounded-3xl water-glass space-y-6">
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
          Currently pursuing a <span className="text-cyan-400 font-medium">BS in Electronic Systems at IIT Madras</span>. I specialize in designing and deploying intelligent AI systems, real-time networking protocols, and high-performance web applications.
        </p>
        
        <div className="pt-4">
          <h3 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-3">Core Technologies</h3>
          <div className="flex flex-wrap gap-2.5">
            {['Python', 'React / Vite', 'Generative AI', 'WebSockets', 'System Architecture', 'Tailwind CSS'].map((skill) => (
              <span key={skill} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-cyan-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= SLIDE 3: PROJECTS =================
function ProjectsSection() {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-white mb-6">Selected Works</h2>
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Project 1: Titan AI */}
        <div className="group p-6 rounded-3xl water-glass hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-cyan-500/10 rounded-2xl text-cyan-400">
              <Terminal size={24} />
            </div>
            <a href="https://r5aurabh.vercel.app/" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-300 transition-colors">
              <ExternalLink size={18} />
            </a>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">AI Bot Titan</h3>
          <p className="text-sm text-slate-400 font-light leading-relaxed mb-6">
            A conversational intelligence agent engineered to automate complex problem solving and natural multi-turn interactions.
          </p>
          <div className="flex gap-2">
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-cyan-400">NLP</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-cyan-400">Python</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-cyan-400">AI Agent</span>
          </div>
        </div>

        {/* Project 2: Pungy Chat */}
        <div className="group p-6 rounded-3xl water-glass hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
              <Terminal size={24} />
            </div>
            <a href="https://nexus-chat-live-1.preview.emergentagent.com/?utm_source=share" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-300 transition-colors">
              <ExternalLink size={18} />
            </a>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">Pungy Chat</h3>
          <p className="text-sm text-slate-400 font-light leading-relaxed mb-6">
            An ultra-low latency, anonymous real-time stranger chat platform with instant peer matching.
          </p>
          <div className="flex gap-2">
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-indigo-300">WebSockets</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-indigo-300">React</span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 text-indigo-300">Real-Time</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// ================= SLIDE 4: CONTACT =================
function ContactSection() {
  return (
    <div className="w-full text-center space-y-6">
      <div className="inline-flex p-4 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
        <Mail size={36} />
      </div>
      <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Let's Connect.</h2>
      <p className="text-slate-400 max-w-md mx-auto font-light text-base sm:text-lg leading-relaxed">
        Always open to discussing system architecture, generative AI models, or potential collaborations.
      </p>
      <div className="pt-2">
        <a 
          href="mailto:sauravrupnar@gmail.com" 
          className="inline-block px-8 py-3.5 bg-gradient-to-r from-cyan-400 to-indigo-500 text-black font-bold rounded-full hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all"
        >
          Send an Email ✉️
        </a>
      </div>
    </div>
  );
}
