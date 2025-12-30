import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg border-b border-gray-200 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src="../public/images/klear.png"
              alt="Klear Digital"
              className="h-20 w-20"
            />
          </div>
          {/* src="figma:asset/a3350339c95ff36b6c7844304e2d80a277103126.png"  */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-teal-700 transition-colors text-sm font-semibold"
            >
              About
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all text-sm font-bold"
            >
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}