
"use client";

import { useState } from "react";

const products = [
  { id: 1, name: "Premium Wireless Headphones", price: 2490, old: 3500, category: "Electronics", emoji: "🎧", color: "bg-purple-100", tag: "BESTSELLER" },
  { id: 2, name: "Smart Watch Series 9", price: 1890, old: 2800, category: "Electronics", emoji: "⌚", color: "bg-blue-100", tag: "TRENDING" },
  { id: 3, name: "Luxury Fashion Backpack", price: 1590, old: 2200, category: "Fashion", emoji: "🎒", color: "bg-orange-100", tag: "POPULAR" },
  { id: 4, name: "Premium Sunglasses", price: 990, old: 1500, category: "Fashion", emoji: "🕶️", color: "bg-yellow-100", tag: "NEW" },
  { id: 5, name: "Modern Table Lamp", price: 1290, old: 1900, category: "Home", emoji: "💡", color: "bg-amber-100", tag: "SALE" },
  { id: 6, name: "Portable Mini Speaker", price: 1190, old: 1700, category: "Electronics", emoji: "🔊", color: "bg-pink-100", tag: "HOT" },
];

const categories = [
  { name: "Electronics", icon: "📱" },
  { name: "Fashion", icon: "👕" },
  { name: "Home", icon: "🏠" },
  { name: "Beauty", icon: "✨" },
  { name: "Accessories", icon: "⌚" },
  { name: "Sports", icon: "⚽" },
];

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  );

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Announcement */}
      <div className="bg-black text-white text-center py-2 text-xs tracking-wide">
        FREE DELIVERY ON ORDERS OVER ৳3,000 | SHOP NOW
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-5">
          <a href="#" className="text-2xl font-black tracking-tight">
            ALVEA<span className="text-orange-500">MART.</span>
          </a>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-orange-500">Home</a>
            <a href="#categories" className="hover:text-orange-500">Categories</a>
            <a href="#products" className="hover:text-orange-500">Shop</a>
            <a href="#footer" className="hover:text-orange-500">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
  <a
    href="/login"
    className="text-sm font-semibold hover:text-orange-500"
  >
    Login
  </a>

  <a
    href="/register"
    className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-orange-600 transition"
  >
    Register
  </a>

  <button className="relative bg-black text-white px-4 py-2 rounded-full text-sm">
    🛒 Cart ({cart.length})
  </button>
</div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 py-12 md:py-20">
        <div className="rounded-3xl bg-[#f4f1eb] overflow-hidden grid md:grid-cols-2 items-center">
          <div className="p-8 md:p-16">
            <span className="text-orange-600 font-bold text-xs tracking-[3px]">
              DISCOVER THE DIFFERENCE
            </span>

            <h1 className="text-4xl md:text-6xl font-black leading-tight mt-5">
              Shopping made
              <span className="text-orange-500"> smarter.</span>
            </h1>

            <p className="text-gray-600 mt-5 leading-7 max-w-md">
              Discover amazing products, unbeatable prices and a better
              shopping experience. Everything you need, all in one place.
            </p>

            <a href="#products" className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-500 transition">
              Explore Products →
            </a>

            <p className="text-xs text-gray-500 mt-6">
              ✦ Quality Products &nbsp; ✦ Great Prices &nbsp; ✦ Easy Shopping
            </p>
          </div>

          <div className="min-h-72 md:min-h-[440px] flex items-center justify-center bg-[#e9e3d9]">
            <div className="text-center">
              <div className="text-9xl md:text-[180px]">🛍️</div>
              <p className="font-black text-2xl tracking-widest mt-4">
                YOUR STYLE. YOUR CHOICE.
              </p>
              <span className="text-sm text-gray-500">WELCOME TO ALVEAMART</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-5 py-8 border-y border-gray-100">
        {[
          ["🚚", "Fast Delivery", "Across Bangladesh"],
          ["🔒", "Secure Shopping", "Safe checkout"],
          ["⭐", "Quality Products", "Carefully selected"],
          ["💬", "Customer Support", "We're here to help"],
        ].map(([icon, title, sub]) => (
          <div key={title} className="flex gap-3 items-center">
            <span className="text-3xl">{icon}</span>
            <div>
              <h3 className="font-bold text-sm">{title}</h3>
              <p className="text-xs text-gray-500">{sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-5 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-orange-500 text-xs font-bold tracking-widest">EXPLORE</p>
            <h2 className="text-3xl font-black mt-2">Shop by Category</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                setCategory(c.name === "Beauty" || c.name === "Accessories" || c.name === "Sports" ? "All" : c.name);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-gray-50 hover:bg-orange-50 border border-gray-100 rounded-2xl p-6 text-center transition"
            >
              <div className="text-4xl mb-3">{c.icon}</div>
              <p className="font-bold text-sm">{c.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-[#fafafa] py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-9">
            <div>
              <p className="text-orange-500 text-xs font-bold tracking-widest">OUR COLLECTION</p>
              <h2 className="text-3xl font-black mt-2">Featured Products</h2>
              <p className="text-gray-500 text-sm mt-2">Find something you'll love.</p>
            </div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="border border-gray-200 bg-white rounded-full px-5 py-3 outline-none focus:border-orange-500 w-full md:w-72"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {["All", "Electronics", "Fashion", "Home"].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-5 py-2 rounded-full text-sm font-semibold ${
                  category === c
                    ? "bg-black text-white"
                    : "bg-white border border-gray-200 hover:border-orange-500"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <article key={p.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition group">
                <div className={`${p.color} h-44 md:h-56 flex items-center justify-center relative`}>
                  <span className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-[10px] font-bold">
                    {p.tag}
                  </span>
                  <span className="text-7xl group-hover:scale-110 transition duration-300">
                    {p.emoji}
                  </span>
                </div>

                <div className="p-4">
                  <p className="text-xs text-gray-400">{p.category}</p>
                  <h3 className="font-bold text-sm mt-2 min-h-10">{p.name}</h3>

                  <div className="flex gap-2 items-center mt-3">
                    <span className="font-black text-lg">৳{p.price.toLocaleString("en-BD")}</span>
                    <span className="text-xs text-gray-400 line-through">৳{p.old.toLocaleString("en-BD")}</span>
                  </div>

                  <button
                    onClick={() => setCart([...cart, p.id])}
                    className="w-full bg-black hover:bg-orange-500 text-white rounded-full py-3 mt-4 text-xs font-bold transition"
                  >
                    + ADD TO CART
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-12">No products found.</p>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="bg-black text-white rounded-3xl p-8 md:p-14 text-center">
          <p className="text-orange-400 font-bold text-xs tracking-widest">STAY CONNECTED</p>
          <h2 className="text-3xl md:text-4xl font-black mt-3">Get the latest offers.</h2>
          <p className="text-gray-400 mt-3">Discover new arrivals and exclusive deals.</p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input placeholder="Enter your email address" className="flex-1 rounded-full px-5 py-4 text-black outline-none" />
            <button className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-bold">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-[#111] text-white pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-black">ALVEA<span className="text-orange-500">MART.</span></h2>
            <p className="text-gray-400 text-sm leading-7 mt-4">
              Your one-stop online shopping destination. Discover more, shop smarter.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="text-gray-400 text-sm space-y-3 flex flex-col">
              <a href="#">Home</a>
              <a href="#categories">Categories</a>
              <a href="#products">Shop</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Customer Service</h3>
            <div className="text-gray-400 text-sm space-y-3 flex flex-col">
              <a href="#">Contact Us</a>
              <a href="#">Shipping Policy</a>
              <a href="#">Return Policy</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <p className="text-gray-400 text-sm leading-8">
              Bangladesh<br />
              Email: support@alveamart.com<br />
              Online Shopping Platform
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 mt-12 pt-7 border-t border-gray-800 text-center text-gray-500 text-xs">
          © 2026 AlveaMart. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
