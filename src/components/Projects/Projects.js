import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nikeStore from "../../Assets/Projects/nikeStore.png";
import craftifySolution from "../../Assets/Projects/craftifySolution.png";
import charsCounter from "../../Assets/Projects/CharsCounter.png";
import movieApp from "../../Assets/Projects/movieApp.png";
import todoApp from "../../Assets/Projects/todoApp.png";
import panaverseDao from "../../Assets/Projects/panaverseDao.png";
import weatherApp from "../../Assets/Projects/weatherApp.png";
import dubaiMovers from "../../Assets/Projects/dubaiMoverPackers.png";
import digitalCal from "../../Assets/Projects/digitalCal.png";
import gradingCal from "../../Assets/Projects/gradingCal.png";
import Spotcate from "../../Assets/Projects/spotcate.png";
import PizzaHut from "../../Assets/Projects/pizza-hut.png";
import ChatApp from "../../Assets/Projects/chatApp.png";
import Movix from "../../Assets/Projects/movix.png";
import QRCodeGenerator from "../../Assets/Projects/qr-code-generator.png";
import CodeSnap from "../../Assets/Projects/codeSnap.png";
import AOS from "aos";
import "aos/dist/aos.css";

function Projects() {
  const [displayedProjects, setDisplayedProjects] = useState(9);

  useEffect(() => {
    document.title = "Abdul Ali | My Recent Works";
    AOS.init();
  }, []);

  const showMoreProjects = () => {
    setDisplayedProjects(displayedProjects + 3);
  };

  const allProjects = [
    {
      imgPath: Movix,
      title: "Movix",
      ghLink: "https://github.com/developer-abdulali/Movix",
      demoLink: "https://moviemovixapp.netlify.app/",
    },
    // nike store
    {
      imgPath: nikeStore,
      title: "Nike Shoes Store",
      ghLink: "https://github.com/developer-abdulali/Nike-Store-App",
      demoLink: "https://nike-store-app.vercel.app/",
    },
    // code snap
    {
      imgPath: CodeSnap,
      title: "CodeSnap (code to image)",
      ghLink: "https://github.com/developer-abdulali/code-to-img-app",
      demoLink: "https://snap-code-six.vercel.app/",
    },
    // QR code generator
    {
      imgPath: QRCodeGenerator,
      title: "QR Code Generator",
      ghLink: "https://github.com/developer-abdulali/qr-code-generator.git",
      demoLink: "https://qr-code-generator-lac.vercel.app/",
    },
    // craftifySolution
    // {
    //   imgPath: craftifySolution,
    //   title: "Craftify Solution",
    //   ghLink: "#",
    //   demoLink: "https://craftify-solutions.vercel.app/",
    // },
    // spotcate
    // {
    //   imgPath: Spotcate,
    //   title: "Spotcate",
    //   ghLink: "#",
    //   demoLink: "https://rental-website-psi.vercel.app/",
    // },

    // dubai movers packers
    {
      imgPath: dubaiMovers,
      title: "Dubai Movers Packers",
      ghLink: "#",
      demoLink: "https://dubai-movers-packers.vercel.app/",
    },

    // panaverse dao
    {
      imgPath: panaverseDao,
      title: "Panaverse Dao",
      ghLink: "https://github.com/developer-abdulali/panaverse-dao",
      demoLink: "https://panaverse-dao.vercel.app/",
    },
    // pizza hut
    {
      imgPath: PizzaHut,
      title: "Pizza Hut",
      ghLink: "https://github.com/developer-abdulali/Food-App",
      demoLink: "https://pizza-hut-xi.vercel.app/",
    },

    // chat app
    {
      imgPath: ChatApp,
      title: "BlazeChatter Chat App",
      ghLink: "https://github.com/developer-abdulali/BlazeChatter-Chat-App",
      demoLink: "https://blaze-chatter.vercel.app/",
    },
    // movie land
    {
      imgPath: movieApp,
      title: "Movie Land",
      ghLink: "https://github.com/developer-abdulali/Movie-Ap",
      demoLink: "https://movie-app-ab-ali.vercel.app/",
    },

    // weather app
    {
      imgPath: weatherApp,
      title: "Weather App",
      ghLink: "https://github.com/developer-abdulali/Weather-App",
      demoLink: "https://weather-app-livid-tau.vercel.app/",
    },
    // charactors counter app
    {
      imgPath: charsCounter,
      title: "Charactors Counter",
      ghLink: "https://github.com/developer-abdulali/Charactors-counter-app",
      demoLink: "https://charactors-counter-app.vercel.app/",
    },
    // todo app
    {
      imgPath: todoApp,
      title: "Todo App",
      ghLink: "https://github.com/developer-abdulali/Todo-App",
      demoLink: "https://todo-app-red-delta.vercel.app/",
    },
    // digital calculator
    {
      imgPath: digitalCal,
      title: "Digital Calculator",
      ghLink: "https://github.com/developer-abdulali/Digital-Calculator",
      demoLink: "https://digital-calculator-psi.vercel.app",
    },
    // grading calculator
    {
      imgPath: gradingCal,
      title: "Grading Calculator",
      ghLink: "https://github.com/developer-abdulali/Grading-Calculator-app",
      demoLink: "https://grading-calculator-app.vercel.app/",
    },
  ];

  const visibleProjects = allProjects.slice(0, displayedProjects);

  return (
    <Container
      fluid
      className="project-section"
      data-aos-duration="1000"
      data-aos-delay="100"
    >
      <Particle />
      <Container
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {visibleProjects.map((project, index) => (
            <Col md={4} className="project-card" key={index}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={false}
                title={project.title}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
        {displayedProjects < allProjects.length && (
          <Row style={{ justifyContent: "center" }}>
            <Col md={12} className="text-center">
              <Button onClick={showMoreProjects}>See More</Button>
            </Col>
          </Row>
        )}
      </Container>
    </Container>
  );
}

export default Projects;
