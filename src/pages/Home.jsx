import React from "react";

function Home() {
  return (
    <div style={{ textAlign: "center", padding: "50px", backgroundColor: "#f9f9f9" }}>
      <h1>Bienvenue sur le Portfolio de Mariem Hammami </h1>

      <img
        src="images/photo.jpg.png"
        alt="Mariem Hammami"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          marginTop: "20px",
          objectFit: "cover",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
        }}
      />

      <div style={{ marginTop: "30px" }}>
        <h3> Étudiante en 3ème année Licence Informatique de Gestion</h3>
        <h4>Spécialité : Business Intelligence</h4>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h3> Compétences</h3>
        <ul
          style={{
            listStyle: "none",
            marginTop: "20px",
            lineHeight: "2",
            display: "inline-block", // pour bien centrer la liste
            textAlign: "left", // pour aligner les puces à gauche
            backgroundColor: "white",
            padding: "20px 40px",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <li> React & JavaScript</li>
          <li> HTML / CSS</li>
          <li> SQL / Power BI</li>
          <li> Python (analyse de données)</li>
          <li> Git / GitHub</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
