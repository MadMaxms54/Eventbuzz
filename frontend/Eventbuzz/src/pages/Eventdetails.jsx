import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./eventdetails.css";

const EventDetails = () => {

  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: localStorage.getItem("email") || "",
    phone: ""
  });

  const [preview, setPreview] = useState(false);

  const [isRegistered, setIsRegistered] = useState(false);
  const [registration, setRegistration] = useState(null);
  const [registrationId, setRegistrationId] = useState(null);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const isAdmin = localStorage.getItem("role") === "admin";

  /* ---------------- FETCH EVENT ---------------- */

  useEffect(() => {

    const fetchEvent = async () => {

      try {

        const eventRes = await axios.get(
          `http://localhost:5000/events/${id}`
        );

        setEvent(eventRes.data);

        try {

          const partRes = await axios.get(
            `http://localhost:5000/participants/${id}`,
            {
              headers: { Authorization: `Bearer ${token}` }
            }
          );

          setParticipants(partRes.data);

        } catch {

          setParticipants([]);

        }

      } catch {

        console.log("Event load error");

      } finally {

        setLoading(false);

      }

    };

    fetchEvent();

  }, [id, token]);

  /* ---------------- CHECK REGISTRATION ---------------- */

  useEffect(() => {

    const email = localStorage.getItem("email");

    if (!email) return;

    const checkRegistration = async () => {

      try {

        const res = await axios.get(
          `http://localhost:5000/check-registration/${id}?email=${encodeURIComponent(email)}`
        );

        if (res.data.registered) {

          setIsRegistered(true);
          setRegistration(res.data.registration);
          setRegistrationId(res.data.registration.id);

        }

      } catch {

        console.log("Registration check failed");

      }

    };

    checkRegistration();

  }, [id]);

  /* ---------------- FORM CHANGE ---------------- */

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  /* ---------------- PREVIEW ---------------- */

  const handlePreview = (e) => {

    e.preventDefault();
    setPreview(true);

  };

  /* ---------------- REGISTER ---------------- */

  const handleSubmit = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/register-event",
        {
          event_id: Number(id),
          name: form.name,
          email: form.email,
          phone: form.phone
        }
      );

      setRegistrationId(res.data.registrationId);

      setRegistration({
        name: form.name,
        email: form.email,
        phone: form.phone
      });

      setIsRegistered(true);
      setPreview(false);

    } catch (err) {

      alert(err.response?.data?.message || "Registration failed");

    }

  };

  /* ---------------- WITHDRAW ---------------- */

  const handleWithdraw = async () => {

    if (!window.confirm("Withdraw registration?")) return;

    try {

      await axios.delete(
        `http://localhost:5000/withdraw-registration/${id}`,
        {
          data: { email: registration.email }
        }
      );

      setIsRegistered(false);
      setRegistration(null);
      setRegistrationId(null);

      alert("Registration withdrawn");

    } catch {

      alert("Withdrawal failed");

    }

  };

  /* ---------------- STATES ---------------- */

  if (loading) return <div className="loading">Loading...</div>;

  if (!event) return <h2>Event Not Found</h2>;

  const seatsLeft = event.capacity - participants.length;

  /* ---------------- UI ---------------- */

  return (

    <div className="event-details-page">

      {/* EVENT HEADER */}

      <div className="event-header">

        {event.image_url && (
          <img src={event.image_url} alt={event.title} />
        )}

        <div className="event-text">

          <h1>{event.title}</h1>

          <p>{event.description}</p>

          <div className="event-info">

            <p><b>Date:</b> {new Date(event.date).toLocaleDateString()}</p>

            <p><b>Location:</b> {event.location}</p>

            <p><b>Entry Fee:</b> {event.entry_fee}</p>

            <p><b>Seats Left:</b> {seatsLeft}/{event.capacity}</p>

          </div>

        </div>

      </div>

      {/* ---------------- REGISTRATION SECTION ---------------- */}

      <div className="registration-section">

        <h2>Registration</h2>

        {/* ALREADY REGISTERED */}

        {isRegistered ? (

          <div className="registered-card">

            <h3>✓ You are registered</h3>

            <p><b>Name:</b> {registration?.name}</p>
            <p><b>Email:</b> {registration?.email}</p>
            <p><b>Phone:</b> {registration?.phone}</p>

            {registrationId && (

              <img
                src={`http://localhost:5000/registration-qr/${registrationId}`}
                alt="QR Code"
                width="180"
              />

            )}

            <button
              className="withdraw-btn"
              onClick={handleWithdraw}
            >
              Withdraw Registration
            </button>

          </div>

        ) : seatsLeft > 0 ? (

          /* REGISTRATION FORM */

          <form
            onSubmit={handlePreview}
            className="registration-form"
          >

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Preview →
            </button>

          </form>

        ) : (

          <div className="full-notice">
            <h3>Event Full</h3>
          </div>

        )}

      </div>

      {/* ---------------- PREVIEW MODAL ---------------- */}

      {preview && (

        <div className="preview-overlay">

          <div className="preview-card">

            <h3>Confirm Registration</h3>

            <p><b>Name:</b> {form.name}</p>
            <p><b>Email:</b> {form.email}</p>
            <p><b>Phone:</b> {form.phone}</p>

            <div className="actions">

              <button onClick={() => setPreview(false)}>
                Edit
              </button>

              <button
                className="confirm"
                onClick={handleSubmit}
              >
                Confirm & Register
              </button>

            </div>

          </div>

        </div>

      )}

      {/* ---------------- ADMIN PARTICIPANTS ---------------- */}

      {isAdmin && participants.length > 0 && (

        <div className="admin-section">

          <h2>Participants ({participants.length})</h2>

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>

            </thead>

            <tbody>

              {participants.map((p) => (

                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

};

export default EventDetails;