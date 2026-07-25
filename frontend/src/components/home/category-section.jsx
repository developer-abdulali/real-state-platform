import {
  HiHome,
  HiOfficeBuilding,
  HiOutlineOfficeBuilding,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { landingPageStyles as styles } from "../../assets/dummyStyles";

const CategorySection = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Modern Flats",
      icon: <HiOfficeBuilding size={32} />,
      type: "flat",
    },
    {
      name: "Luxury Villas",
      icon: <HiHome size={32} />,
      type: "villa",
    },
    {
      name: "Penthouse",
      icon: <HiOutlineOfficeBuilding size={32} />,
      type: "penthouse",
    },
    {
      name: "Commercial",
      icon: <HiOutlineOfficeBuilding size={32} />,
      type: "commercial",
    },
  ];

  return (
    <section className={styles.categorySection}>
      <div className={styles.container}>
        <div className={styles.categoryHeader}>
          <div className={styles.categoryHeaderText}>
            <h2 className={styles.categoryTitle}>Browse by Category</h2>
            <p className={styles.categoryDesc}>
              Explore curated collections of properties tailored to your
              specific lifestyle and needs.
            </p>
          </div>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map((cat, i) => (
            <div
              key={i}
              className={styles.categoryCard}
              onClick={() => navigate(`/properties?type=${cat.type}`)}
            >
              <div className={styles.categoryIconWrapper}>{cat.icon}</div>
              <h3 className={styles.categoryName}>{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
