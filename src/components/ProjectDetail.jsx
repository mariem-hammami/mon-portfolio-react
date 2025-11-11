import React from "react";
import { useParams } from "react-router-dom";
import { projects } from "../data";


function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  // Sécurité : vérifier si le projet existe
  if (!project) {
    return <h2>Projet introuvable </h2>;
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{project.title}</h1>
      <img
        src={project.image}
        alt={project.title}
        style={{ width: "60%", borderRadius: "10px", margin: "20px 0" }}
      />
      <p>{project.description}</p>

      {/* Vérifie avant d'utiliser .join */}
      {project.technologies && project.technologies.length > 0 && (
        <p>
          <strong>Technologies :</strong> {project.technologies.join(", ")}
        </p>
      )}

      <a href={project.link} target="_blank" rel="noopener noreferrer">
         Voir sur GitHub
      </a>
    </div>
  );
}

export default ProjectDetail;
