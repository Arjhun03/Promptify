import React from "react";

const CategoryList = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div style={styles.container}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          style={{
            ...styles.button,
            ...(selectedCategory === category ? styles.active : {}),
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 16px",
    borderRadius: "20px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    color: "#111827",
    cursor: "pointer",
    fontSize: "0.9rem",
    transition: "all 0.2s ease",
  },
  active: {
    backgroundColor: "#111827",
    color: "#ffffff",
    border: "1px solid #111827",
  },
};

export default CategoryList;
