import React, { useState } from "react";
import { PlusCircle, Building, DollarSign, Calendar, Star, FileText, LayoutDashboard, BedDouble, AlertCircle, ArrowUpRight, CheckCircle, Sparkles } from "lucide-react";

export default function OwnerDashboard({ hostels, bookings, onAddHostel }) {
  const [activeTab, setActiveTab] = useState("post"); // 'post', 'listings', 'bookings'
  const [formSuccess, setFormSuccess] = useState(false);

  // Form Fields State
  const [hostelName, setHostelName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [pricePerBed, setPricePerBed] = useState(20);
  const [availableBeds, setAvailableBeds] = useState(10);
  const [menuDescription, setMenuDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Room Types selection
  const [hasDorm, setHasDorm] = useState(true);
  const [dormPrice, setDormPrice] = useState(20);
  const [dormBeds, setDormBeds] = useState(8);
  const [hasPrivate, setHasPrivate] = useState(false);
  const [privatePrice, setPrivatePrice] = useState(50);
  const [privateBeds, setPrivateBeds] = useState(2);

  // Amenities Select
  const [selectedAmenities, setSelectedAmenities] = useState({
    "Free Wi-Fi": true,
    "AC": true,
    "Personal Locker": true,
    "En-suite Bathroom": false,
    "Shared Bathroom": true
  });

  // Dynamically compute stats from memory data
  const totalHostels = hostels.length;
  const avgRating = (hostels.reduce((sum, h) => sum + h.rating, 0) / totalHostels).toFixed(1);
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const handleAmenityChange = (amenity) => {
    setSelectedAmenities(prev => ({ ...prev, [amenity]: !prev[amenity] }));
  };

  const handlePostHostel = (e) => {
    e.preventDefault();
    if (!hostelName || !city || !address || !description) return;

    // Build room types array
    const roomTypes = [];
    const activeAmenities = Object.keys(selectedAmenities).filter(k => selectedAmenities[k]);

    if (hasDorm) {
      roomTypes.push({
        id: `dorm-${Date.now()}`,
        name: "Standard Shared Dorm Room",
        type: "Dorm",
        price: Number(dormPrice),
        bedsLeft: Number(dormBeds),
        amenities: activeAmenities
      });
    }

    if (hasPrivate) {
      roomTypes.push({
        id: `private-${Date.now()}`,
        name: "Premium Private Double Room",
        type: "Private",
        price: Number(privatePrice),
        bedsLeft: Number(privateBeds),
        amenities: [...activeAmenities, "En-suite Bathroom"]
      });
    }

    // Default room type if none selected
    if (roomTypes.length === 0) {
      roomTypes.push({
        id: `dorm-${Date.now()}`,
        name: "Standard Bed",
        type: "Dorm",
        price: Number(pricePerBed),
        bedsLeft: Number(availableBeds),
        amenities: activeAmenities
      });
    }

    // Fallback images
    const imageUrls = [
      imageUrl.trim() || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80"
    ];

    // Mock Menu Items
    const menuItems = [
      {
        id: `m-new-1`,
        name: "Hostel Special Breakfast Combo",
        price: "₹150",
        description: "Freshly made toasted sandwiches, fresh orange juice, and hot tea.",
        imageUrl: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: `m-new-2`,
        name: "Traditional Thali Meal",
        price: "₹250",
        description: "A steaming platter of rice, double dal, seasonal mixed curry, papadum, and fresh yogurt.",
        imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80"
      }
    ];

    const newHostel = {
      id: Date.now(),
      name: hostelName,
      city,
      address,
      description,
      rating: 5.0, // New listing starts with full stars
      pricePerBed: hasDorm ? Number(dormPrice) : Number(pricePerBed),
      availableBeds: roomTypes.reduce((sum, r) => sum + r.bedsLeft, 0),
      roomTypes,
      menuDescription: menuDescription || "Locally-cooked nutritious buffet dinners provided every night with healthy standard diet structures.",
      menuItems,
      imageUrls,
      reviews: [
        {
          id: 101,
          userName: "FindMyHostel Review Bot",
          rating: 5,
          date: "Just now",
          comment: "Welcome to this new hostel listing! Be the first traveler to share your stay experience here."
        }
      ]
    };

    onAddHostel(newHostel);

    // Reset Form
    setHostelName("");
    setCity("");
    setAddress("");
    setDescription("");
    setPricePerBed(20);
    setAvailableBeds(10);
    setMenuDescription("");
    setImageUrl("");
    setHasDorm(true);
    setDormPrice(20);
    setDormBeds(8);
    setHasPrivate(false);
    setSelectedAmenities({
      "Free Wi-Fi": true,
      "AC": true,
      "Personal Locker": true,
      "En-suite Bathroom": false,
      "Shared Bathroom": true
    });

    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab("listings"); // Navigate to listings list
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Owner Dashboard</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">
            Manage your properties, monitor guest bookings, and publish new room listings.
          </p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("post")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "post"
                ? "bg-white text-brand-600 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Post New Hostel
          </button>
          <button
            onClick={() => setActiveTab("listings")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "listings"
                ? "bg-white text-brand-600 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            My Listings ({totalHostels})
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "bookings"
                ? "bg-white text-brand-600 shadow-sm"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            Bookings Log ({totalBookings})
          </button>
        </div>
      </div>

      {/* Dynamic Statistics Widgets */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
            <Building size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">listings</span>
            <span className="text-xl md:text-2xl font-black text-slate-800">{totalHostels}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Star size={20} className="stroke-[2.5] fill-amber-500 text-amber-500" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">average rating</span>
            <span className="text-xl md:text-2xl font-black text-slate-800">{avgRating}★</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Calendar size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">total bookings</span>
            <span className="text-xl md:text-2xl font-black text-slate-800">{totalBookings}</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <DollarSign size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">total bookings value</span>
            <span className="text-xl md:text-2xl font-black text-slate-800">₹{totalRevenue}</span>
          </div>
        </div>
      </section>

      {/* Tab Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content Area */}
        <div className="lg:col-span-8">
          {/* TAB 1: FORM TO POST A NEW HOSTEL */}
          {activeTab === "post" && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <PlusCircle className="text-brand-500" size={22} />
                <h2 className="text-xl font-extrabold text-slate-800">List Your Hostel</h2>
              </div>

              {formSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-2.5 text-sm font-semibold animate-bounce">
                  <CheckCircle className="text-emerald-600" size={20} />
                  Hostel listed successfully! Redirecting you to your active listings...
                </div>
              )}

              <form onSubmit={handlePostHostel} className="space-y-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Hostel Name</label>
                  <input
                    type="text"
                    value={hostelName}
                    onChange={(e) => setHostelName(e.target.value)}
                    placeholder="e.g. The Green Olive Student Hub"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                    required
                  />
                </div>

                {/* Location Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5 sm:col-span-1">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kochi"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. 12/456 Marine Drive, Kochi, Kerala"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Hostel Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your hostel location highlights, co-working lounges, security checks, and social environment structure..."
                    rows="4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                    required
                  ></textarea>
                </div>

                {/* Room configurations */}
                <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">Available Room Types</label>
                  
                  {/* Dorm Category */}
                  <div className="space-y-3 pb-4 border-b border-slate-200">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasDorm}
                        onChange={(e) => setHasDorm(e.target.checked)}
                        className="w-4 h-4 rounded accent-brand-500"
                      />
                      Dorm / Shared Rooms
                    </label>
                    {hasDorm && (
                      <div className="grid grid-cols-2 gap-4 pl-6">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 font-bold uppercase">Price per bed (₹)</label>
                          <input
                            type="number"
                            value={dormPrice}
                            onChange={(e) => setDormPrice(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-brand-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 font-bold uppercase">Beds Count</label>
                          <input
                            type="number"
                            value={dormBeds}
                            onChange={(e) => setDormBeds(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-brand-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Private Category */}
                  <div className="space-y-3 pt-2">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasPrivate}
                        onChange={(e) => setHasPrivate(e.target.checked)}
                        className="w-4 h-4 rounded accent-brand-500"
                      />
                      Private Rooms
                    </label>
                    {hasPrivate && (
                      <div className="grid grid-cols-2 gap-4 pl-6">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 font-bold uppercase">Price per private room (₹)</label>
                          <input
                            type="number"
                            value={privatePrice}
                            onChange={(e) => setPrivatePrice(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-brand-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 font-bold uppercase">Rooms Count</label>
                          <input
                            type="number"
                            value={privateBeds}
                            onChange={(e) => setPrivateBeds(Number(e.target.value))}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-brand-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Amenities select checklist */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Common Amenities</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.keys(selectedAmenities).map(amenity => (
                      <label key={amenity} className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedAmenities[amenity]}
                          onChange={() => handleAmenityChange(amenity)}
                          className="w-4 h-4 rounded accent-brand-500"
                        />
                        <span>{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mess Menu Text */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mess / Food Description</label>
                  <textarea
                    value={menuDescription}
                    onChange={(e) => setMenuDescription(e.target.value)}
                    placeholder="e.g. Nutritious home-cooked buffets. Fresh organic ingredients with options for vegeterian, vegan and continental meals."
                    rows="3"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                  ></textarea>
                </div>

                {/* Photo Simulation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                    <span>Hostel Main Image URL</span>
                    <span className="text-[10px] text-slate-400 normal-case font-medium">Leave empty to auto-assign a beautiful mock photo</span>
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/hostel-room.jpg"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-extrabold rounded-2xl text-sm shadow-lg shadow-brand-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Building size={16} />
                  Publish Hostel Listing
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: ACTIVE LISTINGS DISPLAY */}
          {activeTab === "listings" && (
            <div className="space-y-4">
              {hostels.map(h => (
                <div key={h.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="flex gap-4 items-center w-full sm:w-auto">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <img src={h.imageUrls[0]} alt={h.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-800 text-base leading-tight">{h.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 font-semibold flex items-center gap-1">
                        📍 {h.city} • {h.availableBeds} beds total
                      </p>
                      <div className="flex gap-0.5 mt-1.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10} className={i < Math.floor(h.rating) ? "text-amber-400 fill-amber-400" : "text-slate-200"} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0">
                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider block">price per bed</span>
                      <span className="text-brand-600 font-extrabold text-base">₹{h.pricePerBed}</span>
                    </div>
                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0">
                      Active
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: BOOKINGS DISPLAY */}
          {activeTab === "bookings" && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-800 text-base">Booking Invoices & Records</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                      <th className="py-3 px-6">ID</th>
                      <th className="py-3 px-6">Guest Info</th>
                      <th className="py-3 px-6">Property / Room</th>
                      <th className="py-3 px-6">Check In / Out</th>
                      <th className="py-3 px-6">Advance Paid</th>
                      <th className="py-3 px-6 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-600">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50/50">
                        <td className="py-4 px-6 text-brand-600 font-bold">{booking.id}</td>
                        <td className="py-4 px-6 leading-tight">
                          <p className="text-slate-800 font-bold">{booking.guestName}</p>
                          <span className="text-[10px] text-slate-400">{booking.guestEmail}</span>
                        </td>
                        <td className="py-4 px-6 leading-tight">
                          <p className="text-slate-800 font-bold">{booking.hostelName}</p>
                          <span className="text-[10px] text-indigo-500 font-bold uppercase">{booking.roomName}</span>
                        </td>
                        <td className="py-4 px-6 leading-tight font-medium text-slate-500">
                          {booking.checkIn} <br /> to {booking.checkOut}
                        </td>
                        <td className="py-4 px-6 text-emerald-600 font-bold">
                          ₹{booking.paidAmount}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Hosting tips & recent activities */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Hosting Guide Card */}
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-3xl p-6 shadow-md shadow-indigo-950/20 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl -mr-10 -mt-10"></div>
            <div className="flex gap-2 items-center text-indigo-300 font-bold text-xs uppercase tracking-wider">
              <Sparkles size={14} className="text-brand-400 animate-spin" />
              Hosting Tip
            </div>
            <h3 className="font-extrabold text-lg leading-snug">Boost student listings reservations by 30%</h3>
            <p className="text-indigo-200 text-xs leading-relaxed font-medium">
              Hostels that provide detailed descriptions of their weekly menu list and have high-speed Wi-Fi certifications get selected more quickly by university tenants.
            </p>
            <a href="#" className="inline-flex items-center gap-1 text-white hover:text-indigo-200 text-xs font-bold group pt-2">
              Learn more hosting guides
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Quick Help box */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Need Listing Assistance?</h3>
            <p className="text-slate-500 text-xs leading-relaxed font-medium">
              If you have multiple student rooms or complex pricing queries, contact our partner team. We will help set up your property images and menus within 24 hours.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs font-bold text-slate-700">
              <span>📧 host-support@findmyhostel.com</span>
              <span>📞 +91 80 4125 7894</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
