import React from "react";
import "./contact.css";

import {
FaMapMarkerAlt,
FaPhoneAlt,
FaEnvelope,
FaFacebookF,
FaInstagram,
FaLinkedinIn,
FaTwitter,
FaUsers,
FaCalendarAlt
} from "react-icons/fa";
import tata from '../assets/tata.png';
import deloitte from '../assets/deloitte.png';
import zoho from '../assets/zoho.png';
import godrej from '../assets/godrej.jpg'

const Contact = () => {

const leaders = [
{
name: "Dr. Mohit Chawla",
role: "Faculty Advisor",
img: "https://via.placeholder.com/300"
},
{
name: "Ananya Patel",
role: "Secretary",
img: "https://via.placeholder.com/300"
},
{
name: "Rahul Mehta",
role: "Event Head",
img: "https://via.placeholder.com/300"
},
{
name: "Sneha Shah",
role: "Student Event Head",
img: "https://via.placeholder.com/300"
},
{
name: "Arjun Gupta",
role: "Marketing Head",
img: "https://via.placeholder.com/300"
},
{
name: "Priya Sharma",
role: "Finance Head",
img: "https://via.placeholder.com/300"
}
];

return (
<div className="contact-wrapper">

{/* HERO */}

<section className="contact-hero">

<h1>KES College Event Management</h1>

<p>
Connect with our leadership team and explore the vibrant
events that shape student life at KES College.
</p>

</section>







{/* EVENT STATS */}

<section className="stats-section">

<h2>Our Event Impact</h2>

<div className="stats-grid">

<div className="stat-box">
<h3>50+</h3>
<p>Annual Events</p>
</div>

<div className="stat-box">
<h3>15000+</h3>
<p>Student Participants</p>
</div>

<div className="stat-box">
<h3>120+</h3>
<p>Guest Speakers</p>
</div>

<div className="stat-box">
<h3>25L+</h3>
<p>Sponsorship Funding</p>
</div>

</div>

</section>



{/* COMMITTEE */}

<section className="committee-section">

<h2>Committee & Specialized Events</h2>

<div className="committee-grid">

<div className="committee-card">

<h3>
<FaUsers className="icon"/> Committee Roles
</h3>

<ul>
<li>Faculty Advisor</li>
<li>Secretary</li>
<li>Event Head</li>
<li>Student Event Head</li>
<li>Marketing Head</li>
<li>Finance Head</li>
<li>Volunteer Coordinator</li>
</ul>

</div>


<div className="committee-card">

<h3>
<FaCalendarAlt className="icon"/> Events Organized
</h3>

<ul>
<li>Cultural Festivals</li>
<li>Hackathons</li>
<li>Tech Symposiums</li>
<li>Entrepreneurship Bootcamps</li>
<li>Sports Tournaments</li>
<li>Guest Lectures</li>
</ul>

</div>

</div>

</section>



{/* UPCOMING EVENTS */}

<section className="upcoming-events">

<h2>Upcoming Events</h2>

<div className="event-grid">

<div className="event-card">
<h3>Tech Fest 2026</h3>
<p>Coding challenges and innovation competitions.</p>
<span>April 12, 2026</span>
</div>

<div className="event-card">
<h3>Cultural Fest</h3>
<p>Dance, music, and art performances.</p>
<span>May 3, 2026</span>
</div>

<div className="event-card">
<h3>Entrepreneurship Summit</h3>
<p>Startup ideas and mentorship sessions.</p>
<span>June 15, 2026</span>
</div>

</div>

</section>



{/* TESTIMONIALS */}

<section className="testimonials">

<h2>Student Experiences</h2>

<div className="testimonial-grid">

<div className="testimonial-card">
<p>
Participating in college events helped me develop leadership
and teamwork skills.
</p>
<h4>— Riya Shah</h4>
</div>

<div className="testimonial-card">
<p>
The tech fest gave me exposure to real industry mentors.
</p>
<h4>— Aman Verma</h4>
</div>

<div className="testimonial-card">
<p>
Events at KES are always well organized and exciting.
</p>
<h4>— Karan Patel</h4>
</div>

</div>

</section>



{/* SPONSORS */}

<section className="sponsors">

<h2>Our Event Sponsors</h2>

<div className="sponsor-logos">

<img src={tata}/>
<img src={deloitte}/>
<img src={zoho}/>
<img src={godrej}/>

</div>

</section>



{/* CONTACT */}

<section className="contact-section">

<div className="contact-left">

<h2>Stay Connected</h2>

<p>
Subscribe to receive updates about upcoming events and activities.
</p>

<div className="subscribe-box">

<input type="email" placeholder="Enter your email"/>

<button>Subscribe</button>

</div>



<div className="contact-details">

<div className="detail-item">

<FaMapMarkerAlt className="detail-icon"/>

<div>
<h4>Address</h4>
<p>KES College Campus, Andheri East, Mumbai</p>
</div>

</div>


<div className="detail-item">

<FaPhoneAlt className="detail-icon"/>

<div>
<h4>Phone</h4>
<p>+91 22 1234 5678</p>
</div>

</div>


<div className="detail-item">

<FaEnvelope className="detail-icon"/>

<div>
<h4>Email</h4>
<p>info@kescollege.edu</p>
</div>

</div>

</div>

</div>



<div className="contact-form">

<h2>Send Message</h2>

<form>

<input type="text" placeholder="Full Name"/>

<input type="email" placeholder="Email"/>

<input type="text" placeholder="Subject"/>

<textarea rows="5" placeholder="Your Message"></textarea>

<button type="submit">Send Message</button>

</form>

</div>

</section>



{/* MAP */}

<section className="map-section">

<h2>Our Campus Location</h2>

<iframe
title="map"
src="https://maps.google.com/maps?q=andheri%20east%20mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
></iframe>

</section>



{/* SOCIAL */}

<section className="social-section">

<h2>Follow Us</h2>

<div className="social-links">

<a href="#"><FaFacebookF/></a>
<a href="#"><FaInstagram/></a>
<a href="#"><FaLinkedinIn/></a>
<a href="#"><FaTwitter/></a>

</div>

</section>


</div>
);
};

export default Contact;