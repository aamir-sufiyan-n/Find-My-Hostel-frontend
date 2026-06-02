import React, { useState, useEffect } from "react";
import { Calendar, Users, Info, BedDouble } from "lucide-react";

export default function BookingWidget({ hostel, onNewBooking }) {
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [bedsCount, setBedsCount] = useState(1);
  const [message, setMessage] = useState("");

  const selectedRoom = hostel.roomTypes.find(r => r.id === selectedRoomId) || hostel.roomTypes[0];

  useEffect(() => {
    if (hostel.roomTypes.length > 0) {
      setSelectedRoomId(hostel.roomTypes[0].id);
    }
  }, [hostel]);

  // Calculations
  const pricePerNightInr = selectedRoom ? selectedRoom.price : hostel.pricePerBed;

  const calculateNights = () => {
    if (!checkIn) return 0;
    if (!checkOut) return 1; // Default to 1 night if checkout is optional/not specified
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const difference = end.getTime() - start.getTime();
    if (difference <= 0) return 0;
    return Math.ceil(difference / (1000 * 3600 * 24));
  };

  const nights = calculateNights();
  const subtotalInr = pricePerNightInr * bedsCount * nights;
  
  // Advance payment is 20% of total
  const advancePercentage = 0.20;
  const advancePaymentInr = Math.round(subtotalInr * advancePercentage);
  const taxesInr = Math.round(subtotalInr * 0.05); // 5% tax
  const totalInr = subtotalInr + taxesInr;

  const handleBookNow = (e) => {
    e.preventDefault();
    if (!checkIn) {
      setMessage("Please choose a check-in date.");
      return;
    }
    if (checkOut && nights <= 0) {
      setMessage("Check-out date must be after check-in date.");
      return;
    }
    if (bedsCount > selectedRoom.bedsLeft) {
      setMessage(`Only ${selectedRoom.bedsLeft} beds available in this room category.`);
      return;
    }

    // Format currency to indian standard representation
    const formattedAdvance = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(advancePaymentInr);

    // Call global mock booking callback
    onNewBooking({
      hostelId: hostel.id,
      hostelName: hostel.name,
      roomName: selectedRoom.name,
      checkIn,
      checkOut: checkOut || "Flexible / Not Specified",
      guests: bedsCount,
      beds: bedsCount,
      totalPrice: subtotalInr,
      paidAmount: advancePaymentInr,
      status: "Confirmed"
    });

    alert(`🎉 Booking confirmed!\n\nAn advance payment of ${formattedAdvance} will be collected. A confirmation email has been sent to your registered address.`);
    
    // Reset inputs
    setCheckIn("");
    setCheckOut("");
    setBedsCount(1);
    setMessage("");
  };

  // Prevent selecting past dates
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 space-y-6">
      <div>
        <span className="text-slate-400 text-xs uppercase font-bold tracking-wider">starting price</span>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-2xl font-extrabold text-slate-800">
            ₹{hostel.pricePerBed}
          </span>
          <span className="text-slate-500 text-sm font-medium">/bed/night</span>
        </div>
      </div>

      <form onSubmit={handleBookNow} className="space-y-4">
        {/* Room Category Select */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Room Type
          </label>
          <div className="relative">
            <select
              value={selectedRoomId}
              onChange={(e) => {
                setSelectedRoomId(e.target.value);
                setBedsCount(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm focus:outline-none text-slate-700 font-medium"
            >
              {hostel.roomTypes.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} (₹{room.price}/night)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Check-In Date
            </label>
            <div className="relative">
              <input
                type="date"
                min={todayStr}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none text-slate-700 font-medium cursor-pointer"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block flex justify-between">
              <span>Check-Out Date</span>
              <span className="text-[9px] text-slate-400 font-normal lowercase">optional</span>
            </label>
            <div className="relative">
              <input
                type="date"
                min={checkIn || todayStr}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none text-slate-700 font-medium cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Beds Count */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Beds Count
          </label>
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 justify-between">
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Users size={14} /> Max available: {selectedRoom?.bedsLeft || 0}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBedsCount(Math.max(1, bedsCount - 1))}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center font-bold text-lg hover:bg-slate-50"
              >
                -
              </button>
              <span className="text-sm font-bold text-slate-800 w-6 text-center">{bedsCount}</span>
              <button
                type="button"
                onClick={() => setBedsCount(Math.min(selectedRoom?.bedsLeft || 1, bedsCount + 1))}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center font-bold text-lg hover:bg-slate-50"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {message && (
          <p className="text-xs text-rose-500 font-semibold text-center">{message}</p>
        )}

        {/* Booking Summary Calculation Breakdown */}
        {nights > 0 && (
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5 text-xs font-semibold text-slate-600">
            <div className="flex justify-between">
              <span>
                ₹{pricePerNightInr} x {bedsCount} bed{bedsCount > 1 ? "s" : ""} x {nights} night{nights > 1 ? "s" : ""}
              </span>
              <span className="text-slate-800 font-bold">₹{subtotalInr}</span>
            </div>
            <div className="flex justify-between">
              <span>Platform tax (5%)</span>
              <span className="text-slate-800 font-bold">₹{taxesInr}</span>
            </div>
            <hr className="border-slate-200" />
            <div className="flex justify-between text-sm text-slate-800 font-extrabold">
              <span>Total Price</span>
              <span>₹{totalInr}</span>
            </div>
            <div className="bg-brand-50 p-2.5 rounded-xl border border-brand-100 flex gap-2 text-[11px] text-brand-800 font-medium mt-2">
              <Info size={16} className="text-brand-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Pay Advance Deposit: ₹{advancePaymentInr}</span>
                <p className="text-brand-600 text-[10px] mt-0.5">Pay 20% today to secure your reservation. Balance collected on arrival.</p>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white font-extrabold rounded-2xl text-sm shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <BedDouble size={16} />
          {nights > 0 ? `Book Now (Pay ₹${advancePaymentInr})` : "Book Now"}
        </button>
      </form>

      <p className="text-[10px] text-center text-slate-400 font-medium leading-relaxed">
        No payment is processed today. This is a demonstration of the Find My Hostel checkout experience.
      </p>
    </div>
  );
}
