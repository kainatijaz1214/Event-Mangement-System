import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { FaHome, FaCalendarAlt, FaCheckCircle, FaBuilding, FaComments, FaSignOutAlt, FaChartBar, FaUsers, FaFileAlt, FaBell } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Tech Conference 2024",
      date: "2024-03-15",
      time: "10:00 AM",
      venue: "Main Auditorium",
      category: "Technical",
      registered: true
    },
    {
      id: 2,
      title: "Cultural Festival",
      date: "2024-03-20",
      time: "6:00 PM",
      venue: "Main Ground",
      category: "Cultural",
      registered: false
    },
    {
      id: 3,
      title: "Sports Tournament",
      date: "2024-03-25",
      time: "9:00 AM",
      venue: "Sports Complex",
      category: "Sports",
      registered: true
    }
  ]);

  const handleLogout = () => {
    onLogout();
  };

  // Admin functions
  const handleEditEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      const newTitle = prompt("Enter new event title:", event.title);
      if (newTitle && newTitle.trim()) {
        setEvents(events.map(e => 
          e.id === eventId ? { ...e, title: newTitle.trim() } : e
        ));
        alert("Event updated successfully!");
      }
    }
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter(e => e.id !== eventId));
      alert("Event deleted successfully!");
    }
  };

  const handleRegisterForEvent = (eventId) => {
    setEvents(events.map(e => 
      e.id === eventId ? { ...e, registered: !e.registered } : e
    ));
    const event = events.find(e => e.id === eventId);
    alert(event.registered ? "Unregistered from event!" : "Registered for event!");
  };

  // Sample data for student dashboard
  const upcomingEvents = events;

  const registeredEvents = upcomingEvents.filter(event => event.registered);
  const availableEvents = upcomingEvents.filter(event => !event.registered);

  if (user?.isadmin) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex">
          {/* Admin Sidebar */}
         <aside className="w-64 bg-blue-900 text-white pt-20 p-6 space-y-6 min-h-screen">

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold">Admin Panel</h2>
              <p className="text-blue-200 text-sm">Event Management</p>
            </div>

            <nav className="space-y-3">
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  activeTab === "overview" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
                }`}
              >
                <FaChartBar />
                Overview
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  activeTab === "events" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
                }`}
              >
                <FaCalendarAlt />
                Manage Events
              </button>
              <button
                onClick={() => setActiveTab("registrations")}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  activeTab === "registrations" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
                }`}
              >
                <FaUsers />
                Registrations
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                  activeTab === "reports" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
                }`}
              >
                <FaFileAlt />
                Reports
              </button>
              <Link to="/feedback" className=" w-full text-left p-3 rounded-lg hover:bg-blue-700 text-blue-100 transition-colors flex items-center gap-3">
                <FaComments />
                Feedback
              </Link>
            </nav>

            <div className="mt-8 pt-6 border-t border-blue-700">
              <button
                onClick={handleLogout}
                className="w-full text-left p-3 rounded-lg hover:bg-red-600 text-red-200 transition-colors flex items-center gap-3"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          </aside>

          {/* Admin Main Content */}
         <main className="flex-1 p-8 pt-20 ml-64">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600 mb-8">Welcome back, {user?.name}! Manage your events and track performance.</p>

              {activeTab === "overview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-blue-600">24</h3>
                    <p className="text-gray-600">Total Events</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-green-600">156</h3>
                    <p className="text-gray-600">Registrations</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-orange-600">8</h3>
                    <p className="text-gray-600">Upcoming</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-purple-600">4.8</h3>
                    <p className="text-gray-600">Avg Rating</p>
                  </div>
                </div>
              )}

              {activeTab === "events" && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold mb-6">Event Management</h2>
                  <div className="space-y-4">
                    {events.map((event) => (
                      <div key={event.id} className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">{event.title}</h3>
                          <p className="text-gray-600">{event.date} • {event.time} • {event.venue}</p>
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-1">
                            {event.category}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleEditEvent(event.id)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteEvent(event.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "registrations" && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold mb-6">Event Registrations</h2>
                  <p className="text-gray-600">Manage and view all event registrations here.</p>
                </div>
              )}

              {activeTab === "reports" && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold mb-6">Analytics & Reports</h2>
                  <p className="text-gray-600">View detailed analytics and generate reports.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Student Dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Student Sidebar */}
         <aside className="w-64 bg-blue-900 text-white pt-20 p-6 space-y-6 min-h-screen">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Student Dashboard</h2>
            <p className="text-blue-200 text-sm">Event Management</p>
          </div>

          <nav className="space-y-3">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                activeTab === "overview" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
              }`}
            >
              <FaHome />
              Overview
            </button>
            <button
              onClick={() => setActiveTab("events")}
              className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                activeTab === "events" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
              }`}
            >
              <FaCalendarAlt />
              Browse Events
            </button>
            <button
              onClick={() => setActiveTab("registered")}
              className={`w-full text-left p-3 rounded-lg flex items-center gap-3 transition-colors ${
                activeTab === "registered" ? "bg-blue-700 text-white" : "hover:bg-blue-700 text-blue-100"
              }`}
            >
              <FaCheckCircle />
              My Events
            </button>
            <Link to="/societies" className=" w-full text-left p-3 rounded-lg hover:bg-blue-700 text-blue-100 transition-colors flex items-center gap-3">
              <FaBuilding />
              Societies
            </Link>
            <Link to="/feedback" className=" w-full text-left p-3 rounded-lg hover:bg-blue-700 text-blue-100 transition-colors flex items-center gap-3">
              <FaComments />
              Feedback
            </Link>
          </nav>

          <div className="mt-8 pt-6 border-t border-blue-700">
            <button
              onClick={handleLogout}
              className="w-full text-left p-3 rounded-lg hover:bg-red-600 text-red-200 transition-colors flex items-center gap-3"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </aside>

        {/* Student Main Content */}
        <main className="flex-1 p-8 pt-20 ml-64">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2 text-gray-800">Welcome, {user?.name}!</h1>
            <p className="text-gray-600 mb-8">Discover and register for amazing events happening around campus.</p>

            {activeTab === "overview" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-blue-600">{registeredEvents.length}</h3>
                    <p className="text-gray-600">Events Registered</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-green-600">{availableEvents.length}</h3>
                    <p className="text-gray-600">Available Events</p>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-2xl font-bold text-orange-600">2</h3>
                    <p className="text-gray-600">Upcoming This Week</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link to="/categories" className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg text-center transition-all">
                      Browse Events
                    </Link>
                    <Link to="/societies" className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg text-center transition-all">
                      Join Societies
                    </Link>
                    <Link to="/feedback" className="bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg text-center transition-all">
                      Give Feedback
                    </Link>
                    <Link to="/notifications" className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg text-center transition-all">
                      Notifications
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "events" && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold mb-6">Available Events</h2>
                <div className="space-y-4">
                  {availableEvents.map((event) => (
                    <div key={event.id} className="flex justify-between items-center p-4 border rounded-lg hover:bg-gray-50">
                      <div>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-gray-600">{event.date} • {event.time} • {event.venue}</p>
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-1">
                          {event.category}
                        </span>
                      </div>
                      <button 
                        onClick={() => handleRegisterForEvent(event.id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-all"
                      >
                        Register
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "registered" && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold mb-6">My Registered Events</h2>
                <div className="space-y-4">
                  {registeredEvents.map((event) => (
                    <div key={event.id} className="flex justify-between items-center p-4 border rounded-lg bg-green-50">
                      <div>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-gray-600">{event.date} • {event.time} • {event.venue}</p>
                        <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
                          Registered
                        </span>
                      </div>
                      <button 
                        onClick={() => handleRegisterForEvent(event.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
