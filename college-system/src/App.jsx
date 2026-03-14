import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RegisterEvent from "./pages/RegisterEvent";

const Footer = () => (
  <footer style={{ background: "#1a1a1a", color: "#fff", padding: "40px 20px", marginTop: "auto" }}>
    <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "20px" }}>
      <div>
        <h3 style={{ color: "#007bff" }}>JK Arts College</h3>
        <p>Providing Excellence in Education<br />and Cultural Arts since 1995.</p>
      </div>

      <div>
        <h4>Contact Info</h4>
        <p>Email: info@jkcollege.edu<br />Phone: +91 98765 43210</p>
      </div>
    </div>

    <hr style={{ borderColor: "#333", margin: "20px 0" }} />

    <p style={{ textAlign: "center", fontSize: "14px", color: "#888" }}>
      © 2026 JK Arts College. All Rights Reserved.
    </p>
  </footer>
);

function App() {
  return (
    <Router>
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        {/* NAVBAR */}
        <nav style={{ background: "#2c3e50", padding: "15px 50px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
          <h2 style={{ margin: 0 }}>JK College</h2>

          <div style={{ display: "flex", gap: "20px" }}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/about" style={linkStyle}>About</Link>
            <Link to="/signup" style={linkStyle}>Signup</Link>
          </div>
        </nav>

        {/* MAIN CONTENT WITH GLOBAL BACKGROUND */}
        <main
          style={{
            flex: 1,
            backgroundImage:
              "url('https://media.istockphoto.com/id/1365550676/photo/map-of-india-on-digital-display.jpg?b=1&s=612x612&w=0&k=20&c=IL_FldfO4PSE4Qcd2VDAFRH1hXkqD-j_Xouhv4uI038=')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            padding: "20px"
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterEvent />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "bold"
};

export default App;