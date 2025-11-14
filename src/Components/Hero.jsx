import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      className="min-h-screen bg-cover bg-center flex flex-col justify-center items-center text-white px-4 relative"
      style={{ backgroundImage: "url('/homee.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      <motion.div
        className="relative z-10 text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          One Stop
        </motion.h1>

        <motion.h2
          className="text-5xl md:text-6xl font-bold mb-6 text-yellow-400"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Society Event Planner
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-xl mb-8 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Explore, register, manage campus events
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <button
            onClick={() => navigate("/categories")}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors"
          >
            <FaCalendarAlt />
            Browse Events
          </button>
          <button
            onClick={() => navigate("/login")}
            className="border-2 border-white/70 hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors"
          >
            Get Started
            <FaArrowRight />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
