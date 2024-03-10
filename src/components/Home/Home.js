import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import AOS from "aos";
import "aos/dist/aos.css";

function Home() {
  useEffect(() => {
    document.title = "Abdul Ali | Portfolio";
    AOS.init();
  }, []);
  return (
    <section>
      <Container
        fluid
        className="home-section"
        id="home"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="100"
      >
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> ABDUL ALI</strong>
              </h1>

              {/* Type div start */}
              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
              {/* Type div end */}
            </Col>
            {/* hero section img div start */}
            <Col md={5} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
            {/* hero section img div end */}
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
