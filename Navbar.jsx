import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import "./src/components/"

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-logo">SafeCity</div>

      <ul className="navbar-links">
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">Dashboard</Link>
        </li>
        <li className={location.pathname === "/live" ? "active" : ""}>
          <Link to="/live">Live</Link>
        </li>
        <li className={location.pathname === "/alert" ? "active" : ""}>
          <Link to="/alert">Alert</Link>
        </li>
        <li className={location.pathname === "/ambulance" ? "active" : ""}>
          <Link to="/ambulance">Ambulance</Link>
        </li>
        <li className={location.pathname === "/history" ? "active" : ""}>
          <Link to="/history">History</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
