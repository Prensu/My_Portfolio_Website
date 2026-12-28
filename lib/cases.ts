export const caseInfo: Record<
  string,
  {
    screens: { file: string; label: string; alt: string }[]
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
    screens: [
      { file: "yatriko", label: "Storefront", alt: "Yatriko Gears homepage with a tent overlooking the mountains at sunset" },
      { file: "yatriko-mobile", label: "Mobile storefront", alt: "Mobile view of the camping gear store" },
      { file: "yatriko-rentals", label: "Rental catalog", alt: "Camping gear with nightly rental rates and availability" },
    ],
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
    screens: [
      { file: "review", label: "Python review workspace", alt: "Review settings and a Python snippet calculating gear rental costs" },
    ],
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
    screens: [
      { file: "audio", label: "Audio cleanup settings", alt: "An uploaded WAV file with noise reduction and export settings" },
    ],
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
    screens: [
      { file: "digits", label: "Digit prediction", alt: "The trained model correctly classifies an uploaded handwritten seven" },
    ],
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
    screens: [
      { file: "docchat", label: "Document workspace", alt: "DocChat upload panel and chat with a verification report" },
    ],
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
    screens: [
      { file: "blazibyte", label: "Agency homepage", alt: "Blazibyte’s homepage featuring a reel of its video work" },
      { file: "blazibyte-mobile", label: "Mobile homepage", alt: "Blazibyte’s introduction and contact options on a phone" },
      { file: "blazibyte-work", label: "Video portfolio", alt: "Client campaigns organized by video format" },
    ],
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
