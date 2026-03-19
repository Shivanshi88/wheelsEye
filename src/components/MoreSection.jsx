const MoreSection = () => {
  const features = [
    {
      title: "Multiple payment options",
      desc: "Choose UPI, bank transfer, or credit terms that fit your workflow.",
      image:
        "https://images.unsplash.com/photo-1516546453174-5e1098a4b4af?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "Bilty, POD, invoices in app",
      desc: "All shipment documents live in one place for fast reconciliations.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600&auto=format&fit=crop&q=60",
    },
    {
      title: "24x7 Dedicated support",
      desc: "Get a dedicated logistics expert for every critical shipment.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=60",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-600 mb-3">
            More value
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            But wait, there's more
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Premium features that reduce friction across every shipment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-900 text-white p-8 md:p-10">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&auto=format&fit=crop&q=60"
            alt="Logistics team"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
            loading="lazy"
          />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-sm text-white/80">
                With these smart features you can
              </p>
              <p className="text-2xl md:text-3xl font-bold mt-1">
                reduce logistics costs by 12-20%
              </p>
            </div>
            <button className="rounded-full bg-white text-slate-900 px-6 py-2 text-sm font-semibold">
              Talk to an expert
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoreSection;
