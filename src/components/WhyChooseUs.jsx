const WhyChooseUs = () => {
  const features = [
    {
      title: "Instant Truck Booking",
      desc: "Book verified trucks in minutes without endless calls or brokers.",
      pill: "No agents"
    },
    {
      title: "Live GPS Tracking",
      desc: "Track your load in real-time and share live location with customers.",
      pill: "Real-time"
    },
    {
      title: "Best Market Prices",
      desc: "Transparent fares with no hidden charges, get competitive rates instantly.",
      pill: "No hidden fees"
    },
    {
      title: "Pan-India Network",
      desc: "Access trucks across major routes and cities throughout India.",
      pill: "All routes"
    }
  ];

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-blue-600 mb-3">
            Why Choose Us
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Built for serious shippers and fleet owners
          </h2>
          <p className="text-sm md:text-base text-gray-600">
            We remove the friction from truck booking so you can focus on running your business.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm
                         hover:shadow-lg hover:border-blue-100 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Icon circle */}
                <div className="mt-1 w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 text-lg">
                  🚚
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 mb-2">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                      {item.pill}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">
                    {item.desc}
                  </p>

                  <p className="text-xs text-blue-600 font-medium opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
                    Learn more →
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
 