import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data";

function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Mes Projets</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {projects.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              width: "300px",
              background: "white",
            }}
          >
            <img src={p.image} alt={p.title} width="100%" />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <Link to={`/project/${p.id}`}>Voir plus</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
