import React, { useState } from "react";

const PromptForm = ({ selectedPrompt, onGenerate }) => {
  const [formData, setFormData] = useState({});

  // Reset form safely when prompt changes
  if (
    selectedPrompt &&
    Object.keys(formData).length === 0 &&
    Array.isArray(selectedPrompt.inputs)
  ) {
    const initialData = {};
    selectedPrompt.inputs.forEach((input) => {
      initialData[input] = "";
    });
    setFormData(initialData);
  }

  if (!selectedPrompt) {
    return (
      <p style={styles.placeholder}>
        Select a prompt template to get started ✨
      </p>
    );
  }

  const handleChange = (e, key) => {
    setFormData({
      ...formData,
      [key]: e.target.value,
    });
  };

  const handleGenerate = () => {
    let finalPrompt = selectedPrompt.template || "";

    Object.keys(formData).forEach((key) => {
      finalPrompt = finalPrompt.replace(
        `{{${key}}}`,
        formData[key] || ""
      );
    });

    onGenerate(finalPrompt);
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{selectedPrompt.title}</h3>

      {selectedPrompt.inputs.map((input) => (
        <textarea
          key={input}
          placeholder={`Enter ${input}...`}
          value={formData[input] || ""}
          onChange={(e) => handleChange(e, input)}
          style={styles.textarea}
        />
      ))}

      <button onClick={handleGenerate} style={styles.button}>
        Generate Prompt
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "0 auto 30px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
  },
  title: {
    marginBottom: "15px",
    color: "#111827",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "0.9rem",
    resize: "vertical",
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
  placeholder: {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "30px",
  },
};

export default PromptForm;
