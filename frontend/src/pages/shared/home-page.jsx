import React from "react";
import { landingPageStyles as styles } from "../../assets/dummyStyles";
import Navbar from "../../components/common/navbar";
import HeroSection from "../../components/common/hero-section";

const HomePage = () => {
  return (
    <div className={styles.bgMain}>
      <Navbar />
      <HeroSection />
    </div>
  );
};

export default HomePage;
