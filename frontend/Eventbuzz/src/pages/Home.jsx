import React, { useState } from "react";
import './home.css';
import heroImage from '../assets/main.jpg';
import club1 from '../assets/club1.jpg';
import club2 from '../assets/club2.jpg';
import club3 from '../assets/club3.jpg';

const Home = () => {
  const [selectedClub, setSelectedClub] = useState(null);

  const events = [
    { title: "Annual Tech Fest", description: "Celebrate innovation and technology with workshops, hackathons, and tech talks.", date: "March 25, 2026" },
    { title: "Sports Meet 2026", description: "Competitive sports and recreational activities for all students.", date: "April 5, 2026" },
    { title: "Cultural Fest", description: "Music, dance, drama, and arts – showcase your talent and creativity!", date: "May 10, 2026" }
  ];

  const clubs = [
    { name: "Tech Club", description: "Innovate and develop your technical skills through workshops, coding competitions, and projects.", image: club1, overview: "The Tech Club focuses on coding, robotics, and innovation. Members participate in hackathons, workshops, and develop tech projects." },
    { name: "Cultural Club", description: "Participate in music, dance, drama, and art activities to showcase your creative talents.", image: club2, overview: "The Cultural Club encourages creativity through music, dance, drama, and art events. Members organize college fests and performances." },
    { name: "Sports Club", description: "Enhance physical fitness and teamwork with competitions, tournaments, and training sessions.", image: club3, overview: "The Sports Club organizes training sessions, tournaments, and sports events. Members develop teamwork, fitness, and leadership skills." }
  ];

  const testimonials = [
    { text: "KES College gave me opportunities to lead events and explore my interests beyond the classroom!", author: "Riya Sharma, Class of 2025" },
    { text: "Participating in the Tech Fest helped me build practical skills and meet industry mentors.", author: "Aarav Singh, Class of 2026" },
    { text: "The cultural events helped me express myself creatively and make lifelong friends.", author: "Priya Mehta, Class of 2025" }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to KES College</h1>
          <p>Empowering students through education, events, and creativity. Join us to explore, learn, and innovate!</p>
          <div className="hero-buttons">
            <a href="#events" className="btn-primary">View Events</a>
            <a href="#about" className="btn-secondary">About Us</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="College Events" />
        </div>
      </section>

      {/* Events Section */}
      <section className="events" id="events">
        <h2>Upcoming Events</h2>
        <div className="event-cards">
          {events.map((event, i) => (
            <div className="event-card" key={i}>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <span className="event-date">{event.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-content">
          <h2>About KES College</h2>
          <p>Khar Education Society (KES College) has been a center of academic excellence and student development for decades. Our mission is to foster a nurturing environment where students can excel in academics, participate in events, and explore their potential.</p>
        </div>
      </section>

      {/* Departments & Clubs */}
      <section className="departments">
        <h2>Departments & Student Clubs</h2>
        <div className="department-cards">
          {clubs.map((club, index) => (
            <div className="department-card" key={index} onClick={() => setSelectedClub(club)}>
              <img src={club.image} alt={club.name} />
              <h3>{club.name}</h3>
              <p>{club.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Club Overview Modal */}
      {selectedClub && (
        <div className="modal-overlay" onClick={() => setSelectedClub(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedClub(null)}>×</button>
            <img src={selectedClub.image} alt={selectedClub.name} />
            <h2>{selectedClub.name}</h2>
            <p>{selectedClub.overview}</p>
          </div>
        </div>
      )}

      {/* Testimonials */}
      <section className="testimonials">
        <h2>Student Highlights</h2>
        <div className="testimonial-cards">
          {testimonials.map((testi, i) => (
            <div className="testimonial-card" key={i}>
              <p>"{testi.text}"</p>
              <span>- {testi.author}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;