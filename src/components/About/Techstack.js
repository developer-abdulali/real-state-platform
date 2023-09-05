import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { ImHtmlFive } from "react-icons/im";
import { DiCss3, DiJavascript1, DiReact } from "react-icons/di";
import {
  SiNextdotjs,
  SiFirebase,
  SiBootstrap,
  SiTailwindcss,
  SiMui,
} from "react-icons/si";
import AOS from "aos";
import "aos/dist/aos.css";

import { SiTypescript } from "react-icons/si";

function Techstack() {
  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <Row
      style={{ justifyContent: "center", paddingBottom: "50px" }}
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay="100"
    >
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <ImHtmlFive />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <DiCss3 />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <DiJavascript1 />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiTypescript />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <DiReact />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiNextdotjs />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiBootstrap />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiTailwindcss />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiFirebase />
      </Col>
      <Col
        xs={4}
        md={2}
        className="tech-icons"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <SiMui />
      </Col>
    </Row>
  );
}

export default Techstack;
