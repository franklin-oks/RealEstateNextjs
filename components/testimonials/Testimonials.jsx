"use client";

import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const testimonials = [
  {
    id: 1,
    name: "Mrs. Chiamaka E.",
    role: "Homeowner — Enugu",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    text: "Buying from Beauty Homes Real Estate was a smooth, transparent experience. Our family loves the neighborhood!",
  },
  {
    id: 2,
    name: "Mr. David O.",
    role: "Investor — Lagos",
    image:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=800&q=80",
    text: "Professional and prompt. I purchased a plot for investment and have seen steady appreciation. Highly recommend!",
  },
  {
    id: 3,
    name: "Mrs. Ijeoma N.",
    role: "Tenant — Imo",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
    text: "The property is secure and well-managed. Maintenance requests are handled quickly. Feels like a true home.",
  },
  {
    id: 4,
    name: "Engr. Emeka A.",
    role: "Developer Partner — Abuja",
    image:
      "https://images.unsplash.com/photo-1545996124-1b2e7b9f7c2b?auto=format&fit=crop&w=800&q=80",
    text: "Working with Beauty Homes on a joint development was seamless — clear contracts, fair terms and great workmanship.",
  },
];

export default function TestimonialsCarousel() {
  return (
    <section className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image + overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=80"
          alt="Real estate background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-blue-900/78" />
      </div>

      {/* Heading */}
      <h2 className="relative z-10 text-3xl md:text-5xl font-bold text-white mb-8 text-center px-4">
        Our Customers’ Satisfaction
      </h2>

      {/* Carousel container */}
      <div className="relative z-10 w-full max-w-6xl px-6">
        <Carousel
          autoPlay
          infiniteLoop
          showStatus={false}
          showIndicators={false}
          showThumbs={false}
          interval={6000}
          transitionTime={700}
          emulateTouch
          swipeable
          stopOnHover
        >
          {testimonials.map((s) => (
            // Outer slide wrapper: ensures the slide content is centered
            <div
              key={s.id}
              className="flex justify-center items-center min-h-[70vh] px-4"
            >
              {/* Card: responsive width, centered content */}
              <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-10 w-full sm:w-[70%] md:w-2/3 lg:w-1/2 flex flex-col items-center text-center">
                {/* Profile image */}
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-28 h-28 rounded-full object-cover object-center shadow-xl border-4 border-green-500 mb-6 mx-auto"
                />

                {/* Quote */}
                <p className="text-gray-700 italic text-base md:text-lg mb-5 leading-relaxed">
                  “{s.text}”
                </p>

                {/* Name & role */}
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                  {s.name}
                </h3>
                <p className="text-sm md:text-base text-green-600 mt-1">
                  {s.role}
                </p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
