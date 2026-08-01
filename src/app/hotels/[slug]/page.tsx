"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Star, MapPin, Clock, ChevronLeft, ChevronRight, Check, Shield, Phone, Sparkles, X, Users, CalendarDays, Bed } from "lucide-react";

interface RoomType { name: string; price: number; size: string; beds: string; maxGuests: number; }
interface Hotel {
  id: number; name: string; slug: string; city: string; state: string; address: string;
  description: string; longDescription: string; image: string; images: string[];
  rating: string; reviewCount: number; pricePerNight: number; originalPrice: number | null;
  amenities: string[]; roomTypes: RoomType[]; roomsAvailable: number; starRating: number;
  propertyType: string; checkInTime: string; checkOutTime: string; policies: string[];
  commissionPercent: number;
}
interface Review { id: number; guestName: string; rating: number; title: string; comment: string; stayDate: string; }

export default function HotelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", checkIn: "", checkOut: "", rooms: "1", guests: "2", requests: "" });

  useEffect(() => {
    fetch(`/api/hotels?slug=${slug}`).then(r => r.json()).then(d => {
      if (d && d.id) {
        setHotel(d);
        setSelectedRoom(d.roomTypes?.[0] || null);
        fetch(`/api/reviews?hotelId=${d.id}`).then(r2 => r2.json()).then(rv => { if (Array.isArray(rv)) setReviews(rv); });
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [slug]);

  const calcNights = () => {
    if (!form.checkIn || !form.checkOut) return 1;
    const d1 = new Date(form.checkIn); const d2 = new Date(form.checkOut);
    const diff = Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calcNights();
  const roomPrice = hotel ? hotel.pricePerNight + (selectedRoom?.price || 0) : 0;
  const totalAmount = roomPrice * nights * parseInt(form.rooms);
  const commission = Math.round(totalAmount * 0.2);

  const handleBook = async () => {
    if (!hotel || !form.name || !form.email || !form.phone || !form.checkIn || !form.checkOut) return;
    try {
      const res = await fetch("/api/bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelId: hotel.id, guestName: form.name, guestEmail: form.email, guestPhone: form.phone,
          roomType: selectedRoom?.name || "Deluxe Room", rooms: parseInt(form.rooms), guests: parseInt(form.guests),
          checkIn: form.checkIn, checkOut: form.checkOut, nights, roomPrice, totalAmount, commissionAmount: commission,
          specialRequests: form.requests || null,
        }),
      });
      const data = await res.json();
      if (data.success) setConfirmed(data.booking.bookingId);
    } catch { alert("Booking failed. Please try again."); }
  };

  if (loading) return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="text-center">
        <div className="w-14 h-14 border-2 border-gold/20 border-t-gold rounded-full animate-spin mx-auto" />
        <p className="text-slate-dark/40 mt-6 tracking-wider font-light">Loading property details...</p>
      </div>
    </div>
  );

  if (!hotel) return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="text-center">
        <p className="text-5xl mb-6">🏨</p>
        <h2 className="text-3xl font-bold text-charcoal" style={{ fontFamily: "var(--font-serif)" }}>Property Not Found</h2>
        <Link href="/hotels" className="inline-block mt-6 btn-gold px-8 py-3 rounded-full text-sm uppercase tracking-wider">Browse Hotels</Link>
      </div>
    </div>
  );

  const allImages = hotel.images.length > 0 ? hotel.images : [hotel.image];

  return (
    <main className="min-h-screen bg-ivory">
      {/* Header */}
      <header className="bg-charcoal text-white sticky top-0 z-50 border-b border-gold/10">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/hotels" className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-sm tracking-wide">
              <ChevronLeft className="w-4 h-4" /> All Hotels
            </Link>
          </div>
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="font-bold text-sm" style={{ fontFamily: "var(--font-serif)" }}>Safar<span className="text-gold">Buddy</span></span>
          </Link>
        </div>
      </header>

      {/* Image Gallery */}
      <div className="relative h-[50vh] md:h-[60vh] bg-charcoal overflow-hidden">
        <img src={allImages[imgIdx]} alt={hotel.name} className="w-full h-full object-cover anim-fade-in" key={imgIdx} />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-charcoal/20" />

        {allImages.length > 1 && (
          <>
            <button onClick={() => setImgIdx((imgIdx - 1 + allImages.length) % allImages.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setImgIdx((imgIdx + 1) % allImages.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {allImages.map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === imgIdx ? "bg-gold w-8" : "bg-white/40"}`} />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-6 left-6 bg-charcoal/70 backdrop-blur-xl text-gold text-[10px] tracking-[0.2em] uppercase px-4 py-2 rounded-full font-medium">
          {hotel.propertyType}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-6 -mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gold/5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: hotel.starRating }).map((_, i) => <Star key={i} className="w-4 h-4 text-gold fill-gold" />)}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>{hotel.name}</h1>
                  <div className="flex items-center gap-2 mt-3 text-slate-dark/50">
                    <MapPin className="w-4 h-4 text-gold/60" />
                    <span className="font-light tracking-wide">{hotel.address}</span>
                  </div>
                </div>
                <div className="bg-charcoal rounded-xl px-5 py-3 text-center">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-2xl font-bold text-gold">{hotel.rating}</span>
                  </div>
                  <p className="text-[10px] text-white/50 tracking-wider mt-0.5">{hotel.reviewCount.toLocaleString()} reviews</p>
                </div>
              </div>

              <div className="gold-line my-6" />

              <p className="text-slate-dark/70 font-light leading-relaxed tracking-wide">{hotel.description}</p>
              {hotel.longDescription && <p className="text-slate-dark/60 font-light leading-relaxed tracking-wide mt-4">{hotel.longDescription}</p>}

              <div className="flex items-center gap-6 mt-6 text-sm text-slate-dark/50">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gold/50" /> Check-in: {hotel.checkInTime}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gold/50" /> Check-out: {hotel.checkOutTime}</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gold/5">
              <h2 className="text-xl font-bold text-charcoal tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>Amenities & Facilities</h2>
              <div className="gold-line-left mt-3 mb-6" />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {hotel.amenities.map(a => (
                  <div key={a} className="flex items-center gap-3 p-3 bg-champagne rounded-xl">
                    <Check className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="text-sm text-charcoal/80 tracking-wide">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gold/5">
              <h2 className="text-xl font-bold text-charcoal tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>Room Categories</h2>
              <div className="gold-line-left mt-3 mb-6" />
              <div className="space-y-4">
                {hotel.roomTypes.map(room => (
                  <button key={room.name} onClick={() => setSelectedRoom(room)}
                    className={`w-full text-left p-5 rounded-xl border-2 transition-all ${selectedRoom?.name === room.name ? "border-gold bg-champagne" : "border-gold/10 hover:border-gold/30"}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-charcoal tracking-wide">{room.name}</h3>
                        <div className="flex items-center gap-4 mt-1.5 text-xs text-slate-dark/50 tracking-wider">
                          <span className="flex items-center gap-1"><Bed className="w-3 h-3" /> {room.beds}</span>
                          <span>{room.size}</span>
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Max {room.maxGuests}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-charcoal">₹{(hotel.pricePerNight + room.price).toLocaleString("en-IN")}</p>
                        <p className="text-[10px] text-slate-dark/40 tracking-wider">per night</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gold/5">
              <h2 className="text-xl font-bold text-charcoal tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>Hotel Policies</h2>
              <div className="gold-line-left mt-3 mb-6" />
              <ul className="space-y-3">
                {hotel.policies.map(p => (
                  <li key={p} className="flex items-start gap-3 text-sm text-slate-dark/60 font-light tracking-wide">
                    <Shield className="w-4 h-4 text-gold/50 mt-0.5 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gold/5">
                <h2 className="text-xl font-bold text-charcoal tracking-wide" style={{ fontFamily: "var(--font-serif)" }}>Guest Reviews</h2>
                <div className="gold-line-left mt-3 mb-6" />
                <div className="space-y-6">
                  {reviews.map(r => (
                    <div key={r.id} className="border-b border-charcoal/5 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-charcoal tracking-wide">{r.guestName}</p>
                          <p className="text-[11px] text-slate-dark/40 tracking-wider mt-0.5">Stayed: {r.stayDate}</p>
                        </div>
                        <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />)}</div>
                      </div>
                      {r.title && <p className="font-medium text-charcoal mt-3 tracking-wide">{r.title}</p>}
                      {r.comment && <p className="text-sm text-slate-dark/60 mt-2 font-light leading-relaxed">{r.comment}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Booking */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gold/10 overflow-hidden sticky top-24">
              <div className="bg-charcoal p-6 text-center">
                <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-medium">Starting From</span>
                <div className="flex items-baseline justify-center gap-2 mt-2">
                  <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>₹{roomPrice.toLocaleString("en-IN")}</span>
                  {hotel.originalPrice && <span className="text-lg text-white/30 line-through">₹{(hotel.originalPrice + (selectedRoom?.price || 0)).toLocaleString("en-IN")}</span>}
                </div>
                <p className="text-white/40 text-xs tracking-wider mt-1">per night · {selectedRoom?.name || "Deluxe Room"}</p>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-dark/50 uppercase tracking-wider font-semibold flex items-center gap-1"><CalendarDays className="w-3 h-3" /> Check-in</label>
                    <input type="date" value={form.checkIn} onChange={e => setForm({...form, checkIn: e.target.value})} className="luxury-input w-full mt-1 px-3 py-2.5 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-dark/50 uppercase tracking-wider font-semibold flex items-center gap-1"><CalendarDays className="w-3 h-3" /> Check-out</label>
                    <input type="date" value={form.checkOut} onChange={e => setForm({...form, checkOut: e.target.value})} className="luxury-input w-full mt-1 px-3 py-2.5 rounded-lg text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-dark/50 uppercase tracking-wider font-semibold">Rooms</label>
                    <select value={form.rooms} onChange={e => setForm({...form, rooms: e.target.value})} className="luxury-input w-full mt-1 px-3 py-2.5 rounded-lg text-sm">
                      {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Room{n>1?"s":""}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-dark/50 uppercase tracking-wider font-semibold">Guests</label>
                    <select value={form.guests} onChange={e => setForm({...form, guests: e.target.value})} className="luxury-input w-full mt-1 px-3 py-2.5 rounded-lg text-sm">
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Guest{n>1?"s":""}</option>)}
                    </select>
                  </div>
                </div>

                <div className="gold-line my-2" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-dark/60 tracking-wide">
                    <span>₹{roomPrice.toLocaleString("en-IN")} × {nights} night{nights>1?"s":""} × {form.rooms} room{parseInt(form.rooms)>1?"s":""}</span>
                  </div>
                  <div className="flex justify-between font-bold text-charcoal text-lg pt-2 border-t border-gold/10">
                    <span>Total</span>
                    <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-success text-xs tracking-wider">
                    <span>Your Commission (20%)</span>
                    <span className="font-bold">₹{commission.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button onClick={() => setShowBooking(true)}
                  className="w-full btn-gold py-4 rounded-xl text-sm uppercase tracking-[0.15em] font-semibold mt-2">
                  Reserve Now
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-dark/40 tracking-wide">
                  <Shield className="w-3 h-3" /> Free cancellation available
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── BOOKING MODAL ─── */}
      {showBooking && !confirmed && (
        <div className="fixed inset-0 bg-charcoal/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setShowBooking(false)}>
          <div className="bg-ivory rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden anim-scale-in" onClick={e => e.stopPropagation()}>
            <div className="bg-charcoal p-8 text-center relative">
              <button onClick={() => setShowBooking(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
              <Sparkles className="w-6 h-6 text-gold mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>Complete Your Reservation</h3>
              <p className="text-white/40 text-sm mt-2 tracking-wide">{hotel.name} · {selectedRoom?.name}</p>
            </div>
            <div className="p-8 space-y-4">
              <div>
                <label className="text-[10px] text-slate-dark/60 uppercase tracking-wider font-semibold">Full Name *</label>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter your full name" className="luxury-input w-full mt-1 px-4 py-3 rounded-xl" />
              </div>
              <div>
                <label className="text-[10px] text-slate-dark/60 uppercase tracking-wider font-semibold">Email Address *</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" className="luxury-input w-full mt-1 px-4 py-3 rounded-xl" />
              </div>
              <div>
                <label className="text-[10px] text-slate-dark/60 uppercase tracking-wider font-semibold">Phone Number *</label>
                <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 98765 43210" className="luxury-input w-full mt-1 px-4 py-3 rounded-xl" />
              </div>
              <div>
                <label className="text-[10px] text-slate-dark/60 uppercase tracking-wider font-semibold">Special Requests</label>
                <textarea value={form.requests} onChange={e => setForm({...form, requests: e.target.value})} placeholder="Any special requirements..." className="luxury-input w-full mt-1 px-4 py-3 rounded-xl resize-none h-20" />
              </div>

              <div className="bg-champagne rounded-xl p-5 space-y-2">
                <div className="flex justify-between text-sm text-charcoal/70">
                  <span>{selectedRoom?.name} × {nights} Night{nights>1?"s":""} × {form.rooms} Room{parseInt(form.rooms)>1?"s":""}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-charcoal border-t border-gold/20 pt-3">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm text-success font-semibold">
                  <span>Your 20% Commission</span>
                  <span>₹{commission.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button onClick={handleBook} className="w-full btn-gold py-4 rounded-xl text-sm uppercase tracking-[0.15em] font-semibold">
                Confirm Reservation
              </button>
              <p className="text-[10px] text-center text-slate-dark/40 tracking-wide">By confirming, you agree to SafarBuddy&apos;s terms and cancellation policy</p>
            </div>
          </div>
        </div>
      )}

      {/* ─── CONFIRMED ─── */}
      {confirmed && (
        <div className="fixed inset-0 bg-charcoal/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => { setShowBooking(false); setConfirmed(null); }}>
          <div className="bg-ivory rounded-3xl shadow-2xl max-w-md w-full p-10 text-center anim-scale-in" onClick={e => e.stopPropagation()}>
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h3 className="text-3xl font-bold text-charcoal mt-6 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>Reservation Confirmed</h3>
            <div className="bg-champagne rounded-xl p-5 mt-6">
              <p className="text-[10px] text-slate-dark/50 uppercase tracking-[0.3em] font-medium">Booking Reference</p>
              <p className="text-2xl font-bold text-gold-dark mt-1 tracking-[0.1em]" style={{ fontFamily: "var(--font-serif)" }}>{confirmed}</p>
            </div>
            <div className="text-sm text-slate-dark/60 mt-4 space-y-1 font-light tracking-wide">
              <p>{hotel.name}</p>
              <p>{selectedRoom?.name} · {nights} Night{nights > 1 ? "s" : ""}</p>
              <p className="text-success font-semibold">Commission earned: ₹{commission.toLocaleString("en-IN")}</p>
            </div>
            <p className="text-xs text-slate-dark/40 mt-4 tracking-wide">Confirmation details sent to {form.email}</p>
            <div className="flex gap-3 mt-8">
              <Link href="/hotels" className="flex-1 btn-dark py-3 rounded-xl text-sm uppercase tracking-wider text-center">Browse More</Link>
              <Link href="/" className="flex-1 btn-gold py-3 rounded-xl text-sm uppercase tracking-wider text-center">Home</Link>
            </div>
          </div>
        </div>
      )}

      {/* Spacer before footer */}
      <div className="h-20" />

      <footer className="bg-charcoal text-white border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-bold" style={{ fontFamily: "var(--font-serif)" }}>Safar<span className="text-gold">Buddy</span></span>
          </div>
          <p className="text-xs text-white/30 tracking-wide">© 2026 SafarBuddy. Crafted with elegance in India.</p>
          <a href="tel:1800-123-4567" className="flex items-center gap-2 text-gold/60 text-sm"><Phone className="w-4 h-4" /> 1800-123-4567</a>
        </div>
      </footer>
    </main>
  );
}
