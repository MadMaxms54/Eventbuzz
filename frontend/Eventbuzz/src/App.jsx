import { useState, useEffect } from "react";
import "./App.css";

import Login from "./pages/Login";
import Header from "./pages/Header";
import Footer from "./pages/Footer";

import Home from "./pages/Home";
import Events from "./pages/Events";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Eventdetails from "./pages/Eventdetails";
import { Eventmanagement } from "./pages/Eventmanagement";
import Profile from "./pages/Profile";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

function AppWrapper() {

  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // check token on load
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
    }

  }, []);

  return (
    <>

      {/* HEADER */}

      {location.pathname !== "/login" && (
        <Header
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}


      {/* ROUTES */}

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/events" element={<Events />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route path="/eventmanagement" element={<Eventmanagement />} />

        {/* EVENT DETAILS */}

        <Route
          path="/event/:id"
          element={<Eventdetails />}
        />

        <Route path="/profile" element={<Profile />} />

      </Routes>


      {/* FOOTER */}

      {location.pathname !== "/login" && (
        <Footer />
      )}

    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;