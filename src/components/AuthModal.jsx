import React, { useState } from "react";
import { X, Mail, Lock, User, Phone, CheckCircle } from "lucide-react";

export default function AuthModal({ type, onClose, onLoginSuccess }) {
  const [authMode, setAuthMode] = useState(type); // 'login' | 'register'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("guest"); // 'guest' | 'host'
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Setup simulated user details
    const userData = {
      email,
      name: authMode === "login" ? (email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1)) : name,
      role: authMode === "login" ? (email.includes("host") ? "host" : "guest") : role
    };

    onLoginSuccess(userData);
    onClose();
  };

  const autofillDemoUser = (userType) => {
    if (userType === "guest") {
      setEmail("john.doe@gmail.com");
      setPassword("password123");
    } else {
      setEmail("host.manager@findmyhostel.com");
      setPassword("hostpass456");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden">
        {/* Banner header decoration */}
        <div className="bg-gradient-to-r from-brand-600 to-indigo-600 px-6 py-8 text-white text-center space-y-1 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
          <h2 className="text-2xl font-black tracking-tight">
            {authMode === "login" ? "Welcome Back" : "Join Find My Hostel"}
          </h2>
          <p className="text-brand-100 text-xs font-semibold">
            {authMode === "login"
              ? "Access your bookings and properties."
              : "Discover verified co-living properties near you."}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {authMode === "register" && (
              <>
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Full Name</label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3 text-slate-400" size={16} />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl text-xs focus:outline-none font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Phone Number</label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-3 text-slate-400" size={16} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl text-xs focus:outline-none font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Role Picker */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Join As</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole("guest")}
                      className={`py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                        role === "guest"
                          ? "bg-brand-50 border-brand-200 text-brand-700"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Traveler / Student
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("host")}
                      className={`py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                        role === "host"
                          ? "bg-brand-50 border-brand-200 text-brand-700"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      Hostel Owner
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 text-slate-400" size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl text-xs focus:outline-none font-medium"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 text-slate-400" size={16} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl text-xs focus:outline-none font-medium"
                  required
                />
              </div>
            </div>

            {authMode === "login" && (
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 accent-brand-600"
                  />
                  <span>Remember Me</span>
                </label>
                <a href="#" className="text-brand-600 hover:underline">Forgot Password?</a>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs shadow-md shadow-brand-500/10 cursor-pointer"
            >
              {authMode === "login" ? "Sign In" : "Sign Up & Create Account"}
            </button>
          </form>

          {/* Demonstration Quick Fill Accounts */}
          {authMode === "login" && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                Quick-Fill Demo Accounts
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => autofillDemoUser("guest")}
                  className="py-1.5 px-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600"
                >
                  Fill Guest (Traveler)
                </button>
                <button
                  type="button"
                  onClick={() => autofillDemoUser("host")}
                  className="py-1.5 px-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600"
                >
                  Fill Host (Owner)
                </button>
              </div>
            </div>
          )}

          <div className="text-center text-xs font-semibold text-slate-500">
            {authMode === "login" ? (
              <span>
                Don't have an account?{" "}
                <button
                  onClick={() => setAuthMode("register")}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Create one now
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button
                  onClick={() => setAuthMode("login")}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Log In
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
