import { useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaUser, FaEnvelope, FaPhone, FaIdCard, FaGraduationCap, FaCalendarCheck, FaComments, FaTimes } from "react-icons/fa";

export default function Feedback({ feedback, setFeedback }) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const events = [
    { id: 1, title: "Tech Conference 2024", date: "2024-03-15" },
    { id: 2, title: "Cultural Festival", date: "2024-03-20" },
    { id: 3, title: "Sports Tournament", date: "2024-03-25" },
    { id: 4, title: "Music Festival", date: "2024-04-05" }
  ];

  const feedbackCategories = [
    { id: "organization", label: "Event Organization", icon: "🎯" },
    { id: "venue", label: "Venue & Facilities", icon: "🏢" },
    { id: "content", label: "Content Quality", icon: "📚" },
    { id: "speakers", label: "Speakers/Presenters", icon: "🎤" },
    { id: "timing", label: "Timing & Schedule", icon: "⏰" },
    { id: "communication", label: "Communication", icon: "📢" }
  ];

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const feedbackData = {
      event: selectedEvent,
      rating,
      comment,
      categories: selectedCategories,
      timestamp: new Date().toISOString()
    };
    setFeedback(feedbackData);
    setSubmitted(true);
  };

  const StarRating = ({ rating, onRatingChange, hoveredRating, onHoverChange }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            onMouseEnter={() => onHoverChange(star)}
            onMouseLeave={() => onHoverChange(0)}
            className={`text-3xl transition-colors duration-200 ${
              star <= (hoveredRating || rating)
                ? "text-yellow-400"
                : "text-gray-300"
            }`}
          >
            ⭐
          </button>
        ))}
      </div>
    );
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center max-w-2xl mx-auto">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Thank You!</h2>
          <p className="text-xl text-gray-600 mb-8">
            Your feedback has been successfully submitted. We appreciate your input and will use it to improve future events.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Feedback Summary</h3>
            <p className="text-green-700">
              <strong>Event:</strong> {selectedEvent}<br />
              <strong>Rating:</strong> {rating}/5 stars<br />
              <strong>Categories:</strong> {selectedCategories.length} selected
            </p>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setRating(0);
              setComment("");
              setSelectedEvent("");
              setSelectedCategories([]);
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Submit Another Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-800">
            Event Feedback
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Share your experience and help us improve future events. Your feedback is valuable to us!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Event Selection */}
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  🎯 Select Event
                </label>
                <select
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                >
                  <option value="">Choose an event to provide feedback for</option>
                  {events.map((event) => (
                    <option key={event.id} value={event.title}>
                      {event.title} - {event.date}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  ⭐ Overall Rating
                </label>
                <div className="flex items-center space-x-4">
                  <StarRating
                    rating={rating}
                    onRatingChange={setRating}
                    hoveredRating={hoveredRating}
                    onHoverChange={setHoveredRating}
                  />
                  <span className="text-lg text-gray-600">
                    {rating > 0 && `${rating}/5 stars`}
                  </span>
                </div>
                {rating > 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    {rating === 1 && "Poor"}
                    {rating === 2 && "Fair"}
                    {rating === 3 && "Good"}
                    {rating === 4 && "Very Good"}
                    {rating === 5 && "Excellent"}
                  </p>
                )}
              </div>

              {/* Category Ratings */}
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  📊 Rate Specific Aspects
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {feedbackCategories.map((category) => (
                    <div
                      key={category.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedCategories.includes(category.id)
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => handleCategoryToggle(category.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="font-medium text-gray-700">{category.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {selectedCategories.length > 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    {selectedCategories.length} categories selected
                  </p>
                )}
              </div>

              {/* Comments */}
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  💬 Additional Comments
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us more about your experience. What did you like? What could be improved?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  rows="6"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  {comment.length}/500 characters
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-6">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-12 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>

          {/* Feedback Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold text-blue-800 mb-3">💡 Feedback Guidelines</h3>
            <ul className="text-blue-700 space-y-2">
              <li>• Be specific about what you liked or didn't like</li>
              <li>• Provide constructive suggestions for improvement</li>
              <li>• Focus on the event content, organization, and overall experience</li>
              <li>• Your feedback helps us create better events for everyone</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
