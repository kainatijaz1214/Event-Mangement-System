import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

// Pages
import Home from "./Pages/Home";
import Categories from "./Pages/Categories";
import Societies from "./Pages/Societies";
import Sports from "./Pages/Sports";
import Cultural from "./Pages/Cultural";
import Islamic from "./Pages/Islamic";
import Musical from "./Pages/Musical";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Dashboard from "./Pages/Dashboard";
import Navbar from "./Components/Navbar";
import Notifications from "./Pages/Notifications";
import Feedback from "./Pages/Feedback";
import Footer from "./Components/Footer";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [registeredEvent, setRegisteredEvent] = useState("");
  const [notification, setNotification] = useState("");
  const [feedback, setFeedback] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleSignup = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = "/";
  };

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={!!user} user={user} onLogout={handleLogout} />

      <div className="pt-18">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/sports" element={<Sports />} />
          <Route path="/categories/cultural" element={<Cultural />} />
          <Route path="/categories/islamic" element={<Islamic />} />
          <Route path="/categories/musical" element={<Musical />} />
          <Route path="/societies" element={<Societies />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onSignup={handleSignup} />} />
          <Route
            path="/dashboard"
            element={
              user && !isLoggingOut ? (
                <Dashboard user={user} onLogout={handleLogout} />
              ) : isLoggingOut ? (
                <div className="min-h-screen flex flex-col">
                  <div className="flex-1 flex items-center justify-center">
                    <h1 className="text-center text-blue-500 text-2xl">
                      Logging out...
                    </h1>
                  </div>
                </div>
              ) : (
                <div className="min-h-screen flex flex-col">
                  <div className="flex-1 flex items-center justify-center">
                    <h1 className="text-center text-red-500 text-2xl">
                      Please login first
                    </h1>
                  </div>
                </div>
              )
            }
          />
          <Route
            path="/notifications"
            element={<Notifications notification={notification} />}
          />
          <Route
            path="/feedback"
            element={<Feedback feedback={feedback} setFeedback={setFeedback} />}
          />
        </Routes>
      </div>
       <Footer/>
    </BrowserRouter>
  );
}

export default App;
