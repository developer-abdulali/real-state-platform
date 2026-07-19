import { landingPageStyles as styles } from "../../assets/dummyStyles";
import CategorySection from "../../components/category-section";
import FeatureCollection from "../../components/feature-collection";
import FeaturesSection from "../../components/features-section";
import Footer from "../../components/footer";
import HeroSection from "../../components/hero-section";
import HowItWorks from "../../components/how-it-works";
import Navbar from "../../components/navbar";

const HomePage = () => {
  return (
    <div className={styles.bgMain}>
      <Navbar />
      <HeroSection />
      <CategorySection />
      <FeaturesSection />
      <HowItWorks />
      <FeatureCollection />
      <Footer />
    </div>
  );
};

export default HomePage;
