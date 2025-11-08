import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken"); // check if user is logged in

  return (
    <header
      style={{
        backgroundColor: "#0056b3",
        color: "white",
        padding: "15px 170px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>🛍️ ProductApp</h2>

      <nav>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "20px",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                color: isActive ? "#ffd700" : "white",
                textDecoration: "none",
              })}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              style={({ isActive }) => ({
                color: isActive ? "#ffd700" : "white",
                textDecoration: "none",
              })}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/service"
              style={({ isActive }) => ({
                color: isActive ? "#ffd700" : "white",
                textDecoration: "none",
              })}
            >
              Service
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              style={({ isActive }) => ({
                color: isActive ? "#ffd700" : "white",
                textDecoration: "none",
              })}
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/product"
              style={({ isActive }) => ({
                color: isActive ? "#ffd700" : "white",
                textDecoration: "none",
              })}
            >
              Product
            </NavLink>
          </li>
          {/* {!isLoggedIn && (
            <li>
              <NavLink
                to="/login"
                style={({ isActive }) => ({
                  color: isActive ? "#ffd700" : "white",
                  textDecoration: "none",
                })}
              >
                Blog
              </NavLink>
            </li>
          )} */}
          {isLoggedIn && (
            <>
              <li>
                <NavLink
                  to="/add"
                  style={({ isActive }) => ({
                    color: isActive ? "#ffd700" : "white",
                    textDecoration: "none",
                  })}
                >
                  Add Product
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/add"
                  style={({ isActive }) => ({
                    color: isActive ? "#ffd700" : "white",
                    textDecoration: "none",
                  })}
                >
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/logout"
                  style={({ isActive }) => ({
                    color: isActive ? "#ffd700" : "white",
                    textDecoration: "none",
                  })}
                >
                  Logout
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
