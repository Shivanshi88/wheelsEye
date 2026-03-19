export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-200 pt-14">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12 rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-6 md:p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/80">
                Ready to ship
              </p>
              <h3 className="text-2xl md:text-3xl font-bold">
                Book trucks in minutes, not hours
              </h3>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-6 py-2 text-sm font-semibold">
              Get Started →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 pb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-lg font-bold">
                W
              </div>
              <div>
                <p className="text-lg font-semibold">WheelsEye</p>
                <p className="text-xs text-slate-400">Smart Truck Booking</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-yellow-400/90 text-slate-900 px-4 py-2 font-bold text-sm">
              Book Trucks <span className="text-lg">in 30 mins</span>
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Serving 19,000+ PIN codes across India.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Account</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
              <li>Customer Support</li>
              <li>Carrier Resources</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Socials</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Facebook</li>
              <li>LinkedIn</li>
              <li>YouTube</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
