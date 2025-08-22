"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="/assets/image/logoipsum.png" alt="Logoipsum" className="h-8 w-auto" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 cursor-pointer">
            <span>Software Team</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </div>
          <a href="#" className="text-gray-700 hover:text-gray-900">Services</a>
          <a href="#" className="text-gray-700 hover:text-gray-900">Technologies</a>
          <a href="#" className="text-gray-700 hover:text-gray-900">Resources</a>
          <a href="#" className="text-gray-700 hover:text-gray-900">Company</a>
        </nav>

        {/* Get In Touch Button */}
        <button className="hidden md:flex px-6 py-2 bg-emerald-500 text-white rounded-lg border border-emerald-500 hover:bg-emerald-600 transition-colors flex items-center space-x-2">
          <span>Get In Touch</span>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <nav className="px-6 py-4 space-y-4 flex flex-col">
            <a href="#" className="text-gray-700 hover:text-gray-900">Software Team</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Services</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Technologies</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Resources</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Company</a>
            <button className="w-full px-6 py-2 bg-emerald-500 text-white rounded-lg border border-emerald-500 hover:bg-emerald-600 transition-colors mt-2">
              Get In Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
