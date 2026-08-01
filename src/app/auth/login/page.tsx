"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/supabase/auth-context";
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await signIn(email, password);
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/");
    }
  };

  return (
    <main className="min-h-screen bg-charcoal flex">
      {/* Left: Form */}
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
              Welcome Back
            </h1>
            <p className="text-white/50 mt-2 tracking-wide font-light">
              Sign in to access your luxury hotel bookings
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            {error && (
              <div className="bg-danger/10 border border-danger/20 text-danger text-sm p-4 rounded-xl">
                {error}
              </div>
            )}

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
                  placeholder="••••••••"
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

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/50 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5 text-gold focus:ring-gold/50" />
                Remember me
              </label>
              <a href="#" className="text-gold hover:text-gold-light transition-colors">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-4 rounded-xl text-sm uppercase tracking-[0.15em] font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4" /></>}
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
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-gold hover:text-gold-light transition-colors font-medium">
              Create Account
            </Link>
          </p>
        </div>
      </div>

      {/* Right: Image */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="https://images.pexels.com/photos/14011664/pexels-photo-14011664.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
          alt="Luxury Hotel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/50 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12">
          <blockquote className="text-white/80 text-xl font-light italic leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
            &ldquo;SafarBuddy made our honeymoon unforgettable. The Taj Lake Palace booking was seamless and the experience was pure magic.&rdquo;
          </blockquote>
          <p className="text-gold mt-4 font-medium">— Priya & Rahul, Mumbai</p>
        </div>
      </div>
    </main>
  );
}
