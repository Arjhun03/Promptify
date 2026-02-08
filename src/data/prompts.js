const prompts = [
  {
    id: 1,
    category: "Coding",
    title: "Debug Code",
    inputs: ["code"],
    template:
      "Act as a senior software developer. Debug the following code and explain the issue clearly:\n\n{{code}}",
  },
  {
    id: 2,
    category: "Coding",
    title: "Explain Code",
    inputs: ["code"],
    template:
      "Explain the following code in simple terms for a beginner:\n\n{{code}}",
  },
  {
    id: 3,
    category: "Writing",
    title: "Rewrite Professionally",
    inputs: ["text"],
    template:
      "Rewrite the following text in a professional and formal tone:\n\n{{text}}",
  },
  {
    id: 4,
    category: "Writing",
    title: "Summarize Text",
    inputs: ["text"],
    template:
      "Summarize the following content into clear bullet points:\n\n{{text}}",
  },
  {
    id: 5,
    category: "Design",
    title: "UI Improvement Suggestions",
    inputs: ["app"],
    template:
      "Act as a UI/UX expert. Suggest improvements for the following app or website:\n\n{{app}}",
  },
  {
    id: 6,
    category: "Marketing",
    title: "Product Description",
    inputs: ["product"],
    template:
      "Write a persuasive marketing description for the following product:\n\n{{product}}",
  },
  {
    id: 7,
    category: "Learning",
    title: "Explain Like I'm 5",
    inputs: ["topic"],
    template:
      "Explain the following topic as if explaining to a 5-year-old child:\n\n{{topic}}",
  },
  {
    id: 8,
    category: "Brainstorming",
    title: "Generate Ideas",
    inputs: ["topic"],
    template:
      "Brainstorm 10 creative and unique ideas related to the following topic:\n\n{{topic}}",
  },
];

export default prompts;
