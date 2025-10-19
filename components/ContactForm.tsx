"use client";
import React from "react";

import {
  MapPin,
  Phone,
  Mail, // lucide-react punya 'Mail'
} from "lucide-react";
import Image from "next/image";

export default function ContactForm() {
  return (
    <section id="contact" className="py-20 bg-[#6b4f34] text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>
        <div className="flex flex-col md:flex-row bg-white text-gray-800 rounded-lg shadow-2xl overflow-hidden">
          {/* Info Kontak */}
          <div className="md:w-1/3 bg-gray-100 p-8">
            <Image
              src="/logo.svg" // tambahkan "/" di depan supaya diambil dari public/
              alt="Logo"
              width={72}
              height={72}
              className="rounded-lg mb-4"
            />
            <h3 className="text-2xl font-bold mb-6">Info Kontak</h3>
            <div className="flex items-center mb-4">
              <MapPin className="w-6 h-6 mr-4 text-[#6b4f34]" />{" "}
              {/* <-- DIGANTI */}
              <p>Jalan Kelapa No. 123, Jakarta, Indonesia</p>
            </div>
            <div className="flex items-center mb-4">
              <Phone className="w-6 h-6 mr-4 text-[#6b4f34]" />{" "}
              {/* <-- DIGANTI */}
              <p>+62 812 3456 7890</p>
            </div>
            <div className="flex items-center mb-4">
              <Mail className="w-6 h-6 mr-4 text-[#6b4f34]" />{" "}
              {/* <-- DIGANTI */}
              <p>sales@dafcoresource.com</p>
            </div>
          </div>

          {/* Form */}
          <form className="md:w-2/3 p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Contact Name"
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Contact Phone"
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
              <input
                type="email"
                placeholder="Contact Email"
                className="w-full p-3 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="mb-4">
              <textarea
                placeholder="Your Message"
                rows={6} // rows adalah number, jadi gunakan {}
                className="w-full p-3 border border-gray-300 rounded-lg"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#6b4f34] hover:bg-[#5a422a] text-white font-bold py-3 px-6 rounded-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
