"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { login, register } from "@/lib/api";
import { 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ArrowLeft, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Globe, 
  Activity, 
  Wifi, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Cpu, 
  Info,
  Droplets,
  Layers
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false); // Toggle slide
  const [activeTab, setActiveTab] = useState<"login" | "register" | "forgot">("login");
  const [isMobile, setIsMobile] = useState(false);
  
  // Login Form Inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  
  // Register Form Inputs
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0); // 0 to 4
  
  // Forgot Password Input
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetLink, setResetLink] = useState("");

  // Feedback State
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mouse Parallax Coordinates
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  // Track mouse coordinates on window to create realistic 3D parallax
  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
    
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      setMouseCoords({ x, y });
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setRegPassword(val);
    
    // Quick strength checker algorithm
    let strength = 0;
    if (val.length >= 6) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    setPasswordStrength(strength);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setError("Please fill in both email and password.");
      return;
    }
    
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await login(loginEmail, loginPassword);
      setSuccess("Login successful! Accessing console...");
      window.location.href = "/dashboard";
    } catch (err: any) {
      setError(err.message || "Invalid email address or password combination.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regUsername || !regMobile || !regPassword) {
      setError("Please fill in all registration fields.");
      return;
    }

    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await register({
        username: regUsername,
        password: regPassword,
        email: regEmail,
        mobile: regMobile,
        full_name: regName,
        role: "customer"
      });

      setSuccess("Account registered successfully! You can now log in.");
      setActiveTab("login");
      setIsSignUp(false);
      setLoginEmail(regEmail);
      
      // Reset inputs
      setRegName("");
      setRegEmail("");
      setRegUsername("");
      setRegMobile("");
      setRegPassword("");
      setPasswordStrength(0);
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setResetLink("");
    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!forgotEmail.includes("@")) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    setSuccess(`A password reset link has been dispatched to ${forgotEmail} (Simulated for demo).`);
    setResetLink(`/reset-password?token=mock-telemetry-token-12345`);
    setForgotEmail("");
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center bg-slate-950 font-sans overflow-hidden p-4 sm:p-6 md:p-8">
      {/* CSS Keyframes for Interactive Graphics */}
      <style>{`
        @keyframes blob-spin {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          33% { transform: translate(40px, -60px) scale(1.15) rotate(120deg); }
          66% { transform: translate(-40px, 30px) scale(0.9) rotate(240deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(360deg); }
        }
        @keyframes blob-spin-reverse {
          0% { transform: translate(0px, 0px) scale(1) rotate(360deg); }
          33% { transform: translate(-50px, 50px) scale(0.85) rotate(240deg); }
          66% { transform: translate(40px, -40px) scale(1.1) rotate(120deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        @keyframes float-drone {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes float-widget {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes spin-rotor {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes laser-sweep {
          0%, 100% { transform: translateY(0%); opacity: 0.15; }
          50% { transform: translateY(85px); opacity: 0.7; }
        }
        @keyframes shimmer-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes wave-flow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -40; }
        }
        @keyframes radar-pulse {
          0% { r: 10px; opacity: 0.8; }
          100% { r: 75px; opacity: 0; }
        }
        @keyframes float-seed {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-20px) rotate(30deg) scale(1.15); }
        }
        .animate-blob-1 { animation: blob-spin 25s infinite linear; }
        .animate-blob-2 { animation: blob-spin-reverse 30s infinite linear; }
        .animate-blob-3 { animation: blob-spin 20s infinite linear alternate; }
        .animate-drone { animation: float-drone 6s infinite ease-in-out; }
        .animate-widget { animation: float-widget 4s infinite ease-in-out; }
        .animate-rotor { animation: spin-rotor 0.8s infinite linear; transform-origin: center; }
        .animate-rotor-slow { animation: spin-rotor 6s infinite linear; transform-origin: center; }
        .animate-laser { animation: laser-sweep 4s infinite ease-in-out; }
        .animate-wave { stroke-dasharray: 8 4; animation: wave-flow 3s infinite linear; }
        .animate-radar { animation: radar-pulse 3s infinite cubic-bezier(0.2, 0.8, 0.2, 1); transform-origin: center; }
        .animate-seed-1 { animation: float-seed 12s infinite ease-in-out; }
        .animate-seed-2 { animation: float-seed 16s infinite ease-in-out; }
        .animate-seed-3 { animation: float-seed 14s infinite ease-in-out; }
        
        .glass-card {
          background: rgba(8, 13, 28, 0.25);
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .shimmer-btn {
          position: relative;
          overflow: hidden;
        }
        .shimmer-btn::after {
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
        .shimmer-btn:hover::after {
          animation: shimmer-sweep 1.2s ease-out forwards;
        }
      `}</style>

      {/* 1. ORIGINAL BACKDROP IMAGE (100% VISIBLE WITH DYNAMIC PARALLAX) */}
      <div 
        className="absolute inset-0 z-0 select-none pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.03) translate3d(${mouseCoords.x * 12}px, ${mouseCoords.y * 12}px, 0)` }}
      >
        <img
          src="/farmers_orchard.png"
          alt="Mahindra Mitra Agriculture Orchard Backdrop"
          className="h-full w-full object-cover object-center"
        />
        {/* Transparent glass shades for visual protection */}
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/65 via-transparent to-slate-950/30" />
      </div>

      {/* 2. REALISTIC INTERACTIVE MAP PINS (Floating on crop landscape) */}
      <div 
        className="absolute top-[18%] left-[7%] hidden xl:flex items-center gap-2 bg-slate-950/45 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md transition-transform duration-300 pointer-events-none"
        style={{ transform: `translate3d(${mouseCoords.x * -25}px, ${mouseCoords.y * -25}px, 0)` }}
      >
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </div>
        <span className="text-[9.5px] font-bold text-slate-300 font-mono tracking-wider">SPRAYER_NODE_04: ACTIVE</span>
      </div>

      <div 
        className="absolute bottom-[22%] right-[5%] hidden xl:flex items-center gap-2 bg-slate-950/45 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md transition-transform duration-300 pointer-events-none"
        style={{ transform: `translate3d(${mouseCoords.x * -35}px, ${mouseCoords.y * -35}px, 0)` }}
      >
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </div>
        <span className="text-[9.5px] font-bold text-slate-300 font-mono tracking-wider">TELEM_UPLINK: 99.4%</span>
      </div>

      <div 
        className="absolute top-[28%] right-[9%] hidden xl:flex items-center gap-2 bg-slate-950/45 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md transition-transform duration-300 pointer-events-none"
        style={{ transform: `translate3d(${mouseCoords.x * -18}px, ${mouseCoords.y * -18}px, 0)` }}
      >
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
        </div>
        <span className="text-[9.5px] font-bold text-slate-300 font-mono tracking-wider">SOIL_MOIST: OPTIMAL</span>
      </div>

      {/* 3. DYNAMIC AMBIENT GLOW BLOBS (Spins behind the card) */}
      <div 
        className="absolute top-[15%] left-[25%] w-[380px] h-[380px] bg-red-600/10 rounded-full blur-[110px] pointer-events-none animate-blob-1 z-0 transition-transform duration-500 ease-out"
        style={{ transform: `translate3d(${mouseCoords.x * -50}px, ${mouseCoords.y * -50}px, 0)` }}
      />
      <div 
        className="absolute bottom-[15%] right-[25%] w-[450px] h-[450px] bg-emerald-600/10 rounded-full blur-[130px] pointer-events-none animate-blob-2 z-0 transition-transform duration-500 ease-out"
        style={{ transform: `translate3d(${mouseCoords.x * 40}px, ${mouseCoords.y * 40}px, 0)` }}
      />

      {/* 4. FLOATING LEAF/POLLEN VECTORS */}
      <svg className="absolute w-10 h-10 text-emerald-500/10 fill-emerald-500/5 pointer-events-none select-none animate-seed-1" viewBox="0 0 24 24" style={{ top: '10%', left: '15%' }}>
        <path d="M12 2C6.48 2 2 6.48 2 12c0 2.2.72 4.22 1.94 5.86L12 22l8.06-4.14C21.28 16.22 22 14.2 22 12c0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      </svg>
      <svg className="absolute w-14 h-14 text-amber-500/10 fill-amber-500/5 pointer-events-none select-none animate-seed-2" viewBox="0 0 24 24" style={{ bottom: '10%', left: '20%' }}>
        <path d="M12 2C6.48 2 2 6.48 2 12c0 2.2.72 4.22 1.94 5.86L12 22l8.06-4.14C21.28 16.22 22 14.2 22 12c0-5.52-4.48-10-10-10zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      </svg>

      {/* 5. MAIN GLASSMORPHIC CARD CONTAINER */}
      <div className="relative z-10 w-full max-w-5xl lg:h-[680px] min-h-[600px] glass-card rounded-[36px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col lg:flex-row text-white transition-all duration-300">
        
        {/* ==================== LEFT AREA (FORM CAROUSEL - LOGIN & REGISTER) ==================== */}
        <div className="w-full lg:w-full overflow-hidden relative min-h-[580px] lg:min-h-0 flex flex-col">
          
          <div 
            className="w-[200%] lg:w-full h-full flex transition-transform duration-[850ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{ transform: `translate3d(${isSignUp && isMobile ? '-50%' : '0%'}, 0, 0)` }}
          >
            {/* -------------------- FORM 1: SIGN IN FORM -------------------- */}
            <div className="w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-12 relative h-full">
              
              {/* Header Badging */}
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span className="font-bold text-red-500 uppercase tracking-widest text-[8.5px]">Operator Login</span>
                <span className="text-[8.5px] font-mono tracking-wider bg-white/5 border border-white/5 px-3 py-1 rounded-full">SECURE PORTAL</span>
              </div>

              {/* Main Login Form Area */}
              <div className="my-auto py-6 space-y-6">
                
                {/* Sliding Switch Pill Selector (Top Selector) */}
                <div className="relative flex p-1 bg-white/5 border border-white/10 rounded-full w-60 mx-auto">
                  <div 
                    className="absolute top-1 bottom-1 bg-gradient-to-r from-red-600 to-red-700 rounded-full transition-all duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                    style={{
                      left: '4px',
                      width: 'calc(50% - 6px)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(false); setActiveTab("login"); setError(""); setSuccess(""); }}
                    className="relative z-10 w-1/2 py-1.5 text-[10.5px] font-black uppercase tracking-widest text-white"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(true); setActiveTab("register"); setError(""); setSuccess(""); }}
                    className="relative z-10 w-1/2 py-1.5 text-[10.5px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition"
                  >
                    Register
                  </button>
                </div>

                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">Operator Dashboard</span>
                  <h2 className="text-2xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">Welcome Back</h2>
                </div>

                {/* Alerts */}
                {error && activeTab === "login" && (
                  <div className="flex items-start gap-2.5 bg-red-950/40 border border-red-500/20 text-red-200 text-xs p-3.5 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                    <AlertCircle size={15} className="shrink-0 text-red-500 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
                {success && activeTab === "login" && (
                  <div className="flex items-start gap-2.5 bg-emerald-950/40 border border-emerald-500/20 text-emerald-200 text-xs p-3.5 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-500 mt-0.5" />
                    <span>{success}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Email Address or Username</label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                      <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                        <Mail className="text-slate-400 group-focus-within/input:text-red-500 group-focus-within/input:scale-105 transition-all duration-200 mr-3" size={15} />
                        <input
                          type="text"
                          required
                          placeholder="operator@mahindramitra.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                      <button
                        type="button"
                        onClick={() => { setActiveTab("forgot"); setError(""); setSuccess(""); setResetLink(""); }}
                        className="text-[9.5px] font-bold text-red-500 hover:text-red-400 transition hover:underline tracking-wider uppercase"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative group/input">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                      <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                        <Lock className="text-slate-400 group-focus-within/input:text-red-500 group-focus-within/input:scale-105 transition-all duration-200 mr-3" size={15} />
                        <input
                          type={showLoginPass ? "text" : "password"}
                          required
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0 pr-8"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPass(!showLoginPass)}
                          className="absolute right-3 text-slate-400 hover:text-white transition"
                        >
                          {showLoginPass ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="shimmer-btn w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-red-800 disabled:to-red-900 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-600/25 active:scale-[0.99] transition duration-150 flex items-center justify-center gap-2 text-xs uppercase tracking-widest mt-6"
                  >
                    {isLoading ? "Signing In..." : "Sign In"}
                  </button>
                </form>

                {/* Mobile Registration Switcher */}
                <div className="text-center lg:hidden bg-white/5 border border-white/5 p-3 rounded-xl">
                  <span className="text-xs text-slate-400 font-medium">New Operator? </span>
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(true); setActiveTab("register"); setError(""); setSuccess(""); }}
                    className="text-xs font-bold text-red-500 hover:text-red-400 hover:underline transition"
                  >
                    Create Account
                  </button>
                </div>
              </div>

              {/* ELEGANT SLIDE-UP FORGOT PASSWORD DRAWER */}
              <div 
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 flex flex-col justify-between z-30 transition-transform duration-500 ease-in-out"
                style={{ transform: `translate3d(0, ${activeTab === "forgot" ? "0%" : "100%"}, 0)` }}
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <button
                    type="button"
                    onClick={() => { setActiveTab("login"); setError(""); setSuccess(""); setResetLink(""); }}
                    className="flex items-center gap-1.5 text-[9.5px] font-bold text-slate-400 hover:text-white transition uppercase tracking-wider"
                  >
                    <ArrowLeft size={14} className="text-red-500" />
                    Back to Sign In
                  </button>
                  <span className="text-[9px] font-black uppercase tracking-wider text-red-500">Secure Recovery</span>
                </div>

                <div className="space-y-5 my-auto">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black tracking-tight text-white bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Reset Password</h2>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                      Provide your profile's registered email address. We will dispatch a telemetry connection restoration bridge.
                    </p>
                  </div>

                  {error && activeTab === "forgot" && (
                    <div className="flex items-start gap-2.5 bg-red-950/40 border border-red-500/25 text-red-200 text-xs p-3.5 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                      <AlertCircle size={15} className="shrink-0 text-red-500 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}
                  {success && activeTab === "forgot" && (
                    <div className="flex items-start gap-2.5 bg-emerald-950/40 border border-emerald-500/25 text-emerald-200 text-xs p-3.5 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                      <CheckCircle2 size={15} className="shrink-0 text-emerald-500 mt-0.5" />
                      <span>{success}</span>
                    </div>
                  )}

                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                      <div className="relative group/input">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                        <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                          <Mail className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={15} />
                          <input
                            type="email"
                            required
                            placeholder="operator@mahindramitra.com"
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="shimmer-btn w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-red-800 disabled:to-red-900 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-600/25 transition duration-150 flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
                    >
                      {isLoading ? "Restoring..." : "Send Reset Bridge"}
                    </button>
                  </form>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => router.push("/reset-password")}
                      className="text-[10px] font-bold text-slate-400 hover:text-white hover:underline transition uppercase tracking-wider"
                    >
                      Know current password? Update it directly
                    </button>
                  </div>

                  {resetLink && (
                    <div className="mt-4 p-4 bg-red-950/30 border border-red-500/20 rounded-xl flex flex-col items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-[10px] text-red-200 uppercase tracking-widest text-center font-bold">
                        Development Telemetry Link Ready
                      </p>
                      <button
                        onClick={() => router.push(resetLink)}
                        className="w-full text-center py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition duration-150 flex items-center justify-center gap-2"
                      >
                        Launch Reset Console <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 p-3 bg-slate-950/50 border border-white/5 rounded-xl text-[9px] text-slate-400">
                  <ShieldCheck size={14} className="text-red-500" />
                  <span>Secure link active for 15 minutes only.</span>
                </div>
              </div>

            </div>

            {/* -------------------- FORM 2: REGISTRATION FORM -------------------- */}
            <div className="w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-12 relative h-full">
              
              {/* Header Badging */}
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span className="font-bold text-red-500 uppercase tracking-widest text-[8.5px]">Registration Suite</span>
                <span className="text-[8.5px] font-mono tracking-wider bg-white/5 border border-white/5 px-3 py-1 rounded-full">SECURE PORTAL</span>
              </div>

              {/* Form Scroll Wrapper for Registration */}
              <div className="my-auto py-2 space-y-4">
                
                {/* Sliding Switch Pill Selector */}
                <div className="relative flex p-1 bg-white/5 border border-white/10 rounded-full w-60 mx-auto">
                  <div 
                    className="absolute top-1 bottom-1 bg-gradient-to-r from-red-600 to-red-700 rounded-full transition-all duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                    style={{
                      left: 'calc(50% + 2px)',
                      width: 'calc(50% - 6px)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(false); setActiveTab("login"); setError(""); setSuccess(""); }}
                    className="relative z-10 w-1/2 py-1.5 text-[10.5px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(true); setActiveTab("register"); setError(""); setSuccess(""); }}
                    className="relative z-10 w-1/2 py-1.5 text-[10.5px] font-black uppercase tracking-widest text-white"
                  >
                    Register
                  </button>
                </div>

                <div className="space-y-1 text-center">
                  <span className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">New Profile Seeding</span>
                  <h2 className="text-2xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">Create Account</h2>
                </div>

                {/* Alerts */}
                {error && activeTab === "register" && (
                  <div className="flex items-start gap-2.5 bg-red-950/40 border border-red-500/25 text-red-200 text-xs p-3 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                    <AlertCircle size={15} className="shrink-0 text-red-500 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-2.5">
                  {/* Full Name */}
                  <div className="space-y-0.5">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                      <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3 py-1.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                        <User className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={14} />
                        <input
                          type="text"
                          required
                          placeholder="Amit Sharma"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-0.5">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                      <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3 py-1.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                        <Mail className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={14} />
                        <input
                          type="email"
                          required
                          placeholder="amit@gmail.com"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Username & Mobile Row */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Username</label>
                      <div className="relative group/input">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                        <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3 py-1.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                          <User className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-2.5" size={14} />
                          <input
                            type="text"
                            required
                            placeholder="amit_mitra"
                            value={regUsername}
                            onChange={(e) => setRegUsername(e.target.value)}
                            className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Mobile No</label>
                      <div className="relative group/input">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                        <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3 py-1.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                          <Phone className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-2.5" size={14} />
                          <input
                            type="tel"
                            required
                            placeholder="9876543210"
                            value={regMobile}
                            onChange={(e) => setRegMobile(e.target.value)}
                            className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Password Field & Strength Checker */}
                  <div className="space-y-0.5">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Password</label>
                    <div className="relative group/input">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                      <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-1.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                        <Lock className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={14} />
                        <input
                          type={showRegPass ? "text" : "password"}
                          required
                          placeholder="••••••••"
                          value={regPassword}
                          onChange={handlePasswordChange}
                          className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0 pr-8"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPass(!showRegPass)}
                          className="absolute right-3 text-slate-400 hover:text-white transition"
                        >
                          {showRegPass ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>

                    {/* Password Strength Meter */}
                    {regPassword.length > 0 && (
                      <div className="space-y-1 pt-1.5 animate-in fade-in duration-200">
                        <div className="flex justify-between items-center text-[8.5px] font-bold tracking-wider uppercase">
                          <span className="text-slate-400">Security Index:</span>
                          <span className={
                            passwordStrength === 1 ? "text-red-500" :
                            passwordStrength === 2 ? "text-orange-400" :
                            passwordStrength === 3 ? "text-yellow-400" : "text-emerald-400"
                          }>
                            {passwordStrength === 1 ? "Weak profile" :
                             passwordStrength === 2 ? "Vulnerable" :
                             passwordStrength === 3 ? "Acceptable" : "Secure Node"}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5 h-1">
                          {[1, 2, 3, 4].map((index) => (
                            <div 
                              key={index} 
                              className={`h-full rounded-full transition-all duration-300 ${
                                index <= passwordStrength 
                                  ? passwordStrength === 1 ? "bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]"
                                    : passwordStrength === 2 ? "bg-orange-400 shadow-[0_0_5px_rgba(251,146,60,0.5)]"
                                    : passwordStrength === 3 ? "bg-yellow-400 shadow-[0_0_5px_rgba(250,204,21,0.5)]"
                                    : "bg-emerald-400 shadow-[0_0_5px_rgba(52,211,153,0.5)]"
                                  : "bg-white/10"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="shimmer-btn w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-red-800 disabled:to-red-900 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-red-600/25 active:scale-[0.99] transition duration-150 mt-3 text-xs uppercase tracking-widest"
                  >
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </button>
                </form>

                {/* Mobile View Switcher */}
                <div className="text-center lg:hidden bg-white/5 border border-white/5 p-3 rounded-xl">
                  <span className="text-xs text-slate-400 font-medium">Already registered? </span>
                  <button
                    type="button"
                    onClick={() => { setIsSignUp(false); setActiveTab("login"); setError(""); setSuccess(""); }}
                    className="text-xs font-bold text-red-500 hover:text-red-400 hover:underline transition"
                  >
                    Sign In
                  </button>
                </div>
              </div>

              {/* Bottom Security Disclaimer */}
              <div className="flex items-center gap-2.5 p-3 bg-slate-950/50 border border-white/5 rounded-xl text-[9px] text-slate-400 backdrop-blur-md">
                <ShieldCheck size={14} className="text-red-500 shrink-0" />
                <span>Telemetry data comply fully with ISO/IEC 27001 transmission protocols.</span>
              </div>
            </div>

          </div>

        </div>

        {/* ==================== RIGHT AREA: DESKTOP SLIDING COVER PANEL ==================== */}
        <div 
          className={`hidden lg:flex absolute top-0 bottom-0 w-1/2 left-1/2 z-20 transition-all duration-[850ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden ${
            isSignUp ? "rounded-l-[35px]" : "rounded-r-[35px]"
          }`}
          style={{ transform: `translate3d(${isSignUp ? '-100%' : '0%'}, 0, 0)` }}
        >
          {/* Inner Parallax Viewport image shifts opposite of parent cover */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/farmers_orchard.png"
              alt="Mahindra Orchard Parallax Layer"
              className="absolute top-0 h-full w-[160%] max-w-none object-cover transition-transform duration-[850ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{
                transform: `scale(1.15) translate3d(${(isSignUp ? 12 : 0) + mouseCoords.x * 12}px, ${mouseCoords.y * 12}px, 0)`
              }}
            />
            {/* Glass colors to blend details and secure high text contrast */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-red-950/80 to-slate-950/90 mix-blend-multiply" />
            <div className="absolute inset-0 bg-slate-950/35" />
          </div>

          {/* Sliding Content Container */}
          <div className="relative w-full h-full flex flex-col justify-between p-12 text-center text-white z-30">
            
            {/* Mahindra Branding Twin Peaks Emblem */}
            <div className="flex flex-col items-center group">
              <div className="flex items-center justify-center bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-2.5 shadow-2xl shadow-red-600/35 hover:scale-105 transition-transform duration-300">
                {/* Official Twin Peaks Logo SVG Geometry */}
                <svg className="w-12 h-8 text-white" viewBox="0 0 100 70" fill="currentColor">
                  <defs>
                    <linearGradient id="peaks-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#fca5a5" />
                    </linearGradient>
                  </defs>
                  <path d="M 16 64 L 47 12 L 56 12 L 25 64 Z" fill="url(#peaks-grad)" />
                  <path d="M 84 64 L 53 12 L 44 12 L 75 64 Z" fill="url(#peaks-grad)" />
                </svg>
              </div>
              <h1 className="text-[19px] font-black tracking-[0.25em] mt-3.5 text-white">
                MAHINDRA <span className="text-red-500 font-light tracking-widest text-[16px]">MITRA</span>
              </h1>
            </div>

            {/* ILLUSTRATIVE GRAPHICS AREA (Interactive, animated vector widgets) */}
            <div 
              className="relative h-64 flex items-center justify-center transition-transform duration-300 ease-out"
              style={{ transform: `translate3d(${mouseCoords.x * -15}px, ${mouseCoords.y * -15}px, 0)` }}
            >
              
              {/* Illustration A: Precision Farm Drone Scan (Sign In mode) */}
              <div className={`absolute transition-all duration-[750ms] ${
                !isSignUp ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-10 pointer-events-none"
              }`}>
                <svg className="w-60 h-60 mx-auto" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer Orbit Rings */}
                  <circle cx="100" cy="100" r="85" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="70" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="55" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                  
                  {/* Telematics Radar Circle */}
                  <circle cx="100" cy="100" r="65" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1.5" className="animate-radar" />

                  {/* Wireframe Perspective Ground rows */}
                  <g transform="translate(0, 130)">
                    <path d="M 20 50 L 180 50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <path d="M 40 30 L 160 30" stroke="rgba(255,255,255,0.03)" strokeWidth="0.7" />
                    <path d="M 10 70 L 190 70" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" />
                    {/* Crop row indicators */}
                    <line x1="100" y1="20" x2="100" y2="70" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
                    <line x1="75" y1="20" x2="40" y2="70" stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1" />
                    <line x1="125" y1="20" x2="160" y2="70" stroke="rgba(16, 185, 129, 0.15)" strokeWidth="1" />
                  </g>

                  {/* Pulsing Target Beam */}
                  <polygon points="100,55 70,160 130,160" fill="url(#laser-gradient)" className="animate-laser" />

                  {/* Modern Agriculture Drone Illustration */}
                  <g className="animate-drone" transform="translate(0, -10)">
                    {/* Drone Arms */}
                    <path d="M 60 70 L 140 70" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 70 60 L 130 80" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
                    <path d="M 70 80 L 130 60" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
                    
                    {/* Rotors */}
                    <circle cx="60" cy="70" r="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <circle cx="140" cy="70" r="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <ellipse cx="60" cy="70" rx="14" ry="2" fill="none" stroke="#fff" strokeWidth="1.5" className="animate-rotor" />
                    <ellipse cx="140" cy="70" rx="14" ry="2" fill="none" stroke="#fff" strokeWidth="1.5" className="animate-rotor" />

                    {/* Central Unit Core */}
                    <rect x="86" y="55" width="28" height="30" rx="8" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                    {/* Glowing LED status */}
                    <circle cx="100" cy="70" r="4" fill="#ef4444" className="animate-pulse" />
                    
                    {/* Sprayer Jet nozzles underneath */}
                    <path d="M 92 85 L 90 92 M 108 85 L 110 92" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                  </g>

                  {/* HUD Diagnostic Text */}
                  <g transform="translate(130, 40)">
                    <rect x="0" y="0" width="54" height="15" rx="3.5" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                    <text x="6" y="10" fill="#38bdf8" fontSize="6.5" fontWeight="bold" fontFamily="monospace">DRN-M4: LOCK</text>
                  </g>

                  <g transform="translate(18, 90)">
                    <rect x="0" y="0" width="58" height="15" rx="3.5" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                    <text x="6" y="10" fill="#10b981" fontSize="6.5" fontWeight="bold" fontFamily="monospace">FLOW: 94L/H</text>
                  </g>

                  <defs>
                    <linearGradient id="laser-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0} />
                      <stop offset="40%" stopColor="#ef4444" stopOpacity={0.12} />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity={0.45} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Illustration B: Smart Seeder Glass Pod & Analytics Chart (Register mode) */}
              <div className={`absolute transition-all duration-[750ms] ${
                isSignUp ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-10 pointer-events-none"
              }`}>
                <svg className="w-60 h-60 mx-auto" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Concentric grids */}
                  <rect x="40" y="40" width="120" height="120" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <circle cx="100" cy="100" r="75" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1" strokeDasharray="5 5" className="animate-rotor-slow" />

                  {/* Seed Pod Base */}
                  <ellipse cx="100" cy="140" rx="35" ry="12" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                  
                  {/* Plant Sprout Growth */}
                  <g className="animate-pulse" style={{ animationDuration: '4s' }}>
                    {/* Stem */}
                    <path d="M 100 135 Q 98 100, 105 75" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                    
                    {/* Left Leaf */}
                    <path d="M 99 112 C 85 110, 78 95, 99 100 Z" fill="#10b981" opacity="0.85" />
                    <circle cx="85" cy="102" r="3" fill="#34d399" className="animate-ping" style={{ animationDuration: '2s' }} />
                    
                    {/* Right Leaf */}
                    <path d="M 101 95 C 115 90, 122 80, 103 86 Z" fill="#10b981" opacity="0.95" />
                  </g>

                  {/* Glass dome outline */}
                  <path d="M 65 140 C 65 80, 135 80, 135 140" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="300" strokeDashoffset="0" />

                  {/* Flow chart overlay */}
                  <path d="M 45 130 Q 60 100, 80 120 T 120 90 T 155 110" stroke="#34d399" strokeWidth="2.5" fill="none" strokeLinecap="round" className="animate-wave" />
                  
                  {/* Floating Analytics Widgets */}
                  <g transform="translate(132, 70)">
                    <rect x="0" y="0" width="54" height="24" rx="4" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                    <text x="6" y="9" fill="#94a3b8" fontSize="5.5" fontWeight="bold">HUMIDITY</text>
                    <text x="6" y="19" fill="#10b981" fontSize="9.5" fontWeight="black" fontFamily="sans-serif">62.8%</text>
                  </g>

                  <g transform="translate(12, 115)">
                    <rect x="0" y="0" width="48" height="24" rx="4" fill="rgba(15, 23, 42, 0.85)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                    <text x="6" y="9" fill="#94a3b8" fontSize="5.5" fontWeight="bold">PH INDEX</text>
                    <text x="6" y="19" fill="#fbbf24" fontSize="9.5" fontWeight="black" fontFamily="sans-serif">6.85 pH</text>
                  </g>
                </svg>
              </div>

            </div>

            {/* SLIDING CONTEXT MESSAGE MODULE */}
            <div className="relative h-32 flex items-center justify-center">
              {/* Message A: Prompts for register */}
              <div className={`absolute inset-x-0 transition-all duration-[600ms] flex flex-col items-center space-y-3.5 ${
                !isSignUp ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95 pointer-events-none"
              }`}>
                <span className="px-2.5 py-0.5 bg-red-600/15 border border-red-500/35 rounded-full text-[8px] font-bold text-red-400 tracking-[0.2em] uppercase backdrop-blur-md">
                  Precision Spraying Network
                </span>
                <h3 className="text-lg font-black tracking-tight">New operator on site?</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[270px] mx-auto">
                  Set up your operator profile to begin streaming coordinates and sensor packets directly to smart machines.
                </p>
              </div>

              {/* Message B: Prompts for login */}
              <div className={`absolute inset-x-0 transition-all duration-[600ms] flex flex-col items-center space-y-3.5 ${
                isSignUp ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95 pointer-events-none"
              }`}>
                <span className="px-2.5 py-0.5 bg-emerald-600/15 border border-emerald-500/35 rounded-full text-[8px] font-bold text-emerald-400 tracking-[0.2em] uppercase backdrop-blur-md">
                  Operator Telemetry Port
                </span>
                <h3 className="text-lg font-black tracking-tight">Connect to Mitra nodes</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[270px] mx-auto">
                  Already hold registered telemetry access keys? Securely authenticate to govern active field machines.
                </p>
              </div>
            </div>

            {/* LIVE STREAM STATUS WIDGET */}
            <div className="animate-widget bg-slate-950/60 border border-white/10 backdrop-blur-md rounded-2xl p-4.5 space-y-3 max-w-xs mx-auto text-left shadow-lg shadow-black/45">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </div>
                  <span className="text-[8.5px] font-black uppercase tracking-wider text-emerald-400 font-mono">Telematic Synced</span>
                </div>
                <span className="text-[7.5px] text-slate-500 font-mono font-bold tracking-wider">MITRA-SECURE-COMMS</span>
              </div>
              <div className="grid grid-cols-2 gap-3.5 text-[9.5px] text-slate-300 font-medium">
                <div className="flex items-center gap-1.5">
                  <Activity size={12} className="text-slate-400 animate-pulse" />
                  <span>42 Sprayers Active</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wifi size={12} className="text-slate-400" />
                  <span>99.4% Link Rate</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}