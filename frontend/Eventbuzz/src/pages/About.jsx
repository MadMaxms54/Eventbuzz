import React from "react";
import "./about.css";

import heroImg from "../assets/hero.png";
import event1 from "../assets/event1.jpg";
import event2 from "../assets/event2.jpg";
import students1 from "../assets/students1.jpg";
import principalImg from "../assets/principal.png";
import campusLife1 from "../assets/college.jpg";

/* committee images */
import secretary from "../assets/secretary.jpg";
import eventHead from "../assets/event-head.jpg";
import studentHead from "../assets/student-head.jpg";
import facultyHead from "../assets/faculty-head.jpg";
import techHead from "../assets/tech-head.jpg";

import g1 from "../assets/event1.jpg";
import g2 from "../assets/event2.jpg";
import g3 from "../assets/event3.jpg";
import g4 from "../assets/event4.jpg";
import g5 from "../assets/event5.jpg";
import g6 from "../assets/event6.jpg";
import g7 from "../assets/event7.jpg";
import g8 from "../assets/event8.jpg";
import g9 from "../assets/event9.jpg";
import clubTech from "../assets/club-tech.jpg";
import clubCultural from "../assets/club-cultural.jpg";
import clubSports from "../assets/club-sports.jpg";
import clubEntrepreneur from "../assets/club-entrepreneur.jpg";

const About = () => {

const stats = [
  { number: "15+", label: "Annual Events" },
  { number: "1250+", label: "Student Participants (2020–2025)" },
  { number: "40+", label: "Industry Experts Hosted" },
  { number: "₹10L+", label: "Event Sponsorships" },
];

/* Committee Members */
const achievements = [
  {
    year: "2025",
    title: "National Tech Fest Winner",
    desc: "KES TechVortex festival won the National Best Technical Event award among 60+ colleges."
  },
  {
    year: "2024",
    title: "₹25L+ Sponsorship Milestone",
    desc: "Event committee secured the highest sponsorship funding in college history."
  },
  {
    year: "2023",
    title: "Best Cultural Festival Award",
    desc: "Rhapsody Cultural Fest recognized as the Best Inter-College Cultural Festival in Mumbai."
  },
  {
    year: "2022",
    title: "10,000+ Student Participation",
    desc: "Events attracted thousands of students from universities across Maharashtra."
  },
  {
    year: "2021",
    title: "Digital Event Platform Launch",
    desc: "KES introduced its first digital event management platform for registrations and analytics."
  }
];

const clubs = [
  {
    name: "Tech Club",
    img: clubTech,
    desc: "Organizes hackathons, coding competitions, and tech workshops.",
    committee: [
      { role: "President", name: "Rahul Mehta" },
      { role: "Vice President", name: "Sneha Patel" },
      { role: "Event Head", name: "Arjun Shah" }
    ]
  },
  {
    name: "Cultural Club",
    img: clubCultural,
    desc: "Manages cultural festivals, dance, music and theatre events.",
    committee: [
      { role: "President", name: "Priya Sharma" },
      { role: "Vice President", name: "Aman Gupta" },
      { role: "Creative Head", name: "Neha Joshi" }
    ]
  },
  {
    name: "Sports Club",
    img: clubSports,
    desc: "Organizes tournaments, sports day and fitness activities.",
    committee: [
      { role: "President", name: "Vikram Singh" },
      { role: "Team Captain", name: "Rohit Verma" },
      { role: "Event Coordinator", name: "Karan Patel" }
    ]
  },
  {
    name: "Technical Club",
    img: clubEntrepreneur,
    desc: "Hosts startup workshops, pitch competitions and networking events.",
    committee: [
      { role: "President", name: "Ishita Desai" },
      { role: "Startup Mentor", name: "Kunal Shah" },
      { role: "Event Head", name: "Riya Jain" }
    ]
  }
];

const committee = [
  {
    name: "Dr. Mohit Chawla",
    role: "Principal",
    img: principalImg
  },
  {
    name: "Mrs. Anjali Mehta",
    role: "College Secretary",
    img: secretary
  },
  {
    name: "Prof. Rahul Sharma",
    role: "Faculty Event Coordinator",
    img: facultyHead
  },
  {
    name: "Rohan Patel",
    role: "Event Head",
    img: eventHead
  },
  {
    name: "Aditi Verma",
    role: "Student Event Head",
    img: studentHead
  },
  {
    name: "Karan Shah",
    role: "Technical Head",
    img: techHead
  }
];

return (

<div className="about-wrapper">

{/* HERO */}

<section className="hero">
<img src={heroImg} alt="Campus" className="hero-bg"/>

<div className="hero-content">
<h1>KES College</h1>

<p>
Where Knowledge Meets Celebration – Shaping Tomorrow's Leaders
Through Events & Innovation
</p>

<a href="#events" className="hero-btn">
Explore Our Events →
</a>

</div>
</section>


{/* STATS */}

<section className="stats">

{stats.map((stat,i)=>(
<div className="stat-card" key={i}>

<h3>{stat.number}</h3>
<p>{stat.label}</p>

</div>
))}

</section>


{/* OUR STORY */}

<section className="split-section">

<div className="split-image">
<img src={campusLife1} alt="Campus Life"/>
</div>

<div className="split-text">

<h2>Our Story</h2>

<p>
Since 1990, KES College has been committed to holistic education
beyond textbooks. We foster innovation, creativity, and leadership
through student-led events and initiatives.
</p>

<p>
Our Event Management Cell empowers students to organize and
execute impactful college events.
</p>

</div>

</section>


{/* PRINCIPAL */}

{/* <section className="split-section reverse">

<div className="split-image">
<img src={principalImg} alt="Principal"/>
</div>

<div className="split-text">

<h2>From the Principal's Desk</h2>

<blockquote>
Education at KES is not just knowledge — it is inspiration,
innovation and celebration.
</blockquote>

<p className="principal-name">
Dr. Mohit Chawla, Principal
</p>

</div>

</section> */}


{/* EVENTS */}

<section id="events" className="split-section">

<div className="split-image">
<img src={event1} alt="Event"/>
</div>

<div className="split-text">

<h2>Event Management Excellence</h2>

<p>
From cultural fests to tech symposiums, students lead every stage
of event planning, sponsorship, coordination, and execution.
</p>

<p>
Our digital platform helps manage registrations, volunteers,
budgets, and analytics seamlessly.
</p>

</div>

</section>


{/* IMPACT */}

<section className="split-section reverse">

<div className="split-image">
<img src={event2} alt="Audience"/>
</div>

<div className="split-text">

<h2>Creating Lasting Impact</h2>

<p>
Events help students develop leadership, teamwork,
creativity, and industry connections.
</p>

<p>
These experiences shape confident and capable professionals.
</p>

</div>

</section>


{/* STUDENT LIFE */}

<section className="split-section">

<div className="split-image">
<img src={students1} alt="Students"/>
</div>

<div className="split-text">

<h2>Vibrant Student Life</h2>

<p>
Clubs, sports, music, dance, NSS, NCC, entrepreneurship —
KES offers countless opportunities for students.
</p>

<p>
Our campus is full of energy and creativity every day.
</p>

</div>

</section>


{/* COMMITTEE */}

{/* <section className="committee">

<h2>Event Management Committee</h2>

<div className="committee-grid">

{committee.map((member,index)=>(
<div className="member-card" key={index}>

<img src={member.img} alt={member.name}/>

<h3>{member.name}</h3>

<p>{member.role}</p>

</div>
))}

</div>

</section> */}

{/* ACHIEVEMENTS TIMELINE */}

<section className="timeline-section">

<h2>Committee Achievements</h2>

<div className="timeline">

{achievements.map((item,index)=>(

<div className="timeline-item" key={index}>

<div className="timeline-dot"></div>

<div className="timeline-content">

<span className="timeline-year">{item.year}</span>

<h3>{item.title}</h3>

<p>{item.desc}</p>

</div>

</div>

))}

</div>

</section>
{/* EVENT GALLERY */}

<section className="event-gallery">

<h2>Event Gallery</h2>

<div className="gallery-layout">

<img src={g1} className="gallery-item small"/>
<img src={g2} className="gallery-item small"/>
<img src={g3} className="gallery-item small"/>

<img src={g4} className="gallery-item wide"/>
<img src={g5} className="gallery-item wide"/>

<img src={g6} className="gallery-item small"/>
<img src={g7} className="gallery-item small"/>
<img src={g8} className="gallery-item small"/>
<img src={g9} className="gallery-item small"/>

</div>

</section>


{/* CLUBS & COMMITTEE */}

<section className="clubs-section">

<h2>Student Clubs & Committees</h2>

<div className="clubs-grid">

{clubs.map((club,index)=>(
  
<div className="club-card" key={index}>

<img src={club.img} alt={club.name} />

<h3>{club.name}</h3>

<p className="club-desc">{club.desc}</p>

<div className="club-committee">

<h4>Committee</h4>

{club.committee.map((member,i)=>(
<p key={i}>
<strong>{member.role}:</strong> {member.name}
</p>
))}

</div>

</div>

))}

</div>

</section>


{/* CONTACT */}

<section className="contact">

<h2>Join the KES Legacy</h2>

<p>
Experience education that inspires and events that transform lives.
</p>

<div className="contact-info">

<p><b>Address:</b> KES College Campus, Mumbai</p>
<p><b>Email:</b> info@kescollege.edu</p>
<p><b>Phone:</b> +91 22 1234 5678</p>

</div>

<a href="/admissions" className="apply-btn">
Apply Now →
</a>

</section>


</div>

);

};

export default About;