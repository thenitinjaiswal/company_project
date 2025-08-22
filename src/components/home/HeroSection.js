'use client';
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function HeroSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    projectBrief: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section
      className="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: "url('/assets/image/hero-bg.png')" }}
    >
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-emerald-300/40 rounded-full hidden sm:block"></div>
      <div className="absolute bottom-40 left-20 w-6 h-6 bg-pink-300/30 rounded-full hidden md:block"></div>
      <div className="absolute top-1/3 right-20 w-3 h-3 bg-emerald-400/50 rounded-full hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="text-emerald-500 text-xl sm:text-2xl lg:text-4xl uppercase tracking-wider">
                  HIRE DEDICATED
                </h2>
                <div className="h-1 w-20 sm:w-28 lg:w-35 bg-emerald-500 rounded-full"></div>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight">
                DEVELOPERS
              </h1>

              <h3 className="text-md sm:text-lg lg:text-xl text-gray-700 font-semibold">
                Top 1% Pre-Vetted, In-House & Dedicated Software Programmers
              </h3>
            </div>

            <p className="text-gray-600 leading-relaxed max-w-lg">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="w-full sm:w-auto group bg-gradient-to-r from-pink-400 to-red-400 hover:from-pink-500 hover:to-red-500 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <span>View More</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="w-full sm:w-auto group border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-emerald-50 transition-all duration-300">
                <span>Get In Touch</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-white/90 backdrop-blur-sm shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/50">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-3">
                Create Your Team
              </h3>
              <p className="text-gray-500 text-sm sm:text-base">
                Lorem Ipsum is simply dummy text of the printing
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter Your Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter Your Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none"
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Enter Your Country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none"
                />
              </div>

              <textarea
                name="projectBrief"
                placeholder="Enter Your Project Brief"
                rows={4}
                value={formData.projectBrief}
                onChange={handleInputChange}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-200 outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-400 to-red-400 hover:from-pink-500 hover:to-red-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group"
              >
                <span>Hire Software Developer</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
