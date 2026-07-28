"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  Sprout, 
  Cpu, 
  Navigation, 
  Activity, 
  Wifi, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight,
  Database,
  Globe
} from "lucide-react";

export default function Landing() {
  const router = useRouter();
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mouse Parallax listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      setMouseCoords({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const slides = [
    {
      title: "Precision Spraying Swarms",
      badge: "Automation Core",
      icon: <Layers className="text-red-500 w-6 h-6" />,
      description: "Harness real-time telemetry streaming directly to smart jet nozzle assemblies. Dynamically alter discharge rate by speed and canopy density.",
      stats: [
        { label: "Flow Rate", value: "94.2 L/H" },
        { label: "Canopy Density", value: "88%" },
        { label: "Nozzle Sync", value: "12 Nodes" }
      ],
      art: (
        <svg className="w-40 h-40 mx-auto" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="75" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1.5" className="animate-pulse" />
          {/* Drone Grid Scanner */}
          <polygon points="100,60 65,150 135,150" fill="url(#laser-grad-landing)" className="animate-pulse" />
          <g transform="translate(0, -10)">
            <rect x="80" y="60" width="40" height="24" rx="6" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="60" y1="72" x2="140" y2="72" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="72" r="6" fill="#ef4444" />
            <circle cx="140" cy="72" r="6" fill="#ef4444" />
          </g>
          <defs>
            <linearGradient id="laser-grad-landing" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity={0} />
              <stop offset="100%" stopColor="#ef4444" stopOpacity={0.4} />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      title: "Smart Soil & Seeding",
      badge: "Agronomy Diagnostics",
      icon: <Sprout className="text-emerald-500 w-6 h-6" />,
      description: "Track live ambient humidity, moisture concentration, and chemical indices. Optimize seedling distribution through real-time soil analysis.",
      stats: [
        { label: "Soil pH", value: "6.85 pH" },
        { label: "N-P-K Index", value: "Optimal" },
        { label: "Moisture", value: "62.8%" }
      ],
      art: (
        <svg className="w-40 h-40 mx-auto" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="70" stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1.5" />
          <ellipse cx="100" cy="140" rx="30" ry="10" fill="#1e293b" stroke="rgba(255,255,255,0.2)" />
          {/* Sprout grow */}
          <path d="M 100 135 Q 98 105, 103 80" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 99 110 C 85 108, 80 95, 99 100 Z" fill="#10b981" />
          <path d="M 101 95 C 115 90, 120 80, 102 85 Z" fill="#10b981" />
          <circle cx="85" cy="100" r="2.5" fill="#34d399" className="animate-ping" />
        </svg>
      )
    },
    {
      title: "Mitra Neural Ecosystem",
      badge: "Intelligent Network",
      icon: <Cpu className="text-amber-500 w-6 h-6" />,
      description: "Synchronize machine coordinate patterns across your farming enterprise. View performance rates and predict diagnostics instantly.",
      stats: [
        { label: "Uplink Sync", value: "99.4%" },
        { label: "Active Nodes", value: "42 Units" },
        { label: "AI Prediction", value: "Accurate" }
      ],
      art: (
        <svg className="w-40 h-40 mx-auto" viewBox="0 0 200 200" fill="none">
          <rect x="50" y="50" width="100" height="100" rx="12" fill="#1e293b" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="24" stroke="#fbbf24" strokeWidth="2" className="animate-pulse" />
          <circle cx="100" cy="100" r="8" fill="#fbbf24" />
          {/* Node Connections */}
          <line x1="100" y1="50" x2="100" y2="76" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="100" y1="124" x2="100" y2="150" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="50" y1="100" x2="76" y2="100" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="124" y1="100" x2="150" y2="100" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      )
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative min-h-screen w-screen bg-slate-950 font-sans text-white overflow-x-hidden flex flex-col justify-between">
      {/* CSS Animations */}
      <style>{`
        @keyframes float-hero {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float-hero { animation: float-hero 5s infinite ease-in-out; }
        .animate-spin-slow { animation: spin-slow 25s infinite linear; }
        
        .glass-panel {
          background: rgba(8, 13, 28, 0.35);
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .btn-shimmer {
          position: relative;
          overflow: hidden;
        }
        .btn-shimmer::after {
          content: '';
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.15) 30%,
            rgba(255, 255, 255, 0.3) 60%,
            rgba(255, 255, 255, 0) 100%
          );
        }
        .btn-shimmer:hover::after {
          animation: shimmer-sweep 1.2s ease-out forwards;
        }
        @keyframes shimmer-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      {/* 1. Backdrop image with parallax */}
      <div 
        className="absolute inset-0 z-0 select-none pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.05) translate3d(${mouseCoords.x * 15}px, ${mouseCoords.y * 15}px, 0)` }}
      >
        <img
          src="/farmers_orchard.png"
          alt="Mahindra Mitra Background Landscape"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/90" />
      </div>

      {/* Ambient background glowing circles */}
      <div 
        className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse z-0"
        style={{ transform: `translate3d(${mouseCoords.x * -30}px, ${mouseCoords.y * -30}px, 0)` }}
      />
      <div 
        className="absolute bottom-[25%] right-[15%] w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse z-0"
        style={{ transform: `translate3d(${mouseCoords.x * 30}px, ${mouseCoords.y * 30}px, 0)` }}
      />

      {/* 2. Floating Navbar */}
      <header className="relative z-10 p-4 sm:p-6 w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center bg-gradient-to-br from-red-500 to-red-700 rounded-xl p-2 shadow-lg shadow-red-600/30">
            <svg className="w-8 h-5 text-white" viewBox="0 0 100 70" fill="currentColor">
              <path d="M 16 64 L 47 12 L 56 12 L 25 64 Z" fill="white" />
              <path d="M 84 64 L 53 12 L 44 12 L 75 64 Z" fill="white" />
            </svg>
          </div>
          <div>
            <h1 className="text-md font-black tracking-[0.2em] text-white">
              MAHINDRA <span className="text-red-500 font-light">MITRA</span>
            </h1>
            <p className="text-[7.5px] uppercase tracking-widest text-slate-400 font-mono">Precision Agriculture</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push("/login")}
            className="hidden sm:inline-flex text-xs font-bold text-slate-300 hover:text-white uppercase tracking-wider transition bg-white/5 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-md"
          >
            Console Login
          </button>
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <span className="text-[9px] font-bold text-emerald-400 font-mono hidden md:inline">SYSTEMS_ACTIVE</span>
        </div>
      </header>

      {/* 3. Hero & Content Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-16 gap-10 lg:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Premium Headline & Get Started */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            <span className="px-3.5 py-1 bg-red-600/10 border border-red-500/30 rounded-full text-[9px] font-black text-red-400 tracking-[0.25em] uppercase backdrop-blur-md animate-pulse">
              TELEMETRY & OPERATIONS PLATFORM
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Empowering Orchards <br className="hidden sm:inline" />
              with <span className="text-red-500">Intelligent Networks</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg">
              Mitra bridges digital telematics and physical spraying arrays. Control machine nodes, diagnose soil parameters, and optimize crop coverage workflows on one high-performance interface.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              <button 
                onClick={() => router.push("/login")}
                className="btn-shimmer w-full sm:w-56 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-xl shadow-red-600/30 active:scale-[0.98] transition flex items-center justify-center gap-2.5 text-xs uppercase tracking-widest"
              >
                Get Started
                <ArrowRight size={14} className="text-white animate-pulse" />
              </button>
              
              <button 
                onClick={() => {
                  const el = document.getElementById("showcase");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto text-xs text-slate-400 hover:text-white transition uppercase font-bold tracking-widest py-3 px-6 hover:underline"
              >
                Explore Technology
              </button>
            </div>

            {/* Active System Metrics row */}
            <div className="grid grid-cols-3 gap-6 pt-8 w-full max-w-md border-t border-white/10">
              <div>
                <p className="text-2xl font-black text-white">42</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Sprayers Online</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">99.4%</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Uplink Rate</p>
              </div>
              <div>
                <p className="text-2xl font-black text-red-500">12ms</p>
                <p className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Ping Latency</p>
              </div>
            </div>
          </div>

          {/* Right Column: Sliding Showcase Card Carousel */}
          <div id="showcase" className="lg:col-span-6 w-full flex flex-col gap-6">
            
            {/* The Glassmorphic Showcase Box */}
            <div className="relative glass-panel rounded-[32px] p-6 sm:p-8 overflow-hidden shadow-2xl shadow-black/60 min-h-[380px] flex flex-col justify-between transition-all duration-300">
              
              {/* Sliding Slide Tracks */}
              <div className="relative flex-1 flex flex-col justify-center">
                {slides.map((slide, idx) => (
                  <div 
                    key={idx}
                    className={`transition-all duration-500 absolute inset-x-0 flex flex-col md:flex-row items-center gap-6 ${
                      idx === currentSlide 
                        ? "opacity-100 scale-100 translate-y-0" 
                        : "opacity-0 scale-95 translate-y-4 pointer-events-none"
                    }`}
                  >
                    {/* Art representation */}
                    <div className="w-full md:w-1/2 flex justify-center items-center relative h-40">
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/5 rounded-2xl blur-[1px]" />
                      <div className="z-10">{slide.art}</div>
                    </div>

                    {/* Content representation */}
                    <div className="w-full md:w-1/2 space-y-3.5 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-2">
                        {slide.icon}
                        <span className="text-[9.5px] font-bold text-slate-400 tracking-[0.15em] uppercase">{slide.badge}</span>
                      </div>
                      <h3 className="text-xl font-black tracking-tight text-white">{slide.title}</h3>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {slide.description}
                      </p>
                      
                      {/* Technical metric badges inside slide */}
                      <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
                        {slide.stats.map((stat, sIdx) => (
                          <div key={sIdx} className="bg-white/5 border border-white/5 rounded-lg px-2.5 py-1 text-[9px] font-mono">
                            <span className="text-slate-500 mr-1">{stat.label}:</span>
                            <span className="text-white font-bold">{stat.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
                <div className="flex gap-1.5">
                  {slides.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentSlide ? "w-6 bg-red-600" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={handlePrevSlide}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-95 transition"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button 
                    onClick={handleNextSlide}
                    className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 active:scale-95 transition"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

            </div>

            {/* Diagnostic Link Rate Banner under Slider */}
            <div className="glass-panel rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-black/45">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-600/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                  <Activity size={16} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="text-[10.5px] font-bold">Encrypted Telemetry Synced</h4>
                  <p className="text-[8.5px] text-slate-400 font-mono">SECURE LINK · SSL_AES_256</p>
                </div>
              </div>
              <button 
                onClick={() => router.push("/login")}
                className="text-[9px] font-bold text-red-500 hover:text-red-400 hover:underline uppercase tracking-wider"
              >
                Access Console &rarr;
              </button>
            </div>

          </div>

        </div>
      </main>

      {/* 4. Footer */}
      <footer className="relative z-10 w-full p-4 sm:p-6 border-t border-white/5 bg-slate-950/80 backdrop-blur-md text-center text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-red-500" />
            <span>ISO/IEC 27001 Certified System Operations</span>
          </div>
          <span>&copy; {new Date().getFullYear()} Mahindra Mitra. All rights reserved. Precision Telematics & Operations Network.</span>
        </div>
      </footer>
    </div>
  );
}
