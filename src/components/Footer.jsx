import React, { useState } from "react";
import { Home, Mail, Shield, Award, Heart, Send } from "lucide-react";

export default function Footer({ setActivePage }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Newsletter / Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Subscribe to our newsletter</h3>
            <p className="text-slate-400 text-sm max-w-md">
              Stay updated with premium student hostels, exclusive listing discounts, and campus relocation tips.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full max-w-md flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full pl-10 pr-4 py-3 bg-slate-800/80 border border-slate-700/60 rounded-xl text-sm focus:outline-none focus:border-brand-500 text-slate-100 transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-semibold rounded-xl text-sm transition-all flex items-center gap-1.5 shadow-lg shadow-brand-500/10 cursor-pointer"
            >
              {subscribed ? "Subscribed!" : "Subscribe"}
              <Send size={14} className={subscribed ? "animate-bounce" : ""} />
            </button>
          </form>
        </div>
        {subscribed && (
          <div className="mt-3 text-center lg:text-right text-emerald-400 text-sm font-medium animate-pulse">
            Awesome! You have successfully subscribed to our newsletter list.
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <button
              onClick={() => setActivePage("landing")}
              className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight focus:outline-none"
            >
              <div className="bg-brand-500 text-white p-2 rounded-xl">
                <Home size={18} className="stroke-[2.5]" />
              </div>
              <span>Find My Hostel</span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed">
              Find My Hostel is a premium search and booking engine designed specifically for modern students and co-living seekers. Beautiful spaces, verified listings.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <span className="p-2 bg-slate-800/80 hover:bg-brand-500/20 hover:text-brand-400 rounded-lg cursor-pointer transition-colors text-xs font-bold uppercase">
                FB
              </span>
              <span className="p-2 bg-slate-800/80 hover:bg-brand-500/20 hover:text-brand-400 rounded-lg cursor-pointer transition-colors text-xs font-bold uppercase">
                TW
              </span>
              <span className="p-2 bg-slate-800/80 hover:bg-brand-500/20 hover:text-brand-400 rounded-lg cursor-pointer transition-colors text-xs font-bold uppercase">
                IG
              </span>
              <span className="p-2 bg-slate-800/80 hover:bg-brand-500/20 hover:text-brand-400 rounded-lg cursor-pointer transition-colors text-xs font-bold uppercase">
                LN
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => setActivePage("search")}
                  className="hover:text-white transition-colors"
                >
                  Search Hostels
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage("dashboard")}
                  className="hover:text-white transition-colors"
                >
                  List Your Hostel
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage("landing")}
                  className="hover:text-white transition-colors"
                >
                  How it works
                </button>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Student Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Policies / Trust */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Trust & Safety</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Shield size={16} className="text-brand-500 shrink-0" />
                <span>100% Verified Properties</span>
              </li>
              <li className="flex items-center gap-2">
                <Award size={16} className="text-indigo-400 shrink-0" />
                <span>Premium Quality Standards</span>
              </li>
              <li className="flex items-center gap-2">
                <Heart size={16} className="text-rose-400 shrink-0" />
                <span>24/7 Guest Support Desk</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Reach Us</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>📍 100 Main Street, London & Cape Town</li>
              <li>📧 support@findmyhostel.com</li>
              <li>📞 +44 20 7946 0958</li>
              <li>⏰ Mon - Fri: 9:00 AM - 6:00 PM</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Find My Hostel. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
