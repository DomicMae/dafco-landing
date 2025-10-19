"use client";
import React from "react";
import Image from "next/image";

interface Perusahaan {
  img: string;
  title: string;
}

export default function Logistics() {
  const perusahaan: Perusahaan[] = [
    {
      img: "/pelindo.svg",
      title: "Pelindo",
    },
    {
      img: "/hi81.svg",
      title: "HI81 international trading ",
    },
  ];

  return (
    <section className="py-16 ">
      <div className="container mx-auto px-6 text-center relative">
        <Image
          src="/leaf-right.png" // Pastikan Anda punya /public/leaf.png
          alt="Decorative Leaf"
          width={250}
          height={250}
          className="absolute top-80 -left-32 transform -translate-x-1/3 -translate-y-1/4 z-20 hidden md:block"
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Our Logistics</h2>
          <div className="w-56 h-2 bg-[#472C1A] mx-auto mb-10 rounded-2xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {perusahaan.map((feature) => (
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
