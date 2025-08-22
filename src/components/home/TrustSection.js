"use client";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function TrustSection() {
  const features = [
    "Client-Centric Approach",
    "Best-In-Class Project Management",
    "Global Quality Standards",
    "Time-Zone Compatibility",
    "Cutting-Edge Infrastructure",
    "Agile Adaptability",
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-r from-white to-pink-50">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Illustration */}
        <div className="flex justify-center animate-fadeIn">
          <Image
            src="/assets/image/Codetypingbro1.png"
            alt="Developers Illustration"
            width={500}
            height={400}
            className="object-contain"
          />
        </div>

        {/* Right Side - Content */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug animate-fadeIn">
            Top Companies Trust ValueCoders <br /> For Hiring Software Developers
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg animate-fadeIn delay-100">
            Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. 
            Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s, 
            When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type 
            Specimen Book.
          </p>

          {/* Features List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3 animate-fadeIn delay-[${index * 100}ms]">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-800 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
