
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const form = new FormData(e.currentTarget);

    const fullName = String(form.get("fullName") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const password = String(form.get("password") || "");

    if (!fullName || !email || !phone || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: signUpError } =
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone: phone,
            },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });

      if (signUpError) {
        throw signUpError;
      }

      if (data.session) {
        router.push("/");
        router.refresh();
      } else {
        setSuccess(
          "Account created! Please check your email and verify your account before signing in."
        );
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] flex items-center justify-center p-4 md:p-8">
      <div className="max-w-6xl w-full bg-white rounded-[28px] overflow-hidden shadow-xl grid lg:grid-cols-2">

        {/* Left Side */}
        <section className="bg-[#eee9df] p-8 md:p-12 flex flex-col justify-between min-h-[600px]">
          <Link href="/" className="text-2xl font-black text-[#242b35]">
            ALVEA<span className="text-orange-500">MART.</span>
          </Link>

          <div className="text-center py-10">
            <div className="text-8xl mb-8">🛍️</div>

            <h1 className="text-3xl md:text-4xl font-black text-[#242b35] mb-4">
              Your Journey Starts Here.
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed">
              Join AlveaMart and discover a world of products,
              great deals and smarter shopping.
            </p>
          </div>

          <p className="text-center text-xs text-gray-500 tracking-wider">
            YOUR SHOPPING JOURNEY, OUR PRIORITY.
          </p>
        </section>

        {/* Right Side */}
        <section className="p-8 md:p-12 flex items-center">
          <div className="w-full max-w-xl mx-auto">

            <p className="text-orange-600 font-bold text-sm tracking-[3px] mb-4">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="text-4xl font-black text-[#171717] mb-2">
              Get Started
            </h2>

            <p className="text-gray-500 mb-8">
              Enter your details to become a member of AlveaMart.
            </p>

            <form onSubmit={handleRegister} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  placeholder="+880 1XXXXXXXXX"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pr-20 outline-none focus:border-orange-500 text-gray-900"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-xs font-bold text-orange-600"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex gap-2 items-start text-xs text-gray-500 pt-2">
                <input
                  type="checkbox"
                  name="terms"
                  required
                  className="mt-1 accent-orange-500"
                />
                I agree to the Terms & Conditions and Privacy Policy.
              </label>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 text-sm">
                  {success}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#171717] text-white rounded-xl py-4 font-bold hover:bg-orange-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Create Account →"}
              </button>

            </form>

            <div className="text-center mt-7 text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-orange-600 font-bold hover:underline"
              >
                Sign In
              </Link>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}
