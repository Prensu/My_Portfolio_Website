export const caseInfo: Record<
  string,
  {
    group: string
    flow: string[]
    focus: string
    proof: string
    path: string
    link: string
    year: string
  }
> = {
  yatriko: {
    group: "Web",
    year: "2026",
    flow: ["Cart", "Date check", "Inventory", "Total"],
    focus: "What happens when someone rents a tent and buys supplies together?",
    proof:
      "The booking tests cover the difference between a daily rental rate and a one-time purchase. You can check the business rules directly against the code.",
    path: "blob/main/backend/src/__tests__/BookingPricing.test.ts",
    link: "Read pricing tests",
  },
  review: {
    group: "AI",
    year: "2026",
    flow: ["Diff", "Analysis", "Checks", "Verdict"],
    focus: "Can an AI review be traced back to a real line of code?",
    proof:
      "The evaluation data includes clean examples as well as files with known issues. That makes it possible to check for missed findings and false alarms separately.",
    path: "tree/main/eval/dataset",
    link: "See evaluation cases",
  },
  audio: {
    group: "Tools",
    year: "2026",
    flow: ["Upload", "Denoise", "Sync", "Remux"],
    focus: "How can I fix the sound without changing the original GoPro video?",
    proof:
      "The regression tests generate sample files and check what happens to video, audio timing and metadata after processing.",
    path: "blob/main/tests/test_gopro.py",
    link: "See GoPro tests",
  },
  digits: {
    group: "AI",
    year: "2025",
    flow: ["Image", "Resize", "Normalize", "Predict"],
    focus: "How does a drawing become a prediction?",
    proof:
      "The training notebook shows the split between training and validation data. The app applies the same input dimensions before inference.",
    path: "tree/main/model_training",
    link: "Explore training code",
  },
  docchat: {
    group: "AI",
    year: "2026",
    flow: ["Parse", "Retrieve", "Answer", "Verify"],
    focus: "Can the answer be checked against the original document?",
    proof:
      "The project separates retrieval from verification. You can follow the architecture from document parsing through the verification loop in the repository.",
    path: "blob/main/README.md",
    link: "Read the architecture",
  },
  blazibyte: {
    group: "Web",
    year: "2026",
    flow: ["Routes", "Content", "Forms", "Validation"],
    focus: "How do you give an agency’s services a consistent experience?",
    proof:
      "The project organizes service and portfolio data separately from the reusable components. This keeps content changes independent of the layout.",
    path: "blob/main/README.md",
    link: "See the project structure",
  },
}
