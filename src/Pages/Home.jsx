import Hero from "../Components/Hero";
import UpcomingEvents from "../Components/UpcomingEvents";
import { Link } from "react-router-dom";


export default function Home() {
  return (
    <div>
      <Hero />
      <UpcomingEvents />
      {/* Info Strip (like provided image) */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600">📅</div>
              <div>
                <p className="text-xs tracking-widest text-gray-500">DATES</p>
                <p className="text-gray-800">All-year calendar</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600">📍</div>
              <div>
                <p className="text-xs tracking-widest text-gray-500">VENUES</p>
                <p className="text-gray-800">On-campus locations</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600">👤</div>
              <div>
                <p className="text-xs tracking-widest text-gray-500">ORGANIZERS</p>
                <p className="text-gray-800">Society admins + guests</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600">🏷️</div>
              <div>
                <p className="text-xs tracking-widest text-gray-500">TICKETS</p>
                <p className="text-gray-800">Free & paid (early bird)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

