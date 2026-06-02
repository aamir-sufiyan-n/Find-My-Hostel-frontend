import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import SearchPage from "./components/SearchPage";
import HostelDetails from "./components/HostelDetails";
import OwnerDashboard from "./components/OwnerDashboard";
import AuthModal from "./components/AuthModal";
import { initialHostels, initialBookings } from "./data/mockData";

export default function App() {
  const [activePage, setActivePage] = useState("landing"); // 'landing' | 'search' | 'details' | 'dashboard'
  const [hostels, setHostels] = useState(initialHostels);
  const [bookings, setBookings] = useState(initialBookings);
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Auth state
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalType, setAuthModalType] = useState("login"); // 'login' | 'register'

  // Callbacks
  const handleSearch = (query) => {
    setSearchQuery(query);
    setActivePage("search");
  };

  const handleSelectHostel = (hostel) => {
    setSelectedHostel(hostel);
    setActivePage("details");
  };

  const handleAddHostel = (newHostel) => {
    setHostels((prev) => [newHostel, ...prev]);
  };

  const handleNewBooking = (bookingData) => {
    // Generate simple ID
    const newId = `B${bookings.length + 1}`;
    
    // Auto populate credentials if no user is signed in
    const finalBooking = {
      id: newId,
      guestName: currentUser ? currentUser.name : "Guest Traveler",
      guestEmail: currentUser ? currentUser.email : "guest.traveler@example.com",
      ...bookingData
    };

    setBookings((prev) => [finalBooking, ...prev]);

    // Decrease the bedsLeft count inside the hostel listing
    setHostels((prevHostels) =>
      prevHostels.map((h) => {
        if (h.id === bookingData.hostelId) {
          return {
            ...h,
            availableBeds: Math.max(0, h.availableBeds - bookingData.beds),
            roomTypes: h.roomTypes.map((room) => {
              if (room.name === bookingData.roomName) {
                return {
                  ...room,
                  bedsLeft: Math.max(0, room.bedsLeft - bookingData.beds)
                };
              }
              return room;
            })
          };
        }
        return h;
      })
    );

    // Sync selectedHostel state if current details view is open
    if (selectedHostel && selectedHostel.id === bookingData.hostelId) {
      setSelectedHostel((prev) => ({
        ...prev,
        availableBeds: Math.max(0, prev.availableBeds - bookingData.beds),
        roomTypes: prev.roomTypes.map((room) => {
          if (room.name === bookingData.roomName) {
            return {
              ...room,
              bedsLeft: Math.max(0, room.bedsLeft - bookingData.beds)
            };
          }
          return room;
        })
      }));
    }
  };

  const handleAddReview = (hostelId, newReview) => {
    setHostels((prevHostels) =>
      prevHostels.map((h) => {
        if (h.id === hostelId) {
          const updatedReviews = [newReview, ...h.reviews];
          // Recalculate average rating
          const avg = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...h,
            reviews: updatedReviews,
            rating: avg
          };
        }
        return h;
      })
    );

    // Sync active details view rating & review logs
    if (selectedHostel && selectedHostel.id === hostelId) {
      setSelectedHostel((prev) => {
        const updatedReviews = [newReview, ...prev.reviews];
        const avg = Number(
          (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
        );
        return {
          ...prev,
          reviews: updatedReviews,
          rating: avg
        };
      });
    }
  };

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    
    // Auto navigate user to dashboard if they logged in as a host
    if (userData.role === "host") {
      setActivePage("dashboard");
    } else {
      setActivePage("search");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage("landing");
  };

  const openAuth = (type) => {
    setAuthModalType(type);
    setShowAuthModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50/50">
      {/* Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          // Reset searchQuery when switching pages away from search
          if (page !== "search") {
            setSearchQuery("");
          }
          setActivePage(page);
        }}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={openAuth}
      />

      {/* Main Pages Router Section */}
      <main className="flex-grow">
        {activePage === "landing" && (
          <LandingPage
            hostels={hostels}
            onSearch={handleSearch}
            onSelectHostel={handleSelectHostel}
            setActivePage={setActivePage}
          />
        )}

        {activePage === "search" && (
          <SearchPage
            hostels={hostels}
            onSelectHostel={handleSelectHostel}
            initialSearch={searchQuery}
          />
        )}

        {activePage === "details" && selectedHostel && (
          <HostelDetails
            hostel={selectedHostel}
            onBack={() => setActivePage("search")}
            onNewBooking={handleNewBooking}
            onAddReview={handleAddReview}
          />
        )}

        {activePage === "dashboard" && (
          <OwnerDashboard
            hostels={hostels}
            bookings={bookings}
            onAddHostel={handleAddHostel}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Authentication Modal Overlay */}
      {showAuthModal && (
        <AuthModal
          type={authModalType}
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
