import React, { useState } from "react";
import BookingWidget from "./BookingWidget";
import { ArrowLeft, Share2, Heart, Star, MapPin, Coffee, MessageSquare, Utensils, Wifi, Wind, Lock, Tv, ShieldCheck, User } from "lucide-react";

export default function HostelDetails({ hostel, onBack, onNewBooking, onAddReview }) {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Review Form State
  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = () => {
    setCopiedShare(true);
    navigator.clipboard.writeText(window.location.href);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newReview = {
      id: Date.now(),
      userName: reviewName,
      rating: reviewRating,
      date: "Just now",
      comment: reviewComment
    };

    onAddReview(hostel.id, newReview);
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  const getAmenityIcon = (amenity) => {
    const text = amenity.toLowerCase();
    if (text.includes("wi-fi") || text.includes("internet")) return <Wifi size={14} className="text-brand-500" />;
    if (text.includes("ac") || text.includes("air conditioning")) return <Wind size={14} className="text-brand-500" />;
    if (text.includes("locker") || text.includes("storage")) return <Lock size={14} className="text-brand-500" />;
    if (text.includes("tv") || text.includes("smart tv")) return <Tv size={14} className="text-brand-500" />;
    if (text.includes("bathroom") || text.includes("en-suite")) return <ShieldCheck size={14} className="text-brand-500" />;
    return <Coffee size={14} className="text-brand-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back & Actions Header */}
      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Listings
        </button>
        <div className="flex gap-2">
          <button
            onClick={handleShare}
            className="p-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl transition-all cursor-pointer relative"
            title="Share this listing"
          >
            <Share2 size={16} />
            {copiedShare && (
              <span className="absolute bottom-full right-0 mb-2 px-2.5 py-1 bg-slate-800 text-white text-[10px] rounded-lg shadow-md whitespace-nowrap">
                Link Copied!
              </span>
            )}
          </button>
          <button
            onClick={handleLike}
            className={`p-2.5 border rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              isLiked
                ? "bg-rose-50 border-rose-200 text-rose-600 font-bold"
                : "border-slate-200 hover:bg-slate-50 text-slate-600"
            }`}
          >
            <Heart size={16} className={isLiked ? "fill-rose-500 stroke-rose-500" : ""} />
            <span className="text-xs">{12 + likeCount}</span>
          </button>
        </div>
      </div>

      {/* Title & Info Panel */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {hostel.name}
          </h1>
          <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-xl text-amber-700 font-bold text-sm">
            <Star size={16} className="fill-amber-500 text-amber-500" />
            <span>{hostel.rating}</span>
            <span className="text-amber-500 text-xs font-semibold">({hostel.reviews.length} reviews)</span>
          </div>
        </div>
        <p className="text-slate-500 text-sm font-semibold flex items-center gap-1">
          <MapPin size={16} className="text-brand-500" />
          <span>{hostel.address}</span>
        </p>
      </div>

      {/* Photo Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Large Main Image */}
        <div className="md:col-span-2 aspect-[4/3] md:aspect-auto md:h-[420px] rounded-3xl overflow-hidden shadow-sm">
          <img
            src={hostel.imageUrls[0]}
            alt={`${hostel.name} exterior`}
            className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
          />
        </div>
        {/* Right side 2 smaller vertical images */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:h-[420px]">
          <div className="rounded-3xl overflow-hidden shadow-sm h-32 md:h-full">
            <img
              src={hostel.imageUrls[1] || "https://picsum.photos/600/400?random=1"}
              alt="Room setup 1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-3xl overflow-hidden shadow-sm h-32 md:h-full">
            <img
              src={hostel.imageUrls[2] || "https://picsum.photos/600/400?random=2"}
              alt="Social space"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Left Details + Right Booking Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side Content */}
        <div className="lg:col-span-8 space-y-10">
          {/* About description */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-xl font-extrabold text-slate-800">About this Hostel</h2>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {hostel.description}
            </p>
          </section>

          {/* Available Rooms list */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-extrabold text-slate-800">Available Room Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hostel.roomTypes.map((room) => (
                <div
                  key={room.id}
                  className="border border-slate-100 rounded-2xl p-5 hover:border-brand-200 transition-colors flex flex-col justify-between space-y-4 bg-slate-50/50"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-slate-800 text-base">{room.name}</h3>
                      <span className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                        {room.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-semibold">{room.bedsLeft} beds available</p>
                  </div>

                  {/* Room Amenities tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.map((amenity, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-100 text-slate-600 rounded-lg text-[10px] font-medium"
                      >
                        {getAmenityIcon(amenity)}
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-baseline pt-2 border-t border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">night rate</span>
                    <span className="text-brand-600 font-extrabold text-lg">
                      ₹{room.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Food Menu Section with images */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <Utensils className="text-brand-500" size={22} />
              <h2 className="text-xl font-extrabold text-slate-800">Mess & Food Menu</h2>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              {hostel.menuDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hostel.menuItems?.map((menu) => (
                <div key={menu.id} className="flex gap-4 border border-slate-100 rounded-2xl overflow-hidden p-3 bg-slate-50/20">
                  <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100">
                    <img
                      src={menu.imageUrl}
                      alt={menu.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{menu.name}</h4>
                        <span className="text-xs font-bold text-indigo-600">{menu.price}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium leading-normal mt-1 line-clamp-2">
                        {menu.description}
                      </p>
                    </div>
                    <span className="text-[9px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold uppercase w-fit">
                      Prepared Daily
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Review section */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <MessageSquare className="text-brand-500" size={22} />
                <h2 className="text-xl font-extrabold text-slate-800">Reviews & Ratings</h2>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-800">{hostel.rating}</p>
                <div className="flex gap-0.5 justify-end">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={i < Math.floor(hostel.rating) ? "text-amber-400 fill-amber-400" : "text-slate-200"}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* List Reviews */}
            <div className="space-y-6">
              {hostel.reviews.map((rev) => (
                <div key={rev.id} className="space-y-2 border-b border-slate-50 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                        <User size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{rev.userName}</h4>
                        <span className="text-[10px] text-slate-400 font-semibold">{rev.date || "2 weeks ago"}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < rev.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs sm:text-sm pl-10 leading-relaxed font-medium">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>

            {/* Write a Review mock form */}
            <form onSubmit={handleReviewSubmit} className="border-t border-slate-100 pt-6 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Write a review</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Enter your name..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-brand-500 font-medium"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Rating Score</label>
                  <div className="flex gap-1.5 pt-1.5">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setReviewRating(val)}
                        className="focus:outline-none"
                      >
                        <Star
                          size={24}
                          className={val <= reviewRating ? "text-amber-400 fill-amber-400" : "text-slate-200 hover:text-amber-200"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Experience</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details of your stay, amenities, and food menu experience..."
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-brand-500 font-medium"
                  required
                ></textarea>
              </div>

              {reviewSuccess && (
                <p className="text-emerald-500 text-xs font-semibold animate-pulse">
                  Review submitted successfully! It has been added in-memory.
                </p>
              )}

              <button
                type="submit"
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </section>
        </div>

        {/* Right Side: Booking Widget Container */}
        <div className="lg:col-span-4 sticky top-20">
          <BookingWidget hostel={hostel} onNewBooking={onNewBooking} />
        </div>
      </div>
    </div>
  );
}
