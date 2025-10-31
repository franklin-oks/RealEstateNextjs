"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setMsg("Please enter a valid email address.");
      return;
    }
    // TODO: wire to your API / mailing list
    setMsg("Thanks — we received your request. We'll contact you soon.");
    setEmail("");
    setTimeout(() => setMsg(""), 5000);
  };

  return (
    <footer className="w-full bg-gradient-to-tr from-[#0ea5a6] via-[#0ea5a6] to-[#2563eb] text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Company + Address */}
          <div className="md:col-span-4">
            <h3 className="text-2xl text-slate-950 font-bold">
              Beauty Homes Real Estate
            </h3>
            <p className="mt-3 text-sm text-white/90">
              No 6A Presidential Road Onuasata,Ogui Enugu, Nigeria
            </p>
            <p className="mt-2 text-sm text-white/80">
              Phone:{" "}
              <Link href="tel:+2348103919717" className="underline">
                +234 810 391 9717
              </Link>
            </p>
            <p className="mt-2 text-sm text-white/80">
              Email:{" "}
              <Link href="mailto:info@beautyhomes.ng" className="underline">
                info@beautyhomes.ng
              </Link>
            </p>

            {/* Small socials (mobile view) */}
            <div className="mt-6 flex items-center gap-3 md:hidden">
              <Link
                href="#"
                aria-label="Facebook"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                {/* Facebook */}
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.99 3.66 9.14 8.44 9.93v-7.03H8.09v-2.9h2.21V9.41c0-2.18 1.3-3.39 3.29-3.39.95 0 1.95.17 1.95.17v2.15h-1.1c-1.08 0-1.41.67-1.41 1.36v1.64h2.4l-.38 2.9h-2.02V22c4.78-.79 8.44-4.94 8.44-9.93z" />
                </svg>
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.12 1.53-1.94-.67.4-1.41.69-2.2.85C18.84 4.5 17.9 4 16.87 4c-1.6 0-2.9 1.32-2.9 2.95 0 .23.02.45.07.67C10.6 7.47 7 5.6 4.8 2.71c-.25.45-.4.98-.4 1.54 0 1.03.52 1.95 1.31 2.5-.48-.02-.94-.15-1.34-.36v.04c0 1.47 1.04 2.7 2.42 2.98-.25.07-.52.11-.8.11-.2 0-.4-.02-.6-.06.4 1.25 1.56 2.16 2.94 2.19C7.7 14.5 6.2 15.1 4.6 15.1c-.3 0-.6 0-.9-.04C4.1 16.1 5.1 17 6.3 17.25c-1.02.8-2.32 1.28-3.73 1.28-.24 0-.47-.01-.7-.04 1.32.84 2.89 1.34 4.57 1.34 5.48 0 8.48-4.53 8.48-8.46v-.38c.58-.38 1.08-.84 1.49-1.37-.52.24-1.08.41-1.65.49.6-.37 1.06-1 1.28-1.73z" />
                </svg>
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <h4 className="text-lg font-semibold">Quick links</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>
                <Link href="/">
                  <span className="hover:underline">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/lands">
                  <span className="hover:underline">Properties</span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="hover:underline">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:underline">Contact</span>
                </Link>
              </li>
            </ul>

            {/* Socials (desktop) */}
            <div className="hidden md:flex items-center gap-3 mt-6">
              <Link
                href="#"
                aria-label="Facebook"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.99 3.66 9.14 8.44 9.93v-7.03H8.09v-2.9h2.21V9.41c0-2.18 1.3-3.39 3.29-3.39.95 0 1.95.17 1.95.17v2.15h-1.1c-1.08 0-1.41.67-1.41 1.36v1.64h2.4l-.38 2.9h-2.02V22c4.78-.79 8.44-4.94 8.44-9.93z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.12 1.53-1.94-.67.4-1.41.69-2.2.85C18.84 4.5 17.9 4 16.87 4c-1.6 0-2.9 1.32-2.9 2.95 0 .23.02.45.07.67C10.6 7.47 7 5.6 4.8 2.71c-.25.45-.4.98-.4 1.54 0 1.03.52 1.95 1.31 2.5-.48-.02-.94-.15-1.34-.36v.04c0 1.47 1.04 2.7 2.42 2.98-.25.07-.52.11-.8.11-.2 0-.4-.02-.6-.06.4 1.25 1.56 2.16 2.94 2.19C7.7 14.5 6.2 15.1 4.6 15.1c-.3 0-.6 0-.9-.04C4.1 16.1 5.1 17 6.3 17.25c-1.02.8-2.32 1.28-3.73 1.28-.24 0-.47-.01-.7-.04 1.32.84 2.89 1.34 4.57 1.34 5.48 0 8.48-4.53 8.48-8.46v-.38c.58-.38 1.08-.84 1.49-1.37-.52.24-1.08.41-1.65.49.6-.37 1.06-1 1.28-1.73z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="LinkedIn"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5C4.98 4.6 4.14 5.5 3.03 5.5 1.92 5.5 1.08 4.6 1.08 3.5 1.08 2.4 1.92 1.5 3.03 1.5 4.14 1.5 4.98 2.4 4.98 3.5zM2.2 8.75H4.8V22H2.2zM7.5 8.75h2.5v1.86h.04c.35-.66 1.2-1.36 2.47-1.36C15.9 9.25 17 10.9 17 13.75V22h-2.6v-7.02c0-1.67-.03-3.82-2.32-3.82-2.33 0-2.68 1.82-2.68 3.7V22H7.5z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Subscription / Partner CTA */}
          <div className="md:col-span-4">
            <h4 className="text-lg font-semibold">Partner & Subscribe</h4>
            <p className="mt-3 text-sm text-white/90">
              Partner with Beauty Homes and earn commission on each sale. Get
              updates and offers.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <div className="flex gap-3">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full rounded-lg px-4 py-2 bg-white p-2 text-slate-900 placeholder-slate-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-white cursor-pointer text-slate-900 font-semibold px-4 py-2 rounded-lg whitespace-nowrap hover:scale-[1.02] transition"
                >
                  Subscribe
                </button>
              </div>
              {msg && <p className="mt-3 text-lg text-slate-950">{msg}</p>}
            </form>

            {/* small note */}
            <p className="mt-4 text-sm text-white/80">
              We respect your privacy — we won't share your details.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright + developer line */}
      <div className="border-t border-white/10 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/90">
            © {new Date().getFullYear()} Beauty Homes Real Estate. All rights
            reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-sm text-white/90">Developed by</span>
            <Link
              href="https://frotech.example"
              target="_blank"
              rel="noreferrer"
              className="text-white font-semibold hover:underline"
            >
              Frotech International
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
