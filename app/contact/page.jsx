// "use client";

// import React, { useState } from "react";

// export default function ContactSection() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [status, setStatus] = useState({ type: "idle", msg: "" });

//   function handleChange(e) {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   function validateEmail(email) {
//     return /\S+@\S+\.\S+/.test(email);
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
//       setStatus({
//         type: "error",
//         msg: "Please fill in your name, email and a message.",
//       });
//       return;
//     }
//     if (!validateEmail(form.email)) {
//       setStatus({ type: "error", msg: "Please enter a valid email address." });
//       return;
//     }

//     // Placeholder: replace with EmailJS or your API integration later
//     setStatus({
//       type: "success",
//       msg: "Thanks — your message has been recorded (demo).",
//     });
//     setForm({ name: "", email: "", phone: "", message: "" });

//     setTimeout(() => setStatus({ type: "idle", msg: "" }), 5000);
//   }

//   return (
//     <section className="relative w-full h-screen overflow-hidden">
//       {/* Background + strong green-blue overlay */}
//       <div className="absolute inset-0 -z-10">
//         <img
//           src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80"
//           alt="real estate background"
//           className="w-full h-full object-cover object-center"
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5a6]/90 via-[#0ea5a6]/85 to-[#2563eb]/80"></div>
//       </div>

//       <div className="relative z-10 w-full mx-auto min-h-screen px-6 py-12">
//         <div className="min-h-screen flex  flex-col md:flex-row">
//           {/* Left column: contact info + form */}
//           <div className="md:w-1/2 w-full mt-12 mb-[9rem] bg-white/95 shadow-xl p-6 md:p-10 flex flex-col overflow-hidden">
//             {/* Header */}
//             <div>
//               <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
//                 Contact Beauty Homes
//               </h2>
//               <p className="mt-3 text-gray-700 max-w-prose">
//                 Reach out to us for enquiries, site visits, or partnership
//                 opportunities. We respond quickly during business hours.
//               </p>
//             </div>

//             {/* Contact Details */}
//             <div className="mt-6 grid grid-cols-1 gap-4">
//               <div>
//                 <h3 className="text-sm font-semibold text-slate-800">
//                   Company
//                 </h3>
//                 <p className="text-gray-700 mt-1">Beauty Homes Real Estate</p>
//               </div>

//               <div>
//                 <h3 className="text-sm font-semibold text-slate-800">
//                   Address
//                 </h3>
//                 <p className="text-gray-700 mt-1">
//                   No 6A Presidential Road, OnuaSata / Ogui, Enugu, Nigeria
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-sm font-semibold text-slate-800">Phone</h3>
//                 <p className="text-gray-700 mt-1">
//                   <a href="tel:+2348103919717" className="hover:underline">
//                     +234 810 391 9717
//                   </a>
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-sm font-semibold text-slate-800">Email</h3>
//                 <p className="text-gray-700 mt-1">
//                   <a
//                     href="mailto:info@beautyhomes.ng"
//                     className="hover:underline"
//                   >
//                     info@beautyhomes.ng
//                   </a>
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-sm font-semibold text-slate-800">Social</h3>
//                 <div className="mt-2 flex items-center gap-3">
//                   <a
//                     href="#"
//                     aria-label="Facebook"
//                     className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
//                   >
//                     <svg
//                       className="w-5 h-5 text-slate-800"
//                       viewBox="0 0 24 24"
//                       fill="currentColor"
//                     >
//                       <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.99 3.66 9.14 8.44 9.93v-7.03H8.09v-2.9h2.21V9.41c0-2.18 1.3-3.39 3.29-3.39.95 0 1.95.17 1.95.17v2.15h-1.1c-1.08 0-1.41.67-1.41 1.36v1.64h2.4l-.38 2.9h-2.02V22c4.78-.79 8.44-4.94 8.44-9.93z" />
//                     </svg>
//                   </a>
//                   <a
//                     href="#"
//                     aria-label="Twitter"
//                     className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
//                   >
//                     <svg
//                       className="w-5 h-5 text-slate-800"
//                       viewBox="0 0 24 24"
//                       fill="currentColor"
//                     >
//                       <path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.12 1.53-1.94-.67.4-1.41.69-2.2.85C18.84 4.5 17.9 4 16.87 4c-1.6 0-2.9 1.32-2.9 2.95 0 .23.02.45.07.67C10.6 7.47 7 5.6 4.8 2.71c-.25.45-.4.98-.4 1.54 0 1.03.52 1.95 1.31 2.5-.48-.02-.94-.15-1.34-.36v.04c0 1.47 1.04 2.7 2.42 2.98-.25.07-.52.11-.8.11-.2 0-.4-.02-.6-.06.4 1.25 1.56 2.16 2.94 2.19C7.7 14.5 6.2 15.1 4.6 15.1c-.3 0-.6 0-.9-.04C4.1 16.1 5.1 17 6.3 17.25c-1.02.8-2.32 1.28-3.73 1.28-.24 0-.47-.01-.7-.04 1.32.84 2.89 1.34 4.57 1.34 5.48 0 8.48-4.53 8.48-8.46v-.38c.58-.38 1.08-.84 1.49-1.37-.52.24-1.08.41-1.65.49.6-.37 1.06-1 1.28-1.73z" />
//                     </svg>
//                   </a>
//                   <a
//                     href="#"
//                     aria-label="Instagram"
//                     className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
//                   >
//                     <svg
//                       className="w-5 h-5 text-slate-800"
//                       viewBox="0 0 24 24"
//                       fill="currentColor"
//                     >
//                       <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* Contact form (scrollable if needed) */}
//             <form onSubmit={handleSubmit} className="mt-6 flex-1 overflow-auto">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 <label className="flex flex-col">
//                   <span className="text-sm text-slate-700 font-medium">
//                     Your name
//                   </span>
//                   <input
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     type="text"
//                     placeholder="John Doe"
//                     className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
//                     required
//                   />
//                 </label>

//                 <label className="flex flex-col">
//                   <span className="text-sm text-slate-700 font-medium">
//                     Email
//                   </span>
//                   <input
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     type="email"
//                     placeholder="you@example.com"
//                     className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
//                     required
//                   />
//                 </label>
//               </div>

//               <label className="flex flex-col mt-3">
//                 <span className="text-sm text-slate-700 font-medium">
//                   Phone (optional)
//                 </span>
//                 <input
//                   name="phone"
//                   value={form.phone}
//                   onChange={handleChange}
//                   type="tel"
//                   placeholder="+234 812 345 6789"
//                   className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
//                 />
//               </label>

//               <label className="flex flex-col mt-3">
//                 <span className="text-sm text-slate-700 font-medium">
//                   Message
//                 </span>
//                 <textarea
//                   name="message"
//                   value={form.message}
//                   onChange={handleChange}
//                   rows={6}
//                   placeholder="Tell us about your enquiry, interest, or site visit request..."
//                   className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
//                   required
//                 />
//               </label>

//               <div className="mt-4 flex items-center gap-4">
//                 <button
//                   type="submit"
//                   className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold shadow"
//                 >
//                   Send message
//                 </button>

//                 {status.type === "error" && (
//                   <p className="text-sm text-red-600">{status.msg}</p>
//                 )}
//                 {status.type === "success" && (
//                   <p className="text-sm text-green-700">{status.msg}</p>
//                 )}
//               </div>
//             </form>
//           </div>

//           {/* Right column: Google Map */}
//           <div className="md:w-1/2 w-full   overflow-hidden shadow-xl">
//             <div className="w-full h-64 md:h-full">
//               <iframe
//                 title="Presidential Road Enugu - demo map"
//                 src="https://maps.google.com/maps?q=Presidential%20Road%20Enugu&t=&z=14&ie=UTF8&iwloc=&output=embed"
//                 className="w-full h-full border-0"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        msg: "Please fill in your name, email and a message.",
      });
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus({ type: "error", msg: "Please enter a valid email address." });
      return;
    }

    // Placeholder: replace with EmailJS or your API integration later
    setStatus({
      type: "success",
      msg: "Thanks — your message has been recorded (demo).",
    });
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setStatus({ type: "idle", msg: "" }), 5000);
  }

  return (
    <section className="relative w-full min-h-screen overflow-hidden pb-28">
      {/* Background + strong green-blue overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80"
          alt="real estate background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5a6]/90 via-[#0ea5a6]/85 to-[#2563eb]/80"></div>
      </div>

      <div className="relative z-10 w-full mx-auto px-6 py-12">
        <div className="grid grid-cols-1 mt-20 md:grid-cols-2 gap-1 items-stretch">
          {/* LEFT - contact info + form */}
          <div
            className="bg-white/95 rounded-2xl shadow-xl p-6 md:p-10 flex flex-col"
            style={{ minHeight: 0 }} /* ensure children can scroll */
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Contact Beauty Homes
              </h2>
              <p className="mt-3 text-gray-700 max-w-prose">
                Reach out to us for enquiries, site visits, or partnership
                opportunities. We respond quickly during business hours.
              </p>
            </div>

            {/* Info */}
            <div className="mt-6 grid grid-cols-1 gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Company
                </h3>
                <p className="text-gray-700 mt-1">Beauty Homes Real Estate</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Address
                </h3>
                <p className="text-gray-700 mt-1">
                  No 6A Presidential Road, OnuaSata / Ogui, Enugu, Nigeria
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">Phone</h3>
                <p className="text-gray-700 mt-1">
                  <a href="tel:+2348103919717" className="hover:underline">
                    +234 810 391 9717
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">Email</h3>
                <p className="text-gray-700 mt-1">
                  <a
                    href="mailto:info@beautyhomes.ng"
                    className="hover:underline"
                  >
                    info@beautyhomes.ng
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">Social</h3>
                <div className="mt-2 flex items-center gap-3">
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
                  >
                    <svg
                      className="w-5 h-5 text-slate-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 4.99 3.66 9.14 8.44 9.93v-7.03H8.09v-2.9h2.21V9.41c0-2.18 1.3-3.39 3.29-3.39.95 0 1.95.17 1.95.17v2.15h-1.1c-1.08 0-1.41.67-1.41 1.36v1.64h2.4l-.38 2.9h-2.02V22c4.78-.79 8.44-4.94 8.44-9.93z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
                  >
                    <svg
                      className="w-5 h-5 text-slate-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.12 1.53-1.94-.67.4-1.41.69-2.2.85C18.84 4.5 17.9 4 16.87 4c-1.6 0-2.9 1.32-2.9 2.95 0 .23.02.45.07.67C10.6 7.47 7 5.6 4.8 2.71c-.25.45-.4.98-.4 1.54 0 1.03.52 1.95 1.31 2.5-.48-.02-.94-.15-1.34-.36v.04c0 1.47 1.04 2.7 2.42 2.98-.25.07-.52.11-.8.11-.2 0-.4-.02-.6-.06.4 1.25 1.56 2.16 2.94 2.19C7.7 14.5 6.2 15.1 4.6 15.1c-.3 0-.6 0-.9-.04C4.1 16.1 5.1 17 6.3 17.25c-1.02.8-2.32 1.28-3.73 1.28-.24 0-.47-.01-.7-.04 1.32.84 2.89 1.34 4.57 1.34 5.48 0 8.48-4.53 8.48-8.46v-.38c.58-.38 1.08-.84 1.49-1.37-.52.24-1.08.41-1.65.49.6-.37 1.06-1 1.28-1.73z" />
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="p-2 rounded-md bg-slate-100 hover:bg-slate-200"
                  >
                    <svg
                      className="w-5 h-5 text-slate-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* FORM: make it scrollable if viewport is short */}
            <div className="mt-6 flex-1" style={{ minHeight: 0 }}>
              <form
                onSubmit={handleSubmit}
                className="h-full overflow-auto"
                style={{ maxHeight: "calc(100vh - 220px)" }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <label className="flex flex-col">
                    <span className="text-sm text-slate-700 font-medium">
                      Your name
                    </span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      type="text"
                      placeholder="John Doe"
                      className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
                      required
                    />
                  </label>

                  <label className="flex flex-col">
                    <span className="text-sm text-slate-700 font-medium">
                      Email
                    </span>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="you@example.com"
                      className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
                      required
                    />
                  </label>
                </div>

                <label className="flex flex-col mt-3">
                  <span className="text-sm text-slate-700 font-medium">
                    Phone (optional)
                  </span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+234 812 345 6789"
                    className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col mt-3">
                  <span className="text-sm text-slate-700 font-medium">
                    Message
                  </span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us about your enquiry, interest, or site visit request..."
                    className="mt-1 rounded-md border border-gray-200 px-3 py-2 focus:outline-none"
                    required
                  />
                </label>

                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold shadow"
                  >
                    Send message
                  </button>

                  {status.type === "error" && (
                    <p className="text-sm text-red-600">{status.msg}</p>
                  )}
                  {status.type === "success" && (
                    <p className="text-sm text-green-700">{status.msg}</p>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT - map (fills full column height) */}
          <div className=" overflow-hidden rounded-2xl shadow-xl h-full">
            <div className="w-full h-[60vh] md:h-full">
              <iframe
                title="Presidential Road Enugu - demo map"
                src="https://maps.google.com/maps?q=Presidential%20Road%20Enugu&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
