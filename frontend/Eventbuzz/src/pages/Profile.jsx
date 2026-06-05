import React, { useEffect, useState } from "react";
import "./profile.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {

  const [user,setUser] = useState(null);
  const [events,setEvents] = useState([]);
  const [editMode,setEditMode] = useState(false);
  const [formData,setFormData] = useState({});

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const requiredFields = [
    "phone",
    "student_id",
    "college_name",
    "department",
    "year_of_study",
    "bio"
  ];


  /* FETCH PROFILE */

  useEffect(()=>{

    const fetchProfile = async()=>{

      try{

        const res = await axios.get(
          "http://localhost:5000/profile",
          { headers:{ Authorization:`Bearer ${token}` } }
        );

        setUser(res.data.user);
        setEvents(res.data.events);
        setFormData(res.data.user);

      }catch(err){
        console.error(err);
      }

    };

    fetchProfile();

  },[token]);


  /* AUTO OPEN EDIT MODE IF PROFILE INCOMPLETE */

  useEffect(()=>{

    if(user){

      const missing = requiredFields.filter(
        (field)=> !user[field] || user[field].trim() === ""
      );

      if(missing.length > 0){
        setEditMode(true);
      }

    }

  },[user]);


  /* INPUT CHANGE */

  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  /* SAVE PROFILE */

  const saveProfile = async()=>{

    try{

      const res = await axios.put(
        "http://localhost:5000/profile",
        formData,
        { headers:{ Authorization:`Bearer ${token}` } }
      );

      setUser(res.data);
      setEditMode(false);

    }catch(err){
      console.error(err);
    }

  };


  /* LOGOUT */

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");

  };


  if(!user){
    return <div className="profile-loading">Loading profile...</div>;
  }


  /* CHECK MISSING FIELDS */

  const missingFields = requiredFields.filter(
    (field)=> !user[field] || user[field].trim() === ""
  );


  return (

    <div className="profile-page">

      {/* PROFILE CARD */}

      <div className="profile-card">

        <div className="profile-avatar">
          {user.full_name.charAt(0).toUpperCase()}
        </div>

        <h2>{user.full_name}</h2>

        <p className="profile-role">{user.role}</p>


        {/* PROFILE WARNING */}

        {missingFields.length > 0 && (

          <div className="profile-warning">

            ⚠ Please complete your profile first:

            <ul>
              {missingFields.map((field)=>(
                <li key={field}>
                  {field.replace("_"," ").toUpperCase()}
                </li>
              ))}
            </ul>

          </div>

        )}


        {/* PROFILE INFO */}

        <div className="profile-info">

          {editMode ? (

            <>

              <input
                name="phone"
                value={formData.phone || ""}
                onChange={handleChange}
                placeholder="Phone"
              />

              <input
                name="student_id"
                value={formData.student_id || ""}
                onChange={handleChange}
                placeholder="Student ID"
              />

              <input
                name="college_name"
                value={formData.college_name || ""}
                onChange={handleChange}
                placeholder="College Name"
              />

              <input
                name="department"
                value={formData.department || ""}
                onChange={handleChange}
                placeholder="Department"
              />

              <input
                name="year_of_study"
                value={formData.year_of_study || ""}
                onChange={handleChange}
                placeholder="Year of Study"
              />

              <textarea
                name="bio"
                value={formData.bio || ""}
                onChange={handleChange}
                placeholder="Bio"
              />

              <input
                name="linkedin_url"
                value={formData.linkedin_url || ""}
                onChange={handleChange}
                placeholder="LinkedIn URL"
              />

              <input
                name="github_url"
                value={formData.github_url || ""}
                onChange={handleChange}
                placeholder="GitHub URL"
              />

            </>

          ) : (

            <>

              <p><b>Email:</b> {user.email}</p>

              <p><b>Phone:</b> {user.phone || "Not added"}</p>

              <p><b>Student ID:</b> {user.student_id || "Not added"}</p>

              <p><b>College:</b> {user.college_name || "Not added"}</p>

              <p><b>Department:</b> {user.department || "Not added"}</p>

              <p><b>Year:</b> {user.year_of_study || "Not added"}</p>

              <p><b>Bio:</b> {user.bio || "No bio added"}</p>

              {user.linkedin_url && (
                <p>
                  <b>LinkedIn:</b>
                  <a href={user.linkedin_url} target="_blank" rel="noreferrer">
                    View
                  </a>
                </p>
              )}

              {user.github_url && (
                <p>
                  <b>GitHub:</b>
                  <a href={user.github_url} target="_blank" rel="noreferrer">
                    View
                  </a>
                </p>
              )}

            </>

          )}

        </div>


        {/* BUTTONS */}

        {editMode ? (

          <button
            className="save-profile-btn"
            onClick={saveProfile}
          >
            Save Profile
          </button>

        ) : (

          <button
            className="edit-profile-btn"
            onClick={()=>setEditMode(true)}
          >
            Edit Profile
          </button>

        )}


        {/* LOGOUT */}

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>


      {/* REGISTERED EVENTS */}

      <div className="profile-events">

        <h3>Registered Events</h3>

        {events.length === 0 ? (

          <p>No registered events yet.</p>

        ) : (

          <div className="events-grid">

            {events.map((event)=>(

              <div key={event.id} className="profile-event-card">

                <h4>{event.title}</h4>

                <p>
                  {new Date(event.date).toLocaleDateString()}
                </p>

                <p>{event.location}</p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

};

export default Profile;