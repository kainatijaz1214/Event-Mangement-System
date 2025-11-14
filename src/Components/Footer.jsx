import { Link } from "react-router-dom";
import { FaGlobe, FaTwitter, FaFacebook,FaInstagram,FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 px-6 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-bold mb-2">Society Events</h2>
          <p className="text-gray-400 text-sm">
            Your one-stop platform to explore, register, and manage university society events.
          </p>
        </div>

        {/* Middle Section (Quick Links) */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/events" className="hover:text-yellow-400">Events</Link></li>
            <li><Link to="/login" className="hover:text-yellow-400">Login</Link></li>
            <li><Link to="/admin" className="hover:text-yellow-400">Admin</Link></li>
          </ul>
        </div>
        {/* Right Section (Contact / Socials) */}
        <div>
         <h3 className="text-lg font-semibold mb-2">Contact</h3>
  <p className="text-gray-400 text-sm flex items-center gap-2">
    <FaMapMarkerAlt className="text-white-600" /> University Campus, Lahore
  </p>
  <p className="text-gray-400 text-sm flex items-center gap-2">
    <FaEnvelope className="text-white-600" /> info@societyevents.com
  </p>
  <p className="text-gray-400 text-sm flex items-center gap-2">
    <FaPhone className="text-white-600" /> +92 300 1234567
  </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-3 text-2xl">
            <a href="#" className="hover:text-yellow-400"><FaGlobe /></a>
            <a href="#" className="hover:text-yellow-400"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400"><FaFacebook /></a>
              <a href="#" className="hover:text-yellow-400"><FaInstagram /></a>
          </div>
        </div>
      </div>
      {/* Bottom */}
      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Society Events. All rights reserved.
      </div>
    </footer>
  );
}
