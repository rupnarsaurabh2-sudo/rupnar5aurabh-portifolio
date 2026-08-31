import React, { useState, useMemo } from 'react';
import { Home, User, FolderGit2, Mail, Terminal, ExternalLink, Github, Leaf } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Generating random snow particles safely
  const snowParticles = useMemo(() => {
    return [...Array(40)].map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      animDuration: Math.random() * 6 + 5,
      animDelay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2
    }));
  }, []);

  return (
    // Warm Twilight Background Gradient
    <div className="relative min-h-screen bg-gradient-to-br from-[#16181a] via-[#1c1a17] to-[#12191b] text-stone-200 font-sans antialiased overflow-x-hidden selection:bg-amber-500/30 flex items-center justify-center p-4 md:p-8">
      
      {/* 🌬️ Nature & Wind Animations */}
      <style>{`
        @keyframes windSnow {
          0% { transform: translate(0, -20px) rotate(0deg); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translate(-15vw, 105vh) rotate(360deg); opacity: 0; }
        }
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(-50%) translateY(0px); }
          50% { transform: translateY(-50%) translateY(-10px); }
        }
        @keyframes slideFadeIn {
          0% { opacity: 0; transform: translateY(16px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-float-dock {
          animation: gentleFloat 7s ease-in-out infinite;
        }
        .animate-slide {
          animation: slideFadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .nature-glass {
          background: rgba(250, 245, 240, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 240, 220, 0.08);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.05);
        }
      `}</style>

      {/* ❄️ Light Snow (Barf) & Wind Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {snowParticles.map((flake) => (
          <div
            key={flake.id}
            className="absolute rounded-full bg-orange-100 blur-[1px]"
            style={{
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              left: `${flake.left}vw`,
              top: `-20px`,
              opacity: flake.opacity,
              animation: `windSnow ${flake.animDuration}s linear ${flake.animDelay}s infinite`
            }}
          />
        ))}
        {/* Soft Warm Ambient Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber-600/10 blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-600/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* 🌟 Global Floating Handle (Top Left) */}
      <div className="fixed top-6 left-6 md:top-8 md:left-10 z-[60] animate-float-dock cursor-default">
        <div className="nature-glass px-4 py-2 rounded-full flex items-center gap-2.5 border border-white/5 shadow-lg hover:border-amber-500/30 transition-all duration-300">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </div>
          <span className="font-mono text-sm md:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300 tracking-wider">
            @rupnar5aurabh
          </span>
        </div>
      </div>

      {/* 🍃 Floating Nature Dock (Sidebar) */}
      <aside className="fixed left-4 md:left-8 top-1/2 z-50 animate-float-dock hidden sm:flex flex-col items-center gap-3 p-2.5 rounded-full nature-glass">
        
        {/* Leaf Brand Icon */}
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-amber-400 bg-amber-500/10 border border-amber-500/20 mb-1 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
          <Leaf size={18} />
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col gap-2">
          <DockBtn id="home" icon={<Home size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Home" />
          <DockBtn id="about" icon={<User size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="About" />
          <DockBtn id="projects" icon={<FolderGit2 size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Work" />
          <DockBtn id="contact" icon={<Mail size={19} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Contact" />
        </div>

        {/* Github Link */}
        <div className="pt-2 border-t border-white/5 mt-1">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center text-stone-500 hover:text-stone-200 hover:bg-white/5 transition-all">
            <Github size={18} />
          </a>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex sm:hidden items-center gap-2 p-2 rounded-full nature-glass">
        <DockBtn id="home" icon={<Home size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Home" />
        <DockBtn id="about" icon={<User size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="About" />
        <DockBtn id="projects" icon={<FolderGit2 size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Work" />
        <DockBtn id="contact" icon={<Mail size={18} />} activeTab={activeTab} setActiveTab={setActiveTab} label="Contact" />
      </div>

      {/* 🍂 Main Sliding Display Area */}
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

// ================= DOCK BUTTON (WARM THEME) =================
function DockBtn({ id, icon, activeTab, setActiveTab, label }) {
  const isActive = activeTab === id;
  return (
    <button 
      onClick={() => setActiveTab(id)}
      className={`group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500
        ${isActive 
          ? 'bg-gradient-to-tr from-amber-200 to-orange-300 text-stone-900 shadow-[0_0_20px_rgba(251,191,36,0.4)] scale-105' 
          : 'text-stone-500 hover:text-stone-200 hover:bg-white/5'}`}
    >
      {icon}
      {/* Tooltip */}
      <span className="absolute left-14 bg-stone-900/90 backdrop-blur-md border border-white/5 text-stone-200 text-xs font-medium px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl">
        {label}
      </span>
    </button>
  );
}

// ================= SLIDE 1: HOME =================
function HomeSection({ setActiveTab }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
      <div className="flex-1 space-y-6 text-center md:text-left mt-8 md:mt-0">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/30 border border-amber-800/30 text-amber-300 text-xs font-medium tracking-wide">
          <Leaf size={14} className="animate-pulse" />
          Building Natural Interfaces
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-orange-300 to-rose-300 tracking-tight leading-tight">
          Saurav Sugreev <br /> 
          Rupnar
        </h1>
        
        <p className="text-base sm:text-lg text-stone-400 max-w-md mx-auto md:mx-0 font-light leading-relaxed">
          AI Solutions Architect & Web Developer. Blending complex logic with organic, seamless digital experiences.
        </p>

        <div className="pt-2 flex justify-center md:justify-start">
          <button 
            onClick={() => setActiveTab('projects')} 
            className="px-8 py-3.5 bg-stone-200 text-stone-900 font-semibold rounded-full hover:scale-105 hover:bg-white hover:shadow-[0_0_30px_rgba(250,245,240,0.3)] transition-all duration-300"
          >
            Explore My Work →
          </button>
        </div>
      </div>

      <div className="relative w-56 h-56 md:w-80 md:h-80 group flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-teal-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
        <div className="relative w-full h-full rounded-full p-1 border-2 border-amber-500/20 border-dashed animate-[spin_25s_linear_infinite]">
          <img 
            src="/profile.jpg" 
            alt="Saurav Profile" 
            className="w-full h-full object-cover rounded-full animate-[spin_25s_linear_infinite_reverse]"
          />
        </div>
      </div>
    </div>
  );
}

// ================= SLIDE 2: ABOUT =================
function AboutSection() {
  return (
    <div className="w-full mt-8 md:mt-0">
      <h2 className="text-3xl font-bold text-stone-100 mb-6 flex items-center gap-3">
        About Me
      </h2>
      <div className="p-8 rounded-3xl nature-glass space-y-6">
        <p className="text-stone-300 text-base sm:text-lg leading-relaxed font-light">
          Currently pursuing <span className="text-amber-300 font-medium">BS at IIT Madras and BTech at VIT Pune</span>. I specialize in designing and deploying intelligent AI systems, real-time networking protocols, and web applications that feel natural and intuitive.
        </p>
        
        <div className="pt-4">
          <h3 className="text-xs uppercase tracking-widest text-stone-500 font-semibold mb-4">Ecosystem</h3>
          <div className="flex flex-wrap gap-3">
            {['Python', 'React / Vite', 'Generative AI', 'WebSockets', 'System Architecture', 'Tailwind CSS'].map((skill) => (
              <span key={skill} className="px-4 py-1.5 rounded-full bg-stone-800/40 border border-stone-700/50 text-xs font-medium text-amber-200">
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
    <div className="w-full mt-8 md:mt-0">
      <h2 className="text-3xl font-bold text-stone-100 mb-6">Selected Works</h2>
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Project 1: Titan AI */}
        <div className="group p-6 rounded-3xl nature-glass hover:border-amber-500/30 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400">
                <Terminal size={24} />
              </div>
              <a href="https://r5aurabh.vercel.app/" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-amber-500/20 text-stone-400 hover:text-amber-300 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
            <h3 className="text-xl font-bold text-stone-100 mb-2 group-hover:text-amber-300 transition-colors">AI Bot Titan</h3>
            <p className="text-sm text-stone-400 font-light leading-relaxed mb-6">
              A conversational intelligence agent engineered to automate complex problem solving and natural interactions.
            </p>
            <div className="flex gap-2">
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-amber-200/90">NLP</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-amber-200/90">Python</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-amber-200/90">AI Agent</span>
            </div>
          </div>
        </div>

        {/* Project 2: Pungy Chat */}
        <div className="group p-6 rounded-3xl nature-glass hover:border-teal-500/30 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-teal-500/10 rounded-2xl text-teal-400">
                <Terminal size={24} />
              </div>
              <a href="https://nexus-chat-live-1.preview.emergentagent.com/?utm_source=share" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-teal-500/20 text-stone-400 hover:text-teal-300 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
            <h3 className="text-xl font-bold text-stone-100 mb-2 group-hover:text-teal-300 transition-colors">Pungy Chat</h3>
            <p className="text-sm text-stone-400 font-light leading-relaxed mb-6">
              An ultra-low latency, anonymous real-time stranger chat platform with instant peer matching.
            </p>
            <div className="flex gap-2">
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-teal-200/90">WebSockets</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-teal-200/90">React</span>
            </div>
          </div>
        </div>

        {/* Project 3: Ranker Vault Test Series */}
        <div className="group p-6 rounded-3xl nature-glass hover:border-rose-500/30 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-400">
                <Terminal size={24} />
              </div>
              <a href="https://test-series-six-omega.vercel.app/" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-stone-400 hover:text-rose-300 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
            <h3 className="text-xl font-bold text-stone-100 mb-2 group-hover:text-rose-300 transition-colors">Ranker Vault</h3>
            <p className="text-sm text-stone-400 font-light leading-relaxed mb-6">
              An advanced test series and mock exam platform designed for competitive preparation and real-time performance analytics.
            </p>
            <div className="flex gap-2">
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-rose-200/90">EdTech</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-rose-200/90">React</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-stone-800/50 text-rose-200/90">Analytics</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ================= SLIDE 4: CONTACT =================
function ContactSection() {
  return (
    <div className="w-full text-center space-y-8 mt-8 md:mt-0">
      
      {/* Floating Mail Icon */}
      <div className="inline-flex p-5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_30px_rgba(251,191,36,0.15)] animate-[gentleFloat_4s_ease-in-out_infinite]">
        <Mail size={40} />
      </div>
      
      <div className="space-y-5">
        <h2 className="text-4xl sm:text-6xl font-extrabold text-stone-100 tracking-tight">Let's Connect.</h2>
        
        {/* Aesthetic Quote */}
        <div className="flex justify-center">
          <p className="text-stone-400 max-w-lg font-light text-lg sm:text-xl leading-relaxed italic border-l-2 border-amber-500/40 pl-5 py-1 text-left">
            "Whenever you find yourself with some free time, <br className="hidden sm:block" /> 
            <span className="text-amber-200/80">let's connect and build something extraordinary."</span>
          </p>
        </div>
      </div>

      {/* Direct Mailto Button */}
      <div className="pt-8">
        <a 
          href="mailto:rupnarsaurabh2@gmail.com" 
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-200 to-orange-300 text-stone-900 font-bold rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(251,191,36,0.4)] transition-all duration-300"
        >
          <Mail size={20} className="group-hover:-rotate-12 transition-transform duration-300" />
          <span>Drop an Email</span>
        </a>
      </div>
      
    </div>
  );
}
