"use client";
import Image from "next/image";

export default function TechCompetency() {
  const cards = [
    {
      title: "Backend Development",
      icon: "/assets/image/web-setting1.png",
      color: "from-indigo-50 to-indigo-100 border-b-4 border-indigo-300",
    },
    {
      title: "Frontend Development",
      icon: "/assets/image/web-setting2.png",
      color: "from-orange-50 to-orange-100 border-b-4 border-orange-300",
    },
    {
      title: "Mobile Development",
      icon: "/assets/image/web-setting3.png",
      color: "from-pink-50 to-pink-100 border-b-4 border-pink-300",
    },
    {
      title: "Blockchain, AI/ML",
      icon: "/assets/image/web-setting4.png",
      color: "from-cyan-50 to-cyan-100 border-b-4 border-cyan-300",
    },
    {
      title: "DevOps & Low-Code",
      icon: "/assets/image/web-settings.png",
      color: "from-yellow-50 to-yellow-100 border-b-4 border-yellow-300",
    },
    {
      title: "E-commerce & CMS",
      icon: "/assets/image/web-setting1.png",
      color: "from-red-50 to-red-100 border-b-4 border-red-300",
    },
  ];

  const techList =
    ".NET | C/C++ | DJANGO | Firebase | GOLANG | SYMFONY | LARAVEL | NODE | PHP | PYTHON | RUBY ON RAILS | JAVA";

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Diverse Technology Competency
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting
            Industry. Lorem Ipsum Has Been The Industry’s Standard Dummy Text
            Ever Since
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`rounded-xl shadow-md bg-gradient-to-br ${card.color} p-6`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 relative">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {card.title}
                </h3>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{techList}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
