"use client";
import React from "react";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative pt-40 pb-20 flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/background_hero.svg')",
      }} // Pastikan path ini menunjuk ke gambar kelapa Anda
    >
      {/* Overlay gradient agar teks terbaca di sebelah kiri */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/25 to-transparent"></div>

      {/* Konten utama */}
      <div className="relative z-10 max-w-2xl ml-6 md:ml-12 lg:ml-24 text-left">
        <h1 className="text-6xl font-bold mb-4 text-black">Selamat Datang</h1>
        <h1 className="text-6xl font-bold mb-4 text-black">Dafco Resource</h1>
        <p className="text-base mb-8 text-black mt-8">
          Our commitment to sustainability and excellence ensures that our kopra
          meets the highest industry standards, supporting the global demand for
          coconut-based products.
        </p>
        <div className="flex space-x-4">
          <button className="bg-black hover:bg-gray-900 text-white font-bold py-3 px-8 rounded">
            OUR STORY
          </button>
          <button className="bg-white hover:bg-gray-200 text-black font-bold py-3 px-8 rounded shadow-md">
            CONTACT US
          </button>
        </div>
      </div>
    </section>
  );
}
