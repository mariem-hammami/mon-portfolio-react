import React from "react";
import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px",
        width: "280px",
        background: "white",
        textAlign: "center",
      }}
    >
      <img
        src={project.image}
        alt={project.title}
        width="100%"
        style={{ borderRadius: "8px" }}
      />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <Link to={`/project/${project.id}`}>Voir plus</Link>
    </div>
  );
}

export default ProjectCard;
