import React from "react";
import "./About.css";
import Footer from "./footer";
import profileImage from "../assets/About.png";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="about-container">
          <div className="about-text">
            <h2>About Me</h2>

            <p>
              

Hello, I’m Tchaako Freedy, a passionate Full Stack Developer with a strong focus on building modern, scalable, and high-performance applications.

I have hands-on experience with a wide range of technologies, including React, Node.js, Java, PHP, Flutter, React Native, Spring Boot, Laravel, and Python, and I also design and develop ERP solutions using Odoo.

My goal is to transform ideas into efficient, intuitive, and impactful digital solutions for the web, mobile platforms, and businesses, while continuously learning and adapting to new technologies.
            </p>

            <p>
              Mon objectif est de transformer les idées en applications
              performantes et intuitives pour le web, le mobile et les
              entreprises.
            </p>

            <div className="about-buttons">
              <a href="/projects" className="btn-primary">
                Voir mes projets
              </a>
              <a href="/contact" className="btn-secondary">
                Me contacter
              </a>
              <a href="/assets/Resume.pdf" download>
  Download Resume
</a>

            </div>
          </div>

          
          <div className="about-image">
            <img src={profileImage} alt="Tchaako Freedy" />
          </div>
         
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
