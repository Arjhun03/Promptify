import React from "react";

const Header = () => {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Promptify</h1>
      <p style={styles.subtitle}>
        Create powerful AI prompts instantly 🚀
      </p>
    </header>
  );
};

const styles = {
  header: {
    padding: "20px",
    textAlign: "center",
    borderBottom: "1px solid #e5e7eb",
    marginBottom: "20px",
    backgroundColor: "#ffffff",
  },
  title: {
    margin: 0,
    fontSize: "2rem",
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: "8px",
    fontSize: "1rem",
    color: "#6b7280",
  },
};

export default Header;
