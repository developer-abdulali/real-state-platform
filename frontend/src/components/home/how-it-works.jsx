import { HiLightningBolt, HiShieldCheck, HiVideoCamera } from "react-icons/hi";
import { landingPageStyles as styles } from "../../assets/dummyStyles";

const HowItWorks = () => {
  return (
    <section id="process" className={styles.processSection}>
      <div className={styles.container}>
        <div className={styles.processHeader}>
          <span className={styles.processBadge}>How It Works</span>
          <h2 className={styles.processTitle}>
            Our Seamless <span className={styles.textGradient}>Process</span>
          </h2>
          <p className={styles.processSubtitle}>
            We've simplified the journey of finding your dream home into three
            clear, stress-free steps.
          </p>
        </div>

        <div className={styles.processGrid}>
          {[
            {
              step: "01",
              title: "Smart Search",
              desc: "Leverage our AI-driven Smart Search algorithms to find the best property matches tailored to your specific preferences.",
              icon: <HiLightningBolt size={32} />,
            },
            {
              step: "02",
              title: "Virtual Tours",
              desc: "Experience your future home from anywhere with our high-definition 3D virtual tours and immersive walkthroughs.",
              icon: <HiVideoCamera size={32} />,
            },
            {
              step: "03",
              title: "Verified Trust",
              desc: "Every listing is strictly audited for ownership and condition, ensuring your peace of mind and a secure transaction.",
              icon: <HiShieldCheck size={32} />,
            },
          ].map((p, idx) => (
            <div key={idx} className={styles.processCard}>
              <div className={styles.stepNumber}>{p.step}</div>
              <div className={styles.processIconWrapper}>{p.icon}</div>
              <h3 className={styles.processCardTitle}>{p.title}</h3>
              <p className={styles.processCardDesc}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
