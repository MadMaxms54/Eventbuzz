import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}

        <div className="footer-section">
          <h2 className="footer-logo">EventBuzz</h2>

          <p className="footer-description">
            EventBuzz is your campus event hub. Discover, register,
            and participate in exciting college events all in one place.
          </p>

          <div className="footer-socials">

            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>

          </div>
        </div>


        {/* Quick Links */}

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>

            <li><a href="/">Home</a></li>

            <li><a href="/events">Events</a></li>

            <li><a href="/about">About</a></li>

            <li><a href="/contact">Contact</a></li>

          </ul>
        </div>


        {/* Contact Info */}

        <div className="footer-section">

          <h3>Contact</h3>

          <p>
            <Mail size={16} /> support@eventbuzz.com
          </p>

          <p>
            <Phone size={16} /> +91 9876543210
          </p>

          <p>
            <MapPin size={16} /> KES College, Mumbai
          </p>

        </div>

      </div>


      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} EventBuzz. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;