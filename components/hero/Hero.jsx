"use client";

import { useState, useEffect } from "react";

const DEFAULT_SLIDES = [
  {
    id: "s1",
    imageSrc:
      "https://plus.unsplash.com/premium_photo-1661929519129-7a76946c1d38?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600",
    eyebrow: "For Nigerians In Nigeria and Nigerians in Diaspora",
    title: "Opportunity to Own a Piece of Land on Earth",
  },
  {
    id: "s2",
    imageSrc:
      "https://images.unsplash.com/photo-1455587734955-081b22074882?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600",
    eyebrow: "Premium Plots & Offers",
    title: "Own Prime Lands in Growing Communities",
  },
  {
    id: "s3",
    imageSrc:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600",
    eyebrow: "Secure & Transparent",
    title: "Trusted Real Estate With Government Approaved",
  },
];

export default function HeroSlider({ slides = DEFAULT_SLIDES }) {
  const [current, setCurrent] = useState(0);
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");

  if (!slides || slides.length === 0) {
    return (
      <section
        style={{ marginLeft: "calc(50% - 50vw)" }}
        className="relative w-screen h-screen min-h-[100vh] overflow-hidden bg-gray-800 flex items-center justify-center"
      >
        <p className="text-white">No slides available</p>
      </section>
    );
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section
      style={{ marginLeft: "calc(50% - 50vw)" }}
      className="relative w-screen h-screen min-h-[100vh] overflow-hidden"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            index === current
              ? "opacity-100 z-20"
              : "opacity-0 z-10 pointer-events-none"
          }`}
        >
          {/* Full background image */}
          <div
            className="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url(${slide.imageSrc})`,
              backgroundPosition: "center center",
            }}
          />

          {/* === STRONG COLORED OVERLAY === */}
          {/* You can switch bg-green-900/70 to bg-blue-900/70 if you prefer a blue tint */}
          <div className="absolute inset-0 bg-blue-900/78" />

          {/* Text content */}
          <div className="relative z-30 flex items-center justify-center h-full px-6 text-center">
            <div className="max-w-4xl">
              <p className="text-lg sm:text-base text-white/90 mb-4 tracking-wide">
                {slide.eyebrow}
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
                {slide.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-62 cursor-pointer outline-none mt-8 bg-white p-4 rounded-xl placeholder-gray-200 text-xl font-bold"
                >
                  <option value="" disabled>
                    Select Location
                  </option>
                  <option value="enugu">Enugu Properties</option>
                  <option value="abuja">Abuja Properties</option>
                  <option value="lagos">Lagos Properties</option>
                  <option value="imo">Imo Properties</option>
                </select>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-62 cursor-pointer mt-8 outline-none bg-white p-4 rounded-xl placeholder-gray-200 text-xl font-bold"
                >
                  <option value="" disabled>
                    Select Status{" "}
                  </option>
                  <option value="enugu">Properties for Rent</option>
                  <option value="abuja">Properties for Sale</option>
                  <option value="lagos">Properties for Hire</option>
                </select>
                <button className="w-62 mt-8 cursor-pointer bg-green-600 py-4 px-4 rounded-xl text-white text-xl font-bold">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* navigation dots */}
      <div className="absolute left-0 right-0 bottom-6 z-40 flex justify-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === current ? "scale-100 bg-white" : "scale-90 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
