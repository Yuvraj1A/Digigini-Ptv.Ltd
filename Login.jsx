import React, { useState } from "react";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

export default function Profile() {
  const [avatar, setAvatar] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Profile Settings</h2>

      <div style={styles.card}>
        {/* Profile Picture */}
        <div style={styles.avatarWrapper}>
          <img
            src={avatar || "/logo.png"}
            alt="Profile"
            style={styles.avatar}
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={styles.fileInput}
          />
        </div>

        {/* Basic Info */}
        <InputBox placeholder="Full Name" icon="👤" />
        <InputBox placeholder="Email" icon="📧" />
        <InputBox placeholder="Phone Number" icon="📱" />
        <InputBox placeholder="Bank Account Number" icon="🏦" />
        <InputBox placeholder="PAN Number" icon="🆔" />
        <InputBox placeholder="GST Number" icon="📄" />

        {/* Change Password */}
        <div style={{ position: "relative" }}>
          <InputBox
            placeholder="Password"
            icon="🔒"
            type={showPassword ? "text" : "password"}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <Button title="Save Changes" />
          <Button title="Cancel" style={{ background: "#ccc", color: "#333" }} />
        </div>
      </div>
    </div>
  );
}

/* Styles */
const styles = {
  container: {
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    background: "#3087deff",
    minHeight: "100vh"
  },
  title: {
    fontSize: "32px",
    marginBottom: "30px",
    color: "#333",
    fontWeight: "700"
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 12px 25px rgba(0,0,0,0.12)",
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  avatarWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
    position: "relative"
  },
  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
    border: "3px solid #007bff"
  },
  fileInput: {
    cursor: "pointer"
  },
  eyeIcon: {
    position: "absolute",
    right: "15px",
    top: "12px",
    cursor: "pointer",
    fontSize: "18px"
  },
  buttonRow: {
    display: "flex",
    gap: "15px",
    marginTop: "20px"
  }
};

