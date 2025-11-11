import React from "react";
import { Link } from "react-router-dom";

function Navbar({ onLogout }) {
  return (
    <nav>
      <h3>Portfolio Mariem Hammami</h3>
      <div>
        <Link to="/home">Accueil</Link>
        <Link to="/projects">Projets</Link>
        <Link to="/contact">Contact</Link>
        <button
          onClick={onLogout}
          style={{
            marginLeft: "1rem",
            background: "white",
            color: "#007bff",
            border: "none",
            padding: "5px 10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
