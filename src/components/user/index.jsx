import { useSelector } from "react-redux";
import styles from "./styles.module.css";

const User = () => {
  const { name, status } = useSelector((state) => ({
    name: state.name,
    status: state.status,
  }));

  const statusClass = styles["status" + status.replace(/\s+/g, "")];

  return (
    <div className={styles.userContainer}>
      <h2>User Profile</h2>

      <div className={styles.userInfo}>
        <div className={styles.infoItem}>
          <span className={styles.label}>Name:</span>
          <span className={styles.value}>{name}</span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.label}>Status:</span>
          <span className={`${styles.value} ${statusClass}`}>{status}</span>
        </div>
      </div>
    </div>
  );
};

export default User;
