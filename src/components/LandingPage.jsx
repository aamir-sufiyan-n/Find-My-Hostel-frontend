import React, { useState } from "react";
import { Search, Shield, Utensils, CreditCard, ArrowRight, Star, MapPin, Users, Heart } from "lucide-react";

export default function LandingPage({ hostels, onSearch, onSelectHostel, setActivePage }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
    setActivePage("search");
  };

  // Select 3 top-rated hostels as featured
  const featuredHostels = [...hostels]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const benefits = [
    {
      icon: <Shield className="w-8 h-8 text-brand-600" />,
      title: "Verified Hostels",
      description: "Every property undergoes a rigorous check to guarantee safety, high-speed internet, and cleanliness."
    },
    {
      icon: <Utensils className="w-8 h-8 text-brand-600" />,
      title: "Meal Plans included",
      description: "Hostels with clean kitchens, professional cooks, and home-style nutritious food menus."
    },
    {
      icon: <CreditCard className="w-8 h-8 text-brand-600" />,
      title: "Flexible Bookings",
      description: "Reserve your dorm bed or private studio loft instantly with a small secure advance deposit."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Medical Student, Year 2",
      imageText: "SJ",
      stars: 5,
      comment: "The check-in process was extremely simple. Having a verified co-working room inside the hostel has saved my midterms. The food is also super healthy!"
    },
    {
      name: "Michael Green",
      role: "Engineering Student, Year 1",
      imageText: "MG",
      stars: 5,
      comment: "Verified hostel gave me and my parents peace of mind. High-speed Wi-Fi, laundry service, and close to campus. Best co-living platform ever."
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-50 to-indigo-50/50 py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background blobs for premium decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl -mr-20 -mt-20 -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl -ml-20 -mb-20 -z-10"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-100/60 border border-brand-200 text-brand-700 rounded-full text-xs font-bold uppercase tracking-wider">
              <span className="flex h-2 h-2 w-2 rounded-full bg-brand-500 animate-ping"></span>
              100% verified student housing
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Find your home <br />
              <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                away from home
              </span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Connecting students and modern travelers with safe, verified, and affordable hostel accommodations. Focus on your studies and journey, we'll handle the rest.
            </p>

            {/* Hero Search Box */}
            <form onSubmit={handleSubmit} className="max-w-md lg:max-w-xl bg-white p-2.5 rounded-2xl shadow-xl shadow-slate-100 border border-slate-100 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 relative flex items-center">
                <MapPin className="absolute left-3 text-slate-400 shrink-0" size={20} />
                <input
                  type="text"
                  placeholder="Search city (e.g. Kochi, Trivandrum, Kozhikode)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-transparent rounded-xl text-sm focus:outline-none placeholder-slate-400 font-medium text-slate-800"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shadow-md shadow-brand-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search size={18} />
                Search Hostels
              </button>
            </form>

            {/* Quick stats tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
                <Users size={14} className="text-brand-500" />
                <span>10,000+ Students</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/60 px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
                <Shield size={14} className="text-emerald-500" />
                <span>Fully Secured Sites</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white/60">
              <img
                src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"
                alt="Student using laptop in a cozy premium hostel dorm room"
                className="w-full h-full object-cover"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center shrink-0">
                  <Star className="fill-white" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">4.8 Average Rating</h4>
                  <p className="text-xs text-slate-500">From 2,500+ happy tenants</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Why Choose Us?</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base">
            We list only the most premium, secure, and student-focused facilities, giving you a safe harbor to live, grow, and study.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover-lift text-left space-y-4"
            >
              <div className="bg-brand-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800">{benefit.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Near You */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Popular Hostels</h2>
            <p className="text-slate-500 text-sm">Top-rated accommodations loved by international and local students.</p>
          </div>
          <button
            onClick={() => {
              onSearch("");
              setActivePage("search");
            }}
            className="group flex items-center gap-1 text-brand-600 hover:text-brand-700 font-bold text-sm transition-all"
          >
            View all accommodations
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredHostels.map((hostel) => (
            <div
              key={hostel.id}
              onClick={() => onSelectHostel(hostel)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover-lift cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={hostel.imageUrls[0]}
                  alt={hostel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Star size={14} className="text-amber-500 fill-amber-500" />
                  {hostel.rating}
                </div>
                <div className="absolute bottom-4 left-4 bg-slate-900/60 backdrop-blur-sm px-3 py-1 rounded-xl text-xs font-bold text-white flex items-center gap-1">
                  <MapPin size={12} />
                  {hostel.city}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-800 group-hover:text-brand-600 transition-colors line-clamp-1">
                    {hostel.name}
                  </h3>
                  <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">
                    {hostel.description}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">price starts</span>
                    <span className="text-brand-600 font-extrabold text-lg">₹{hostel.pricePerBed}</span>
                    <span className="text-slate-500 text-xs font-medium">/bed/night</span>
                  </div>
                  <button className="px-4 py-2 bg-slate-50 hover:bg-brand-600 hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer">
                    View Hostel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">What Our Students Say</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm">
              Real feedback from students who transitioned smoothly to their university towns using Find My Hostel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((test, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex gap-0.5">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} size={16} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic text-sm leading-relaxed">"{test.comment}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-sm shrink-0">
                    {test.imageText}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{test.name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-brand-600 to-indigo-600 text-white rounded-3rem p-10 md:p-16 text-center space-y-6 overflow-hidden shadow-xl shadow-brand-500/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-xl -ml-24 -mb-24"></div>

          <div className="relative max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to find your room?</h2>
            <p className="text-brand-100 text-sm sm:text-base leading-relaxed">
              Join thousands of happy students who found their perfect accommodations. Search listings now or list your property with us today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button
                onClick={() => {
                  onSearch("");
                  setActivePage("search");
                }}
                className="px-6 py-3.5 bg-white text-brand-600 hover:bg-brand-50 font-bold rounded-xl text-sm transition-all shadow-md cursor-pointer"
              >
                Get Started Free
              </button>
              <button
                onClick={() => setActivePage("dashboard")}
                className="px-6 py-3.5 bg-brand-700/60 hover:bg-brand-700 text-white font-bold border border-brand-400/30 rounded-xl text-sm transition-all cursor-pointer"
              >
                List Your Property
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
