"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full backdrop-blur-md shadow-sm z-50">
      <nav className="px-6 md:px-16 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={56}
            height={56}
            className="rounded-lg"
          />
          <span className="text-lg md:text-xl font-bold text-black">
            Dafco Resource
          </span>
        </div>

        {/* Menu desktop */}
        <div className="hidden md:flex space-x-8 text-black font-medium">
          <a href="#about" className="hover:text-gray-500">
            About Us
          </a>
          <a href="#product" className="hover:text-gray-500">
            Product
          </a>
          <a href="#service" className="hover:text-gray-500">
            Service
          </a>
          <a href="#sample" className="hover:text-gray-500">
            Sample
          </a>
          <a href="#contact" className="hover:text-gray-500">
            Contact
          </a>
        </div>

        {/* Tombol hamburger (mobile) */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Dropdown menu untuk mobile */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-t border-gray-200 text-black">
          <div className="flex flex-col items-center space-y-4 py-6 font-medium">
            <a
              href="#about"
              className="hover:text-gray-500"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </a>
            <a
              href="#product"
              className="hover:text-gray-500"
              onClick={() => setIsOpen(false)}
            >
              Product
            </a>
            <a
              href="#service"
              className="hover:text-gray-500"
              onClick={() => setIsOpen(false)}
            >
              Service
            </a>
            <a
              href="#sample"
              className="hover:text-gray-500"
              onClick={() => setIsOpen(false)}
            >
              Sample
            </a>
            <a
              href="#contact"
              className="hover:text-gray-500"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
