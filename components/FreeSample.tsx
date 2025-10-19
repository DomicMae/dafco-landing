"use client";
import React from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";

export default function FreeSample() {
  return (
    <section id="sample" className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Gambar di kiri */}
          <div className="md:w-1/2 mb-8 md:mb-0">
            <Image
              src="sample.svg"
              alt="sample"
              width={800}
              height={600}
              className="rounded-lg shadow-lg w-full opacity-75"
            />
          </div>

          {/* Teks di kanan */}
          <div className="md:w-1/2 text-right md:pl-16 text-black">
            <h2 className="text-6xl font-bold mb-4 ">Get Your Free Sample</h2>
            <p className="text-lg text-gray-600 mb-4 ">
              We&apos;re offering free product samples to businesses interested
              in partnering with us!
            </p>
            <p className="text-xs text-gray-600 mb-6">
              Note: Samples are limited, so act fast! Terms and conditions
              apply.
            </p>
            <div>
              <button className="bg-[#6b4f34] hover:bg-[#5a422a] text-white font-bold py-3 px-8 rounded-lg text-lg inline-flex items-center">
                <ChevronLeft className="mr-4" />
                GET SAMPLE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
