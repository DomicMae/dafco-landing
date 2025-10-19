"use client";
import React from "react";

export default function Testimonials() {
  const quotes: string[] = [
    "Sampel yang kami terima sangat memuaskan, hingga kami memutuskan untuk menjalin kerja sama jangka panjang.",
    "Kualitas kopra yang kami terima sangat luar biasa, dengan kadar kelembapan yang konsisten dan hasil minyak yang tinggi. Ini membantu kami menjaga standar premium dalam produksi minyak kelapa. Proses ekspornya juga lancar berkat kerja sama logistik mereka.",
    "Komitmen mereka terhadap pengiriman tepat waktu dan integritas produk memastikan kami selalu memenuhi permintaan pasar dengan baik.",
  ];

  return (
    <section id="testimonials" className="pt-20 pb-42">
      <div className="container mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Our Clients love us!
        </h2>
        <div className="w-64 sm:w-80 h-2 bg-[#472C1A] mx-auto mb-10 sm:mb-16 rounded-2xl"></div>

        <div className="relative">
          {/* Tanda kutip pembuka */}
          <div className="absolute -top-2 sm:-top-14 left-2 sm:left-114 text-[60px] sm:text-[120px] leading-none text-[#6b4f34] font-serif opacity-100 sm:opacity-100">
            &ldquo;
          </div>

          {/* Grid Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-24 pt-12 md:pt-0 items-center">
            {quotes.map((quote, index) => (
              <p
                key={index}
                className="text-gray-700 italic text-base sm:text-lg leading-relaxed px-2 sm:px-0"
              >
                {quote}
              </p>
            ))}
          </div>

          {/* Tanda kutip penutup */}
          <div className="absolute -bottom-14 sm:-bottom-24 right-2 sm:right-114 text-[60px] sm:text-[120px] leading-none text-[#6b4f34] font-serif opacity-100 sm:opacity-100">
            &rdquo;
          </div>
        </div>
      </div>
    </section>
  );
}
