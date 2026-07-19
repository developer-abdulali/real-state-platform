import {
  HiOutlineChartBar,
  HiOutlineClipboardList,
  HiOutlineLogout,
  HiOutlineSupport,
  HiOutlineUser,
  HiOutlineViewGrid,
} from "react-icons/hi";
import { sellerSidebarStyles as styles } from "../assets/dummyStyles";
import { useAuthContext } from "../context/authContext";
import Logo from "./logo";
import { NavLink } from "react-router-dom";

const SellerSidebar = ({ isOpen, onClose }) => {
  const { user, logoutUser } = useAuthContext();

  const navItems = [
    { name: "Dashboard", icon: HiOutlineViewGrid, path: "/dashboard" },
    {
      name: "My Listings",
      icon: HiOutlineClipboardList,
      path: "/my-properties",
    },
    { name: "Leads", icon: HiOutlineChartBar, path: "/inquiries" },
    { name: "Messages", icon: HiOutlineViewGrid, path: "/chat-messages" },
    { name: "Profile", icon: HiOutlineUser, path: "/profile" },
    { name: "Support", icon: HiOutlineSupport, path: "/contact" },
  ];

  return (
    <>
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : styles.backdropHidden}`}
        onClick={onClose}
      >
        <aside
          className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : styles.sidebarClosed}`}
        >
          <div className={styles.logoContainer}>
            <Logo fontSize="1.25rem" iconSize={20} />
          </div>

          <nav className={styles.nav}>
            {navItems.map((item, i) => (
              <NavLink
                key={i}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : styles.navLinkInactive}`
                }
              >
                <item.icon size={20} />
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className={styles.logoutContainer}>
            <button
              onClick={() => {
                (onClose(), logoutUser());
              }}
              className={styles.logoutButton}
            >
              <HiOutlineLogout size={20} />
              Logout
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};

export default SellerSidebar;
