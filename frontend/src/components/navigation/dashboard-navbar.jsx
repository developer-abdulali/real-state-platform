import { HiMenuAlt2 } from "react-icons/hi";
import { dashboardNavbarStyles as styles } from "../../assets/dummyStyles";
import Logo from "../common/logo";

const DashboardNavbar = ({ onMenuClick }) => {
  return (
    <header className={styles.header}>
      <button onClick={onMenuClick} className={styles.menuButton}>
        <HiMenuAlt2 size={24} />
      </button>

      <div className={styles.logoContainer}>
        <Logo fontSize="1.25rem" iconSize={18} />
      </div>
    </header>
  );
};

export default DashboardNavbar;
