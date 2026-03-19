import SearchBar from "./SearchBar";
import truck from "../assets/truck.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-72px)] flex items-center px-4 overflow-hidden">
      
      {/* Background - lighter overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={truck}
          alt="Classy Logistics Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-sky-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/20 to-white/70" />
      </div>

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10 py-12">
        
        {/* LEFT */}
        <div className="text-gray-900">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-gray-800 text-[11px] md:text-xs mb-8 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            India's Largest App for Truckers
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-[1.1] text-gray-900">
            Book trucks <br />
            <span className="text-blue-700">instantly.</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-800 mb-8 max-w-lg leading-relaxed font-medium">
            Join 50,000+ businesses getting reliable logistics and live GPS tracking across India.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-semibold text-gray-900">24/7 Support</span>
            </div>

            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-semibold text-gray-900">Pan-India</span>
            </div>
          </div>

          <div className="flex items-center gap-12">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-gray-900">25k+</div>
              <div className="uppercase tracking-widest text-gray-500 text-[10px] font-bold mt-1">
                Fleet Size
              </div>
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-black text-gray-900">4.8/5</div>
              <div className="uppercase tracking-widest text-gray-500 text-[10px] font-bold mt-1">
                Avg Rating
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md group">
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-blue-400/25 to-sky-400/25 blur-2xl opacity-60 group-hover:opacity-100 transition duration-700" />

            <div className="relative bg-white/95 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl border border-slate-100">
              
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Need a truck?
                </h2>
                <p className="text-sm text-gray-700 mt-1 font-medium">
                  Get instant quotes and availability
                </p>
              </div>

              <SearchBar />

              <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white text-xl">🎁</span>
                </div>
                <div>
                  <p className="text-blue-900 font-bold text-xs">Signup Offer</p>
                  <p className="text-blue-800 text-[10px]">Get ₹50,000 Free Cash</p>
                </div>
              </div>

              <p className="text-[10px] text-center text-gray-500 mt-6 font-medium">
                By continuing, you agree to our Terms & Privacy Policy
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
