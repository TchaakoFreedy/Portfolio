import React from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";
import Saveat from "../assets/logo-bg.png";
import Joana from "../assets/project.jpeg";
import Footer from "./footer";

// Données des projets avec description
const projectsData = [
  { 
    id: 1, 
    title: "Saveat", 
    image: Saveat, 
    description: "Application pour gérer et optimiser vos achats alimentaires." 
  },
  { 
    id: 2, 
    title: "Projet 2", 
    image: Joana,
    description: "Description courte pour le projet 2." 
  },
  { 
    id: 3, 
    title: "Projet 3", 
    image: Saveat,
    description: "Description courte pour le projet 3." 
  },
  { 
    id: 4, 
    title: "Projet 4", 
    image: Saveat,
    description: "Description courte pour le projet 4." 
  },
];

const Projects = () => {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/projects/${id}`); // redirige vers la page détail
  };

  return (
    <>
    <section className="projects" id="projects">
      <h2>Mes Projets</h2>
      <div className="projects-container">
        {projectsData.map((project) => (
          <div key={project.id} className="project-box">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <button 
              className="btn-primary"
              onClick={() => handleClick(project.id)}
            >
              View More Details
            </button>
          </div>
        ))}
      </div>
    </section>
    <Footer />
    </>
  );
};

export default Projects;
