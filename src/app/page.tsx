"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Search, Star, MapPin, Shield, Award, Clock, Phone, Mail, ArrowRight, ChevronRight, Sparkles } from "lucide-react";
// Note: Phone, Sparkles used in footer section

interface Hotel {
  id: number; name: string; slug: string; city: string; state: string; image: string;
  rating: string; reviewCount: number; pricePerNight: number; originalPrice: number | null;
  starRating: number; propertyType: string; featured: boolean; amenities: string[];
}

const STATES = [
  "Rajasthan", "Goa", "Kerala", "Maharashtra", "Delhi", "Karnataka",
  "Tamil Nadu", "Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir",
  "West Bengal", "Telangana", "Punjab", "Assam", "Odisha",
  "Madhya Pradesh", "Andhra Pradesh", "Haryana",
];

export default function Home() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [featured, setFeatured] = useState<Hotel[]>([]);
  const [search, setSearch] = useState("");
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    fetch("/api/seed", { method: "POST" }).then(() => setSeeded(true)).catch(() => setSeeded(true));
  }, []);

  useEffect(() => {
    if (!seeded) return;
    fetch("/api/hotels").then(r => r.json()).then(d => { if (Array.isArray(d)) setHotels(d); });
    fetch("/api/hotels?featured=true").then(r => r.json()).then(d => { if (Array.isArray(d)) setFeatured(d); });
  }, [seeded]);

  const statesWithHotels = [...new Set(hotels.map(h => h.state))];

  return (
    <main className="min-h-screen bg-ivory">
      <Header />

      {/* ─── HERO ─── */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="anim-fade-up opacity-0">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="gold-line-left" />
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">India&apos;s Finest Hotel Collection</span>
              <div className="gold-line-left rotate-180" />
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Where Luxury<br />
              <span className="text-gold italic font-medium">Meets Legacy</span>
            </h1>

            <p className="text-white/60 text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
              Discover handpicked luxury hotels, heritage palaces & premium resorts across every state of India
            </p>
          </div>

          {/* ─── SEARCH BAR ─── */}
          <div className="mt-12 anim-fade-up opacity-0 delay-300">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-2 border border-white/20 max-w-3xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-3 px-5">
                  <Search className="w-5 h-5 text-gold" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search by city, state, or hotel name..."
                    className="w-full py-4 bg-transparent text-white placeholder-white/40 outline-none text-lg font-light tracking-wide"
                  />
                </div>
                <Link
                  href={`/hotels${search ? `?q=${encodeURIComponent(search)}` : ""}`}
                  className="btn-gold px-8 py-4 rounded-xl text-sm uppercase tracking-[0.15em] font-semibold whitespace-nowrap"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>

          {/* ─── TRUST STRIP ─── */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 anim-fade-up opacity-0 delay-500">
            {[
              { icon: Shield, text: "Verified Properties" },
              { icon: Award, text: "Best Price Guarantee" },
              { icon: Clock, text: "24/7 Concierge" },
              { icon: Star, text: "20,000+ Happy Guests" },
            ].map(b => (
              <div key={b.text} className="flex items-center gap-2 text-white/50 text-sm tracking-wide">
                <b.icon className="w-4 h-4 text-gold/70" />
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 anim-float">
          <span className="text-white/30 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent" />
        </div>
      </section>

      {/* ─── FEATURED COLLECTION ─── */}
      <section className="py-24 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Featured Properties
            </h2>
            <div className="gold-line w-32 mx-auto mt-6" />
            <p className="text-slate-dark/60 mt-6 max-w-xl mx-auto font-light text-lg tracking-wide">
              A collection of India&apos;s most extraordinary hotels, palaces, and resorts — personally inspected and approved
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.slice(0, 6).map((hotel, i) => (
              <Link
                key={hotel.id}
                href={`/hotels/${hotel.slug}`}
                className={`luxury-card rounded-2xl overflow-hidden bg-white group ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <div className={`img-overlay ${i === 0 ? "h-80 md:h-full" : "h-64"}`}>
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 z-10 bg-charcoal/80 backdrop-blur-sm text-gold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-medium">
                    {hotel.propertyType}
                  </div>
                  {hotel.originalPrice && (
                    <div className="absolute top-4 right-4 z-10 bg-success/90 text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                      Save ₹{(hotel.originalPrice - hotel.pricePerNight).toLocaleString("en-IN")}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
                    <h3 className={`font-bold text-white tracking-wide ${i === 0 ? "text-2xl md:text-3xl" : "text-xl"}`} style={{ fontFamily: "var(--font-serif)" }}>
                      {hotel.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {hotel.city}, {hotel.state}</span>
                      <span className="flex items-center gap-1 text-gold"><Star className="w-3 h-3 fill-gold" /> {hotel.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-charcoal">₹{hotel.pricePerNight.toLocaleString("en-IN")}</span>
                      {hotel.originalPrice && <span className="text-sm text-slate-dark/40 line-through">₹{hotel.originalPrice.toLocaleString("en-IN")}</span>}
                    </div>
                    <p className="text-xs text-slate-dark/50 tracking-wide mt-0.5">per night · taxes extra</p>
                  </div>
                  <span className="text-gold text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    View <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DESTINATIONS BY STATE ─── */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Across India</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Explore by <span className="italic text-gold">Destination</span>
            </h2>
            <div className="gold-line w-32 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {STATES.map(state => {
              const count = hotels.filter(h => h.state === state).length;
              return (
                <Link
                  key={state}
                  href={`/hotels?state=${encodeURIComponent(state)}`}
                  className="group border border-white/10 rounded-xl p-5 text-center hover:border-gold/40 hover:bg-white/5 transition-all duration-500"
                >
                  <p className="font-semibold text-white group-hover:text-gold transition-colors tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>{state}</p>
                  <p className="text-xs text-white/40 mt-1 tracking-wider">{count} {count === 1 ? "Property" : "Properties"}</p>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/hotels" className="inline-flex items-center gap-2 btn-gold px-8 py-3.5 rounded-full text-sm uppercase tracking-[0.15em]">
              View All Hotels <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS / COMMISSION ─── */}
      <section className="py-24 bg-cream" id="about">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Earn With Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Your 20% Commission on <span className="italic text-gold-dark">Every Booking</span>
            </h2>
            <div className="gold-line w-32 mx-auto mt-6" />
            <p className="text-slate-dark/60 mt-6 max-w-2xl mx-auto font-light text-lg tracking-wide">
              List any hotel from any state, any city. When a guest books through SafarBuddy, you earn a flat 20% commission automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Guest Discovers", desc: "Travelers browse our curated collection of luxury properties from across all 28 states and 8 UTs of India", icon: "🔍" },
              { step: "02", title: "Instant Booking", desc: "Secure booking with instant confirmation. Guest gets e-ticket and hotel receives reservation details in real-time", icon: "📋" },
              { step: "03", title: "You Earn 20%", desc: "Flat 20% commission on every successful booking is credited to your account automatically. No hidden charges.", icon: "💰" },
            ].map(item => (
              <div key={item.step} className="luxury-card bg-white rounded-2xl p-8 text-center">
                <span className="text-5xl">{item.icon}</span>
                <div className="text-gold text-xs tracking-[0.4em] uppercase font-bold mt-4">Step {item.step}</div>
                <h3 className="text-xl font-bold text-charcoal mt-3 tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>{item.title}</h3>
                <p className="text-slate-dark/60 mt-3 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Commission Calculator */}
          <div className="mt-16 bg-charcoal rounded-3xl p-10 md:p-14 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Commission <span className="text-gold italic">Calculator</span>
            </h3>
            <p className="text-white/50 mt-3 font-light tracking-wide">See how much you earn on every booking</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-3xl mx-auto">
              {[
                { price: "₹5,000", nights: "3 Nights", total: "₹15,000", commission: "₹3,000" },
                { price: "₹15,000", nights: "2 Nights", total: "₹30,000", commission: "₹6,000" },
                { price: "₹35,000", nights: "4 Nights", total: "₹1,40,000", commission: "₹28,000" },
              ].map(ex => (
                <div key={ex.total} className="border border-white/10 rounded-2xl p-6 hover:border-gold/30 transition-colors">
                  <p className="text-white/40 text-xs tracking-wider uppercase">Room Rate: {ex.price}/night</p>
                  <p className="text-white/40 text-xs tracking-wider uppercase mt-1">{ex.nights}</p>
                  <div className="gold-line my-4" />
                  <p className="text-white/60 text-sm">Booking Value: {ex.total}</p>
                  <p className="text-gold text-3xl font-bold mt-2" style={{ fontFamily: "var(--font-serif)" }}>{ex.commission}</p>
                  <p className="text-gold/60 text-xs tracking-wider uppercase mt-1">Your Commission</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-16 bg-gradient-to-r from-gold-dark via-gold to-gold-light">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: `${statesWithHotels.length}+`, label: "Indian States" },
              { value: `${hotels.length}+`, label: "Luxury Properties" },
              { value: "20%", label: "Commission Rate" },
              { value: "24/7", label: "Concierge Support" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-charcoal" style={{ fontFamily: "var(--font-serif)" }}>{s.value}</p>
                <p className="text-charcoal/60 text-sm mt-2 tracking-wider uppercase font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 bg-ivory">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              What Our <span className="italic text-gold-dark">Guests Say</span>
            </h2>
            <div className="gold-line w-32 mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Arundhati Desai", loc: "Mumbai", text: "SafarBuddy transformed how I book hotels. The Taj Lake Palace Udaipur stay was absolutely magical. Every detail was perfect — from the boat ride to the suite.", stars: 5 },
              { name: "Vikram Rathore", loc: "Jaipur", text: "As a frequent business traveler, I trust only SafarBuddy for my hotel bookings. The best prices, instant confirmation, and the concierge service is exceptional.", stars: 5 },
              { name: "Dr. Kavitha Nair", loc: "Kochi", text: "Booked the Kumarakom Lake Resort for our anniversary. The experience was beyond expectations. SafarBuddy made the entire process effortless and elegant.", stars: 5 },
            ].map(t => (
              <div key={t.name} className="luxury-card bg-white rounded-2xl p-8">
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-slate-dark/70 mt-5 font-light leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 pt-6 border-t border-charcoal/5">
                  <p className="font-semibold text-charcoal tracking-wide">{t.name}</p>
                  <p className="text-xs text-slate-dark/50 mt-0.5 tracking-wider">{t.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/7974836/pexels-photo-7974836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=2000" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-charcoal/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Begin Your Journey</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-6 tracking-tight leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
            Every Great Journey Begins With a <span className="italic text-gold">Perfect Stay</span>
          </h2>
          <p className="text-white/50 text-lg mt-6 font-light tracking-wide">
            Explore our collection of {hotels.length}+ luxury properties across {statesWithHotels.length}+ Indian states
          </p>
          <Link href="/hotels" className="inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-full text-sm uppercase tracking-[0.2em] mt-10">
            Explore All Hotels <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-charcoal text-white" id="contact">
        <div className="max-w-[1400px] mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-charcoal" />
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>Safar<span className="text-gold">Buddy</span></span>
              </div>
              <p className="text-white/40 font-light leading-relaxed tracking-wide text-sm">
                India&apos;s premier luxury hotel booking platform. Curated properties across every state, with 20% commission on every booking.
              </p>
            </div>

            <div>
              <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-white/50">
                <li><Link href="/hotels" className="hover:text-gold transition-colors tracking-wide">All Hotels</Link></li>
                <li><Link href="/hotels?featured=true" className="hover:text-gold transition-colors tracking-wide">Featured Properties</Link></li>
                <li><a href="#about" className="hover:text-gold transition-colors tracking-wide">How It Works</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-semibold mb-6">Top Destinations</h4>
              <ul className="space-y-3 text-sm text-white/50">
                {["Rajasthan", "Goa", "Kerala", "Kashmir", "Himachal Pradesh"].map(s => (
                  <li key={s}><Link href={`/hotels?state=${encodeURIComponent(s)}`} className="hover:text-gold transition-colors tracking-wide">{s}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gold text-xs tracking-[0.3em] uppercase font-semibold mb-6">Contact</h4>
              <ul className="space-y-3 text-sm text-white/50">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-gold/50" /> 1800-123-4567 (Toll Free)</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-gold/50" /> concierge@safarbuddy.com</li>
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gold/50 mt-0.5" /> Connaught Place, New Delhi 110001</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 tracking-wide">
            <p>© 2026 SafarBuddy. All rights reserved. Crafted with elegance in India.</p>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Refund Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
