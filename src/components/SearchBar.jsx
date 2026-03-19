import { MapPin } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex flex-col gap-4">

      {/* Pickup */}
      <div className="flex items-center border border-gray-300 rounded-lg px-3 py-3 bg-white">
        <MapPin className="text-green-500 w-5 h-5 mr-2" />
        <input
          type="text"
          placeholder="Enter Pickup Location"
          className="w-full outline-none text-sm"
        />
      </div>

      {/* Drop */}
      <div className="flex items-center border border-gray-300 rounded-lg px-3 py-3 bg-white">
        <MapPin className="text-red-500 w-5 h-5 mr-2" />
        <input
          type="text"
          placeholder="Enter Drop Location"
          className="w-full outline-none text-sm"
        />
      </div>

    </div>
  );
}