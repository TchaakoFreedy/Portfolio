import React, { useState, useEffect } from "react";
import "./Hero.css";
import moiImage from "../assets/profile.jpeg";
import { useNavigate } from "react-router-dom";
import Footer from "./footer";
import Flutter from "../assets/flutter.jpg";
import Laravel from "../assets/laravel.png";
import Node from "../assets/nodejs.png";
import ReactLogo from "../assets/react.png";
import odoo from "../assets/odoo.jpg";
import python from "../assets/python.png";
import spring from "../assets/springboot.png";
import Javascript from "../assets/javascript.jpg";

const Hero = () => {
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate("/projects");
  };

  const goToContact = () => {
    navigate("/contact");
  };

  const typingLines = [
    "PASSIONATED FULL STACK DEVELOPER. SOFTWARE ENGINEER.",
    "TRANSFORMING IDEAS INTO DIGITAL REALITY.",
    "WELCOME TO MY PORTFOLIO."
  ];

  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentChar, setCurrentChar] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    if (currentLine < typingLines.length) {
      if (currentChar <= typingLines[currentLine].length) {
        const timeout = setTimeout(() => {
          const newLine = typingLines[currentLine].slice(0, currentChar);
          setDisplayedLines(prev => {
            const updated = [...prev];
            updated[currentLine] = newLine;
            return updated;
          });
          setCurrentChar(prev => prev + 1);
        }, 50);
        return () => clearTimeout(timeout);
      } else {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }
    }
  }, [currentChar, currentLine]);

  const educationLevels = [
    {
      title: "SOFTWARE ENGINEER DEGREE",
      school: "IAI (INSTITUT AFRICAIN D'INFORMATIQUE) (2022 - 2025)",
      description: "Training focused on the development of web and mobile applications."
    },
    {
      title: "DTS (DIPLOME DE TECHNICIEN SUPERIEUR) IN COMPUTER SCIENCE",
      school: "iAI (INSTITUT AFRICAIN D'INFORMATIQUE) (2023 - 2024)",
      description: "A technical training program focused on system analysis and database management."
    },
    {
      title: "GCE ADVANCED LEVELS",
      school: "TSIMI EVOUNA BILINGUE HIGH SCHOOL (2021 - 2022)",
      description: "Advanced secondary education providing a strong foundation in analytical thinking, mathematics, and problem-solving skills."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1 className="giant-text">Tchaako Freedy</h1>
          <div className="typing-container">
            {displayedLines.map((line, index) => (
              <p key={index}>
                {line}
                <span className="cursor">
                  {currentLine === index && currentChar <= typingLines[index].length ? "|" : ""}
                </span>
              </p>
            ))}
          </div>
          <div className="hero-buttons">
            <button onClick={goToProjects} className="btn-primary">
              Voir mes projets
            </button>
            <button onClick={goToContact} className="btn-secondary">
              Me contacter
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src={moiImage} alt="Freedy Tchaako" />
        </div>
      </section>

      {/* Education Section */}
      <section className="education" id="education">
        <div className="education-container">
          <h1>Education</h1>
          <p>
              My education has played a major role in shaping my skills as a Full Stack Developer.
  Through structured learning and hands-on projects, I have built solid technical
  expertise and a passion for creating impactful digital solutions.
          </p>

          <div className="education-cards">
            {educationLevels.map((edu, index) => (
              <div key={index} className="education-card">
                <h2 className="edu-title">{edu.title}</h2>
                <h3 className="edu-school">{edu.school}</h3>
                <p className="edu-description">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Skills Section */}
      <section className="skills" id="skills">
  <h1 className="section-title">Skills</h1>

  <div className="skills-slider">
    <div className="skills-track">
      {[
        { name: "React", img: ReactLogo },
        { name: "Node.js", img: Node },
        { name: "JavaScript", img: Javascript },
        { name: "Laravel", img: Laravel },
        { name: "Spring Boot", img: spring },
        { name: "Flutter", img: Flutter },
        { name: "Python", img: python },
        { name: "Odoo", img: odoo },
      ].concat(
        [
          { name: "React", img: ReactLogo },
          { name: "Node.js", img: Node },
          { name: "JavaScript", img: Javascript },
          { name: "Laravel", img: Laravel },
          { name: "Spring Boot", img: spring },
          { name: "Flutter", img: Flutter },
          { name: "Python", img: python },
          { name: "Odoo", img: odoo },
        ]
      ).map((skill, index) => (
        <div className="skill-card" key={index}>
          <img src={skill.img} alt={skill.name} />
          <span>{skill.name}</span>
        </div>
      ))}
    </div>
  </div>
</section>

        {/* Contact Section */}
<section className="contact" id="contact">
  <h1 className="section-title">Get in Touch</h1>

  <div className="contact-container">
    {/* Left: Contact Form */}
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" rows="5" required></textarea>
      <button type="submit" className="btn-primary">
        Send Message
      </button>
    </form>

    {/* Right: Personal Info */}
    <div className="contact-info">
      <h2>Contact Information</h2>
      <p><strong>Name:</strong> Tchaako Tientcheu Freedy Bertrand</p>
      <p><strong>Role:</strong> Full Stack Developer</p>
      <p><strong>Email:</strong> tchaakofreedy8@gmail.com</p>
      <p><strong>TEL:</strong> (+237) 690-789-536</p>
      <p><strong>Location:</strong> Cameroon</p>

      <div className="contact-socials">
        <a href="#" target="_blank">LinkedIn</a>
        <a href="#" target="_blank">GitHub</a>
        <a href="#" target="_blank">Twitter</a>
      </div>
    </div>
  </div>
</section>

 <Footer />

    </>
  );
 
};


export default Hero;
