
"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f5ef] flex items-center justify-center p-4 md:p-8">
      <div className="max-w-6xl w-full bg-white rounded-[28px] overflow-hidden shadow-xl grid lg:grid-cols-2">

        {/* Illustration */}
        <section className="bg-[#eee9df] p-8 md:p-12 flex flex-col justify-between min-h-[600px]">
          <Link href="/" className="text-2xl font-black text-[#242b35]">
            ALVEA<span className="text-orange-500">MART.</span>
          </Link>

          <div className="text-center">
            <svg viewBox="0 0 500 390" className="w-full max-w-md mx-auto">
              <ellipse cx="250" cy="355" rx="205" ry="18" fill="#d9d1c4"/>
              <rect x="45" y="265" width="410" height="18" rx="5" fill="#a97850"/>
              <path d="M85 283 L75 360 L95 360 L110 283Z" fill="#8e6343"/>
              <path d="M390 283 L405 360 L425 360 L410 283Z" fill="#8e6343"/>
              <rect x="85" y="130" width="75" height="145" rx="25" fill="#bdc9c8"/>
              <rect x="95" y="245" width="15" height="110" fill="#657879"/>
              <path d="M155 190 Q170 155 220 165 L270 265 L145 265Z" fill="#3f6375"/>
              <circle cx="207" cy="105" r="43" fill="#e8ad83"/>
              <path d="M166 103 Q157 40 216 48 Q260 50 250 110 L232 81 Q210 65 182 88Z" fill="#49382f"/>
              <circle cx="192" cy="107" r="3" fill="#49382f"/>
              <circle cx="220" cy="107" r="3" fill="#49382f"/>
              <path d="M155 195 Q210 195 255 235" stroke="#e8ad83" strokeWidth="20" fill="none" strokeLinecap="round"/>
              <path d="M245 230 L305 265" stroke="#e8ad83" strokeWidth="16" fill="none" strokeLinecap="round"/>
              <g transform="rotate(-5 285 260)">
                <rect x="230" y="215" width="120" height="95" rx="5" fill="#fff" stroke="#d4cbbd" strokeWidth="2"/>
                <rect x="247" y="231" width="65" height="6" rx="3" fill="#e9a04e"/>
                <rect x="247" y="247" width="80" height="4" rx="2" fill="#dedede"/>
                <rect x="247" y="259" width="72" height="4" rx="2" fill="#dedede"/>
                <rect x="247" y="271" width="78" height="4" rx="2" fill="#dedede"/>
                <path d="M250 291 Q267 275 280 289 Q292 300 315 281" stroke="#e58b3d" strokeWidth="2" fill="none"/>
              </g>
              <path d="M298 224 L330 190" stroke="#303d4b" strokeWidth="6" strokeLinecap="round"/>
              <path d="M330 190 L337 181" stroke="#e59b46" strokeWidth="5" strokeLinecap="round"/>
              <rect x="390" y="228" width="35" height="38" rx="5" fill="#c68e61"/>
              <path d="M407 228 Q375 190 385 165 Q415 175 407 228Z" fill="#668c69"/>
              <path d="M410 228 Q440 195 432 175 Q405 185 410 228Z" fill="#87a77d"/>
              <circle cx="105" cy="75" r="7" fill="#e9a04e"/>
              <circle cx="380" cy="100" r="6" fill="#e9a04e"/>
            </svg>

            <h2 className="text-3xl md:text-4xl font-black text-[#242b35] mt-4">
              Your Journey Starts Here.
            </h2>
            <p className="text-gray-600 mt-3 leading-7">
              Join AlveaMart and discover a world of products,
              great deals and smarter shopping.
            </p>
          </div>

          <p className="text-xs text-gray-500 text-center">
            YOUR SHOPPING JOURNEY, OUR PRIORITY.
          </p>
        </section>

        {/* Registration Form */}
        <section className="p-7 md:p-12 lg:p-14 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <span className="text-orange-500 text-xs font-bold tracking-[3px]">
              CREATE YOUR ACCOUNT
            </span>

            <h1 className="text-3xl md:text-4xl font-black mt-3 text-gray-900">
              Get Started
            </h1>

            <p className="text-gray-500 text-sm mt-2 mb-8">
              Enter your details to become a member of AlveaMart.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">Full Name</label>
                <input type="text" required placeholder="Your full name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900 placeholder:text-gray-400"
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">Email Address</label>
<input
  type="email"
  required
  placeholder="you@example.com"
  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900 placeholder:text-gray-400"
/>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-900">
  Phone Number
</label>
<input
  type="tel"
  required
  placeholder="+880 1XXXXXXXXX"
  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900 placeholder:text-gray-400"
/>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Password</label>
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} required minLength={8}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pr-20 outline-none focus:border-orange-500"/>
                  <button type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-xs font-bold text-orange-600">
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              <label className="flex gap-2 items-start text-xs text-gray-500 pt-2">
                <input type="checkbox" required className="mt-1 accent-orange-500"/>
                I agree to the Terms & Conditions and Privacy Policy.
              </label>

              <button type="submit"
                className="w-full bg-[#171717] text-white rounded-xl py-4 font-bold hover:bg-orange-500 transition duration-300">
                Create Account →
              </button>
            </form>

            <div className="text-center mt-7 text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/login" className="text-orange-600 font-bold hover:underline">
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
