"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function HireGuide() {
  const tabs = [
    {
      id: 1,
      title: "Benefits Of Hiring Developers",
      content: {
        heading: "Benefits Of Hiring Developers",
        desc: "Hiring dedicated developers brings numerous advantages to your business. From specialized expertise to cost-effective solutions, dedicated teams can accelerate your project timeline while maintaining high-quality standards. They provide focused attention to your project requirements and ensure seamless integration with your existing processes.",
        points: [
          "Client-Centric Approach",
          "Best-In-Class Project Management",
          "Global Quality Standards",
          "Time-Zone Compatibility",
          "Cutting-Edge Infrastructure",
          "Agile Adaptability",
        ],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
      },
    },
    {
      id: 2,
      title: "Key Factors To Consider While Hiring",
      content: {
        heading: "Key Factors To Consider While Hiring",
        desc: "When selecting developers for your project, it's crucial to evaluate multiple dimensions beyond just technical skills. Consider their communication abilities, cultural fit, and past project experience to ensure successful collaboration and project delivery.",
        points: [
          "Check Technical Expertise",
          "Assess Communication Skills",
          "Review Portfolio & Case Studies",
          "Evaluate Cost & Flexibility",
        ],
        image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    },
    {
      id: 3,
      title: "Defining Your Project Requirements",
      content: {
        heading: "Defining Your Project Requirements",
        desc: "A well-defined project scope is the foundation of successful developer hiring. Clear requirements help identify the right talent and set realistic expectations for both timeline and deliverables.",
        points: [
          "Outline business goals",
          "Define tech stack",
          "Set timeline & milestones",
          "Estimate budget",
        ],
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    },
    {
      id: 4,
      title: "Choosing The Right Development Model",
      content: {
        heading: "Choosing The Right Development Model",
        desc: "Different projects require different engagement models. Whether you need a dedicated team, freelancers, or a hybrid approach depends on your project complexity, timeline, and budget constraints.",
        points: [
          "Dedicated Team Model",
          "Freelancer Model",
          "Hybrid Model",
          "Project-Based Model",
        ],
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
      },
    },
    {
      id: 5,
      title: "Typical Challenges For Hiring Developers",
      content: {
        heading: "Typical Challenges",
        desc: "Understanding common hiring challenges helps you prepare better strategies. From talent shortage to communication barriers, being aware of potential issues enables proactive solutions.",
        points: [
          "Finding reliable talent",
          "Onboarding delays",
          "Cultural & time-zone differences",
          "Scalability issues",
        ],
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    },
    {
      id: 6,
      title: "Hiring Freelancers Vs. Dedicated Developers",
      content: {
        heading: "Freelancers vs Dedicated Developers",
        desc: "Each hiring model offers distinct advantages and challenges. Understanding the trade-offs helps you make informed decisions based on your specific project needs and organizational goals.",
        points: [
          "Freelancers: Flexible but less reliable",
          "Dedicated Devs: Consistent & committed",
          "Budget considerations",
          "Project complexity impact",
        ],
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    },
    {
      id: 7,
      title: "Communication With Remote Developers",
      content: {
        heading: "Communication With Remote Developers",
        desc: "Effective communication is the backbone of successful remote development projects. Establishing clear communication protocols and using the right tools ensures smooth collaboration across time zones.",
        points: [
          "Use collaboration tools",
          "Set regular meetings",
          "Define reporting structure",
          "Maintain documentation",
        ],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      },
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            User Guide To Hire Dedicated Software Developers
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A comprehensive guide to help you navigate the process of hiring skilled developers for your projects
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden sticky top-8">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full text-left px-6 py-5 border-b border-gray-100 last:border-b-0 text-sm font-medium transition-all duration-200 relative ${
                    activeTab.id === tab.id
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      activeTab.id === tab.id
                        ? "bg-white/20 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {index + 1}
                    </div>
                    <span className="leading-tight">{tab.title}</span>
                  </div>
                  {activeTab.id === tab.id && (
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white/30 rounded-l-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white shadow-2xl border border-gray-200 rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-50 to-white p-8 border-b border-gray-100">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  {activeTab.content.heading}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {activeTab.content.desc}
                </p>
              </div>

              {/* Content Body */}
              <div className="p-8">
                {/* Checklist */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {activeTab.content.points.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 group">
                      <CheckCircle2 className="text-green-500 w-6 h-6 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-gray-800 leading-relaxed">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Image */}
                {activeTab.content.image && (
                  <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={activeTab.content.image}
                      alt={activeTab.content.heading}
                      className="w-full h-64 md:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}