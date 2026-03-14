import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserInfo } from "../../redux/actions";
import styles from "./styles.module.css";

const UserForm = () => {
  const dispatch = useDispatch();

  const { name: currentName, status: currentStatus } = useSelector((state) => ({
    name: state.name,
    status: state.status,
  }));

  const [name, setName] = useState(currentName);
  const [status, setStatus] = useState(currentStatus);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      dispatch(setUserInfo(name.trim(), status));
      alert("Profile updated successfully!");
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Edit Profile</h2>

      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="name">Name:</label>

          <input
            id="name"
            type="text"
            value={name}
            className={errors.name ? styles.inputError : ""}
            onChange={(e) => setName(e.target.value)}
          />

          {errors.name && (
            <span className={styles.errorMessage}>{errors.name}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="status">Status:</label>

          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Available">Available</option>
            <option value="Busy">Busy</option>
            <option value="Away">Away</option>
            <option value="Offline">Offline</option>
          </select>
        </div>

        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.btnPrimary}>
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
