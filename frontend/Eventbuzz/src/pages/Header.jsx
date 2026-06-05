import React, { useState } from "react";
import { Menu, X, UserCircle } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import "./header.css";
import icon from "../assets/icon.webp";

const Header = ({ isLoggedIn, setIsLoggedIn }) => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {

    // remove auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // update state
    setIsLoggedIn(false);

    // close dropdown
    setProfileOpen(false);

    // redirect
    navigate("/login");

  };

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          <img src={icon} alt="KES College Logo" className="logo-img" />
          <span className="logo-text">EventBuzz</span>
        </div>

        {/* Navigation */}
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>

          <NavLink to="/" className="nav-link">Home</NavLink>

          <NavLink to="/events" className="nav-link">Events</NavLink>

          <NavLink to="/about" className="nav-link">About</NavLink>

          <NavLink to="/contact" className="nav-link">Contact</NavLink>

          {/* If NOT logged in show Sign In */}
          {!isLoggedIn && (
            <NavLink to="/login">
              <button className="btn-signin">Sign In</button>
            </NavLink>
          )}

          {/* If logged in show profile icon */}
          {isLoggedIn && (
           <div className="profile-icon-wrapper">

  <NavLink to="/profile">
    <UserCircle
    style={{"color":"white"}}
      size={32}
      className="profile-icon"
    />
  </NavLink>

</div>
          )}

        </nav>

        {/* Hamburger Menu */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
};

export default Header;