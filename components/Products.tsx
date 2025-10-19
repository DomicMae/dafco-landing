"use client";
import React from "react";
import Image from "next/image";

interface Product {
  name: string;
  img: string;
  description: string;
}

export default function Products() {
  const products: Product[] = [
    {
      name: "White Copra (Grade A)",
      img: "/product1.svg", // Pastikan path gambar ini benar
      description:
        "Kopra putih premium dengan kadar air rendah, cocok untuk ekspor dan produksi minyak kelapa murni.",
    },
    {
      name: "Black Copra (Grade B)",
      img: "/product2.svg",
      description:
        "Kopra hitam berkualitas dengan proses pengeringan tradisional, ideal untuk industri minyak kelapa.",
    },
    {
      name: "Briquette Copra",
      img: "/product3.svg",
      description:
        "Kopra yang diolah menjadi briket ramah lingkungan, efisien sebagai bahan bakar alami.",
    },
    {
      name: "Milling Copra",
      img: "/product4.svg",
      description:
        "Kopra hasil penggilingan siap olah untuk berbagai kebutuhan industri makanan dan kosmetik.",
    },
  ];

  return (
    <section id="product" className="pt-20 pb-32 text-black overflow-hidden">
      <div className="container mx-auto px-6 text-center relative">
        <Image
          src="/leaf-right.png" // Pastikan Anda punya /public/leaf.png
          alt="Decorative Leaf"
          width={250}
          height={250}
          className="absolute top-24 -left-32 transform -translate-x-1/3 -translate-y-1/4 z-20 hidden md:block"
        />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold  text-center mb-2">Our Product</h2>
          <div className="w-52 h-2 bg-[#472C1A] mx-auto mb-10 rounded-2xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex flex-col overflow-hidden rounded-lg shadow-lg border hover:shadow-xl transition-shadow duration-300"
                // 1. TAMBAHKAN: "flex flex-col"
                // Ini membuat kartu menjadi container flex vertikal (gambar di atas, teks di bawah).
              >
                <Image
                  src={product.img}
                  alt={product.name}
                  width={310}
                  height={310}
                  className="w-full h-72 object-cover"
                />
                <div className="p-6 text-center flex flex-col flex-1">
                  {/* 2. TAMBAHKAN: "flex flex-col flex-1"
                    - "flex-col" membuat item di dalamnya (h3, p, button) tersusun vertikal.
                    - "flex-1" membuat area teks ini memuai mengisi sisa tinggi kartu.
                */}
                  <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">
                    {/* 3. TAMBAHKAN: "flex-1"
                      Ini adalah kuncinya: paragraf deskripsi akan memuai
                      untuk mengisi ruang kosong, mendorong tombol ke bawah.
                  */}
                    {product.description}
                  </p>
                  <button className="w-full bg-black hover:bg-gray-900 text-white font-bold py-2 px-4 rounded transition-colors duration-200">
                    BUY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
