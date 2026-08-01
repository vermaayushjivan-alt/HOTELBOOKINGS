"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth-context";
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2, Check } from "lucide-react";

export default function SignupPage() {
  const { signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    const { error } = await signUp(email, password, name);
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <main className="min-h-screen bg-charcoal flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-success" />
          </div>
          <h1 className="text-3xl font-bold text-white mt-8" style={{ fontFamily: "var(--font-serif)" }}>
            Check Your Email
          </h1>
          <p className="text-white/50 mt-4 leading-relaxed">
            We&apos;ve sent a confirmation link to <span className="text-gold">{email}</span>. 
            Please click the link to verify your account.
          </p>
          <Link href="/auth/login" className="inline-block btn-gold px-8 py-3 rounded-xl text-sm uppercase tracking-wider mt-8">
            Back to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-charcoal flex">
      {/* Left: Image */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="https://images.pexels.com/photos/31817160/pexels-photo-31817160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
          alt="Luxury Resort"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal via-charcoal/50 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-gold/20 border-2 border-charcoal flex items-center justify-center text-gold text-xs font-bold">
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-white/60 text-sm">Join 20,000+ happy travelers</p>
          </div>
          <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>
            Earn 20% Commission on Every Booking
          </h2>
          <p className="text-white/50 mt-2 font-light">
            List hotels from any city, any state. When guests book, you earn.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-charcoal" />
            </div>
            <span className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>
              Safar<span className="text-gold">Buddy</span>
            </span>
          </Link>

          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Create Account
            </h1>
            <p className="text-white/50 mt-2 tracking-wide font-light">
              Start your luxury travel journey with SafarBuddy
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            {error && (
              <div className="bg-danger/10 border border-danger/20 text-danger text-sm p-4 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-semibold">Full Name</label>
              <div className="relative mt-2">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your full name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/30 outline-none focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-semibold">Email Address</label>
              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/30 outline-none focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-semibold">Password</label>
              <div className="relative mt-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Min. 6 characters"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder-white/30 outline-none focus:border-gold/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold/50" />
              <label className="text-sm text-white/50">
                I agree to SafarBuddy&apos;s{" "}
                <a href="#" className="text-gold hover:underline">Terms of Service</a> and{" "}
                <a href="#" className="text-gold hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-4 rounded-xl text-sm uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-charcoal px-4 text-xs text-white/30 tracking-wider uppercase">Or continue with</span>
            </div>
          </div>

          <button
            onClick={signInWithGoogle}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 text-white font-medium flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 12 4.5c1.73 0 3.3.62 4.53 1.64l3.39-3.39A11.95 11.95 0 0 0 12 0 12 12 0 0 0 1.24 6.65l4.03 3.11Z" />
              <path fill="#34A853" d="M16.04 18.01A7.03 7.03 0 0 1 12 19.5a7.08 7.08 0 0 1-6.73-4.76l-4.03 3.11A12 12 0 0 0 12 24c3.02 0 5.78-1.12 7.9-2.95l-3.86-3.04Z" />
              <path fill="#4A90E2" d="M19.9 21.05A11.95 11.95 0 0 0 24 12c0-.82-.1-1.65-.29-2.45H12v4.95h6.73c-.33 1.62-1.22 2.94-2.46 3.84l3.63 2.71Z" />
              <path fill="#FBBC05" d="M5.27 14.74A7.15 7.15 0 0 1 4.5 12c0-.97.2-1.9.54-2.76L1.01 6.13A11.95 11.95 0 0 0 0 12c0 1.92.45 3.74 1.24 5.35l4.03-2.61Z" />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-white/40 text-sm mt-8 tracking-wide">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-gold hover:text-gold-light transition-colors font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
