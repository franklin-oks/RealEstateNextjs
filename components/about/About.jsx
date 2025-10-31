"use client";

import Image from "next/image";
import WhatsAppButton from "../whatsappButton/WhatsappButton";

const About = () => {
  return (
    <section
      id="about"
      className="w-full p-2 lg:p-12 min-h-screen bg-gray-100 scroll-mt-20"
    >
      <div className="w-full min-h-screen flex flex-col md:flex-row rounded-lg">
        {/* LEFT IMAGE */}
        <div className="relative md:w-1/2 w-full h-64 md:h-auto">
          <Image
            src="https://media.istockphoto.com/id/1444189421/photo/portrait-of-male-engineer-with-hardhat-using-digital-tablet-while-working-on-his-work-site.jpg?s=1024x1024&w=is&k=20&c=lLnm6LrBXl6tFnm9b8D6ND8LSua5JxvNRHwDOmuTFi0="
            alt="Beauty Homes team at site"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* RIGHT TEXT */}
        <div className="md:w-1/2 w-full bg-white p-6 md:p-12 flex flex-col justify-center gap-6">
          <h1 className="text-slate-800 text-3xl md:text-4xl font-semibold">
            At Beauty Homes, <br /> We control Investments Across Nigeria
          </h1>

          <div className="text-gray-700 space-y-4">
            <p className="text-xl text-slate-800">
              At Beauty Homes we offer best Real Estate investment accross the
              South East Nigeria and Beyound, Across Enugu, Imo, Ebonyi,
              Anambra, Lagos, Abuja etc. Beauty Homes Real Estate is a premier
              property development and management company focused on redefining
              modern living through innovation, trust, and quality service. We
              specialize in selling, leasing, and developing exceptional
              residential and commercial properties designed to meet the needs
              of today’s homeowners and investors across all Nigeria.
            </p>

            <p className="text-xl text-slate-800">
              Our mission is to make property ownership simple, transparent, and
              rewarding by guiding clients through every step of the real estate
              process — from land acquisition to development and investment
              opportunities. We build communities with attention to value,
              security, and long-term appreciation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Our Services
            </h2>

            <ul className="flex flex-col gap-2 font-semibold text-slate-800 text-2xl pb-2">
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-600 block" />
                <span className="text-gray-700">Selling of Lands</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-600 block" />
                <span className="text-gray-700">Leasing of Lands</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-500 block" />
                <span className="text-gray-700">Property Management</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-500 block" />
                <span className="text-gray-700">Renting of Houses</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-500 block" />
                <span className="text-gray-700">Selling of Houses</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Our Location
            </h2>

            <ul className="flex flex-col gap-2 font-semibold text-slate-800 text-2xl pb-2">
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-600 block" />
                <span className="text-gray-700">
                  No 6A Presidential Rd, Ogui, Enugu
                </span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-600 block" />
                <span className="text-gray-700">+2348103919717</span>
              </li>
              <li className="flex items-center gap-2 whitespace-nowrap">
                <span className="h-3 w-3 rounded-full bg-green-500 block" />
                <span className="text-gray-700">Info@beautyhomes.com</span>
              </li>
            </ul>
          </div>

          <div className="mt-6">
            <WhatsAppButton
              phoneNumber="2348103919717"
              label="Chat with Us on WhatsApp"
              className="text-2xl font-bold"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
