import Link from "next/link";

export default function OwnerDashboard() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
          Owner Dashboard
        </h1>
        <p className="mt-3 text-slate-dark font-light text-lg">Private management portal.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="luxury-card bg-white rounded-2xl p-7 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold mb-1">Hotels</p>
          <h2 className="font-serif text-3xl text-charcoal">3</h2>
        </div>
        <div className="luxury-card bg-white rounded-2xl p-7 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold mb-1">Bookings</p>
          <h2 className="font-serif text-3xl text-charcoal">47</h2>
        </div>
        <div className="luxury-card bg-white rounded-2xl p-7 shadow-sm border border-gold/10">
          <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold mb-1">Your Net</p>
          <h2 className="font-serif text-3xl text-charcoal">₹2,84,900</h2>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Link href="/owner/hotels" className="btn-dark rounded-2xl p-8 block text-center group hover:shadow-xl transition-all">
          <h3 className="font-serif text-2xl mb-2">Hotels</h3>
          <p className="text-sm opacity-70">Manage listings</p>
        </Link>
        <Link href="/owner/rooms" className="btn-dark rounded-2xl p-8 block text-center group hover:shadow-xl transition-all">
          <h3 className="font-serif text-2xl mb-2">Rooms</h3>
          <p className="text-sm opacity-70">Update rooms</p>
        </Link>
        <Link href="/owner/earnings" className="btn-gold rounded-2xl p-8 block text-center group hover:shadow-xl transition-all">
          <h3 className="font-serif text-2xl mb-2">Earnings</h3>
          <p className="text-sm opacity-90">View payouts</p>
        </Link>
      </div>
    </div>
  );
}
