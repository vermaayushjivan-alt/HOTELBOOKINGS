"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Star, MapPin, SlidersHorizontal, ChevronDown, X, Sparkles, Phone, ArrowRight } from "lucide-react";

interface Hotel {
  id: number; name: string; slug: string; city: string; state: string; address: string;
  description: string; image: string; rating: string; reviewCount: number;
  pricePerNight: number; originalPrice: number | null; amenities: string[];
  roomsAvailable: number; starRating: number; propertyType: string;
}

function HotelsContent() {
  const searchParams = useSearchParams();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("featured");
  const [searchVal, setSearchVal] = useState(searchParams.get("q") || "");
  const [filterState, setFilterState] = useState(searchParams.get("state") || "");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    const q = searchParams.get("q"); const state = searchParams.get("state"); const city = searchParams.get("city"); const featured = searchParams.get("featured");
    if (q) params.set("q", q);
    if (state) params.set("state", state);
    if (city) params.set("city", city);
    if (featured) params.set("featured", featured);
    fetch(`/api/hotels?${params.toString()}`)
      .then(r => r.json()).then(d => { if (Array.isArray(d)) setHotels(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [searchParams]);

  const sortedHotels = [...hotels].sort((a, b) => {
    if (sortBy === "price-low") return a.pricePerNight - b.pricePerNight;
    if (sortBy === "price-high") return b.pricePerNight - a.pricePerNight;
    if (sortBy === "rating") return parseFloat(b.rating) - parseFloat(a.rating);
    return b.reviewCount - a.reviewCount;
  });

  const filteredHotels = filterState ? sortedHotels.filter(h => h.state === filterState) : sortedHotels;
  const states = [...new Set(hotels.map(h => h.state))].sort();

  return (
    <main className="min-h-screen bg-ivory">
      {/* Header */}
      <header className="bg-charcoal text-white">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-charcoal" />
            </div>
            <span className="text-lg font-bold tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>Safar<span className="text-gold">Buddy</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <a href="tel:1800-123-4567" className="hidden md:flex items-center gap-2 text-sm text-gold/70 hover:text-gold"><Phone className="w-4 h-4" /> 1800-123-4567</a>
            <Link href="/" className="text-sm text-white/60 hover:text-white tracking-wide">Home</Link>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-charcoal text-white pb-12 pt-4">
        <div className="max-w-[1400px] mx-auto px-6">
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-medium">Explore Our Collection</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
            {searchParams.get("state") ? `Hotels in ${searchParams.get("state")}` :
             searchParams.get("city") ? `Hotels in ${searchParams.get("city")}` :
             searchParams.get("q") ? `Results for "${searchParams.get("q")}"` :
             "All Luxury Properties"}
          </h1>

          {/* Search */}
          <div className="mt-8 flex gap-3">
            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl flex items-center gap-3 px-5 border border-white/10">
              <Search className="w-5 h-5 text-gold/60" />
              <input
                type="text" value={searchVal} onChange={e => setSearchVal(e.target.value)}
                placeholder="Search city, state, or hotel..."
                className="w-full py-3.5 bg-transparent text-white placeholder-white/30 outline-none font-light tracking-wide"
                onKeyDown={e => { if (e.key === "Enter") window.location.href = `/hotels?q=${encodeURIComponent(searchVal)}`; }}
              />
            </div>
            <Link href={`/hotels?q=${encodeURIComponent(searchVal)}`} className="btn-gold px-6 py-3 rounded-xl text-sm uppercase tracking-wider whitespace-nowrap">
              Search
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-10">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <p className="text-slate-dark/60 font-light tracking-wide">
            <span className="text-charcoal font-semibold">{filteredHotels.length}</span> {filteredHotels.length === 1 ? "property" : "properties"} found
          </p>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-4 py-2.5 border border-gold/20 rounded-xl text-sm text-charcoal hover:border-gold/50 transition-colors tracking-wide">
              <SlidersHorizontal className="w-4 h-4 text-gold" /> Filters {filterState && <span className="bg-gold text-charcoal text-[10px] px-1.5 py-0.5 rounded-full">{filterState}</span>}
            </button>
            <div className="relative">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="appearance-none bg-white border border-gold/20 rounded-xl px-4 py-2.5 pr-8 text-sm text-charcoal focus:border-gold/50 outline-none tracking-wide cursor-pointer">
                <option value="featured">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2 text-gold/50 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="mb-8 bg-white rounded-2xl p-6 border border-gold/10 anim-slide-down">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-charcoal tracking-wide">Filter by State</h3>
              {filterState && (
                <button onClick={() => setFilterState("")} className="text-xs text-danger flex items-center gap-1">
                  <X className="w-3 h-3" /> Clear
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {states.map(s => (
                <button key={s} onClick={() => setFilterState(filterState === s ? "" : s)}
                  className={`px-4 py-2 rounded-full text-sm tracking-wide transition-all ${filterState === s ? "bg-charcoal text-gold" : "bg-pearl text-slate-dark/70 hover:bg-champagne border border-gold/10"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Hotel Grid */}
        {loading ? (
          <div className="text-center py-32">
            <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin mx-auto" />
            <p className="text-slate-dark/40 mt-6 tracking-wide font-light">Discovering luxury properties...</p>
          </div>
        ) : filteredHotels.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-5xl mb-6">🏨</p>
            <h3 className="text-2xl font-bold text-charcoal" style={{ fontFamily: "var(--font-serif)" }}>No Properties Found</h3>
            <p className="text-slate-dark/50 mt-3 font-light tracking-wide">Try adjusting your search or filters</p>
            <Link href="/hotels" className="inline-flex items-center gap-2 btn-gold px-8 py-3 rounded-full text-sm uppercase tracking-wider mt-8">
              View All Hotels
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredHotels.map(hotel => (
              <Link key={hotel.id} href={`/hotels/${hotel.slug}`} className="luxury-card rounded-2xl overflow-hidden bg-white group">
                <div className="img-overlay h-64 relative">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 z-10 bg-charcoal/80 backdrop-blur-sm text-gold text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full font-medium">
                    {hotel.propertyType}
                  </div>
                  {hotel.originalPrice && (
                    <div className="absolute top-4 right-4 z-10 bg-success/90 text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                      {Math.round(((hotel.originalPrice - hotel.pricePerNight) / hotel.originalPrice) * 100)}% OFF
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 z-10 flex gap-1">
                    {Array.from({ length: hotel.starRating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-charcoal tracking-wide group-hover:text-gold-dark transition-colors" style={{ fontFamily: "var(--font-serif)" }}>
                    {hotel.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-sm text-slate-dark/50">
                    <MapPin className="w-3.5 h-3.5 text-gold/60" />
                    <span className="tracking-wide">{hotel.city}, {hotel.state}</span>
                  </div>

                  <p className="text-slate-dark/50 text-sm mt-3 font-light leading-relaxed line-clamp-2">{hotel.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {hotel.amenities.slice(0, 4).map(a => (
                      <span key={a} className="text-[10px] px-2.5 py-1 bg-champagne text-gold-dark rounded-full tracking-wide">{a}</span>
                    ))}
                    {hotel.amenities.length > 4 && <span className="text-[10px] px-2.5 py-1 bg-champagne text-gold-dark rounded-full">+{hotel.amenities.length - 4}</span>}
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-5 border-t border-charcoal/5">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-charcoal">₹{hotel.pricePerNight.toLocaleString("en-IN")}</span>
                        {hotel.originalPrice && <span className="text-sm text-slate-dark/40 line-through">₹{hotel.originalPrice.toLocaleString("en-IN")}</span>}
                      </div>
                      <p className="text-[11px] text-slate-dark/40 tracking-wider mt-0.5">per night · taxes extra</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-charcoal text-gold px-3 py-1.5 rounded-full">
                      <Star className="w-3 h-3 fill-gold" />
                      <span className="text-sm font-semibold">{hotel.rating}</span>
                      <span className="text-[10px] text-white/40">({hotel.reviewCount})</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-charcoal text-white border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>Safar<span className="text-gold">Buddy</span></span>
          </div>
          <p className="text-xs text-white/30 tracking-wide">© 2026 SafarBuddy. Crafted with elegance in India.</p>
        </div>
      </footer>
    </main>
  );
}

export default function HotelsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory flex items-center justify-center"><div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin" /></div>}>
      <HotelsContent />
    </Suspense>
  );
}
