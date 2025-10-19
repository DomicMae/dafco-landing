"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#6b4f34] text-gray-300 py-8 text-center">
      <div className="container mx-auto px-6">
        <p>
          &copy; {new Date().getFullYear()} Dafco Resource. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
