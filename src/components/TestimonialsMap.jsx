import { useState } from "react";
import { ShieldCheck, Timer, Route } from "lucide-react";

const cityPills = [
  { name: "Gurgaon", map: "https://maps.google.com/maps?q=Gurgaon&z=11&output=embed" },
  { name: "Delhi", map: "https://maps.google.com/maps?q=Delhi&z=11&output=embed" },
  { name: "Noida", map: "https://maps.google.com/maps?q=Noida&z=12&output=embed" },
  { name: "Mumbai", map: "https://maps.google.com/maps?q=Mumbai&z=11&output=embed" },
  { name: "Bangalore", map: "https://maps.google.com/maps?q=Bangalore&z=11&output=embed" },
  { name: "Pune", map: "https://maps.google.com/maps?q=Pune&z=12&output=embed" },
  { name: "Surat", map: "https://maps.google.com/maps?q=Surat&z=12&output=embed" },
  { name: "Rajkot", map: "https://maps.google.com/maps?q=Rajkot&z=12&output=embed" },
];

const testimonials = [
  {
    quote:
      "WheelsEye made our dispatch cycle faster and more predictable. The pricing is fair, the support is responsive, and the booking flow is smooth.",
    name: "Aarav Mehta",
    role: "Logistics Manager, Northwind Tools",
  },
  {
    quote:
      "We get instant quotes and real-time tracking without the back-and-forth. It saves our team hours every week.",
    name: "Neha Kapoor",
    role: "Operations Lead, BlueBridge Traders",
  },
];

export default function TestimonialsMap() {
  const [activeCity, setActiveCity] = useState(cityPills[0]);
  return (
    <section className="w-full bg-slate-50 py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-600 mb-3">
            Live coverage
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Join other businesses and move your load hassle-free
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            Verified fleets, transparent pricing, and real-time updates in one view.
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-4 md:p-6 shadow-sm mb-8">
          <div className="grid lg:grid-cols-[1fr_220px] gap-6 items-center">
            <div className="flex flex-wrap items-center gap-3">
              {cityPills.map((city) => (
                <button
                  key={city.name}
                  onClick={() => setActiveCity(city)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm border transition ${
                    activeCity.name === city.name
                      ? "border-blue-500 text-blue-600 bg-blue-50"
                      : "border-slate-200 text-slate-600 bg-white hover:border-blue-200"
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&auto=format&fit=crop&q=60"
                alt="Network routes"
                className="h-24 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              Verified fleets
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Timer className="h-4 w-4 text-blue-600" />
              24/7 support
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Route className="h-4 w-4 text-blue-600" />
              1,240+ corridors
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
          <div className="relative rounded-[28px] overflow-hidden border border-slate-200 bg-white shadow-sm">
            <div className="absolute top-4 left-4 z-10 rounded-2xl bg-white/95 px-4 py-3 text-xs text-slate-700 shadow-sm">
              <p className="font-semibold text-slate-900">Now viewing</p>
              <p className="text-slate-500">{activeCity.name} corridor</p>
            </div>
            <div className="absolute bottom-4 left-4 z-10 rounded-2xl bg-slate-900/90 px-4 py-3 text-xs text-white shadow-sm">
              <p className="font-semibold">1,200+ active trucks</p>
              <p className="text-white/70">98% on-time rate</p>
            </div>
            <div className="aspect-[4/3] min-h-[340px]">
              <iframe
                title="Service map"
                src={activeCity.map}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid gap-6">
            {testimonials.map((item, index) => (
              <div
                key={item.name}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-1 w-10 rounded-full bg-blue-500 mb-4" />
                <p className="text-sm text-slate-700 leading-relaxed mb-5">
                  "{item.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full text-white flex items-center justify-center text-sm font-semibold ${
                      index === 0 ? "bg-blue-600" : "bg-slate-900"
                    }`}
                  >
                    {item.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-start gap-3">
              <button className="h-10 w-10 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-700">
                ‹
              </button>
              <button className="h-10 w-10 rounded-full bg-slate-900 text-white hover:bg-slate-800">
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
