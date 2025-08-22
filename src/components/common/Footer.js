"use client";
import { Facebook, Twitter, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo + Description */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <img
              src="/assets/image/logoipsum.png"
              alt="Logoipsum"
              className="h-8 w-auto filter invert"
            />
          </div>
          <p className="text-gray-400 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#" className="bg-white text-green-600 p-2 rounded-full hover:bg-green-500 hover:text-white transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="bg-white text-green-600 p-2 rounded-full hover:bg-green-500 hover:text-white transition">
              <Twitter size={18} />
            </a>
            <a href="#" className="bg-white text-green-600 p-2 rounded-full hover:bg-green-500 hover:text-white transition">
              <Linkedin size={18} />
            </a>
            <a href="#" className="bg-white text-green-600 p-2 rounded-full hover:bg-green-500 hover:text-white transition">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Software Team", "Technologies", "Resources", "Company", "Contact us", "FAQ"].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-green-500 transition">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-2">
            {["Dedicated Development", "Staff Augmentation Services", "Software Development", "Development Center"].map((service) => (
              <li key={service}>
                <a href="#" className="hover:text-green-500 transition">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex gap-3 items-start">
              <MapPin className="text-green-500 mt-1" size={18} />
              <span>Envato, Level 13, 2 Elizabeth <br /> Victoria 3000 India</span>
            </li>
            <li className="flex gap-3 items-center">
              <Phone className="text-green-500" size={18} />
              <span>+91 861 944 1176</span>
            </li>
            <li className="flex gap-3 items-center">
              <Mail className="text-green-500" size={18} />
              <span>ezyoga@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-green-500 py-4 text-center text-white font-medium text-sm sm:text-base">
        logoname. 2023. All rights reserved
      </div>
    </footer>
  );
}
