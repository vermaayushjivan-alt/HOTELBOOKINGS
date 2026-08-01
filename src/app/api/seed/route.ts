import { NextResponse } from "next/server";
import { db } from "@/db";
import { hotels, reviews } from "@/db/schema";
import { sql } from "drizzle-orm";

const imgs = {
  pool1: "https://images.pexels.com/photos/7974839/pexels-photo-7974839.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  pool2: "https://images.pexels.com/photos/12387870/pexels-photo-12387870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  resort1: "https://images.pexels.com/photos/9119733/pexels-photo-9119733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  resort2: "https://images.pexels.com/photos/12387865/pexels-photo-12387865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  pool3: "https://images.pexels.com/photos/12387909/pexels-photo-12387909.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  lobby1: "https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  lobby2: "https://images.pexels.com/photos/29649745/pexels-photo-29649745.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  villa1: "https://images.pexels.com/photos/34790496/pexels-photo-34790496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  villa2: "https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  villa3: "https://images.pexels.com/photos/20975727/pexels-photo-20975727.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  room1: "https://images.pexels.com/photos/35868592/pexels-photo-35868592.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  room2: "https://images.pexels.com/photos/2725675/pexels-photo-2725675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  room3: "https://images.pexels.com/photos/7031731/pexels-photo-7031731.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  arab: "https://images.pexels.com/photos/7974836/pexels-photo-7974836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ocean: "https://images.pexels.com/photos/19075385/pexels-photo-19075385.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  mtn: "https://images.pexels.com/photos/20975726/pexels-photo-20975726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

const roomTypes = [
  { name: "Deluxe Room", price: 0, size: "35 sq.m", beds: "King Bed", maxGuests: 2 },
  { name: "Premium Suite", price: 3000, size: "55 sq.m", beds: "King Bed + Sofa", maxGuests: 3 },
  { name: "Royal Suite", price: 8000, size: "85 sq.m", beds: "King Bed + Living Area", maxGuests: 4 },
  { name: "Presidential Suite", price: 18000, size: "150 sq.m", beds: "King Bed + Lounge + Dining", maxGuests: 4 },
];

const policies = [
  "Check-in from 14:00, Check-out by 12:00",
  "Valid government ID required at check-in",
  "Free cancellation up to 24 hours before check-in",
  "Children under 6 stay free with existing bedding",
  "Pets not allowed unless specified",
];

function slug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function POST() {
  try {
    const ex = await db.select({ count: sql<number>`count(*)` }).from(hotels);
    if (Number(ex[0].count) > 0) return NextResponse.json({ message: "Already seeded" });

    const hotelData = [
      // ─── DELHI / NCR ───
      { name: "The Imperial New Delhi", slug: slug("The Imperial New Delhi"), city: "New Delhi", state: "Delhi", address: "Janpath, Connaught Place, New Delhi 110001", description: "A heritage grand luxury hotel blending colonial elegance with modern opulence, steps from India Gate.", longDescription: "Established in 1936, The Imperial is a living museum of art and history. The hotel features over 5,000 original works of art, including lithographs and paintings from the 18th and 19th centuries. Situated on the prestigious Janpath in the heart of Lutyens' Delhi, it offers world-class dining, an award-winning spa, and impeccable service that has hosted royalty and heads of state.", image: imgs.lobby1, images: [imgs.lobby1, imgs.room1, imgs.pool1, imgs.room2], rating: "4.9", reviewCount: 4250, pricePerNight: 18500, originalPrice: 24000, amenities: ["Infinity Pool", "Luxury Spa", "Fine Dining", "Butler Service", "Valet Parking", "Heritage Walk", "Business Centre", "Fitness Centre", "Concierge", "Airport Transfer"], roomTypes, roomsAvailable: 8, starRating: 5, propertyType: "Heritage Hotel", featured: true, commissionPercent: 20, policies },
      { name: "The Oberoi Gurugram", slug: slug("The Oberoi Gurugram"), city: "Gurugram", state: "Haryana", address: "443 Udyog Vihar, Phase V, Gurugram 122016", description: "Ultra-modern luxury hotel with world-class amenities in the heart of India's business capital.", longDescription: "The Oberoi Gurugram is a masterpiece of contemporary design. With floor-to-ceiling windows offering panoramic views, a 9-hole golf course, and Michelin-quality restaurants, this is where business meets pleasure.", image: imgs.pool2, images: [imgs.pool2, imgs.room1, imgs.room3], rating: "4.8", reviewCount: 2180, pricePerNight: 14500, originalPrice: 19000, amenities: ["Golf Course", "Rooftop Pool", "Spa", "3 Restaurants", "Business Centre", "Gym", "Concierge", "Valet", "Bar Lounge", "Conference Halls"], roomTypes, roomsAvailable: 12, starRating: 5, propertyType: "Luxury Hotel", featured: true, commissionPercent: 20, policies },

      // ─── RAJASTHAN ───
      { name: "Taj Lake Palace Udaipur", slug: slug("Taj Lake Palace Udaipur"), city: "Udaipur", state: "Rajasthan", address: "Lake Pichola, Udaipur 313001", description: "A floating marble palace on Lake Pichola — one of the most romantic hotels in the world.", longDescription: "Built in 1746 as a royal pleasure palace, the Taj Lake Palace appears to float on the serene waters of Lake Pichola. Every room offers breathtaking lake and mountain views, and the hotel can only be reached by boat, making every arrival a cinematic experience. It has been voted the most romantic hotel in the world multiple times.", image: imgs.villa2, images: [imgs.villa2, imgs.lobby1, imgs.room2, imgs.pool3], rating: "4.9", reviewCount: 5340, pricePerNight: 32000, originalPrice: 42000, amenities: ["Boat Transfer", "Lake View", "Royal Spa", "Heritage Dining", "Rooftop Restaurant", "Private Terrace", "Cultural Performances", "Yoga Sessions", "Library", "Gift Shop"], roomTypes, roomsAvailable: 5, starRating: 5, propertyType: "Heritage Palace", featured: true, commissionPercent: 20, policies },
      { name: "Rambagh Palace Jaipur", slug: slug("Rambagh Palace Jaipur"), city: "Jaipur", state: "Rajasthan", address: "Bhawani Singh Road, Jaipur 302005", description: "Former residence of the Maharaja of Jaipur — now India's most iconic palace hotel.", longDescription: "Set amidst 47 acres of lush gardens, Rambagh Palace is the jewel of Jaipur. Originally built in 1835, the palace hotel features Mughal-inspired gardens, hand-carved marble screens, and a legendary spa. Each suite is individually designed with antiques and original artworks.", image: imgs.arab, images: [imgs.arab, imgs.lobby2, imgs.room1], rating: "4.8", reviewCount: 3890, pricePerNight: 28000, originalPrice: 35000, amenities: ["Mughal Gardens", "Royal Spa", "Polo Lounge", "Heritage Walk", "Fine Dining", "Indoor Pool", "Croquet Lawn", "Private Dining", "Vintage Car Rides", "Palace Tour"], roomTypes, roomsAvailable: 7, starRating: 5, propertyType: "Heritage Palace", featured: true, commissionPercent: 20, policies },

      // ─── GOA ───
      { name: "Taj Exotica Resort Goa", slug: slug("Taj Exotica Resort Goa"), city: "South Goa", state: "Goa", address: "Calwaddo, Benaulim, South Goa 403716", description: "A Mediterranean-style luxury resort set on 56 acres along Benaulim Beach.", longDescription: "Taj Exotica is Goa's most luxurious beachfront resort. Spread across 56 acres of landscaped gardens, it features a championship golf course, Jiva Spa, and direct beach access to one of Goa's most pristine stretches of sand. The architecture draws from Goan-Portuguese heritage.", image: imgs.pool3, images: [imgs.pool3, imgs.villa1, imgs.ocean, imgs.room2], rating: "4.7", reviewCount: 4120, pricePerNight: 16500, originalPrice: 22000, amenities: ["Private Beach", "Golf Course", "Jiva Spa", "3 Restaurants", "Infinity Pool", "Water Sports", "Kids Club", "Yoga Pavilion", "Beach Cabanas", "Sunset Bar"], roomTypes, roomsAvailable: 18, starRating: 5, propertyType: "Beach Resort", featured: true, commissionPercent: 20, policies },
      { name: "W Goa", slug: slug("W Goa"), city: "North Goa", state: "Goa", address: "Vagator, Bardez, North Goa 403509", description: "Vibrant lifestyle resort perched on a cliff overlooking the Arabian Sea with bohemian energy.", image: imgs.ocean, images: [imgs.ocean, imgs.pool1, imgs.room1], rating: "4.6", reviewCount: 2560, pricePerNight: 19000, originalPrice: 25000, amenities: ["Cliff-edge Pool", "Beach Access", "W Lounge", "Spa", "Rock Pool Bar", "Fitness Centre", "Live DJ", "Sunset Terrace", "Curated Experiences"], roomTypes, roomsAvailable: 14, starRating: 5, propertyType: "Lifestyle Resort", commissionPercent: 20, policies },

      // ─── KERALA ───
      { name: "Kumarakom Lake Resort", slug: slug("Kumarakom Lake Resort"), city: "Kumarakom", state: "Kerala", address: "Kumarakom North, Kottayam 686563", description: "Award-winning luxury resort on the banks of Vembanad Lake with authentic Kerala heritage villas.", image: imgs.villa1, images: [imgs.villa1, imgs.pool3, imgs.room2], rating: "4.8", reviewCount: 3670, pricePerNight: 14000, originalPrice: 18000, amenities: ["Backwater Cruise", "Ayurvedic Spa", "Infinity Pool", "Heritage Villas", "Bird Watching", "Fishing", "Yoga", "Cooking Classes", "Cultural Shows", "Butler Service"], roomTypes, roomsAvailable: 10, starRating: 5, propertyType: "Lakeside Resort", featured: true, commissionPercent: 20, policies },
      { name: "Marari Beach Resort", slug: slug("Marari Beach Resort"), city: "Alleppey", state: "Kerala", address: "Mararikulam, Alleppey 688549", description: "A pristine beachfront eco-luxury resort with traditional Kerala architecture and Ayurvedic wellness.", image: imgs.ocean, images: [imgs.ocean, imgs.villa1, imgs.room3], rating: "4.5", reviewCount: 1890, pricePerNight: 9500, originalPrice: 13000, amenities: ["Private Beach", "Ayurveda Centre", "Pool", "Organic Restaurant", "Yoga", "Cycling", "Village Walk", "Cooking Class"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 20, starRating: 4, propertyType: "Beach Resort", commissionPercent: 20, policies },

      // ─── MUMBAI ───
      { name: "The Taj Mahal Palace Mumbai", slug: slug("The Taj Mahal Palace Mumbai"), city: "Mumbai", state: "Maharashtra", address: "Apollo Bunder, Colaba, Mumbai 400001", description: "India's most iconic hotel — a landmark of luxury overlooking the Gateway of India since 1903.", image: imgs.lobby2, images: [imgs.lobby2, imgs.room1, imgs.pool2, imgs.room2], rating: "4.9", reviewCount: 8920, pricePerNight: 22000, originalPrice: 28000, amenities: ["Sea View", "Luxury Spa", "10 Restaurants & Bars", "Rooftop Pool", "Butler Service", "Heritage Wing", "Business Centre", "Yacht Charter", "Art Collection", "Concierge"], roomTypes, roomsAvailable: 6, starRating: 5, propertyType: "Heritage Hotel", featured: true, commissionPercent: 20, policies },

      // ─── KARNATAKA ───
      { name: "The Leela Palace Bengaluru", slug: slug("The Leela Palace Bengaluru"), city: "Bengaluru", state: "Karnataka", address: "23 HAL Old Airport Road, Bengaluru 560008", description: "A royal palace hotel inspired by the Mysore Palace, set amidst 9 acres of tropical gardens.", image: imgs.resort1, images: [imgs.resort1, imgs.lobby1, imgs.room1], rating: "4.8", reviewCount: 3420, pricePerNight: 15500, originalPrice: 20000, amenities: ["Royal Gardens", "Rooftop Pool", "Spa by ESPA", "4 Restaurants", "Library Bar", "Business Centre", "Fitness", "Concierge", "Valet", "High Tea"], roomTypes, roomsAvailable: 11, starRating: 5, propertyType: "Palace Hotel", commissionPercent: 20, policies },
      { name: "Evolve Back Hampi", slug: slug("Evolve Back Hampi"), city: "Hampi", state: "Karnataka", address: "Kamalapura, Hampi 583221", description: "An ultra-luxury resort modeled after the ancient Vijayanagara Empire ruins of Hampi.", image: imgs.villa3, images: [imgs.villa3, imgs.pool1, imgs.room3], rating: "4.7", reviewCount: 1240, pricePerNight: 24000, originalPrice: 32000, amenities: ["Heritage Ruins View", "Private Pool Villas", "Spa", "Temple Tours", "Coracle Rides", "Archery", "Cycling", "Fine Dining", "Stargazing"], roomTypes, roomsAvailable: 6, starRating: 5, propertyType: "Luxury Resort", commissionPercent: 20, policies },

      // ─── TAMIL NADU ───
      { name: "ITC Grand Chola Chennai", slug: slug("ITC Grand Chola Chennai"), city: "Chennai", state: "Tamil Nadu", address: "63 Mount Road, Guindy, Chennai 600032", description: "South India's largest luxury hotel, inspired by the grandeur of the Chola dynasty.", image: imgs.pool2, images: [imgs.pool2, imgs.lobby1, imgs.room1, imgs.room2], rating: "4.7", reviewCount: 4560, pricePerNight: 11000, originalPrice: 15000, amenities: ["Grand Lobby", "Kaya Kalp Spa", "Rooftop Pool", "6 Restaurants", "Ballroom", "Business Centre", "Fitness", "Concierge", "Library", "Art Gallery"], roomTypes, roomsAvailable: 25, starRating: 5, propertyType: "Grand Hotel", commissionPercent: 20, policies },

      // ─── HIMACHAL ───
      { name: "Wildflower Hall Shimla", slug: slug("Wildflower Hall Shimla"), city: "Shimla", state: "Himachal Pradesh", address: "Charabra, Shimla 171012", description: "An Oberoi luxury retreat at 8,250 feet in the Himalayas with breathtaking cedar forest views.", image: imgs.mtn, images: [imgs.mtn, imgs.resort1, imgs.room2], rating: "4.9", reviewCount: 2890, pricePerNight: 26000, originalPrice: 34000, amenities: ["Mountain Views", "Heated Pool", "Oberoi Spa", "Trekking", "Horse Riding", "Archery", "Fine Dining", "Library", "Yoga", "Bonfire"], roomTypes, roomsAvailable: 8, starRating: 5, propertyType: "Mountain Resort", featured: true, commissionPercent: 20, policies },

      // ─── UTTARAKHAND ───
      { name: "The Naini Retreat Nainital", slug: slug("The Naini Retreat Nainital"), city: "Nainital", state: "Uttarakhand", address: "Ayarpatta Slopes, Nainital 263002", description: "Heritage colonial estate overlooking Naini Lake with panoramic Himalayan views.", image: imgs.mtn, images: [imgs.mtn, imgs.room3, imgs.resort1], rating: "4.5", reviewCount: 1560, pricePerNight: 8500, originalPrice: 12000, amenities: ["Lake View", "Spa", "Restaurant", "Garden", "Library", "Billiards", "Bonfire", "Nature Walks"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 15, starRating: 4, propertyType: "Heritage Retreat", commissionPercent: 20, policies },

      // ─── JAMMU & KASHMIR ───
      { name: "The Lalit Grand Palace Srinagar", slug: slug("The Lalit Grand Palace Srinagar"), city: "Srinagar", state: "Jammu & Kashmir", address: "Gupkar Road, Srinagar 190001", description: "A 1910 heritage palace hotel set amidst Chinar trees with views of Dal Lake and the Zabarwan Hills.", image: imgs.resort2, images: [imgs.resort2, imgs.lobby2, imgs.room1], rating: "4.7", reviewCount: 2340, pricePerNight: 16000, originalPrice: 21000, amenities: ["Dal Lake View", "Heritage Palace", "Spa", "Shikara Rides", "Mughal Gardens Tour", "Restaurant", "Bar", "Fitness", "Library", "Concierge"], roomTypes, roomsAvailable: 9, starRating: 5, propertyType: "Heritage Palace", commissionPercent: 20, policies },

      // ─── WEST BENGAL ───
      { name: "The Oberoi Grand Kolkata", slug: slug("The Oberoi Grand Kolkata"), city: "Kolkata", state: "West Bengal", address: "15 Jawaharlal Nehru Road, Kolkata 700013", description: "The grand dame of Kolkata — a Victorian-era luxury hotel on the famous Chowringhee Road.", image: imgs.lobby1, images: [imgs.lobby1, imgs.room1, imgs.pool2], rating: "4.6", reviewCount: 3120, pricePerNight: 10500, originalPrice: 14000, amenities: ["Heritage Architecture", "Pool", "Spa", "3 Restaurants", "Bar", "Business Centre", "Fitness", "Concierge", "Afternoon Tea", "Garden"], roomTypes, roomsAvailable: 16, starRating: 5, propertyType: "Heritage Hotel", commissionPercent: 20, policies },

      // ─── TELANGANA ───
      { name: "Taj Falaknuma Palace Hyderabad", slug: slug("Taj Falaknuma Palace Hyderabad"), city: "Hyderabad", state: "Telangana", address: "Engine Bowli, Falaknuma, Hyderabad 500053", description: "A Nizam's scorpion-shaped palace perched 2,000 feet above Hyderabad — pure royal grandeur.", image: imgs.arab, images: [imgs.arab, imgs.lobby2, imgs.room2, imgs.pool1], rating: "4.9", reviewCount: 3780, pricePerNight: 35000, originalPrice: 45000, amenities: ["Palace Tour", "Vintage Car Ride", "Royal Spa", "Fine Dining", "Heritage Walk", "Private Terrace", "Library", "Billiards", "Royal High Tea", "Stargazing"], roomTypes, roomsAvailable: 4, starRating: 5, propertyType: "Heritage Palace", featured: true, commissionPercent: 20, policies },

      // ─── MADHYA PRADESH ───
      { name: "Taj Usha Kiran Palace Gwalior", slug: slug("Taj Usha Kiran Palace Gwalior"), city: "Gwalior", state: "Madhya Pradesh", address: "Jayendraganj, Lashkar, Gwalior 474009", description: "120-year-old palace hotel that was once the royal guesthouse of the Scindia dynasty.", image: imgs.lobby2, images: [imgs.lobby2, imgs.room1, imgs.resort1], rating: "4.5", reviewCount: 980, pricePerNight: 9000, originalPrice: 12000, amenities: ["Heritage Palace", "Pool", "Spa", "Restaurant", "Garden", "Fort Visit", "Royal Dining", "Library"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 12, starRating: 4, propertyType: "Heritage Palace", commissionPercent: 20, policies },

      // ─── ANDHRA PRADESH ───
      { name: "Taj Krishna Visakhapatnam", slug: slug("Taj Krishna Visakhapatnam"), city: "Visakhapatnam", state: "Andhra Pradesh", address: "Beach Road, Visakhapatnam 530002", description: "Elegant beachfront luxury hotel on the Bay of Bengal with panoramic ocean views.", image: imgs.ocean, images: [imgs.ocean, imgs.room3, imgs.pool1], rating: "4.4", reviewCount: 1450, pricePerNight: 7500, originalPrice: 10000, amenities: ["Sea View", "Pool", "Spa", "2 Restaurants", "Bar", "Fitness", "Beach Access", "Business Centre"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 22, starRating: 5, propertyType: "Luxury Hotel", commissionPercent: 20, policies },

      // ─── ASSAM ───
      { name: "Taj Vivanta Guwahati", slug: slug("Taj Vivanta Guwahati"), city: "Guwahati", state: "Assam", address: "GS Road, Guwahati 781005", description: "Northeast India's finest luxury hotel, gateway to exploring the seven sisters.", image: imgs.resort1, images: [imgs.resort1, imgs.room1, imgs.pool2], rating: "4.3", reviewCount: 870, pricePerNight: 6500, originalPrice: 9000, amenities: ["Pool", "Spa", "Restaurant", "Bar", "Fitness", "Business Centre", "Concierge", "Garden"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 20, starRating: 4, propertyType: "Luxury Hotel", commissionPercent: 20, policies },

      // ─── PUNJAB ───
      { name: "Hyatt Regency Amritsar", slug: slug("Hyatt Regency Amritsar"), city: "Amritsar", state: "Punjab", address: "MBM Farms, GT Road, Amritsar 143001", description: "Premium luxury hotel near the Golden Temple with grand Punjabi hospitality.", image: imgs.pool1, images: [imgs.pool1, imgs.room2, imgs.lobby1], rating: "4.5", reviewCount: 1670, pricePerNight: 7000, originalPrice: 9500, amenities: ["Pool", "Spa", "3 Restaurants", "Bar", "Fitness", "Golden Temple Shuttle", "Business Centre", "Banquet Hall"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 18, starRating: 5, propertyType: "Luxury Hotel", commissionPercent: 20, policies },

      // ─── ODISHA ───
      { name: "Mayfair Lagoon Bhubaneswar", slug: slug("Mayfair Lagoon Bhubaneswar"), city: "Bhubaneswar", state: "Odisha", address: "Jaydev Vihar, Bhubaneswar 751013", description: "Sprawling luxury lagoon resort in the Temple City with 12 acres of tropical gardens.", image: imgs.pool3, images: [imgs.pool3, imgs.resort2, imgs.room3], rating: "4.4", reviewCount: 1230, pricePerNight: 6000, originalPrice: 8500, amenities: ["Lagoon Pool", "Spa", "4 Restaurants", "Bar", "Fitness", "Garden", "Temple Tours", "Business Centre"], roomTypes: roomTypes.slice(0, 3), roomsAvailable: 24, starRating: 5, propertyType: "Lagoon Resort", commissionPercent: 20, policies },
    ];

    await db.insert(hotels).values(hotelData);

    // Seed reviews
    const reviewData = hotelData.flatMap((_, i) => [
      { hotelId: i + 1, guestName: "Rajesh Khanna", rating: 5, title: "Absolutely magnificent experience", comment: "The attention to detail is extraordinary. Every moment felt curated for luxury. The staff anticipated our every need. Will return without question.", stayDate: "2026-01" },
      { hotelId: i + 1, guestName: "Priya Sharma", rating: 5, title: "World-class service and ambiance", comment: "From the moment we arrived, we were treated like royalty. The rooms are spotless, the food is divine, and the views are breathtaking. A gem of Indian hospitality.", stayDate: "2026-02" },
      { hotelId: i + 1, guestName: "Ankit Verma", rating: 4, title: "Luxury at its finest", comment: "Beautiful property with excellent amenities. The spa was incredible and the restaurant served some of the best food I've had. Highly recommend for special occasions.", stayDate: "2025-12" },
    ]);
    await db.insert(reviews).values(reviewData);

    return NextResponse.json({ message: "Seeded successfully", hotels: hotelData.length });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
