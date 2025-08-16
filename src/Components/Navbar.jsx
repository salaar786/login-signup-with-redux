
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: "#5b4cafff",
      color: "white",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    }}>
      
      <div style={{ fontSize: "22px", fontWeight: "bold" }}>
        <span role="img" aria-label="logo"></span> MyAuthApp
      </div>

      
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/login" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>
          Login
        </Link>
        <Link to="/signup" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>
          Signup
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
