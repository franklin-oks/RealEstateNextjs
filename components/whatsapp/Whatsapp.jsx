// "use client";
import React from "react";

export default function FloatingWhatsApp({
  phone = "2348103919717",
  defaultMessage = "Hello, I want to enquire about your property.",
  size = 56,
}) {
  // Make sure phone is digits only (no +). wa.me needs the phone in international format without +
  const cleanPhone = phone.replace(/\D/g, "");

  const encoded = encodeURIComponent(defaultMessage);
  const href = `https://wa.me/${cleanPhone}?text=${encoded}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed left-6 bottom-12 z-50 flex items-center justify-center animate-bounce"
      // ensure it sits above other elements and is visible on all pages
    >
      <div
        className="flex items-center justify-center rounded-full shadow-2xl"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg,#25D366,#128C7E)",
        }}
      >
        {/* WhatsApp SVG icon (white) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          style={{ width: size * 0.6, height: size * 0.6 }}
        >
          <path d="M16.016 3.002C9.27 3.002 3.998 8.275 3.998 15.02c0 2.644.78 4.968 2.13 7.003L4 28l5.328-1.12c1.9 1.03 4.112 1.65 6.688 1.65 6.746 0 12.018-5.273 12.018-12.018S22.76 3.002 16.016 3.002zm0 21.556c-2.32 0-4.464-.618-6.288-1.7l-.452-.25-3.16.66.675-3.083-.292-.494A9.02 9.02 0 0 1 6.996 15.02c0-5 4.02-9.02 9.02-9.02s9.02 4.02 9.02 9.02-4.02 9.02-9.02 9.02z" />
          <path d="M22.06 19.03c-.36-.18-2.12-1.04-2.45-1.16-.33-.12-.57-.18-.81.18-.24.36-.92 1.16-1.13 1.4-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.77-1.07-.95-1.79-2.12-2-2.48-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.96-1.11-2.7-.29-.7-.58-.6-.81-.61-.21-.01-.45-.01-.69-.01-.24 0-.63.09-.96.36-.33.27-1.29 1.26-1.29 3.06 0 1.8 1.32 3.53 1.51 3.77.18.24 2.6 3.98 6.3 5.58 3.7 1.6 3.7 1.07 4.36 1.01.66-.06 2.15-.88 2.46-1.73.3-.86.3-1.6.21-1.77-.09-.18-.33-.27-.69-.45z" />
        </svg>
      </div>
    </a>
  );
}
