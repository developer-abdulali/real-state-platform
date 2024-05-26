import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Footer from "./components/Footer/Footer";
import Contactme from "./components/Contactme/Contactme";
import Resume from "./components/Resume/Resume";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "bootstrap/dist/css/bootstrap.min.css";
import Loading from "./components/Loading/Loading";

function App() {
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {load ? (
        <Loading />
      ) : (
        <div className="App">
          <Navbar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contactme />} />
            <Route path="*" element={<Navigate to="/" />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
          <Footer />
        </div>
      )}
    </Router>
  );
}

export default App;
