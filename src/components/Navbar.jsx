import React, { useState } from "react";
import { Home, Menu, X, User, LogOut, LayoutDashboard, PlusCircle } from "lucide-react";

export default function Navbar({ activePage, setActivePage, currentUser, onLogout, onOpenAuth }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "landing", label: "Home" },
    { id: "search", label: "Find Hostels" },
    { id: "dashboard", label: "Owner Dashboard" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setActivePage("landing");
                setIsOpen(false);
              }}
              className="flex items-center gap-2 text-brand-600 font-extrabold text-2xl tracking-tight focus:outline-none"
            >
              <div className="bg-brand-500 text-white p-2 rounded-xl shadow-md shadow-brand-500/20">
                <Home size={20} className="stroke-[2.5]" />
              </div>
              <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                Find My Hostel
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActivePage(link.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-brand-600 bg-brand-50/80"
                      : "text-slate-600 hover:text-brand-600 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Desktop User / Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-semibold text-slate-800">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                      {currentUser.role}
                    </p>
                  </div>
                </div>

                {currentUser.role === "host" && activePage !== "dashboard" && (
                  <button
                    onClick={() => setActivePage("dashboard")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-sm transition-all"
                  >
                    <LayoutDashboard size={16} />
                    Manage Listings
                  </button>
                )}

                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                  title="Sign Out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth("login")}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-all"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onOpenAuth("register")}
                  className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-bold shadow-md shadow-brand-500/10 transition-all hover:scale-[1.02]"
                >
                  Join Find My Hostel
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 focus:outline-none transition-all"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Drawer) */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md py-4 px-4 space-y-3 shadow-inner">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-semibold transition-all ${
                  activePage === link.id
                    ? "text-brand-600 bg-brand-50"
                    : "text-slate-600 hover:text-brand-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <hr className="border-slate-100" />

          {currentUser ? (
            <div className="space-y-2">
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-base">
                  {currentUser.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{currentUser.name}</p>
                  <p className="text-xs text-slate-500 font-semibold uppercase">{currentUser.role}</p>
                </div>
              </div>
              {currentUser.role === "host" && (
                <button
                  onClick={() => {
                    setActivePage("dashboard");
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold bg-brand-600 text-white"
                >
                  <LayoutDashboard size={16} />
                  Manage Listings
                </button>
              )}
              <button
                onClick={() => {
                  onLogout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-rose-600 bg-rose-50"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => {
                  onOpenAuth("login");
                  setIsOpen(false);
                }}
                className="w-full text-center py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  onOpenAuth("register");
                  setIsOpen(false);
                }}
                className="w-full text-center py-2.5 rounded-xl text-sm font-bold bg-brand-600 text-white shadow-md shadow-brand-500/10"
              >
                Join Find My Hostel
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
