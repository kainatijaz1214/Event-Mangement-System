import { Link } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

export default function UpcomingEvents() {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2025",
       date: "October 15, 2025",
      time: "10:00 AM",
      venue: "Main Auditorium",
      category: "Technical",
      image: "/technical.avif"
    },
    {
      id: 2,
      title: "Cultural Festival",
        date: "October 05, 2025",
      time: "6:00 PM",
      venue: "Main Ground",
      category: "Cultural",
      image: "/culfestival.png"
    },
    {
      id: 3,
      title: "Sports Tournament",
      date: "October 25, 2025",
      time: "9:00 AM",
      venue: "Sports Complex",
      category: "Sports",
      image: "/sport.jpg"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">
          Upcoming Events
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Don't miss out on these exciting events happening around campus. Register now and be part of the action!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-blue-600  text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {event.category}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Upcoming
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 text-gray-800">{event.title}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <FaCalendarAlt className="w-4 h-4 mr-2 text-blue-500" />
                  {event.date}
                </div>
                <div className="flex items-center text-gray-600">
                  <FaClock className="w-4 h-4 mr-2 text-blue-500" />
                  {event.time}
                </div>
                <div className="flex items-center text-gray-600">
                  <FaMapMarkerAlt className="w-4 h-4 mr-2 text-blue-500" />
                  {event.venue}
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{event.description}</p>
              
              <div className="flex gap-3">
                <Link 
                  to="/categories"
                  className="flex-1   bg-blue-600  hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                > 
                  Explore Categories
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link 
          to="/categories"
          className="inline-flex  bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors shadow-lg  items-center gap-2 mx-auto"
        >
            <span>View All Events</span>
          <FaArrowRight /> 
        </Link>
      </div>
    </section>
  );
}

