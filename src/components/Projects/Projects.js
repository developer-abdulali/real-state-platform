// import React, { useEffect } from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import ProjectCard from "./ProjectCards";
// import Particle from "../Particle";
// import nikeStore from "../../Assets/Projects/nikeStore.png";
// import charsCounter from "../../Assets/Projects/CharsCounter.png";
// import movieApp from "../../Assets/Projects/movieApp.png";
// import todoApp from "../../Assets/Projects/todoApp.png";
// import panaverseDao from "../../Assets/Projects/panaverseDao.png";
// import weatherApp from "../../Assets/Projects/weatherApp.png";
// import dubaiMovers from "../../Assets/Projects/dubaiMoverPackers.png";
// import digitalCal from "../../Assets/Projects/digitalCal.png";
// import gradingCal from "../../Assets/Projects/gradingCal.png";
// import Spotcate from "../../Assets/Projects/spotcate.png";
// import PizzaHut from "../../Assets/Projects/pizza-hut.png";
// import ChatApp from "../../Assets/Projects/chatApp.png";
// import AOS from "aos";
// import "aos/dist/aos.css";

// function Projects() {
//   useEffect(() => {
//     AOS.init(); // Initialize AOS
//   }, []);
//   return (
//     <Container
//       fluid
//       className="project-section"
//       data-aos-duration="1000"
//       data-aos-delay="100"
//     >
//       <Particle />
//       <Container
//         data-aos="fade-up"
//         data-aos-duration="1000"
//         data-aos-delay="100"
//       >
//         <h1 className="project-heading">
//           My Recent <strong className="purple">Works </strong>
//         </h1>
//         <p style={{ color: "white" }}>
//           Here are a few projects I've worked on recently.
//         </p>
//         <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
//           {/* Nike Shoes Store web app */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={nikeStore}
//               isBlog={false}
//               title="Nike Shoes Store"
//               ghLink="https://github.com/developer-abdulali/Nike-Store-App"
//               demoLink="https://nike-store-app.vercel.app/"
//             />
//           </Col>

//           {/* Pizza Hut web app  */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={PizzaHut}
//               isBlog={false}
//               title="Pizza Hut"
//               ghLink="https://github.com/developer-abdulali/Food-App"
//               demoLink="https://pizza-hut-xi.vercel.app/"
//             />
//           </Col>

//           {/* Spotcate site */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={Spotcate}
//               isBlog={false}
//               title="Spotcate"
//               ghLink="#"
//               demoLink="https://rental-website-psi.vercel.app/"
//             />
//           </Col>

//           {/* Dubai Movers Packers site */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={dubaiMovers}
//               isBlog={false}
//               title="Dubai Movers Packers"
//               ghLink="https://github.com/developer-abdulali/Dubai-Movers-Packers"
//               demoLink="https://dubaimoverspackers.info/"
//             />
//           </Col>

//           {/*   */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={ChatApp}
//               isBlog={false}
//               title="BlazeChatter Chat App"
//               ghLink="https://github.com/developer-abdulali/BlazeChatter-Chat-App"
//               demoLink="https://blaze-chatter.vercel.app/"
//             />
//           </Col>

//           {/* Movie App */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={movieApp}
//               isBlog={false}
//               title="Movie Land"
//               ghLink="https://github.com/developer-abdulali/Movie-Ap"
//               demoLink="https://movie-app-ab-ali.vercel.app/"
//             />
//           </Col>

//           {/* Panaverse App*/}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={panaverseDao}
//               isBlog={false}
//               title="Panaverse Dao"
//               ghLink="https://github.com/developer-abdulali/panaverse-dao"
//               demoLink="https://panaverse-dao.vercel.app/"
//             />
//           </Col>

//           {/* Weather App*/}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={weatherApp}
//               isBlog={false}
//               title="Weather App"
//               ghLink="https://github.com/developer-abdulali/Weather-App"
//               demoLink="https://weather-app-livid-tau.vercel.app/"
//             />
//           </Col>

//           {/* Charactors Counter */}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={charsCounter}
//               isBlog={false}
//               title="Charactors Counter"
//               ghLink="https://github.com/developer-abdulali/Charactors-counter-app"
//               demoLink="https://charactors-counter-app.vercel.app/"
//             />
//           </Col>

//           {/* Todo App*/}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={todoApp}
//               isBlog={false}
//               title="Todo App"
//               ghLink="https://github.com/developer-abdulali/Todo-App"
//               demoLink="https://todo-app-red-delta.vercel.app/"
//             />
//           </Col>

//           {/* Digital Calculator App*/}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={digitalCal}
//               isBlog={false}
//               title="Digital Calculator"
//               ghLink="https://github.com/developer-abdulali/Digital-Calculator"
//               demoLink="https://digital-calculator-psi.vercel.app/"
//             />
//           </Col>

//           {/* Grading Calculator App*/}
//           <Col md={4} className="project-card">
//             <ProjectCard
//               imgPath={gradingCal}
//               isBlog={false}
//               title="Grading Calculator"
//               ghLink="https://github.com/developer-abdulali/Grading-Calculator-app"
//               demoLink="https://grading-calculator-app.vercel.app/"
//             />
//           </Col>
//         </Row>
//       </Container>
//     </Container>
//   );
// }

// export default Projects;

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nikeStore from "../../Assets/Projects/nikeStore.png";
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
import AOS from "aos";
import "aos/dist/aos.css";

function Projects() {
  const [displayedProjects, setDisplayedProjects] = useState(9);

  useEffect(() => {
    AOS.init(); // Initialize AOS
  }, []);

  const showMoreProjects = () => {
    setDisplayedProjects(displayedProjects + 3);
  };

  const allProjects = [
    // nike store
    {
      imgPath: nikeStore,
      title: "Nike Shoes Store",
      ghLink: "https://github.com/developer-abdulali/Nike-Store-App",
      demoLink: "https://nike-store-app.vercel.app/",
    },
    // pizza hut
    {
      imgPath: PizzaHut,
      title: "Pizza Hut",
      ghLink: "https://github.com/developer-abdulali/Food-App",
      demoLink: "https://pizza-hut-xi.vercel.app/",
    },
    // spotcate
    {
      imgPath: Spotcate,
      title: "Spotcate",
      ghLink: "#",
      demoLink: "https://rental-website-psi.vercel.app/",
    },
    // dubai movers packers
    {
      imgPath: dubaiMovers,
      title: "Dubai Movers Packers",
      ghLink: "https://github.com/developer-abdulali/Dubai-Movers-Packers",
      demoLink: "https://dubaimoverspackers.info/",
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
    // panaverse dao
    {
      imgPath: panaverseDao,
      title: "Panaverse Dao",
      ghLink: "https://github.com/developer-abdulali/panaverse-dao",
      demoLink: "https://panaverse-dao.vercel.app/",
    },
    // weather app
    {
      imgPath:weatherApp,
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
