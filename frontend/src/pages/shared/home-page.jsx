import { landingPageStyles as styles } from "../../assets/dummyStyles";
import CategorySection from "../../components/home/category-section";
import FeatureCollection from "../../components/home/feature-collection";
import FeaturesSection from "../../components/home/features-section";
import Footer from "../../components/common/footer";
import HeroSection from "../../components/home/hero-section";
import HowItWorks from "../../components/home/how-it-works";
import Navbar from "../../components/navigation/navbar";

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
