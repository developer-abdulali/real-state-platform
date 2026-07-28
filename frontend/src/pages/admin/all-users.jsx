import {
  useEffect,
  useRef,
  useState,
  useEffect as useEffectHook,
  useMemo,
} from "react";
import { adminUsersStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import {
  HiOutlineFilter,
  HiOutlineIdentification,
  HiOutlineLockClosed,
  HiOutlineLockOpen,
  HiOutlineMail,
  HiOutlineTrash,
} from "react-icons/hi";

import { LuRefreshCcw } from "react-icons/lu";

const AllUsers = () => {
  const { token } = useAuthContext();
  const filterRef = useRef(null);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [roleFilter, setRoleFilter] = useState("all");
  const [openFilter, setOpenFilter] = useState(false);

  useEffectHook(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setOpenFilter(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredUsers = useMemo(() => {
    if (roleFilter === "all") return users;

    return users.filter((user) => user.role === roleFilter);
  }, [users, roleFilter]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) setUsers(res.data.users);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  // Block particular user function
  const blockAUser = async (id) => {
    try {
      const res = await axios.patch(
        `${BACKEND_API_URL}/admin/users/${id}/block`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (res.data.success) {
        setUsers(
          users.map((usr) =>
            usr._id === id ? { ...usr, isBlocked: res.data?.isBlocked } : usr,
          ),
        );
      }
    } catch (err) {
      console.error("Operation failed", err);
      alert("Failed to block user");
    } finally {
      setLoading(false);
    }
  };

  // Delete particular user function
  const deleteAUser = async (id) => {
    if (!window.confirm("Are your sure you want to delete this user?")) return;

    try {
      const res = await axios.delete(`${BACKEND_API_URL}/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setUsers((prev) => prev.filter((usr) => usr._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete user", err);
      alert("Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  const isAdmin = users[0]?.email;

  // Show loading if loading === true
  if (loading)
    return (
      <div className="loader-full-page">
        <div className="loader" />
      </div>
    );

  return (
    <>
      <div className={styles.containerHeader}>
        <div>
          <h1 className={styles.headerTitle}>User Management</h1>

          <p className={styles.headerSubtitle}>
            Moniter platform users and access levels.
          </p>
        </div>

        <div className={styles.filterWrapper} ref={filterRef}>
          <div className="flex items-center gap-2">
            <button
              className={styles.filterButton}
              onClick={() => setOpenFilter(!openFilter)}
            >
              <HiOutlineFilter size={18} /> Filter
            </button>

            <button
              title="Refresh data"
              className={styles.filterButton}
              onClick={() => {
                setRefreshing(true);
                fetchUsers();
              }}
              style={{ padding: "13px" }}
            >
              <LuRefreshCcw
                size={20}
                className={refreshing ? "animate-spin" : ""}
              />
            </button>
          </div>

          {openFilter && (
            <div className={styles.filterDropdown}>
              <button
                className={styles.filterOption(roleFilter === "all")}
                onClick={() => {
                  setRoleFilter("all");
                  setOpenFilter(false);
                }}
              >
                All Users
              </button>

              <button
                className={styles.filterOption(roleFilter === "buyer")}
                onClick={() => {
                  setRoleFilter("buyer");
                  setOpenFilter(false);
                }}
              >
                Buyers
              </button>

              <button
                className={styles.filterOption(roleFilter === "seller")}
                onClick={() => {
                  setRoleFilter("seller");
                  setOpenFilter(false);
                }}
              >
                Sellers
              </button>

              <button
                className={styles.filterOption(roleFilter === "admin")}
                onClick={() => {
                  setRoleFilter("admin");
                  setOpenFilter(false);
                }}
              >
                Admins
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitleRow}>
            <h2 className={styles.cardTitle}>Platform Users</h2>
            <div className={styles.userCount}>
              Showing{" "}
              <span className={styles.userCountSpan}>
                {filteredUsers?.length}
              </span>{" "}
              users
            </div>
          </div>
        </div>
      </div>

      {/* Users table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr className={styles.tableRow}>
              <th className={styles.thUserInfo}>User Info</th>
              <th className={styles.thRole}>Role</th>
              <th className={styles.thContact}>Contact Details</th>
              <th className={styles.thStatus}>Account Status</th>
              <th className={styles.thActions}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers?.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user._id} className={styles.tableRow}>
                  <td className={styles.tdUserInfo}>
                    <div className="flex items-center gap-4">
                      <div className={styles.userAvatar}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <div className={styles.userInfoName}>{user.name}</div>
                        <div className={styles.userInfoId}>
                          ID: {user._id.slice(-8).toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className={styles.tdRole}>
                    <span className={styles.roleBadge(user.role)}>
                      {user.role}
                    </span>
                  </td>

                  <td className={styles.tdContact}>
                    <div className={styles.contactWrapper}>
                      <div className={styles.contactEmail}>
                        <HiOutlineMail color="#94a2b8" /> {user.email}
                      </div>

                      {user.phone && (
                        <div className={styles.contactPhone}>
                          <HiOutlineIdentification color="#94a3b8" />{" "}
                          {user.phone}
                        </div>
                      )}
                    </div>
                  </td>

                  <td className={styles.tdStatus}>
                    {user.isBlocked ? (
                      <span className={styles.statusBadgeBlocked}>
                        <HiOutlineLockClosed size={14} /> Suspended
                      </span>
                    ) : (
                      <span className={styles.statusBadgeActive}>
                        <HiOutlineLockOpen size={14} /> Active
                      </span>
                    )}
                  </td>

                  <td className={styles.tdActions}>
                    <div className={styles.actionsWrapper}>
                      <button
                        className={styles.blockButton(user.isBlocked)}
                        onClick={() => blockAUser(user._id)}
                        title={user.isBlocked ? "Unblock User" : "Block User"}
                      >
                        {user.isBlocked ? (
                          <span className={styles.statusBadgeBlocked}>
                            <HiOutlineLockClosed size={18} />
                          </span>
                        ) : (
                          <span className={styles.statusBadgeActive}>
                            <HiOutlineLockOpen size={18} />
                          </span>
                        )}
                      </button>

                      <button
                        className={styles.deleteButton}
                        onClick={() => deleteAUser(user?._id)}
                        title="Delete User"
                      >
                        <HiOutlineTrash size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className={styles.emptyState} colSpan={5}>
                  No users found for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AllUsers;
