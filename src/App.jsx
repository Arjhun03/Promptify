import React, { useState } from "react";
import Header from "./components/Header";
import CategoryList from "./components/CategoryList";
import PromptForm from "./components/PromptForm";
import OutputBox from "./components/OutputBox";
import prompts from "./data/prompts";

const App = () => {
  const categories = [...new Set(prompts.map((p) => p.category))];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [output, setOutput] = useState("");

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedPrompt(null);
    setOutput("");
  };

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    setOutput("");
  };

  const filteredPrompts = selectedCategory
    ? prompts.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <div style={styles.app}>
      <Header />

      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={handleCategorySelect}
      />

      {selectedCategory && (
        <div style={styles.promptList}>
          {filteredPrompts.map((prompt) => (
            <button
              key={prompt.id}
              onClick={() => handlePromptSelect(prompt)}
              style={{
                ...styles.promptButton,
                ...(selectedPrompt?.id === prompt.id
                  ? styles.activePrompt
                  : {}),
              }}
            >
              {prompt.title}
            </button>
          ))}
        </div>
      )}

      <PromptForm
        selectedPrompt={selectedPrompt}
        onGenerate={setOutput}
      />

      <OutputBox output={output} />
    </div>
  );
};

const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    backgroundColor: "#f3f4f6",
    minHeight: "100vh",
  },
  promptList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  promptButton: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
  activePrompt: {
    backgroundColor: "#111827",
    color: "#ffffff",
    border: "1px solid #111827",
  },
};

export default App;
