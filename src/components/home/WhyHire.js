'use client';
import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import Image from "next/image";

// Data for maintainability
const CONTENT_DATA = {
  header: {
    title: "Why Hire Developers From Our Name",
    description:
      "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since",
  },
  sections: {
    leftColumn: {
      title: "Rigorous Vetting",
      items: [
        {
          icon: CheckCircle,
          iconColor: "text-green-500",
          title: "5+ Hours Of Tests And Interviews",
          description:
            "Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.",
        },
        {
          icon: XCircle,
          iconColor: "text-red-400",
          title: "Seniority Tests",
          description:
            "Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.",
        },
      ],
    },
    rightColumn: {
      title: "High Quality/Cost Ratio",
      items: [
        {
          icon: CheckCircle,
          iconColor: "text-green-500",
          title: "Hire Silicon Valley Caliber At Half The Cost",
          description:
            "Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.",
        },
        {
          icon: XCircle,
          iconColor: "text-red-400",
          title: "100+ Skills Available",
          description:
            "Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.",
        },
      ],
    },
  },
  images: {
    topRight: { src: "/assets/image/image7.png", width: 781, height: 667 },
    topLeft: { src: "/assets/image/image6.png", width: 585, height: 742 },
    leftDeveloper: { src: "/assets/image/v1.png", width: 487, height: 487 },
    rightDeveloper: { src: "/assets/image/v2.png", width: 594, height: 594 },
    wavePattern: { src: "/assets/image/image9.png", width: 64, height: 86 },
  },
};

// Reusable components
const BackgroundImage = ({ src, alt, width, height, className }) => (
  <div className={`absolute ${className}`}>
    <Image src={src} alt={alt} width={width} height={height} className="object-contain" priority />
  </div>
);

const BlurCircle = () => (
  <div className="absolute bottom-0 left-0 w-72 h-72 md:w-96 md:h-96 opacity-20">
    <div className="w-full h-full bg-gradient-to-tr from-pink-400 via-pink-400 to-pink-400 rounded-full blur-3xl"></div>
  </div>
);

const FeatureItem = ({ icon: Icon, iconColor, title, description }) => (
  <div className="flex items-start space-x-4 hover:scale-105 transition-transform duration-300">
    <Icon className={`w-5 h-5 mt-1 flex-shrink-0 ${iconColor}`} />
    <div>
      <h5 className="font-semibold text-gray-800 mb-1">{title}</h5>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const ContentSection = ({ title, items }) => (
  <div>
    <h4 className="text-2xl font-bold mb-6 text-gray-800">{title}</h4>
    <div className="space-y-4">
      {items.map((item, index) => (
        <FeatureItem key={index} {...item} />
      ))}
    </div>
  </div>
);

const DeveloperImage = ({ src, alt, className }) => (
  <div className={`relative w-full ${className}`}>
    <Image src={src} alt={alt} width={600} height={600} className="object-contain w-full h-auto" priority />
  </div>
);

export default function WhyHire() {
  const { header, sections, images } = CONTENT_DATA;

  return (
    <section className="py-16 bg-gray-50 relative overflow-hidden">
      {/* Background Images */}
      <BackgroundImage {...images.topRight} className="top-0 right-0 hidden lg:block" />
      <BackgroundImage {...images.topLeft} className="top-0 left-0 hidden lg:block" />
      <BackgroundImage {...images.wavePattern} className="bottom-[132px] right-8 hidden lg:block" />

      {/* Decorative blur circle */}
      <BlurCircle />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <header className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">{header.title}</h3>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">{header.description}</p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <div className="space-y-12">
            <DeveloperImage src={images.leftDeveloper.src} alt="Developer Illustration" className="rounded-xl mx-auto lg:mx-0" />
            <ContentSection {...sections.leftColumn} />
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            <ContentSection {...sections.rightColumn} />
            <DeveloperImage src={images.rightDeveloper.src} alt="Developer Illustration" className="rounded-xl mx-auto lg:ml-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
