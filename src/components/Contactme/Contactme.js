import React, { useEffect, useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contactme = () => {
  useEffect(() => {
    document.title = "Abdul Ali | Contact";
    AOS.init();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("subject", subject);
    formData.append("message", message);

    try {
      const response = await fetch(
        "https://getform.io/f/78efd669-a552-46bf-93d7-b41a763569f5",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        toast.success("Form submitted successfully!");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Failed to submit the form. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("An error occurred:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      className="py-2"
      data-aos="fade-up"
      data-aos-duration="1000"
      data-aos-delay="100"
    >
      <ToastContainer />
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <h2 className="contactUs">Contact</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="name">
              <Form.Label className="namelabel">Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Full Name"
                id="Input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group controlId="email">
              <Form.Label className="emaillabel">Email</Form.Label>
              <Form.Control
                type="email"
                id="Input"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group controlId="subject">
              <Form.Label className="subjectlabel">Subject</Form.Label>
              <Form.Control
                type="text"
                id="Input"
                placeholder="Enter your subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group controlId="message">
              <Form.Label className="msglabel">Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={message}
                id="Input"
                placeholder="Type your message"
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </Form.Group>

            <div className="btn">
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? "Loading..." : "Submit"}
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Contactme;
