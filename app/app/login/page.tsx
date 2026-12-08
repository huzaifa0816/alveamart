
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f5ef] flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-[28px] shadow-xl overflow-hidden grid md:grid-cols-2">

        <section className="bg-[#eee9df] p-10 flex flex-col justify-center text-center">
          <Link href="/" className="text-2xl font-black">
            ALVEA<span className="text-orange-500">MART.</span>
          </Link>

          <div className="text-8xl my-10">🛍️</div>

          <h2 className="text-3xl font-black">
            Welcome Back!
          </h2>

          <p className="text-gray-600 mt-4">
            Login and continue your shopping journey with AlveaMart.
          </p>
        </section>

        <section className="p-8 md:p-14 flex flex-col justify-center">
          <span className="text-orange-500 text-xs font-bold tracking-[3px]">
            WELCOME BACK
          </span>

          <h1 className="text-4xl font-black mt-3">
            Sign In
          </h1>

          <p className="text-gray-500 mt-3 mb-8">
            Enter your account details to continue.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">

            <div>
              <label className="block font-semibold text-sm mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 pr-20 outline-none focus:border-orange-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-orange-600 text-xs font-bold"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <div className="text-right">
              <Link href="/forgot-password" className="text-orange-600 text-sm font-semibold">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white rounded-xl py-4 font-bold hover:bg-orange-500 transition"
            >
              Login →
            </button>

          </form>

          <p className="text-center text-gray-500 text-sm mt-8">
            Don't have an account?{" "}
            <Link href="/register" className="text-orange-600 font-bold">
              Create Account
            </Link>
          </p>

        </section>
      </div>
    </main>
  );
}
