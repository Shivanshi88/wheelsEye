const faqs = [
  {
    q: "How can I make an online truck booking?",
    a: "Enter pickup and drop locations, load details, and choose a truck. You will receive a confirmed quote and booking in minutes.",
  },
  {
    q: "How can I check my transportation cost?",
    a: "Use the instant quote tool to get transparent pricing based on route, load type, and truck size.",
  },
  {
    q: "How can WheelsEye benefit my business?",
    a: "You get verified fleets, live tracking, and faster dispatch without chasing multiple brokers.",
  },
  {
    q: "What is Full Truck Load service?",
    a: "FTL means you book an entire truck for your shipment with direct pickup and delivery.",
  },
];

export default function FaqSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-600 mb-3">
            Help Center
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            FAQs
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Quick answers for shippers and fleet owners.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-800">
                {item.q}
                <span className="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600 group-open:rotate-45 transition">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View More Answers
          </button>
        </div>
      </div>
    </section>
  );
}
