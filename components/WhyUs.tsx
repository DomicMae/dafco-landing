"use client";
import React from "react";

import Image from "next/image";

interface Feature {
  img: string;
  title: string;
  desc: string;
}

export default function WhyUs() {
  // Terapkan tipe 'Feature' yang sudah kita definisikan
  const features: Feature[] = [
    {
      img: "/reason1.svg",
      title: "High Quality Copra Production",
      desc: "Our kopra is processed using efficient drying methods to ensure high oil content and long shelf life.",
    },
    {
      img: "/reason2.svg",
      title: "Product Quality Control & Certification",
      desc: "Our kopra undergoes rigorous quality testing to ensure it meets the industry’s highest standards.",
    },
    {
      img: "/reason3.svg",
      title: "Sustainable Sourcing & Farmer Partnerships",
      desc: "We are committed to sustainability by working closely with local coconut farmers.",
    },
    {
      img: "/reason4.svg",
      title: "Export & Distribution Services",
      desc: "ensuring smooth logistics and compliance with export regulations for our global partners.",
    },
  ];

  return (
    <section id="service" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center relative">
        <Image
          src="/leaf-left.png" // Pastikan Anda punya /public/leaf.png
          alt="Decorative Leaf"
          width={250}
          height={250}
          className="absolute top-12 -right-80 transform -translate-x-1/3 -translate-y-1/4 z-20 hidden md:block opacity-40"
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Why could buy from us?</h2>
          <div className="w-72 sm:w-94 h-2 bg-[#472C1A] mx-auto mb-8 sm:mb-10 rounded-2xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="p-6">
                <Image
                  src={feature.img}
                  alt={feature.title}
                  width={200}
                  height={200}
                  className="h-40 w-auto object-contain mx-auto mb-4"
                />
                <h3 className="font-bold text-lg mb-2 min-h-14">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
