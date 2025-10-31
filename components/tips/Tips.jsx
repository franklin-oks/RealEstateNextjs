"use client";

import React, { useState } from "react";
import Link from "next/link";

const ACCORDION_ITEMS = [
  {
    id: "mistakes",
    title: "7 common mistakes beginners make (and how to avoid them)",
    content: (
      <ul className="list-inside list-disc space-y-2 text-gray-700">
        <li>
          <strong>Buying emotionally:</strong> Avoid decisions based solely on
          excitement. Take time to research and compare options.
        </li>
        <li>
          <strong>Poor due diligence:</strong> Not verifying title, survey,
          access, utilities or local plans can cost you later.
        </li>
        <li>
          <strong>Ignoring location fundamentals:</strong> Proximity to roads,
          markets, schools and future infrastructure drives value.
        </li>
        <li>
          <strong>Underestimating costs:</strong> Include legal fees, surveys,
          taxes, levies and linking/clearing costs when budgeting.
        </li>
        <li>
          <strong>No exit plan:</strong> Think about resale/rental market and
          liquidity before buying.
        </li>
        <li>
          <strong>Trusting verbal promises:</strong> Always demand written
          documents and official receipts.
        </li>
        <li>
          <strong>Rushing inspections:</strong> Visit the site multiple times,
          at different times of day, to confirm access and surroundings.
        </li>
      </ul>
    ),
  },
  {
    id: "documents",
    title: "Documents you should demand when buying a land",
    content: (
      <div className="space-y-3 text-gray-700">
        <p className="text-sm">
          Always collect originals and certified copies where applicable — and
          verify authenticity at the appropriate offices.
        </p>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong>Title document / Deed:</strong> The legal paper that shows
            ownership.
          </li>
          <li>
            <strong>Survey plan / Cadastral map:</strong> Shows exact boundaries
            and dimensions (must match physical markers).
          </li>
          <li>
            <strong>Governor's consent or allocation letter:</strong> Required
            in many jurisdictions for valid transfer (check local rules).
          </li>
          <li>
            <strong>Receipts of payment:</strong> Official receipts for any
            payments made to the seller, developer or government.
          </li>
          <li>
            <strong>Tax clearance / Receipt of rates:</strong> Proof there are
            no outstanding charges on the property.
          </li>
          <li>
            <strong>Identification and company documents:</strong> Valid ID of
            seller and company documents if the seller is a business.
          </li>
          <li>
            <strong>Letter of allocation / Offer letter:</strong> For plots sold
            by developers, confirming allocation and plot number.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "verify",
    title: "How to know that a land is genuine before buying",
    content: (
      <div className="space-y-3 text-gray-700">
        <p className="text-sm">
          Use a combination of paperwork checks, physical inspection, and
          professional verification.
        </p>
        <ol className="list-inside list-decimal space-y-2">
          <li>
            <strong>Visit the site:</strong> Check landmarks, existing
            developments, access roads and whether the plot matches the survey.
          </li>
          <li>
            <strong>Confirm the title:</strong> Take the title to the land
            registry (state/local) and verify its status and chain of ownership.
          </li>
          <li>
            <strong>Check the survey plan:</strong> Confirm coordinates and that
            neighboring plots line up with the registry plan.
          </li>
          <li>
            <strong>Talk to neighbours/local leaders:</strong> They often know
            if a developer or seller has issues or if a plot is disputed.
          </li>
          <li>
            <strong>Engage a licensed surveyor and lawyer:</strong> A surveyor
            verifies boundaries; a lawyer checks title and prepares documents.
          </li>
          <li>
            <strong>Verify receipts & payments:</strong> Ask for payment
            receipts and confirm with the issuing office if necessary.
          </li>
        </ol>
      </div>
    ),
  },
  {
    id: "other",
    title: "Other pitfalls & smart practices",
    content: (
      <div className="space-y-3 text-gray-700">
        <p className="text-sm">
          Extra things beginners often miss — and quick tips to avoid them:
        </p>
        <ul className="list-inside list-disc space-y-2">
          <li>
            <strong>Ignoring environmental risks:</strong> Check flood zones,
            erosion, and planned public works.
          </li>
          <li>
            <strong>Unclear payment terms:</strong> Insist on a written payment
            schedule and official receipts for every tranche.
          </li>
          <li>
            <strong>No professional inspection:</strong> Inspect soils, access,
            and any standing structures before purchase.
          </li>
          <li>
            <strong>Failing to budget for compliance:</strong> Factor in
            registration, stamp duties, and any required approvals.
          </li>
          <li>
            <strong>Not using escrow for large deals:</strong> Use trusted
            escrow or legal holding accounts to protect payments until transfer.
          </li>
        </ul>
      </div>
    ),
  },
];

export default function InvestmentTipsSection() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="tips" className="relative w-full py-20 scroll-mt-20">
      {/* Background + strong green-blue overlay (same style as lands) */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80"
          alt="background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5a6]/90 via-[#0ea5a6]/85 to-[#2563eb]/80"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        {/* Heading + intro */}
        <div className="text-center text-white mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Common mistakes to avoid when investing in real estate
          </h2>
          <p className="mt-4 text-sm md:text-base max-w-3xl mx-auto">
            Investing in real estate can build lasting wealth, but beginners
            often make avoidable mistakes. Below are the common pitfalls and
            practical steps to protect your investment and make smarter
            decisions.
          </p>
        </div>

        {/* Accordion container on white background */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
          <p className="text-gray-700 mb-6">
            Click any topic to expand and read practical advice. These items are
            especially useful for first-time buyers and small investors.
          </p>

          <div className="space-y-4">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-gray-100 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggle(item.id)}
                    className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                  >
                    <span className="text-left text-gray-900 font-semibold">
                      {item.title}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-600 transform transition-transform ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 8.5L10 13.5L15 8.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div
                    id={`panel-${item.id}`}
                    className={`px-4 pb-4 transition-all duration-300 ${
                      isOpen ? "max-h-screen" : "max-h-0 overflow-hidden"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="pt-3">{item.content}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA - optional */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-700">
              <p className="font-medium">Want personalised guidance?</p>
              <p className="text-sm">We can review documents and advise you.</p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow"
              >
                <span>Get Quick Review</span>
              </Link>

              <Link
                href="/lands"
                className="text-green-600 font-semibold underline"
              >
                <span>View Lands</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
