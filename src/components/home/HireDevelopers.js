"use client";
import { ArrowUpRight } from "lucide-react";

const HireDevelopersIndia = () => {
  const features = [
    "English Speaking Programmers",
    "Flexible Work Hours",
    "Rapid Onboarding Process",
    "Expertise In Top Technologies",
    "Reliable Partner Credentials",
  ];

  return (
    <section className="relative w-full bg-[#0A0A2C] text-white px-6 sm:px-8 md:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left Section */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
            Why Hire Software Developers <br /> In India?
          </h2>
          <div className="relative">
            <img
              src="/assets/image/bg-1.png" // replace with your actual image path
              alt="Developers"
              className="rounded-lg w-full object-cover max-h-96 sm:max-h-[400px] md:max-h-[500px]"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="space-y-4 sm:space-y-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-white/20 pb-3 hover:text-blue-400 cursor-pointer transition-colors"
            >
              <span className="text-base sm:text-lg">{feature}</span>
              <ArrowUpRight className="w-5 h-5" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HireDevelopersIndia;

