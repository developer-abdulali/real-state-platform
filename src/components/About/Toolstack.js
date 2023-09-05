import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiSlack,
  SiVercel,
  SiMacos,
  SiGithub,
  SiNetlify,
} from "react-icons/si";

function Toolstack() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiGithub />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiMacos />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiVisualstudiocode />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiPostman />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiSlack />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiVercel />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiNetlify />
      </Col>
    </Row>
  );
}

export default Toolstack;
