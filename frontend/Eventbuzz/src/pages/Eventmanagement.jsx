import React, { useState, useEffect } from "react";
import axios from "axios";
import "./eventmanagement.css";

export const Eventmanagement = () => {

  const token = localStorage.getItem("token");

  const isAdmin = true;

  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState({});
  const [editingEventId, setEditingEventId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    deadline: "",
    location: "",
    entry_fee: "",
    category: "",
    guest: "",
    judge: "",
    capacity: ""
  });

  /* ---------------- LOAD EVENTS ---------------- */

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {

    try {

      const res = await axios.get("http://localhost:5000/events");

      setEvents(res.data);

    } catch (err) {

      console.log("Failed to fetch events", err);

    }

  };

  /* ---------------- INPUT CHANGE ---------------- */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

  };

  /* ---------------- CREATE / UPDATE EVENT ---------------- */

  const handleCreateEvent = async (e) => {

    e.preventDefault();

    try {

      if (editingEventId) {

        await axios.put(
          `http://localhost:5000/events/${editingEventId}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Event updated successfully");

        setEditingEventId(null);

      } else {

        await axios.post(
          "http://localhost:5000/events",
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Event created successfully");

      }

      fetchEvents();

      setForm({
        title: "",
        description: "",
        date: "",
        deadline: "",
        location: "",
        entry_fee: "",
        category: "",
        guest: "",
        judge: "",
        capacity: ""
      });

    } catch (err) {

      console.log(err);

      alert("Operation failed");

    }

  };

  /* ---------------- EDIT EVENT ---------------- */

  const handleEditEvent = (event) => {

    setForm({
      title: event.title,
      description: event.description,
      date: event.date,
      deadline: event.deadline,
      location: event.location,
      entry_fee: event.entry_fee,
      category: event.category,
      guest: event.guest,
      judge: event.judge,
      capacity: event.capacity
    });

    setEditingEventId(event.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };

  /* ---------------- DELETE EVENT ---------------- */

  const handleDeleteEvent = async (id) => {

    const confirmDelete = window.confirm("Delete this event?");

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:5000/events/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Event deleted");

      fetchEvents();

    } catch (err) {

      console.log(err);

      alert("Failed to delete event");

    }

  };

  /* ---------------- ENABLE / DISABLE EVENT ---------------- */

  const toggleEventStatus = async (event) => {

    try {

      await axios.patch(
        `http://localhost:5000/events/${event.id}/status`,
        {
          is_active: !event.is_active
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchEvents();

    } catch (err) {

      alert("Failed to update status");

    }

  };

  /* ---------------- VIEW PARTICIPANTS ---------------- */

  const fetchParticipants = async (eventId) => {

    try {

      const res = await axios.get(
        `http://localhost:5000/participants/${eventId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setParticipants(prev => ({
        ...prev,
        [eventId]: res.data
      }));

    } catch {

      alert("Failed to load participants");

    }

  };

  /* ---------------- ACCESS BLOCK ---------------- */

  if (!isAdmin) {

    return (
      <div className="admin-block">
        <h2>Access Denied</h2>
        <p>Only administrators can access this page.</p>
      </div>
    );

  }

  /* ---------------- UI ---------------- */

  return (

    <div className="admin-page">

      <h1>Event Management Dashboard</h1>

      {/* CREATE / EDIT EVENT */}

      <div className="create-event">

        <h2>
          {editingEventId ? "Edit Event" : "Create New Event"}
        </h2>

        <form onSubmit={handleCreateEvent} className="event-form">

          <input
            name="title"
            placeholder="Event Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Event Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
          />

          <input
            type="text"
            name="entry_fee"
            placeholder="Entry Fee"
            value={form.entry_fee}
            onChange={handleChange}
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >

            <option value="">Select Category</option>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
            <option value="Workshops">Workshops</option>
            <option value="Seminars">Seminars</option>
            <option value="Other">Other</option>

          </select>

          <input
            name="guest"
            placeholder="Guest Speaker"
            value={form.guest}
            onChange={handleChange}
          />

          <input
            name="judge"
            placeholder="Judge"
            value={form.judge}
            onChange={handleChange}
          />

          <input
            type="number"
            name="capacity"
            placeholder="Max Participants"
            value={form.capacity}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingEventId ? "Update Event" : "Create Event"}
          </button>

        </form>

      </div>

      {/* EVENTS LIST */}

      <div className="events-list">

        <h2>All Events</h2>

        {events.length === 0 && <p>No events created yet.</p>}

        {events.map((event) => (

          <div key={event.id} className="event-admin-card">

            <h3>{event.title}</h3>

            <p><b>Date:</b> {event.date}</p>
            <p><b>Deadline:</b> {event.deadline}</p>
            <p><b>Location:</b> {event.location}</p>
            <p><b>Entry Fee:</b> {event.entry_fee}</p>
            <p><b>Category:</b> {event.category}</p>
            <p><b>Capacity:</b> {event.capacity}</p>

            <p>{event.description}</p>

            <div className="event-actions">

              <button
                className="edit-btn"
                onClick={() => handleEditEvent(event)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDeleteEvent(event.id)}
              >
                Delete
              </button>

              <button
                className="disable-btn"
                onClick={() => toggleEventStatus(event)}
              >
                {event.is_active ? "Disable Event" : "Enable Event"}
              </button>

              <button
                className="view-participants"
                onClick={() => fetchParticipants(event.id)}
              >
                View Participants
              </button>

            </div>

            {/* PARTICIPANTS */}

            {participants[event.id] && (

              <div className="participants">

                <h4>Registered Participants</h4>

                {participants[event.id].length === 0 ? (

                  <p>No registrations yet.</p>

                ) : (

                  <table>

                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                      </tr>
                    </thead>

                    <tbody>

                      {participants[event.id].map((p) => (

                        <tr key={p.id}>
                          <td>{p.name}</td>
                          <td>{p.email}</td>
                          <td>{p.phone}</td>
                        </tr>

                      ))}

                    </tbody>

                  </table>

                )}

              </div>

            )}

          </div>

        ))}

      </div>

    </div>

  );

};
