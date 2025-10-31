"use client";

const WhatsAppButton = ({ phoneNumber, label }) => {
  const openWhatsApp = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <button
      onClick={openWhatsApp}
      className="bg-green-700 cursor-pointer hover:bg-green-700 text-white font-bold px-4 py-6 w-70 flex items-center gap-2 transition-all duration-200 shadow-md"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24"
        className="w-5 h-5"
      >
        <path d="M12.04 2C6.52 2 2 6.52 2 12.04c0 1.77.46 3.48 1.33 5L2 22l5.11-1.32a10.04 10.04 0 0 0 4.93 1.27h.01C17.56 22 22 17.48 22 12S17.56 2 12.04 2zm0 18.2c-1.57 0-3.11-.41-4.45-1.18l-.32-.19-3.03.78.81-2.95-.2-.3a8.26 8.26 0 0 1-1.27-4.38c0-4.56 3.72-8.28 8.28-8.28 4.56 0 8.28 3.72 8.28 8.28 0 4.56-3.72 8.26-8.28 8.26zm4.63-6.19c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.12-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.01-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.1-.51.1-.1.25-.27.37-.4.12-.13.15-.22.23-.37.08-.15.04-.28-.02-.4-.06-.12-.56-1.34-.77-1.83-.2-.48-.41-.42-.56-.43h-.48c-.15 0-.4.06-.61.28-.21.22-.8.78-.8 1.9s.82 2.21.94 2.36c.12.15 1.6 2.45 3.89 3.44.54.23.96.36 1.29.46.54.17 1.04.15 1.43.09.44-.06 1.35-.55 1.55-1.08.19-.54.19-1 .13-1.08-.06-.08-.23-.14-.48-.26z" />
      </svg>
      {label}
    </button>
  );
};

export default WhatsAppButton;
