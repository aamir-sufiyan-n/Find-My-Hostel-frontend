import React from "react";
import { Star, MapPin, BedDouble, ArrowRight } from "lucide-react";

export default function HostelCard({ hostel, onSelect }) {
  // Extract all unique room types available
  const displayRoomTypes = hostel.roomTypes.map(r => r.type);
  const uniqueRoomTypes = [...new Set(displayRoomTypes)].join(" & ");

  return (
    <div
      onClick={onSelect}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col md:flex-row h-full md:max-h-[260px] hover:-translate-y-1"
    >
      {/* Thumbnail Image */}
      <div className="relative w-full md:w-[280px] h-48 md:h-full shrink-0 overflow-hidden bg-slate-100">
        <img
          src={hostel.imageUrls[0]}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-slate-900/60 backdrop-blur-sm px-3 py-1 rounded-xl text-xs font-bold text-white flex items-center gap-1">
          <MapPin size={12} className="text-brand-300" />
          {hostel.city}
        </div>
      </div>

      {/* Info Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-extrabold text-xl text-slate-800 group-hover:text-brand-600 transition-colors line-clamp-1">
              {hostel.name}
            </h3>
            {/* Stars */}
            <div className="flex items-center gap-1 shrink-0 bg-amber-50 px-2.5 py-1 rounded-xl text-amber-700 font-bold text-xs">
              <Star size={14} className="fill-amber-500 text-amber-500" />
              <span>{hostel.rating}</span>
            </div>
          </div>

          <p className="text-slate-400 text-xs font-semibold flex items-center gap-1">
            <MapPin size={12} className="text-slate-400" />
            <span className="line-clamp-1">{hostel.address}</span>
          </p>

          <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed pt-1">
            {hostel.description}
          </p>
        </div>

        {/* Footer Details */}
        <div className="flex flex-wrap items-end justify-between gap-4 pt-4 border-t border-slate-100 mt-4">
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-1">
              <BedDouble size={14} className="text-brand-500" />
              <span>{hostel.availableBeds} beds available</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
            <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wide">
              {uniqueRoomTypes}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">starts from</span>
              <p className="leading-tight">
                <span className="text-brand-600 text-xl font-extrabold">₹{hostel.pricePerBed}</span>
                <span className="text-slate-500 text-xs font-medium">/night</span>
              </p>
            </div>
            <button className="flex items-center gap-1.5 px-4.5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs shadow-md shadow-brand-500/10 transition-all cursor-pointer">
              View Details
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
