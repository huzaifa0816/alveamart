
"use client";

import { useState } 
<form onSubmit={handleRegister} className="space-y-4">
  <div>
    <label className="block text-sm font-semibold mb-2 text-gray-900">
      Full Name
    </label>
    <input
      type="text"
      name="fullName"
      required
      placeholder="Your full name"
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2 text-gray-900">
      Email Address
    </label>
    <input
      type="email"
      name="email"
      required
      placeholder="you@example.com"
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2 text-gray-900">
      Phone Number
    </label>
    <input
      type="tel"
      name="phone"
      required
      placeholder="+880 1XXXXXXXXX"
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 text-gray-900"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Password
    </label>
    <div className="relative">
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        required
        minLength={8}
        placeholder="Minimum 8 characters"
        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pr-20 outline-none focus:border-orange-500"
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

  <label className="flex gap-2 items-start text-xs text-gray-500 pt-2">
    <input
      type="checkbox"
      required
      className="mt-1 accent-orange-500"
    />
    I agree to the Terms & Conditions and Privacy Policy.
  </label>

  <button
    type="submit"
    disabled={loading}
    className="w-full bg-[#171717] text-white rounded-xl py-4 font-bold hover:bg-orange-500 transition duration-300 disabled:opacity-50"
  >
    {loading ? "Creating Account..." : "Create Account →"}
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
