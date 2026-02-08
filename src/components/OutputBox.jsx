import React from "react";

const OutputBox = ({ output }) => {
  if (!output) {
    return null;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      alert("Prompt copied to clipboard!");
    } catch (error) {
      alert("Failed to copy prompt");
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Generated Prompt</h3>

      <textarea
        value={output}
        readOnly
        style={styles.textarea}
      />

      <button onClick={handleCopy} style={styles.button}>
        Copy Prompt
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "0 auto 40px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    backgroundColor: "#f9fafb",
  },
  title: {
    marginBottom: "10px",
    color: "#111827",
  },
  textarea: {
    width: "100%",
    minHeight: "160px",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "0.9rem",
    resize: "vertical",
    backgroundColor: "#ffffff",
  },
  button: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#111827",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
};

export default OutputBox;
