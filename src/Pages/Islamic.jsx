import { useState } from "react";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Registration from "./Registration";

export default function Islamic() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [eventForRegistration, setEventForRegistration] = useState(null);

  const events = [
    {
      id: 1,
      title: "Qirat Competition",
      date: "2024-03-16",
      time: "2:00 PM",
      venue: "Main Prayer Hall",
      description: "A graceful recitation of the Holy Quran with Tajweed.All students are welcome to participate.Prizes will be awarded to the winners..",
      image: "/Qirat.webp",
      category: "Quran",
      participants: 40,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Seerat Conference",
      date: "2024-03-21",
      time: "10:00 AM",
      venue: "Conference Center",
      description: "Comprehensive conference on the life and teachings of Prophet Muhammad (PBUH) with renowned scholars.",
      image: "/seerat.png",
      category: "Conference",
      participants: 150,
      status: "upcoming"
    },
    {
      id: 3,
      title: "Hadith Circle",
      date: "2024-03-26",
      time: "4:00 PM",
      venue: "Islamic Center",
      description: "A weekly study circle on authentic Hadiths.Discussions focus on real-life lessons and guidance.Helps students apply Hadiths in daily life.",
      image: "/hadith.png",
      category: "Study Circle",
      participants: 30,
      status: "upcoming"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-gray-800">
            Islamic Events
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join spiritual gatherings, educational programs, and Islamic cultural events. Strengthen your faith and connect with the Muslim community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div key={event.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:index*0.08}} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1">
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
                    onClick={() => { setEventForRegistration(event); setIsRegisterOpen(true); }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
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