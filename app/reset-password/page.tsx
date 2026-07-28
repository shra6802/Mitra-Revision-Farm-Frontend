"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { 
  Lock, 
  ArrowLeft, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Cpu,
  User
} from "lucide-react";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams ? searchParams.get("token") : null;
  const router = useRouter();

  // Form Inputs
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Show/Hide Password States
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // General States
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  // Track mouse coordinates on window to create realistic 3D parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      setMouseCoords({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setNewPassword(val);
    
    // Strength checker algorithm
    let strength = 0;
    if (val.length >= 6) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;
    setPasswordStrength(strength);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please verify both fields.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSuccess("Password has been successfully updated (Simulated)! Redirecting to login portal...");
    setNewPassword("");
    setConfirmPassword("");
    setUsernameOrEmail("");
    setCurrentPassword("");
    setTimeout(() => {
      router.push("/login");
    }, 2500);
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen w-screen flex items-center justify-center bg-slate-950 font-sans overflow-hidden p-4 sm:p-6 md:p-8">
      {/* CSS Keyframes & Styles */}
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
        .animate-blob-1 { animation: blob-spin 25s infinite linear; }
        .animate-blob-2 { animation: blob-spin-reverse 30s infinite linear; }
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

      {/* 1. Backdrop Image Parallax */}
      <div 
        className="absolute inset-0 z-0 select-none pointer-events-none transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.03) translate3d(${mouseCoords.x * 12}px, ${mouseCoords.y * 12}px, 0)` }}
      >
        <img
          src="/farmers_orchard.png"
          alt="Mahindra Mitra Agriculture Orchard Backdrop"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/65 via-transparent to-slate-950/30" />
      </div>

      {/* 2. Glow Blobs */}
      <div 
        className="absolute top-[15%] left-[25%] w-[380px] h-[380px] bg-red-600/10 rounded-full blur-[110px] pointer-events-none animate-blob-1 z-0 transition-transform duration-500 ease-out"
        style={{ transform: `translate3d(${mouseCoords.x * -50}px, ${mouseCoords.y * -50}px, 0)` }}
      />
      <div 
        className="absolute bottom-[15%] right-[25%] w-[450px] h-[450px] bg-emerald-600/10 rounded-full blur-[130px] pointer-events-none animate-blob-2 z-0 transition-transform duration-500 ease-out"
        style={{ transform: `translate3d(${mouseCoords.x * 40}px, ${mouseCoords.y * 40}px, 0)` }}
      />

      {/* 3. Reset Card */}
      <div className="relative z-10 w-full max-w-md glass-card rounded-[32px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)] overflow-hidden p-8 sm:p-10 flex flex-col text-white transition-all duration-300">
        
        {/* Header Branding */}
        <div className="flex justify-between items-center text-[10px] text-slate-400 mb-6">
          <span className="font-bold text-red-500 uppercase tracking-widest text-[8.5px]">
            {token ? "Connection Restoration" : "Credential Update"}
          </span>
          <span className="text-[8.5px] font-mono tracking-wider bg-white/5 border border-white/5 px-3 py-1 rounded-full flex items-center gap-1">
            <Cpu size={10} className="text-red-500" /> SECURE CONSOLE
          </span>
        </div>

        {/* Title */}
        <div className="space-y-1 text-center mb-6">
          <span className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">Operator Dashboard</span>
          <h2 className="text-2xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
            {token ? "Establish Credentials" : "Change Password"}
          </h2>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            {token 
              ? "Input a strong operator password to re-synchronize your security clearance." 
              : "Verify your email/username and current password to seed a new key."}
          </p>
        </div>

        {/* Feedback Alerts */}
        {error && (
          <div className="flex items-start gap-2.5 bg-red-950/40 border border-red-500/25 text-red-200 text-xs p-3.5 rounded-xl mb-4 animate-in fade-in duration-200">
            <AlertCircle size={15} className="shrink-0 text-red-500 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="flex items-start gap-2.5 bg-emerald-950/40 border border-emerald-500/25 text-emerald-200 text-xs p-3.5 rounded-xl mb-4 animate-in fade-in duration-200">
            <CheckCircle2 size={15} className="shrink-0 text-emerald-500 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email / Username (Only in Change mode) */}
          {!token && (
            <div className="space-y-1">
              <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Email or Username</label>
              <div className="relative group/input">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                  <User className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={15} />
                  <input
                    type="text"
                    required
                    disabled={isLoading || success !== ""}
                    placeholder="operator@gmail.com or username"
                    value={usernameOrEmail}
                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                    className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Current Password (Only in Change mode) */}
          {!token && (
            <div className="space-y-1">
              <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Current Password</label>
              <div className="relative group/input">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
                <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                  <Lock className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={15} />
                  <input
                    type={showCurrentPass ? "text" : "password"}
                    required
                    disabled={isLoading || success !== ""}
                    placeholder="Current Password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0 pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPass(!showCurrentPass)}
                    className="absolute right-3 text-slate-400 hover:text-white transition"
                  >
                    {showCurrentPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* New Password */}
          <div className="space-y-1">
            <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">New Password</label>
            <div className="relative group/input">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
              <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                <Lock className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={15} />
                <input
                  type={showNewPass ? "text" : "password"}
                  required
                  disabled={isLoading || success !== ""}
                  placeholder="New Password (min 6 chars)"
                  value={newPassword}
                  onChange={handlePasswordChange}
                  className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0 pr-8"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-3 text-slate-400 hover:text-white transition"
                >
                  {showNewPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Strength indicator */}
            {newPassword.length > 0 && (
              <div className="space-y-1 pt-1.5 animate-in fade-in duration-200">
                <div className="flex justify-between items-center text-[8.5px] font-bold tracking-wider uppercase">
                  <span className="text-slate-400">Security Index:</span>
                  <span className={
                    passwordStrength === 1 ? "text-red-500" :
                    passwordStrength === 2 ? "text-orange-400" :
                    passwordStrength === 3 ? "text-yellow-400" : "text-emerald-400"
                  }>
                    {passwordStrength === 1 ? "Weak" :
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

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest">Confirm Password</label>
            <div className="relative group/input">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 to-red-600/0 group-focus-within/input:from-red-600/10 group-focus-within/input:to-red-700/10 rounded-xl blur-[2px] transition-all duration-300 pointer-events-none" />
              <div className="relative flex items-center bg-slate-950/40 border border-white/10 rounded-xl px-3.5 py-2.5 transition-all duration-300 group-focus-within/input:border-red-500/40 group-focus-within/input:bg-slate-950/60">
                <Lock className="text-slate-400 group-focus-within/input:text-red-500 transition-colors mr-3" size={15} />
                <input
                  type={showConfirmPass ? "text" : "password"}
                  required
                  disabled={isLoading || success !== ""}
                  placeholder="Re-enter New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-0 p-0 pr-8"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-3 text-slate-400 hover:text-white transition"
                >
                  {showConfirmPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || success !== ""}
            className="shimmer-btn w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-red-800 disabled:to-red-900 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-600/25 active:scale-[0.99] transition duration-150 flex items-center justify-center gap-2 text-xs uppercase tracking-widest mt-6"
          >
            {isLoading ? "Updating Credentials..." : "Apply New Password"}
          </button>
        </form>

        {/* Back link */}
        <div className="mt-6 text-center border-t border-white/5 pt-4">
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-slate-400 hover:text-white transition uppercase tracking-wider"
          >
            <ArrowLeft size={14} className="text-red-500" /> Back to Sign In
          </button>
        </div>

        {/* Bottom ISO details */}
        <div className="flex items-center gap-2.5 p-3 bg-slate-950/50 border border-white/5 rounded-xl text-[9px] text-slate-400 mt-6 backdrop-blur-md">
          <ShieldCheck size={14} className="text-red-500 shrink-0" />
          <span>Telemetry credentials encrypted and hashed via SHA-256 protocols.</span>
        </div>

      </div>
    </div>
  );
}

export default function ResetPassword() {
  return (
    <Suspense fallback={<div className="min-h-screen w-screen bg-slate-950 text-white flex items-center justify-center">Loading connection...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
