import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProjectDetail.css";

// Données des projets avec images en ligne
const projectsData = [
  {
    id: 1,
    title: "Projet 1",
    description: "Description détaillée du projet 1",
    image: "https://via.placeholder.com/600x300?text=Projet+1"
  },
  {
    id: 2,
    title: "Projet 2",
    description: "Description détaillée du projet 2",
    image: "https://via.placeholder.com/600x300?text=Projet+2"
  },
  {
    id: 3,
    title: "Projet 3",
    description: "Description détaillée du projet 3",
    image: "https://via.placeholder.com/600x300?text=Projet+3"
  },
  {
    id: 4,
    title: "Projet 4",
    description: "Description détaillée du projet 4",
    image: "https://via.placeholder.com/600x300?text=Projet+4"
  }
];

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === parseInt(id));

  if (!project) return <div>Projet introuvable</div>;

  return (
    <section className="project-detail">
      <button className="btn-back" onClick={() => navigate("/projects")}>
        ← Retour aux projets
      </button>
      <h2>{project.title}</h2>
      <img src={project.image} alt={project.title} />
      <p>{project.description}</p>
    </section>
  );
};

export default ProjectDetail;
