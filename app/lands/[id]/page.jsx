"use client";
import Link from "next/link";
import WhatsAppButton from "@/components/whatsappButton/WhatsappButton";
import About from "@/components/about/About";

const LandDetails = () => {
  const sample = {
    id: 1,
    title: "Prime Enugu Plot",
    location: "Enugu, Nigeria",
    description: "A well-positioned 500sqm parcel in a growing neighborhood.",
    reasonToInvest: `Why Invest in Prime layout? prime Layout is one of the fast
            developemnt area in the city of Enugu. With the ongoing of infrature
            in Enugu East for real Estate. This is the perfect time to invest`,
    price: 25000000,
    status: "For Sale",
    video_url: "https://youtube.com",
    sqm: 500,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
  };

  return (
    <main className="relative w-full min-h-screen mt-20 mx-auto lg:px-6 py-12">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80"
          alt="background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5a6]/90 via-[#0ea5a6]/85 to-[#2563eb]/80"></div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="w-full h-64 md:h-96 relative">
          <img
            src={sample.image}
            alt={sample.title}
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{sample.title}</h1>
              <p className="text-sm text-gray-500">{sample.location}</p>
            </div>

            <div className="text-right">
              <div className="inline-block bg-green-600 text-white px-4 py-1 rounded-full font-semibold">
                {sample.status}
              </div>
              <div className="mt-3 text-2xl lg:text-4xl font-bold">
                ₦{Number(sample.price).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="mt-6 text-gray-700 leading-relaxed">
            <h2 className="text-lg font-semibold mb-2">Description</h2>
            <p>{sample.description}</p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-slate-900 text-xl font-bold">
              {sample.sqm} sqm
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center bg-blue-950 p-2 flex-col lg:flex-row gap-3">
          <div>
            <h1 className="text-white ml-5 mt-8 text-2xl font-bold">
              Reasons To Invest Now
            </h1>
            <p className="text-xl font-bold text-gray-200 lg:w-150 lg:text-2xl p-2">
              {sample.reasonToInvest}
            </p>
          </div>
          <Link
            className="bg-red-600 text-white font-bold lg:mr-15 px-8 py-5 shadow-2xl rounded cursor-pointer"
            href={sample.video_url}
          >
            Video Inspection
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-center my-8">
        <WhatsAppButton
          phoneNumber="2348103919717"
          label="Chat with Us on WhatsApp"
          className="text-2xl font-bold"
        />
      </div>
      <About />
    </main>
  );
};

export default LandDetails;
