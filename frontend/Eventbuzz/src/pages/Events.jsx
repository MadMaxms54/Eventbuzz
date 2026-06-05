import React, { useState, useEffect } from "react";
import "./events.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const Events = () => {

  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [voteModalOpen, setVoteModalOpen] = useState(false);
  const [selectedEventForVote, setSelectedEventForVote] = useState(null);
  const [voteChoice, setVoteChoice] = useState("");

  const token = localStorage.getItem("token");
  const isAdmin = localStorage.getItem("role") === "admin";

  const categories = [
    "All",
    "Technical",
    "Cultural",
    "Sports",
    "Workshops",
    "Seminars",
    "Other"
  ];

  /* ---------------- FETCH DATA ---------------- */

  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);

        const eventsRes = await axios.get(
          "http://localhost:5000/events",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setEvents(eventsRes.data);

        const annRes = await axios.get(
          "http://localhost:5000/announcements"
        );

        setAnnouncements(annRes.data);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }

    };

    fetchData();

  }, []);

  /* ---------------- NAVIGATION ---------------- */

  const openEvent = (id) => {

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    navigate(`/event/${id}`);

  };

  const handleCreateEvent = () => {

    navigate("/eventmanagement");

  };

  /* ---------------- VOTE MODAL ---------------- */

  const openVoteModal = (event) => {

    if (!token) {
      alert("Login to vote");
      navigate("/login");
      return;
    }

    setSelectedEventForVote(event);

    /* auto select user vote */

    setVoteChoice(event.user_vote || "");

    setVoteModalOpen(true);

  };

  const closeVoteModal = () => {

    setVoteModalOpen(false);
    setSelectedEventForVote(null);
    setVoteChoice("");

  };

  /* ---------------- SUBMIT VOTE ---------------- */

  const submitVote = async () => {

    if (!voteChoice) {
      alert("Select Guest or Judge");
      return;
    }

    try {

      const res = await axios.post(
        `http://localhost:5000/events/${selectedEventForVote.id}/vote-best`,
        { choice: voteChoice },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === res.data.id ? res.data : ev
        )
      );

      alert("Vote submitted!");

      closeVoteModal();

    } catch (err) {

      console.error(err);
      alert("Vote failed");

    }

  };

  /* ---------------- VOTE PERCENTAGES ---------------- */

  const getVotePercentages = (event) => {

    const guest = event.guest_votes || 0;
    const judge = event.judge_votes || 0;

    const total = guest + judge;

    if (total === 0) {
      return { guest: 0, judge: 0 };
    }

    return {
      guest: Math.round((guest / total) * 100),
      judge: Math.round((judge / total) * 100)
    };

  };

  /* ---------------- FILTER EVENTS ---------------- */

  const today = new Date();

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((e) => e.category === selectedCategory);

  const upcoming = filteredEvents.filter(
    (e) => new Date(e.date) >= today
  );

  const past = filteredEvents.filter(
    (e) => new Date(e.date) < today
  );

  const featured = upcoming.length > 0 ? upcoming[0] : null;

  if (loading) return <div>Loading events...</div>;

  return (

    <div className="events-page">

      {/* HEADER */}

      <div className="events-header">

        <h1>Campus Events</h1>

        {isAdmin && (
          <button
            className="manage-btn"
            onClick={handleCreateEvent}
          >
            Manage Events
          </button>
        )}

      </div>

      {/* FEATURED EVENT */}

      {featured && (

        <div className="featured-card">

          <h2>{featured.title}</h2>

          <p>{featured.description}</p>

          <p><b>Date:</b> {new Date(featured.date).toLocaleDateString()}</p>

          <p><b>Location:</b> {featured.location}</p>

          <p><b>Guest:</b> {featured.guest}</p>

          <p><b>Judge:</b> {featured.judge}</p>

          <button onClick={() => openEvent(featured.id)}>
            Register
          </button>

          {/* VOTING */}

          {token && featured.guest && featured.judge && (

            <div className="vote-section">

              <h4>Vote: Who performed better?</h4>

              {/* PROGRESS BARS */}

              <div className="vote-bars">

                <div className="vote-bar">

                  <span>
                    Guest {getVotePercentages(featured).guest}%
                  </span>

                  <div className="bar-bg">

                    <div
                      className="bar-fill guest"
                      style={{
                        width: `${getVotePercentages(featured).guest}%`
                      }}
                    />

                  </div>

                </div>

                <div className="vote-bar">

                  <span>
                    Judge {getVotePercentages(featured).judge}%
                  </span>

                  <div className="bar-bg">

                    <div
                      className="bar-fill judge"
                      style={{
                        width: `${getVotePercentages(featured).judge}%`
                      }}
                    />

                  </div>

                </div>

              </div>

              <button
                className="vote-btn"
                onClick={() => openVoteModal(featured)}
              >
                Vote Now
              </button>

              {/* ADMIN ANALYTICS */}

              {isAdmin && (

                <div style={{ width: "250px", marginTop: "20px" }}>

                  <Pie
                    data={{
                      labels: ["Guest", "Judge"],
                      datasets: [
                        {
                          data: [
                            featured.guest_votes,
                            featured.judge_votes
                          ]
                        }
                      ]
                    }}
                  />

                </div>

              )}

            </div>

          )}

        </div>

      )}

      {/* UPCOMING EVENTS */}

      <h2 className="up">Upcoming Events</h2>

      <div className="events-grid">

        {upcoming.map((event) => (

          <div key={event.id} className="event-card">

            <h3>{event.title}</h3>

            <p>{event.description?.substring(0,100)}...</p>

            <p>
              <b>Date:</b>{" "}
              {new Date(event.date).toLocaleDateString()}
            </p>

            <p><b>Guest:</b> {event.guest}</p>

            <p><b>Judge:</b> {event.judge}</p>

            <button onClick={() => openEvent(event.id)}>
              View Event
            </button>

            {/* VOTING */}

            {token && event.guest && event.judge && (

              <div className="vote-section">

                <div className="vote-bars">

                  <div className="vote-bar">

                    <span>
                      Guest {getVotePercentages(event).guest}%
                    </span>

                    <div className="bar-bg">

                      <div
                        className="bar-fill guest"
                        style={{
                          width: `${getVotePercentages(event).guest}%`
                        }}
                      />

                    </div>

                  </div>

                  <div className="vote-bar">

                    <span>
                      Judge {getVotePercentages(event).judge}%
                    </span>

                    <div className="bar-bg">

                      <div
                        className="bar-fill judge"
                        style={{
                          width: `${getVotePercentages(event).judge}%`
                        }}
                      />

                    </div>

                  </div>

                </div>

                <button
                  className="vote-btn"
                  onClick={() => openVoteModal(event)}
                >
                  Vote
                </button>

              </div>

            )}

          </div>

        ))}

      </div>

      {/* ANNOUNCEMENTS */}

      {announcements.length > 0 && (

        <div className="announcements">

          <h2>Announcements</h2>

          <ul>

            {announcements.map((a) => (
              <li key={a.id}>{a.message}</li>
            ))}

          </ul>

        </div>

      )}

      {/* VOTE MODAL */}

      {voteModalOpen && selectedEventForVote && (

        <div className="modal-overlay">

  <div className="modal-content">

    <h3>Vote</h3>

    <p>{selectedEventForVote.title}</p>

    <label>
      <div className={`aa ${voteChoice === "guest" ? "selected" : ""}`}>

        <input
          type="radio"
          value="guest"
          checked={voteChoice === "guest"}
          onChange={() => setVoteChoice("guest")}
        />

        Guest — {selectedEventForVote.guest}

      </div>
    </label>

    <label>
      <div className={`aa ${voteChoice === "judge" ? "selected" : ""}`}>

        <input
          type="radio"
          value="judge"
          checked={voteChoice === "judge"}
          onChange={() => setVoteChoice("judge")}
        />

        Judge — {selectedEventForVote.judge}

      </div>
    </label>

    <div className="mk">

      <button onClick={submitVote}>
        Submit Vote
      </button>

      <button onClick={closeVoteModal}>
        Cancel
      </button>

    </div>

  </div>

</div>

      )}

      {past.length > 0 && (

        <div className="section recent-events">

          <h2>Past Events</h2>

          <ul>

            {past.slice(0, 5).map((event) => (

              <li key={event.id}>

                <strong>{event.title}</strong>
                {" — "}
                {new Date(event.date).toLocaleDateString("en-IN")}

              </li>

            ))}

          </ul>

        </div>

      )}


    </div>

    

  );

};

export default Events;