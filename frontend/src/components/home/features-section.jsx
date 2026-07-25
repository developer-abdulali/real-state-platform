import {
  HiCurrencyDollar,
  HiLightningBolt,
  HiShieldCheck,
  HiVideoCamera,
} from "react-icons/hi";
import { landingPageStyles as styles } from "../../assets/dummyStyles";

const FeaturesSection = () => {
  const features = [
    {
      title: "Verified Trust",
      desc: "Every listing is strictly audited for ownership, condition, and legality.",
      icon: <HiShieldCheck size={24} />,
    },
    {
      title: "Smart Search",
      desc: "Our AI-driven algorithms help you find the best matches based on preferences.",
      icon: <HiLightningBolt size={24} />,
    },
    {
      title: "Best Value",
      desc: "Direct-from-owner listings and zero-commission options to ensure competitive prices.",
      icon: <HiCurrencyDollar size={24} />,
    },
    {
      title: "Virtual Tours",
      desc: "High-definition 3D tours allow you to experience the property from home.",
      icon: <HiVideoCamera size={24} />,
    },
  ];
  return (
    <div className={styles.featuredSection}>
      <div className={styles.featuresContainer}>
        <div className={styles.featuresList}>
          {features.map((f, i) => (
            <div
              key={i}
              className={styles.featureCard}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.featureIconWrapper}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.featuresContent}>
          <h2 className={styles.featuresHeading}>
            Why RealEstate <br />
            is the <span className={styles.textGradient}>Preferred Choice</span>
          </h2>
          <p className={styles.featuresSubtext}>
            We've reinvented the property search experience from the ground up.
            By focusing on transparency, technological precision, and
            user-centric design, we help you find not just a house, but a home.
          </p>

          <ul className={styles.featuresListItems}>
            {[
              "Direct connection with certified agents",
              "Real-time market valuation data",
              "Secure document management system",
              "24/7 Premium customer support",
            ].map((item, idx) => (
              <li key={idx} className={styles.listItem}>
                <HiLightningBolt className="text-primary" /> {item}
              </li>
            ))}
          </ul>
          <a href="#process" className={styles.learnMoreLink}>
            Learn more about out process &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
