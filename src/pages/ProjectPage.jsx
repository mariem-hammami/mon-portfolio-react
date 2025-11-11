import React from "react";
import { useParams } from "react-router-dom";
import { projects } from "../data";

function ProjectPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) return <h2>Projet non trouvé </h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>{project.title}</h2>
      <img src={project.image} alt={project.title} width="400px" />
      <p style={{ marginTop: "20px" }}>{project.description}</p>
      <h4> Technologies utilisées:</h4>
      <ul>
        {project.technologies.map((tech, i) => (
          <li key={i}>{tech}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectPage;
