import {
  HiOutlineChatAlt2,
  HiOutlineLibrary,
  HiOutlineLogout,
  HiOutlineMail,
  HiOutlineUserCircle,
  HiOutlineUsers,
  HiOutlineViewGrid,
} from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { adminSidebarStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import Logo from "../common/logo";

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logoutUser } = useAuthContext();

  const navItems = [
    { name: "Overview", icon: HiOutlineViewGrid, path: "/admin-dashboard" },
    { name: "Users", icon: HiOutlineUsers, path: "/admin/users" },
    {
      name: "Seller Requests",
      icon: HiOutlineUserCircle,
      path: "/admin/seller-requests",
    },
    { name: "Properties", icon: HiOutlineLibrary, path: "/admin/properties" },
    { name: "Inquiries", icon: HiOutlineChatAlt2, path: "/admin/inquiries" },
    { name: "Contact Inbox", icon: HiOutlineMail, path: "/admin/contacts" },
  ];

  return (
    <>
      <div className={styles.backdrop(isOpen)} onClick={onClose} />
      <aside className={styles.sidebar(isOpen)}>
        <div className={styles.logoContainer}>
          <Logo fontSize="1.25rem" iconSize={20} />
        </div>
        <nav className={styles.navContainer}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => styles.navLink(isActive)}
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
    </>
  );
};

export default AdminSidebar;
