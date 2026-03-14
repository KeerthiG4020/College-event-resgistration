import React from "react";

const sportsGallery = [
  { id: 1, title: "Cricket Tournament", url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600" },
  { id: 2, title: "Football Championship", url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600" },
  { id: 3, title: "Volleyball Championship", url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMsKtYPEM87AHTC0pWU9HRlFLVHECgN4Y0d9c54gAMVtBOVCJ8_6k_fJ_cbic3" },
  
];

const culturalGallery = [
  { id: 5, title: "Classical Dance", url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600" },
  { id: 6, title: "Music Concert", url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600" },
  { id: 7, title: "Stage Drama", url: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600" },
  { id: 8, title: "Painting Competition", url: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600" }
];

const About = () => {
  return (
    <div style={{ maxWidth: "1100px", margin: "40px auto", padding: "20px" }}>

      {/* FIRST BOX - Vision & Mission */}
      <div style={boxStyle}>
        <h1 style={{ textAlign: "center", color: "#007bff" }}>About JK Arts College</h1>

        <div style={visionGrid}>
          <div style={visionBox}>
            <h3>Our Vision</h3>
            <p>
              To empower students through holistic education and foster
              innovation, creativity, and ethical leadership.
            </p>
          </div>

          <div style={visionBox}>
            <h3>Our Mission</h3>
            <p>
              To provide quality education and create opportunities for
              students to excel in academics, arts, and sports.
            </p>
          </div>
        </div>
      </div>

      {/* SECOND BOX - Sports & Cultural */}
      <div style={{ ...boxStyle, marginTop: "40px" }}>

        {/* Sports */}
        <h2 style={sectionTitle}>Sports Highlights</h2>
        <div style={gridStyle}>
          {sportsGallery.map((img) => (
            <div key={img.id} style={cardStyle}>
              <img src={img.url} alt={img.title} style={imgStyle} />
              <div style={labelStyle}>{img.title}</div>
            </div>
          ))}
        </div>

        {/* Cultural */}
        <h2 style={{ ...sectionTitle, marginTop: "40px" }}>Cultural Vibrations</h2>
        <div style={gridStyle}>
          {culturalGallery.map((img) => (
            <div key={img.id} style={cardStyle}>
              <img src={img.url} alt={img.title} style={imgStyle} />
              <div style={labelStyle}>{img.title}</div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};


/* Styles */

const boxStyle = {
  background: "#fff",
  padding: "40px",
  borderRadius: "15px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
};

const visionGrid = {
  display: "flex",
  gap: "30px",
  flexWrap: "wrap",
  marginTop: "20px"
};

const visionBox = {
  flex: 1,
  minWidth: "300px",
  background: "#f8f9fa",
  padding: "25px",
  borderRadius: "10px"
};

const sectionTitle = {
  fontSize: "2rem",
  color: "#2c3e50",
  marginBottom: "20px",
  borderBottom: "3px solid #f39c12",
  display: "inline-block",
  paddingBottom: "5px"
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
  gap: "25px"
};

const cardStyle = {
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const imgStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover"
};

const labelStyle = {
  padding: "10px",
  fontWeight: "bold",
  textAlign: "center"
};

export default About;