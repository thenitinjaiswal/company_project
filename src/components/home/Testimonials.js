"use client";
import { Play } from "lucide-react";

const testimonials = [
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/assets/image/Vector1.png",
    rating: 5,
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/assets/image/Vector2.png",
    rating: 5,
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/assets/image/Vector3.png",
    rating: 5,
  },
  {
    name: "Krish Bruynson",
    role: "Director, Storloft",
    image: "/assets/image/Vector4.png",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Have To Say About Us
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Take A Look At Our Simple And Straightforward Process To Hire Software
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container with Clipping */}
              <div
                className="relative overflow-hidden group"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-green-500 p-3 rounded-full shadow-lg hover:bg-green-600 transform hover:scale-110 transition-all duration-200">
                    <Play className="text-white w-6 h-6 ml-1" fill="white" />
                  </button>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{item.role}</p>
                
                {/* Star Rating */}
                <div className="flex justify-center space-x-1">
                  {Array(item.rating)
                    .fill(0)
                    .map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
