import React from "react";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <header
        style={{
          backgroundColor: "#222",
          color: "white",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h1>Sridharan S</h1>
        <p>ECE Student | Frontend Developer | React Enthusiast</p>
      </header>

      {/* About */}
      <section style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2>About Me</h2>
        <p>
          Hi! I'm Sridharan, an Electronics and Communication Engineering
          student passionate about web development and modern technologies. I
          enjoy building responsive and user-friendly applications using React.
        </p>
      </section>

      {/* Skills */}
      <section
        style={{
          padding: "40px 20px",
          backgroundColor: "#fff",
          textAlign: "center",
        }}
      >
        <h2>Skills</h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>C Programming</span>
          <span>Data Structures</span>
        </div>
      </section>

      {/* Projects */}
      <section style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2>Projects</h2>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            margin: "15px auto",
            maxWidth: "500px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Attendance Management System</h3>
          <p>
            A React-based application for marking and managing student
            attendance.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "20px",
            margin: "15px auto",
            maxWidth: "500px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Personal Portfolio</h3>
          <p>
            A responsive portfolio website showcasing skills, projects, and
            contact details.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section
        style={{
          padding: "40px 20px",
          backgroundColor: "#fff",
          textAlign: "center",
        }}
      >
        <h2>Contact</h2>
        <p>Email: sridharan@example.com</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#222",
          color: "white",
          textAlign: "center",
          padding: "15px",
        }}
      >
        <p>© 2026 Sridharan S. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;