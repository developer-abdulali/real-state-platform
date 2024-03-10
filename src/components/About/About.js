import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
  useEffect(() => {
    document.title = "Abdul Ali | Who I am";
    AOS.init();
  }, []);
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row
          style={{ justifyContent: "center", padding: "10px" }}
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="100"
        >
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img"
          >
            <img src={laptopImg} alt="about" className="img-fluid" />
          </Col>
        </Row>
        <h1
          className="project-heading"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="100"
        >
          Professional <strong className="purple">Skillset </strong>
        </h1>

        <Techstack />

        <h1
          className="project-heading"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="100"
        >
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />
      </Container>
    </Container>
  );
}

export default About;
