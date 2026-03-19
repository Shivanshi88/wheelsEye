import phone1 from "../assets/phone1.jpeg";

export default function BrandStory() {
  return (
    <section className="w-full bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top label */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            About
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
          {/* Copy */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Built for high‑velocity{" "}
              <span className="text-blue-600">freight teams</span>
            </h2>

            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6 max-w-xl">
              WheelsEye streamlines dispatch with verified fleets, transparent
              rates, and real‑time visibility so your ops team can ship faster,
              reduce waste, and deliver with confidence.
            </p>

            {/* Pills + micro copy */}
            <div className="flex flex-wrap gap-2.5 mb-6">
              {["Verified trucks", "Live tracking", "Instant pricing"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900 text-slate-50 shadow-sm"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition">
                Explore how it works
                <span className="text-base">›</span>
              </button>
              <p className="text-xs md:text-sm text-slate-500">
                Trusted by dispatch teams across India’s busiest lanes.
              </p>
            </div>
          </div>

          {/* Visual side */}
          <div className="relative">
            {/* Glow blobs */}
            <div className="pointer-events-none absolute -top-6 -left-4 h-24 w-24 rounded-3xl bg-blue-500/50 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 right-0 h-20 w-20 rounded-3xl bg-amber-400/60 blur-2xl" />

            {/* Phone card */}
            <div className="relative rounded-[32px] border border-slate-200 bg-white/80 shadow-xl shadow-slate-900/5 backdrop-blur-sm overflow-hidden">
              <img
                src={phone1}
                alt="WheelsEye app"
                className="w-full h-80 md:h-88 object-cover"
              />

              {/* Floating badge on image */}
              <div className="absolute bottom-4 left-4 rounded-2xl bg-slate-900/80 text-white px-3 py-2 text-xs flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-semibold">Fleet live</span>
                <span className="text-slate-300">· 132 trucks</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">
                  Active lanes
                </p>
                <p className="text-xl font-bold text-slate-900">1,240+</p>
                <p className="text-xs text-emerald-600 mt-1">
                  Growing every week
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">
                  Avg. response
                </p>
                <p className="text-xl font-bold text-slate-900">4 mins</p>
                <p className="text-xs text-sky-600 mt-1">
                  Faster than industry avg.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
