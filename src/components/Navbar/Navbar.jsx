import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/Lumen logo.png"; // adjust path as needed
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  // Only user role considered here
  const [role, setRole] = useState("user");

  useEffect(() => {
    // Ensure role is always "user" in this component
    localStorage.setItem("role", "user");
  }, []);

  return (
    <nav>
      <div className="logo" onClick={() => navigate("/")}>
        <img src={logo} alt="Lumen Logo" className="logo-image" />
        Subscription System
      </div>

      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/plans">Plans</Link></li>
        <li><Link to="/manage-subscription">Manage</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;