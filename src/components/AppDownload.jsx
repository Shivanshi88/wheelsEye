import phoneImg from "../assets/phone.jpeg";

const AppDownload = () => {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

        {/* LEFT SIDE - IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-[380px] md:w-[500px] lg:w-[560px]">
            {/* subtle shadow behind phone */}
            <div className="absolute inset-8 md:inset-10 rounded-[40px] bg-blue-100/40 blur-2xl -z-10" />

            <img
              src={phoneImg}
              alt="app preview"
              className="w-full h-[420px] md:h-[480px] object-contain
              transition-transform duration-500 ease-out hover:scale-105"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2">
          {/* small pill */}
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-[11px] md:text-xs font-medium mb-5 border border-blue-100">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Truck Booking App
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">
            Get ₹50,000 Bonus on Sign up!
          </h2>

          <p className="text-gray-600 mb-6 max-w-md text-sm md:text-base">
            Enjoy a seamless truck booking experience, live tracking and instant prices with our mobile app built for fleet owners and shippers.
          </p>

          {/* small divider with icons */}
          <div className="flex items-center gap-3 text-[11px] md:text-xs text-gray-500 mb-6">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="flex items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-[10px] text-blue-600 font-semibold">
                🚚
              </span>
              Trusted by 50,000+ businesses
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4">

            <a
              href="/app.apk"
              download
              className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-full text-base font-semibold shadow-[0_10px_30px_rgba(37,99,235,0.5)] transition-all duration-300"
            >
              <span>Get App</span>
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center border border-white/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M13 6l6 6-6 6"
                  />
                </svg>
              </span>
            </a>

            <p className="text-xs md:text-sm text-gray-500">
              No calls, no agents, book trucks in minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
