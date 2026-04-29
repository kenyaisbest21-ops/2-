import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function LuxuryLandingPage() {
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLogo(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* HERO SECTION */}
      <div className="flex flex-col items-center justify-center h-screen relative overflow-hidden">
        {!showLogo ? (
          <motion.img
            src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
            alt="Luxury Sneaker"
            className="w-96"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }}
          />
        ) : (
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-6xl tracking-widest font-bold"
          >
            VELVET STRIDE
          </motion.h1>
        )}
      </div>

      {/* FEATURED SECTION */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-4xl mb-6">Elite Footwear</h2>
        <p className="max-w-2xl mx-auto text-gray-400">
          Curated selection of rare Jordans, New Balance exclusives, and high-end
          designer sneakers. Crafted for those who demand distinction.
        </p>
      </section>

      {/* PRODUCTS */}
      <section className="grid md:grid-cols-3 gap-10 px-10">
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-zinc-900 p-6 rounded-2xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              className="rounded-xl mb-4"
            />
            <h3 className="text-xl mb-2">Limited Edition Sneaker</h3>
            <p className="text-gray-400">£1,200</p>
          </div>
        ))}
      </section>

      {/* REVIEWS */}
      <section className="py-20 px-10">
        <h2 className="text-3xl text-center mb-10">Client Reviews</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Immaculate quality.", "Fast shipping.", "True luxury."].map(
            (review, i) => (
              <div key={i} className="bg-zinc-900 p-6 rounded-xl">
                <p className="italic">"{review}"</p>
                <span className="block mt-4 text-gray-500">— Verified Buyer</span>
              </div>
            )
          )}
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-3xl mb-4">Our Guarantee</h2>
        <p className="max-w-xl mx-auto text-gray-400">
          30-day no-questions-asked returns. Authenticity guaranteed. Every
          purchase is backed by our premium concierge support.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-zinc-800">
        © 2026 Velvet Stride. All rights reserved.
      </footer>
    </div>
  );
}
