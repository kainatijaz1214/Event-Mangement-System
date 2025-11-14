import { useState } from "react";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Registration from "./Registration";

export default function Sports() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [eventForRegistration, setEventForRegistration] = useState(null);

  const events = [
    {
      id: 1,
      title: "Inter-Uni Football Championship",
      date: "2024-03-15",
      time: "10:00 AM",
      venue: "Main Football Ground",
description: "Annual inter-university football championship with thrilling matches and big prizes.",
      image: "/football.jpg",
      category: "Football",
      participants: 120,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Basketball Tournament",
      date: "2024-03-20",
      time: "2:00 PM",
      venue: "Sports Complex",
      description: "Fast-paced basketball tournament with professional referees and amazing prizes for winners.",
      image: "/basketbal.avif",
      category: "Basketball",
      participants: 80,
      status: "upcoming"
    },
    {
      id: 3,
      title: "Cricket League",
      date: "2024-03-25",
      time: "9:00 AM",
      venue: "Cricket Ground",
      description: "Traditional cricket league with multiple matches throughout the day. Food and refreshments provided.",
      image: "/cricket.avif",
      category: "Cricket",
      participants: 150,
      status: "upcoming"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">
            Sports Events
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join exciting sports competitions, tournaments, and athletic events. Challenge yourself and make new friends!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {event.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">{event.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <FaCalendarAlt className="w-4 h-4 mr-2 text-blue-600" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaClock className="w-4 h-4 mr-2 text-blue-600" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="w-4 h-4 mr-2 text-blue-600" />
                    {event.venue}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-6 leading-relaxed">{event.description}</p>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      setEventForRegistration(event);
                      setIsRegisterOpen(true);
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                  >
                    Register Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Registration 
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        event={eventForRegistration}
      />
    </div>
  );
}