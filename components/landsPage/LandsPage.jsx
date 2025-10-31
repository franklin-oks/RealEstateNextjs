"use client";
import React from "react";
import Link from "next/link";

const SAMPLE_LANDS = [
  {
    id: 1,
    title: "David Layout",
    location: "Enugu, Nigeria",
    short_description:
      "10 mins drive from local Government, close to major roads and utilities.",
    full_description:
      "Full description: Prime corner lot ideal for residential or small commercial development.",
    price: 4500000,
    status: "For Sale",
    sqm: 500,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },

  {
    id: 3,
    title: "Golden City Layout",
    location: "Lagos, Nigeria",
    short_description:
      "500sqm ideal for high-value residential or mixed-use. Close to lekki phase 2",
    full_description:
      "Full description: Located in a fast-developing area with great access to infrastructure.",
    price: 1500000,
    status: "For Sale",
    sqm: 500,
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Enugu Hill View",
    location: "Enugu, Nigeria",
    short_description:
      "500sqm plot with stunning natural views and good access. After Tunnel roundabout",
    full_description:
      "Full description: Peaceful area, perfect for residential development and investment.",
    price: 850000,
    status: "For Rent",
    sqm: 500,
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function LandsPage() {
  const landsToShow = SAMPLE_LANDS.slice(0, 4);

  return (
    <section className="relative w-full py-20">
      {/* Background + Overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80"
          alt="background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5a6]/90 via-[#0ea5a6]/85 to-[#2563eb]/80"></div>
      </div>

      <div className="max-w-7xl mx-auto px-2 lg:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
          Our Lands
        </h2>

        {/* LAND GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {landsToShow.map((land) => (
            <div
              key={land.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col transition-transform hover:scale-[1.02]"
            >
              <div className="h-56 w-full relative">
                <img
                  src={land.image}
                  alt={land.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {land.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-900">
                      {land.location}
                    </p>
                  </div>

                  <div className="flex flex-col items-end">
                    <span
                      className={`text-xs font-semibold text-white px-3 py-1 rounded-full ${
                        land.status === "For Sale"
                          ? "bg-green-600"
                          : "bg-blue-600"
                      }`}
                    >
                      {land.status.toUpperCase()}
                    </span>
                    <span className="mt-2 text-lg font-bold text-slate-900">
                      ₦{Number(land.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-900 mt-3 flex-1">
                  {land.short_description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xl text-slate-900 font-bold">
                    {land.sqm} sqm
                  </div>

                  <Link href={`/lands/${land.id}`}>
                    <button className="inline-block cursor-pointer bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold transition">
                      View details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <Link href="/lands">
            <button className="bg-white cursor-pointer text-slate-900 px-8 py-3 rounded-lg font-semibold shadow hover:scale-105 transition">
              View all properties
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
