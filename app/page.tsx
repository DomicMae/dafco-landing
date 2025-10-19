"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Logistics from "@/components/Logistics";
import FreeSample from "@/components/FreeSample";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

// Komponen utama yang merender semua bagian
export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFFF0] text-gray-800">
      <Navbar />
      <Hero />
      <Products />
      <WhyUs />
      <Logistics />
      <FreeSample />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}
