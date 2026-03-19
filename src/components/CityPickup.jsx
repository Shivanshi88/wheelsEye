import { MapPin, Truck, Route } from "lucide-react";

const cities = [
  {
    name: "Delhi-NCR",
    color: "from-blue-500 to-sky-400",
    tag: "North hub",
    image:
     "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=900&auto=format&fit=crop&q=60",
  },
  {
    name: "Mumbai",
    color: "from-amber-500 to-orange-400",
    tag: "West hub",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=900&auto=format&fit=crop&q=60",
  },
  {
    name: "Gujarat",
    color: "from-emerald-500 to-teal-400",
    tag: "West hub",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop&q=60",
  },
  {
    name: "Bengaluru",
    color: "from-violet-500 to-purple-400",
    tag: "South hub",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&auto=format&fit=crop&q=60",
  },
];

export default function CityPickup() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-8 md:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-600 mb-3">
                Network
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                FTL Pickup from multiple cities
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Dedicated lanes, verified fleets, and priority dispatch across
                high-volume hubs.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white px-4 py-3 border border-slate-200 text-center">
                <p className="text-xs text-slate-500">Active hubs</p>
                <p className="text-lg font-bold text-slate-900">120+</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 border border-slate-200 text-center">
                <p className="text-xs text-slate-500">Avg pickup</p>
                <p className="text-lg font-bold text-slate-900">45 mins</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
            <div className="grid gap-4">
              {cities.map((city) => (
                <div
                  key={city.name}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-20 overflow-hidden rounded-2xl border border-slate-200">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${city.color} opacity-25`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        {city.tag}
                      </p>
                      <p className="text-lg font-semibold text-slate-900">
                        {city.name}
                      </p>
                    </div>
                    <div
                      className={`h-10 w-10 rounded-xl bg-gradient-to-br ${city.color}`}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <Truck className="h-4 w-4 text-blue-600" />
                      Dedicated fleet
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Route className="h-4 w-4 text-blue-600" />
                      Priority dispatch
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      Verified hubs
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="h-40 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 text-white p-6 mb-6 relative overflow-hidden">
                <img
                  src="https://cdn.jsdelivr.net/gh/tabler/tabler-icons/icons/outline/truck.svg"
                  alt="Truck icon"
                  className="absolute -right-6 -bottom-6 h-24 w-24 opacity-20"
                  loading="lazy"
                />
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                  Coverage snapshot
                </p>
                <p className="text-2xl font-bold mt-2">98% on-time delivery</p>
                <p className="text-sm text-white/70 mt-1">
                  1,240+ active corridors
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Fastest lane</p>
                  <p className="text-base font-semibold text-slate-900">
                    Delhi ↔ Mumbai
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Top volume</p>
                  <p className="text-base font-semibold text-slate-900">
                    Gujarat
                  </p>
                </div>
              </div>
              <button className="w-full rounded-2xl bg-slate-900 text-white py-3 text-sm font-semibold hover:bg-slate-800">
                Get instant quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
