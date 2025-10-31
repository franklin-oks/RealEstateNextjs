"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import logo from "@/public/home.jpg";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Properties", href: "/lands" },
    { label: "Contact", href: "/contact" },
  ];

  const phone = "+2348103919717";

  return (
    <header className="w-full bg-blue-950 p-4 fixed z-1000 top-0 right-0  shadow-sm">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-3">
              <Image
                width={40}
                height={40}
                src={logo}
                alt="Company logo"
                className="h-10 w-auto object-contain"
              />

              <span className="text-white lg:text-green-600 md:inline-block text-xl font-bold">
                Beauty Homes
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 flex-1 mx-8">
            <nav aria-label="Primary" className="flex gap-6 items-center">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-lg font-semibold text-white hover:text-green-600 transition-colors duration-200 relative py-1"
                >
                  <span className="relative z-10">{item.label}</span>
                  {/* underline animation */}
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-sky-500 scale-x-0 transform origin-left transition-transform duration-200"
                    aria-hidden="true"
                    style={{ transformOrigin: "left" }}
                  />
                </Link>
              ))}
            </nav>

            {/* animated search */}
            <div className="flex-1">
              <label htmlFor="site-search" className="sr-only">
                Search properties
              </label>
              <div className="relative">
                <input
                  id="site-search"
                  type="search"
                  placeholder="Search properties, location..."
                  className="w-95 rounded-lg border border-green-600 py-2 pl-10 pr-4 text-sm placeholder:text-slate-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-shadow shadow-sm hover:shadow-md"
                />
                <svg
                  className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M21 21l-4.35-4.35"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="11"
                    cy="11"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${phone}`}
              className="flex font-bold justify-center items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-4 py-6 w-70  shadow-md transition-colors duration-50"
            >
              <svg
                className="w-8 h-8"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12 1.01.42 2.01.9 2.91a2 2 0 0 1-.45 2.11L9.91 11a16 16 0 0 0 4.18 4.18l1.05-1.05a2 2 0 0 1 2.11-.45c.9.48 1.9.78 2.91.9A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span className=" text-xl font-bold">{phone}</span>
            </a>
          </div>

          {/* Mobile: hamburger */}
          <div className="md:hidden flex items-center">
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((s) => !s)}
              className="relative z-50 inline-flex items-center justify-center p-2 rounded-md text-white font-bold text-2xl bg-green-600 cursor-pointer focus:outline-none "
            >
              {!open ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6h16M4 12h16M4 18h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 18L18 6M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setOpen(false)}
        />

        <aside className="absolute right-0 top-0 h-full w-full max-w-xs bg-white shadow-xl p-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                width={40}
                height={40}
                src={logo}
                alt="logo"
                className="h-10 w-auto object-contain"
              />
              <span className="text-lg font-semibold">Beauty Homes</span>
            </Link>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 18L18 6M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-4" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-slate-800 font-medium text-lg py-2 px-1 hover:text-green-600 hover:underline transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex cursor-pointer text-2xl text-green-600 gap-4">
            <Link href="/">
              <FaWhatsapp />
            </Link>
            <Link href="/">
              <FaFacebookSquare />
            </Link>
            <Link href="/">
              <FaInstagramSquare />
            </Link>
          </div>

          <div className="mt-6 border-t pt-6">
            <Link
              href={`tel:${phone}`}
              className="block bg-green-600 text-white  text-center font-bold py-3 rounded-lg"
            >
              Call: {phone}
            </Link>
            <p className="mt-3 text-sm text-slate-600">
              Or email:{" "}
              <Link
                href="mailto:hello@sterling.example"
                className="text-sky-600"
              >
                info@beautyhomes.com
              </Link>
            </p>
          </div>
          <p className="mt-4 text-lg text-slate-800 font-bold">
            Beauty Homes is a place for affordable and reliable place for land
            purchase and investment. Your future is our concern!
          </p>
        </aside>
      </div>
    </header>
  );
}
