"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/supabase/auth-context";
import { Sparkles, Phone, Menu, X, User, LogOut, ChevronDown } from "lucide-react";

export default function Header() {
  const { user, loading, signOut } = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-xl border-b border-gold/10">
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-charcoal" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-wide text-white" style={{ fontFamily: "var(--font-serif)" }}>
              Safar<span className="text-gold">Buddy</span>
            </span>
            <p className="text-[9px] tracking-[0.3em] text-gold-light/60 uppercase">Luxury Hotel Collection</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {[
            { label: "Explore Hotels", href: "/hotels" },
            { label: "Destinations", href: "/hotels" },
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/#contact" },
          ].map(item => (
            <Link key={item.label} href={item.href} className="text-sm text-white/70 hover:text-gold tracking-wide transition-colors duration-300">{item.label}</Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:1800-123-4567" className="text-sm text-gold/80 flex items-center gap-2 hover:text-gold transition-colors">
            <Phone className="w-4 h-4" /> 1800-123-4567
          </a>
          <div className="w-px h-6 bg-white/10" />
          
          {loading ? (
            <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenu(!userMenu)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-gold" />
                </div>
                <span className="text-sm text-white/80 max-w-[120px] truncate">
                  {user.user_metadata?.full_name || user.email?.split("@")[0]}
                </span>
                <ChevronDown className="w-4 h-4 text-white/40" />
              </button>

              {userMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-graphite rounded-xl border border-white/10 shadow-2xl overflow-hidden anim-slide-down">
                  <div className="p-4 border-b border-white/5">
                    <p className="text-sm font-medium text-white truncate">{user.email}</p>
                    <p className="text-xs text-white/40 mt-0.5">Member since 2026</p>
                  </div>
                  <div className="p-2">
                    <Link href="/dashboard" onClick={() => setUserMenu(false)} className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                      <User className="w-4 h-4" /> My Bookings
                    </Link>
                    <button
                      onClick={() => { signOut(); setUserMenu(false); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-danger hover:bg-danger/10 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/auth/login" className="text-sm text-white/70 hover:text-white transition-colors tracking-wide">
                Sign In
              </Link>
              <Link href="/auth/signup" className="btn-gold px-6 py-2.5 rounded-full text-sm uppercase tracking-wider">
                Join Free
              </Link>
            </div>
          )}
        </div>

        <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden text-white p-2">
          {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenu && (
        <div className="lg:hidden bg-charcoal border-t border-white/5 anim-slide-down">
          <div className="px-6 py-6 space-y-4">
            <Link href="/hotels" onClick={() => setMobileMenu(false)} className="block text-white/80 hover:text-gold py-2 tracking-wide">Explore Hotels</Link>
            <Link href="/hotels" onClick={() => setMobileMenu(false)} className="block text-white/80 hover:text-gold py-2 tracking-wide">Destinations</Link>
            <a href="tel:1800-123-4567" className="block text-gold/80 py-2">📞 1800-123-4567</a>
            <div className="pt-4 border-t border-white/10 space-y-3">
              {user ? (
                <>
                  <p className="text-sm text-white/50">Signed in as <span className="text-gold">{user.email}</span></p>
                  <button onClick={() => { signOut(); setMobileMenu(false); }} className="w-full btn-dark py-3 rounded-xl text-sm">Sign Out</button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setMobileMenu(false)} className="block btn-dark text-center py-3 rounded-xl text-sm">Sign In</Link>
                  <Link href="/auth/signup" onClick={() => setMobileMenu(false)} className="block btn-gold text-center py-3 rounded-xl text-sm uppercase tracking-wider">Create Account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
