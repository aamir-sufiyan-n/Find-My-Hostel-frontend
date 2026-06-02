import React, { useState, useMemo } from "react";
import HostelCard from "./HostelCard";
import { Search, SlidersHorizontal, RotateCcw, X, MapPin, DollarSign } from "lucide-react";

export default function SearchPage({ hostels, onSelectHostel, initialSearch = "" }) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState("");
  const [priceRange, setPriceRange] = useState(2000); // Max budget in Rupees
  const [roomTypes, setRoomTypes] = useState({
    Dorm: false,
    Private: false
  });
  const [amenities, setAmenities] = useState({
    "Free Wi-Fi": false,
    "AC": false,
    "Personal Locker": false,
    "En-suite Bathroom": false,
    "Shared Bathroom": false,
    "Sea View": false
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Get unique cities for filter dropdown
  const cities = useMemo(() => {
    return [...new Set(hostels.map(h => h.city))];
  }, [hostels]);

  // Filter logic
  const filteredHostels = useMemo(() => {
    return hostels.filter((hostel) => {
      // 1. Search Query Match (Hostel name, description, address, city - case-insensitive)
      const matchesSearch =
        searchQuery === "" ||
        hostel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hostel.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hostel.description.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. City Match
      const matchesCity = selectedCity === "" || hostel.city === selectedCity;

      // 3. Price Match (Price starts lower than or equal to budget)
      const matchesPrice = hostel.pricePerBed <= priceRange;

      // 4. Room Types Match
      const activeRoomTypes = Object.keys(roomTypes).filter(k => roomTypes[k]);
      const matchesRoomType =
        activeRoomTypes.length === 0 ||
        hostel.roomTypes.some(room => activeRoomTypes.includes(room.type));

      // 5. Amenities Match
      const activeAmenities = Object.keys(amenities).filter(k => amenities[k]);
      const matchesAmenities =
        activeAmenities.length === 0 ||
        activeAmenities.every(amenity =>
          hostel.roomTypes.some(room => room.amenities.includes(amenity))
        );

      return matchesSearch && matchesCity && matchesPrice && matchesRoomType && matchesAmenities;
    });
  }, [hostels, searchQuery, selectedCity, priceRange, roomTypes, amenities]);

  const handleRoomTypeChange = (type) => {
    setRoomTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleAmenityChange = (amenity) => {
    setAmenities(prev => ({ ...prev, [amenity]: !prev[amenity] }));
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCity("");
    setPriceRange(2000);
    setRoomTypes({ Dorm: false, Private: false });
    setAmenities({
      "Free Wi-Fi": false,
      "AC": false,
      "Personal Locker": false,
      "En-suite Bathroom": false,
      "Shared Bathroom": false,
      "Sea View": false
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Search bar area */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
          Find your perfect home away from home
        </h1>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative flex items-center">
            <Search className="absolute left-3.5 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search hostel names, keywords, or cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl text-sm focus:outline-none text-slate-800 placeholder-slate-400"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowMobileFilters(true)}
              className="md:hidden flex items-center justify-center gap-1.5 px-4 py-3 border border-slate-200 rounded-xl text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              className="flex items-center justify-center gap-1.5 px-4 py-3 border border-slate-200 rounded-xl text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Main Grid: Filters Sidebar + Results List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filters Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-8 sticky top-20">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="font-extrabold text-lg text-slate-800">Filters</h2>
            <button
              onClick={handleResetFilters}
              className="text-xs text-brand-600 hover:text-brand-700 font-bold transition-all flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={12} /> Clear all
            </button>
          </div>

          {/* City Selector */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <MapPin size={16} className="text-slate-400" /> Destination City
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none text-slate-700"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                <MapPin size={16} className="text-slate-400" /> Max Price / Bed
              </label>
              <span className="text-xs font-bold text-brand-600">₹{priceRange}</span>
            </div>
            <input
              type="range"
              min="200"
              max="2000"
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brand-500 bg-slate-100 rounded-lg appearance-none h-1.5 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>₹200</span>
              <span>₹2000</span>
            </div>
          </div>

          {/* Room Types */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 block">Room Option</label>
            <div className="space-y-2">
              {Object.keys(roomTypes).map(type => (
                <label key={type} className="flex items-center gap-2.5 text-sm font-medium text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={roomTypes[type]}
                    onChange={() => handleRoomTypeChange(type)}
                    className="w-4 h-4 rounded accent-brand-500 border-slate-300 focus:ring-brand-500"
                  />
                  <span>{type} Rooms</span>
                </label>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 block">Amenities</label>
            <div className="space-y-2.5">
              {Object.keys(amenities).map(amenity => (
                <label key={amenity} className="flex items-center gap-2.5 text-sm font-medium text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={amenities[amenity]}
                    onChange={() => handleAmenityChange(amenity)}
                    className="w-4 h-4 rounded accent-brand-500 border-slate-300 focus:ring-brand-500"
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Listings Grid */}
        <main className="lg:col-span-9 space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-800">{filteredHostels.length}</span> matching hostels
            </p>
          </div>

          {filteredHostels.length > 0 ? (
            <div className="flex flex-col gap-6">
              {filteredHostels.map((hostel) => (
                <HostelCard
                  key={hostel.id}
                  hostel={hostel}
                  onSelect={() => onSelectHostel(hostel)}
                />
              ))}

              {/* Mock Pagination */}
              <div className="flex justify-center items-center gap-2 pt-8">
                <button disabled className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-400 text-xs font-bold bg-slate-50 cursor-not-allowed">
                  &lt; Prev
                </button>
                <button className="px-4 py-2 rounded-lg bg-brand-600 text-white text-xs font-extrabold shadow-md shadow-brand-500/10">
                  1
                </button>
                <button className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
                  2
                </button>
                <button className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
                  3
                </button>
                <button className="px-3.5 py-2 rounded-lg border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 cursor-pointer">
                  Next &gt;
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white text-center py-16 px-4 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto">
                <Search size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">No properties matching filters</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                We couldn't find any rooms matching your search. Try widening your filters or resetting your selection.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-sm font-bold shadow-md cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={() => setShowMobileFilters(false)}></div>
            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between py-6">
                <div className="px-6 flex items-center justify-between border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-bold text-slate-800 flex items-center gap-1.5">
                    <SlidersHorizontal size={18} /> Filters
                  </h2>
                  <button onClick={() => setShowMobileFilters(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                  {/* City Selector */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 block">Destination City</label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none text-slate-700"
                    >
                      <option value="">All Cities</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-slate-700">Max Price / Bed</label>
                      <span className="text-xs font-bold text-brand-600">₹{priceRange}</span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="2000"
                      step="50"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-brand-500 bg-slate-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                    />
                  </div>

                  {/* Room Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 block">Room Options</label>
                    <div className="space-y-2">
                      {Object.keys(roomTypes).map(type => (
                        <label key={type} className="flex items-center gap-2.5 text-sm font-medium text-slate-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={roomTypes[type]}
                            onChange={() => handleRoomTypeChange(type)}
                            className="w-4 h-4 rounded accent-brand-500 border-slate-300"
                          />
                          <span>{type} Rooms</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 block">Amenities</label>
                    <div className="space-y-2">
                      {Object.keys(amenities).map(amenity => (
                        <label key={amenity} className="flex items-center gap-2.5 text-sm font-medium text-slate-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={amenities[amenity]}
                            onChange={() => handleAmenityChange(amenity)}
                            className="w-4 h-4 rounded accent-brand-500 border-slate-300"
                          />
                          <span>{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 border-t border-slate-100 pt-4 flex gap-3">
                  <button
                    onClick={handleResetFilters}
                    className="flex-1 py-3 text-center border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 py-3 text-center bg-brand-600 text-white rounded-xl text-sm font-bold shadow-md shadow-brand-500/10 cursor-pointer"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
