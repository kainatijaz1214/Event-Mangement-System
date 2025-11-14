import { useState } from "react";
import { FaBell, FaCheckCircle, FaExclamationTriangle, FaInfoCircle, FaTimes, FaFilter } from "react-icons/fa";
import { motion } from "framer-motion";
export default function Notifications({ notification }) {
  const [filter, setFilter] = useState("all");

  const notifications = [
    {
      id: 1,
      title: "Event Registration Confirmed",
      message: "You have successfully registered for Tech Conference 2024. Event details have been sent to your email.",
      type: "success",
      time: "2 hours ago",
      read: false,
      icon: "✅"
    },
    {
      id: 2,
      title: "Event Reminder",
      message: "Don't forget! Cultural Festival is happening tomorrow at 6:00 PM in Main Ground.",
      type: "reminder",
      time: "1 day ago",
      read: false,
      icon: "🔔"
    },
    {
      id: 3,
      title: "Event Update",
      message: "The venue for Sports Tournament has been changed to Sports Complex Hall A.",
      type: "update",
      time: "2 days ago",
      read: true,
      icon: "📢"
    },
    {
      id: 4,
      title: "New Event Available",
      message: "A new event 'Music Festival' has been added. Registration is now open!",
      type: "info",
      time: "3 days ago",
      read: true,
      icon: "🎵"
    },
    {
      id: 5,
      title: "Event Cancelled",
      message: "Unfortunately, the Photography Workshop scheduled for March 30th has been cancelled.",
      type: "warning",
      time: "4 days ago",
      read: true,
      icon: "⚠️"
    },
    {
      id: 6,
      title: "Feedback Request",
      message: "Please share your feedback for the recent Tech Conference you attended.",
      type: "feedback",
      time: "5 days ago",
      read: true,
      icon: "💬"
    }
  ];

  const filteredNotifications = notifications.filter(notif => {
    if (filter === "all") return true;
    if (filter === "unread") return !notif.read;
    return notif.type === filter;
  });

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-800">
            Notifications
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest event information, reminders, and important announcements.
          </p>
        </div>

        {notification && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-8 text-center max-w-2xl mx-auto">
            {notification}
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          {/* Filter Tabs */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === "all" 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === "unread" 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Unread ({unreadCount})
              </button>
              <button
                onClick={() => setFilter("success")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === "success" 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Success
              </button>
              <button
                onClick={() => setFilter("reminder")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === "reminder" 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Reminders
              </button>
              <button
                onClick={() => setFilter("update")}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === "update" 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Updates
              </button>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Your Notifications</h2>
              <button className="text-blue-500 hover:text-blue-700 font-semibold">
                Mark All as Read
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-4">🔔</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No notifications</h3>
                <p className="text-gray-500">You're all caught up! No new notifications to show.</p>
              </div>
            ) : (
              filteredNotifications.map((notif, index) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className={`bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl ${
                    !notif.read ? "border-l-4 border-blue-500 bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">{notif.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`text-lg font-semibold ${
                          !notif.read ? "text-blue-800" : "text-gray-800"
                        }`}>
                          {notif.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{notif.time}</span>
                          {!notif.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-600 mb-3 leading-relaxed">{notif.message}</p>
                      <div className="flex items-center space-x-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          notif.type === "success" ? "bg-green-100 text-green-800" :
                          notif.type === "reminder" ? "bg-yellow-100 text-yellow-800" :
                          notif.type === "update" ? "bg-blue-100 text-blue-800" :
                          notif.type === "info" ? "bg-purple-100 text-purple-800" :
                          notif.type === "warning" ? "bg-red-100 text-red-800" :
                          "bg-gray-100 text-gray-800"
                        }`}>
                          {notif.type.charAt(0).toUpperCase() + notif.type.slice(1)}
                        </span>
                        {!notif.read && (
                          <button className="text-blue-500 hover:text-blue-700 text-sm font-semibold">
                            Mark as Read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}