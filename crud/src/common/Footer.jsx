import React from "react";

const Footer = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken"); // Check if user is logged in

  return (
    <footer
      style={{
        backgroundColor: "#0056b3",
        color: "white",
        textAlign: "center",
        padding: "20px 10px",
        position: "fixed",
        bottom: 0,
        width: "100%",
        boxShadow: "0 -2px 5px rgba(0,0,0,0.2)",
      }}
    >
      {/* Always show this */}
      <p style={{ margin: 0 }}>
        &copy; {new Date().getFullYear()} ProductApp. All rights reserved.
      </p>

      {/* Links for all users */}
      <div style={{ marginTop: "5px" }}>
        <a
          href="/about"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          About
        </a>
        |
        <a
          href="/contact"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Contact
        </a>
      </div>

      {/* Extra links/details only for logged-in users */}
      {isLoggedIn && (
        <div style={{ marginTop: "5px" }}>
          <a
            href="/dashboard"
            style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
          >
            Dashboard
          </a>
          |
          <a
            href="/profile"
            style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
          >
            Profile
          </a>
          |
          <a
            href="/settings"
            style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
          >
            Settings
          </a>
        </div>
      )}
    </footer>
  );
};

export default Footer;
