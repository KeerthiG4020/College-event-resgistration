import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const events = [
    "Dance Competition",
    "Singing Contest",
    "Drama Performance",
    "Essay Writing",
    "Painting Competition",
    "Quiz Competition",
    "Photography Contest",
    "Short Film Festival",
    "Debate Competition"
  ];

  const departments = [
    "BA English",
    "BA Tamil",
    "B.Com",
    "B.Sc Computer Science",
    "BBA",
    "BCA"
  ];

  return (
    <div>

      {/* HERO SECTION */}
      <div style={heroStyle}>
        <h1>JK Arts College</h1>
        <p>Sports & Cultural Celebration 2026</p>

        <button style={heroBtn} onClick={() => navigate("/login")}>
          Register Now
        </button>
      </div>

      {/* EVENTS BOX */}
      <div style={boxStyle}>
        <h2 style={titleStyle}>Upcoming Events</h2>

        <div style={eventGrid}>
          {events.map((event, index) => (
            <div key={index} style={eventCard}>
              {event}

              <button
                style={eventBtn}
                onClick={() => navigate("/login")}
              >
                Register
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* DEPARTMENTS BOX */}
      <div style={boxStyle}>
        <h2 style={titleStyle}>Departments</h2>

        <ul style={deptList}>
          {departments.map((dept, index) => (
            <li key={index} style={deptItem}>
              {dept}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};


/* HERO */

const heroStyle = {
  textAlign: "center",
  padding: "80px 20px",
  color: "white",
  background:
    'linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url("https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200")',
  backgroundSize: "cover",
  backgroundPosition: "center"
};

const heroBtn = {
  marginTop: "20px",
  padding: "12px 30px",
  borderRadius: "25px",
  border: "none",
  background: "#f39c12",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold"
};


/* BOX STYLE */

const boxStyle = {
  maxWidth: "900px",
  margin: "25px auto",
  padding: "20px",
  background: "rgba(255,255,255,0.95)",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "20px"
};


/* EVENTS GRID */

const eventGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))",
  gap: "10px"
};

const eventCard = {
  background: "#fff",
  padding: "18px",
  borderRadius: "10px",
  textAlign: "center",
  boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  minHeight: "110px"
};

const eventBtn = {
  marginTop: "8px",
  padding: "5px 15px",
  fontSize: "0.8rem",
  border: "none",
  background: "#007bff",
  color: "#fff",
  borderRadius: "5px",
  cursor: "pointer"
};


/* DEPARTMENT LIST */

const deptList = {
  listStyle: "none",
  padding: 0
};

const deptItem = {
  padding: "10px",
  marginBottom: "8px",
  background: "#fff",
  borderRadius: "6px",
  textAlign: "center",
  boxShadow: "0 3px 8px rgba(0,0,0,0.05)"
};

export default Home;