import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
            W
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold text-slate-900">
              WheelsEye 
            </span>
            <span className="text-[11px] text-slate-400">
              Fleet &amp; Truck Booking
            </span>
          </div>
        </div>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <button className="text-slate-600 hover:text-slate-900">
            Home
          </button>
          <button className="text-slate-600 hover:text-slate-900">
            Services
          </button>
          <button className="text-slate-600 hover:text-slate-900">
            Fleet
          </button>
          <button className="text-slate-600 hover:text-slate-900">
            Tracking
          </button>
          <button className="rounded-full border border-blue-600 text-blue-600 px-4 py-1.5 text-sm font-medium hover:bg-blue-600 hover:text-white transition">
            Login
          </button>
        </div>

        {/* Mobile menu icon */}
        <button className="md:hidden text-slate-700">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
