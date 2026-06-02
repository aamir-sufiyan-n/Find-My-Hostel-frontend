export const initialHostels = [
  {
    id: 1,
    name: "Cochin Marina Hostel",
    city: "Kochi",
    address: "12/456 Marine Drive, Ernakulam, Kochi, Kerala 682031",
    description: "A beautifully designed modern hostel situated along the scenic Marine Drive walkway in Kochi. Cochin Marina Hostel offers a vibrant social atmosphere tailored for university students, interns, and backpackers. Enjoy high-speed Wi-Fi in our spacious co-working lounge, unwind in our rooftop terrace overlooking the backwaters, and explore nearby cafes. We provide biometric security access and laundry facilities.",
    rating: 4.8,
    pricePerBed: 499,
    availableBeds: 18,
    roomTypes: [
      {
        id: "dorm-8",
        name: "8-Bed Mixed Dorm",
        type: "Dorm",
        price: 499,
        bedsLeft: 12,
        amenities: ["Free Wi-Fi", "Personal Locker", "Bedside Light & Power Outlet", "Shared Bathroom", "AC"]
      },
      {
        id: "dorm-4-female",
        name: "4-Bed Female Dorm",
        type: "Dorm",
        price: 599,
        bedsLeft: 4,
        amenities: ["Free Wi-Fi", "Personal Locker", "En-suite Bathroom", "Bedside Light & Power Outlet", "AC", "Hair Dryer"]
      },
      {
        id: "private-double",
        name: "Deluxe Private Double Room",
        type: "Private",
        price: 1499,
        bedsLeft: 2,
        amenities: ["Free Wi-Fi", "Double Bed", "En-suite Bathroom", "Desk & Chair", "AC", "Smart TV"]
      }
    ],
    menuDescription: "Our on-site mess offers authentic Kerala-style meals prepared daily by our local chef. We focus on clean, nutritious, and home-style dishes with plenty of vegetarian and traditional options.",
    menuItems: [
      {
        id: "m1",
        name: "Classic Kerala Puttu & Kadala Curry",
        price: "₹80",
        description: "Steamed rice cake layered with coconut, served with spicy black chickpea gravy.",
        imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "m2",
        name: "Malabar Chicken Biryani",
        price: "₹180",
        description: "Fragrant Kaima rice cooked with tender chicken, fried onions, and signature spices.",
        imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "m3",
        name: "Kappa & Fish Curry (Special)",
        price: "₹150",
        description: "Boiled mashed tapioca served with spicy, tangy red fish curry prepared with organic kokum.",
        imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80"
      }
    ],
    imageUrls: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80"
    ],
    reviews: [
      {
        id: 1,
        userName: "Rahul Nair",
        rating: 5,
        date: "2 weeks ago",
        comment: "Absolutely loved my stay here! The co-working space was very reliable, and the backwater breeze on the rooftop is unmatched. The Puttu and Kadala curry breakfast is a steal!"
      },
      {
        id: 2,
        userName: "Anjali Menon",
        rating: 4.5,
        date: "1 month ago",
        comment: "Very clean hostel in Kochi. Walkable distance to metro. The study lounge has excellent Wi-Fi. Female dorm felt extremely safe."
      },
      {
        id: 3,
        userName: "Sarah Joseph",
        rating: 5,
        date: "2 months ago",
        comment: "Excellent hospitality. The warden is very helpful and the facilities are premium. Highly recommend to college students."
      }
    ]
  },
  {
    id: 2,
    name: "Trivandrum Student Loft",
    city: "Trivandrum",
    address: "24 Kariavattom Rd, near University Campus, Trivandrum, Kerala 695581",
    description: "Located right next to the Kariavattom University Campus, Trivandrum Student Loft is custom-built for academic excellence and social comfort. We offer high-speed internet, silent study cabins, a sports lounge, and modern sharing rooms. A great place to build friendships and achieve your goals.",
    rating: 4.6,
    pricePerBed: 399,
    availableBeds: 14,
    roomTypes: [
      {
        id: "dorm-6-mixed",
        name: "6-Bed Mixed Dorm",
        type: "Dorm",
        price: 399,
        bedsLeft: 8,
        amenities: ["Free Wi-Fi", "Privacy Curtain", "Under-bed Storage", "AC"]
      },
      {
        id: "private-sea",
        name: "Premium Private Study Room",
        type: "Private",
        price: 1199,
        bedsLeft: 6,
        amenities: ["Free Wi-Fi", "Double Bed", "En-suite Bathroom", "Study Desk", "Mini Fridge", "AC"]
      }
    ],
    menuDescription: "Nutritious and balanced student diet meals. Daily menus include local idli, dosa, sambar, rice meals, and evening tea snacks.",
    menuItems: [
      {
        id: "m4",
        name: "Idli & Sambar Plate",
        price: "₹50",
        description: "Three soft steamed rice cakes served with hot sambar and fresh coconut chutney.",
        imageUrl: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "m5",
        name: "Ghee Roast Dosa",
        price: "₹70",
        description: "Crisp and thin crepe drizzled with pure ghee, served with variety chutneys.",
        imageUrl: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=400&q=80"
      }
    ],
    imageUrls: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80"
    ],
    reviews: [
      {
        id: 4,
        userName: "Devan S.",
        rating: 4,
        date: "3 days ago",
        comment: "Best option for Kariavattom campus students. Extremely close to university blocks. Library is peaceful. Mess meals feel like home."
      },
      {
        id: 5,
        userName: "Meera Krishnan",
        rating: 5,
        date: "3 weeks ago",
        comment: "Lived here for a semester. High level of cleanliness. The staff are so kind. Safe security systems for students."
      }
    ]
  },
  {
    id: 3,
    name: "Kozhikode Coastal Living",
    city: "Kozhikode",
    address: "97 Beach Road, near Kozhikode Beach, Kozhikode, Kerala 673001",
    description: "An ultra-modern, trendy, co-living student hub in Calicut near the historic Kozhikode Beach. Designed with artistic murals, colorful graphics, and community-first recreation rooms. Enjoy our swimming pool, indoor game rooms, and weekend seafood barbecues.",
    rating: 4.9,
    pricePerBed: 449,
    availableBeds: 25,
    roomTypes: [
      {
        id: "dorm-10-mixed",
        name: "10-Bed Mixed Loft",
        type: "Dorm",
        price: 449,
        bedsLeft: 15,
        amenities: ["Free Wi-Fi", "Locker", "Desk space", "Air Conditioning", "En-suite Bathroom"]
      },
      {
        id: "dorm-4-study",
        name: "4-Bed Study Dorm (Co-ed)",
        type: "Dorm",
        price: 549,
        bedsLeft: 6,
        amenities: ["Study Desks", "Free Wi-Fi", "Personal Locker", "Shared Kitchen access", "AC"]
      },
      {
        id: "private-studio",
        name: "Premium Micro Studio Loft",
        type: "Private",
        price: 1399,
        bedsLeft: 4,
        amenities: ["Private Kitchenette", "Free Wi-Fi", "Double Bed", "En-suite Bathroom", "Study Desk", "AC"]
      }
    ],
    menuDescription: "Healthy breakfast bowls, freshly brewed filter coffee, and delicious Calicut snacks like Banana Fritters (Pazhampori) and Unnakaya.",
    menuItems: [
      {
        id: "m6",
        name: "Pazhampori & Calicut Tea Combo",
        price: "₹45",
        description: "Crispy ripe banana fritters served with hot, frothy Calicut special tea.",
        imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "m7",
        name: "Kerala Parotta & Beef Fry (Sulaimani Special)",
        price: "₹170",
        description: "Flaky, layered parottas served with spicy, roasted coconut beef fry and a cup of warm Sulaimani black tea.",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
      }
    ],
    imageUrls: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524813686514-a57563d77d61?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1560185127-6a2806647f81?auto=format&fit=crop&w=600&q=80"
    ],
    reviews: [
      {
        id: 6,
        userName: "Gautham Prakash",
        rating: 5,
        date: "5 days ago",
        comment: "Living near Kozhikode beach in this premium hostel is a dream. The Calicut food here is fantastic. Highly recommend."
      },
      {
        id: 7,
        userName: "Fathima R.",
        rating: 4.8,
        date: "2 weeks ago",
        comment: "Excellent amenities. Biometric locks, clean rooms, and amazing social life. Calicut University is easily accessible."
      }
    ]
  },
  {
    id: 4,
    name: "Wayanad Green Valley Hostel",
    city: "Wayanad",
    address: "12 Chundale Road, Kalpetta, Wayanad, Kerala 673121",
    description: "Nestled in the lush green hills of Wayanad, Green Valley Hostel is an oasis of calm. Ideal for students and travelers seeking a quiet study environment or a nature getaway. Featuring tea garden views, outdoor study gazebos, bonfire pits, and top-tier security.",
    rating: 4.7,
    pricePerBed: 549,
    availableBeds: 12,
    roomTypes: [
      {
        id: "dorm-8-quiet",
        name: "8-Bed Nature-Quiet Dorm",
        type: "Dorm",
        price: 549,
        bedsLeft: 8,
        amenities: ["Free Wi-Fi", "Comfortable Mattress", "Noise-insulated walls", "Personal Desk Light", "AC"]
      },
      {
        id: "private-garden",
        name: "Tea Garden Facing Private Room",
        type: "Private",
        price: 1599,
        bedsLeft: 4,
        amenities: ["Garden View", "En-suite Bathroom", "Double Bed", "Free Wi-Fi", "Desk", "AC"]
      }
    ],
    menuDescription: "Wholesome home-style Kerala buffet dinners. Prepared organic dishes made from nearby local spice farms.",
    menuItems: [
      {
        id: "m8",
        name: "Wayanad Special Chicken Curry",
        price: "₹160",
        description: "Creamy coconut and spice-infused chicken gravy served with organic brown rice.",
        imageUrl: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "m9",
        name: "Vellayappam & Vegetable Stew",
        price: "₹100",
        description: "Lacy, soft rice hoppers served with creamy coconut milk potato-veg stew.",
        imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80"
      }
    ],
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80"
    ],
    reviews: [
      {
        id: 8,
        userName: "Akhil K.",
        rating: 4.5,
        date: "3 weeks ago",
        comment: "Super peace. Perfect for remote study and writing. The bonfire nights are lovely. Very helpful warden."
      },
      {
        id: 9,
        userName: "Aisha Parveen",
        rating: 5,
        date: "1 month ago",
        comment: "The valley view is stunning! Clean dorms and fresh organic tea served daily. Perfect place to relax."
      }
    ]
  }
];

export const initialBookings = [
  {
    id: "B1",
    hostelName: "Cochin Marina Hostel",
    roomName: "8-Bed Mixed Dorm",
    checkIn: "2026-06-15",
    checkOut: "2026-06-25",
    guests: 1,
    beds: 1,
    totalPrice: 4990,
    paidAmount: 998,
    status: "Confirmed",
    guestName: "John Doe",
    guestEmail: "john.doe@gmail.com"
  },
  {
    id: "B2",
    hostelName: "Trivandrum Student Loft",
    roomName: "6-Bed Mixed Dorm",
    checkIn: "2026-07-01",
    checkOut: "2026-07-05",
    guests: 2,
    beds: 2,
    totalPrice: 3192,
    paidAmount: 638,
    status: "Confirmed",
    guestName: "Alice Smith",
    guestEmail: "alice.smith@yahoo.com"
  }
];
