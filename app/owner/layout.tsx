import type { ReactNode } from "react";
import { AuthProvider } from "@/lib/supabase/auth-context";
import Link from "next/link";

export const metadata = {
  title: "SafarBuddy — Owner Panel",
  description: "Private hotel owner dashboard",
};

export default function OwnerLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <html lang="en">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
            rel="stylesheet"
          />
        </head>
        <body className="font-sans bg-ivory text-charcoal antialiased">
          <main className="min-h-screen flex flex-col">
            {/* Luxury Header for Owner Panel */}
            <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-gold/10">
              <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                  <span className="font-serif text-2xl font-bold text-charcoal tracking-tight group-hover:text-gold-dark transition-colors">
                    SafarBuddy
                  </span>
                  <span className="h-4 w-px bg-gold/30" />
                  <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-medium">Owner</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-dark">
                  <Link href="/owner" className="hover:text-gold-dark transition-colors">Dashboard</Link>
                  <Link href="/owner/hotels" className="hover:text-gold-dark transition-colors">Hotels</Link>
                  <Link href="/owner/rooms" className="hover:text-gold-dark transition-colors">Rooms</Link>
                  <Link href="/owner/earnings" className="hover:text-gold-dark transition-colors">Earnings</Link>
                </nav>
              </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
              {children}
            </div>

            {/* Footer */}
            <footer className="border-t border-gold/10 bg-cream/50">
              <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-dark">
                <span>Private Owner Portal — SafarBuddy</span>
                <span className="font-serif italic text-gold-dark">Luxury stays, secure earnings.</span>
              </div>
            </footer>
          </main>
        </body>
      </html>
    </AuthProvider>
  );
}
