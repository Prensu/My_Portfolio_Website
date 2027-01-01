export const filters = ["AI", "Web dev", "All"] as const
export type ProjectFilter = (typeof filters)[number]

export const caseInfo: Record<
  string,
  {
    // The first screen is the cover. Sizes are the WebP's pixel dimensions.
    screens: { file: string; label: string; alt: string; w: number; h: number; diagram?: boolean }[]
    // Source-pixel regions [x, y, width, height] of the cover for the featured slot.
    crop?: { wide: number[]; narrow: number[] }
    // A short explanation for when this project leads the gallery.
    pitch?: string
    // A worked example with fictional inputs.
    example?: { caption: string; rows: [string, string][] }
    group: Exclude<ProjectFilter, "All">
    flow: string[]
    focus: string
    proof: string
    path: string
    link: string
    year: string
  }
> = {
  "lending-policy-assistant": {
    screens: [
      { file: "lending-employee", label: "Employee chat", alt: "The employee view suggests questions about loan limits and policy changes.", w: 1520, h: 998 },
      { file: "lending-policy-assistant", label: "Role selection", alt: "The lending assistant offers employee and customer views.", w: 1520, h: 998 },
      { file: "lending-pipeline", label: "RAG pipeline", alt: "Docling and PyMuPDF feed a searchable SQLite database. The main agent delegates policy questions to a research agent that retrieves clauses and checks citations.", w: 1912, h: 1606, diagram: true },
    ],
    crop: { wide: [140, 0, 1240, 680], narrow: [150, 0, 660, 520] },
    pitch:
      "A policy can change while an application is under review. I built a tool that looks up the rule for that date and points staff to the clause or memo they can check.",
    group: "AI",
    year: "2026",
    flow: ["Question", "Research", "Sources", "Citation check"],
    focus: "Which lending rule applied when someone submitted their application?",
    proof:
      "Before an answer reaches staff, a citation check compares the references in it with the sources the research tools returned. It flags a citation that is missing or that no tool returned. It doesn’t decide whether a clause supports the answer, so staff still read the cited source to check the interpretation.",
    path: "blob/main/backend/src/agents/research_agent/citations.py",
    link: "Read the citation checks",
  },
  "loan-quote-assistant": {
    screens: [
      { file: "loan-quote-assistant", label: "Sample loan question", alt: "Loan types and an example question about a 36-month personal loan.", w: 1520, h: 998 },
      { file: "quote-agent", label: "Agent loop", alt: "The model requests tools, Python validates inputs and returns results, and the agent checks for stopping conditions.", w: 1900, h: 1211, diagram: true },
    ],
    example: {
      caption: "Fictional example: a personal loan of 600,000 at 14% a year",
      rows: [
        ["36 months", "20,506.58 a month"],
        ["48 months", "16,395.89 a month"],
        ["72 months", "Over the 60-month limit"],
      ],
    },
    group: "AI",
    year: "2026",
    flow: ["Request", "Rate lookup", "Limits", "Estimate"],
    focus: "How does a longer term change the monthly payment?",
    proof:
      "For a fictional personal loan of 600,000 at 14% per year, the tool returns 20,506.58 per month over 36 months and 16,395.89 over 48 months. Ask for 72 months and it reports the product’s 60-month limit.",
    path: "blob/main/src/loan_quote_assistant/tools/emi.py",
    link: "See the payment calculation",
  },
  "shikali-threads": {
    screens: [
      { file: "shikali-collection", label: "Collection", alt: "Clothing catalog with search, category and type filters, and price sorting.", w: 2048, h: 1280 },
      { file: "shikali-threads", label: "Storefront", alt: "The Shikali Threads storefront highlights new arrivals.", w: 2048, h: 1280 },
      { file: "shikali-mobile", label: "Mobile storefront", alt: "New arrivals and the latest collection on a phone.", w: 624, h: 1350 },
    ],
    crop: { wide: [150, 340, 1780, 940], narrow: [170, 380, 820, 640] },
    pitch:
      "The collection page starts from the full catalog, applies the search term and the category and type filters together, then sorts what’s left by price. The cart tracks each size separately, so two sizes of the same shirt stay two lines.",
    group: "Web dev",
    year: "2026",
    flow: ["Browse", "Choose size", "Cart", "Checkout"],
    focus: "How can shoppers narrow a collection and keep their selections?",
    proof:
      "The collection starts from the full catalog, applies the search term and filters together, then sorts the results by price.",
    path: "blob/main/src/pages/Collection.jsx",
    link: "Explore collection filters",
  },
  yatriko: {
    screens: [
      { file: "yatriko", label: "Storefront", alt: "Yatriko Gears homepage with a tent overlooking the mountains at sunset", w: 2040, h: 1275 },
      { file: "yatriko-mobile", label: "Mobile storefront", alt: "Mobile view of the camping gear store", w: 780, h: 1688 },
      { file: "yatriko-rentals", label: "Rental catalog", alt: "Camping gear with nightly rental rates and availability", w: 2040, h: 1275 },
    ],
    group: "Web dev",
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
      { file: "review", label: "Python review workspace", alt: "Review settings and a Python snippet calculating gear rental costs", w: 1815, h: 1236 },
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
      { file: "audio", label: "Audio cleanup settings", alt: "An uploaded WAV file with noise reduction and export settings", w: 1924, h: 1644 },
    ],
    group: "Web dev",
    year: "2026",
    flow: ["Upload", "Denoise", "Sync", "Remux"],
    focus: "How can I fix the sound without changing the original video?",
    proof:
      "The regression tests generate sample files and check what happens to video, audio timing and metadata after processing.",
    path: "blob/main/tests/test_gopro.py",
    link: "See video regression tests",
  },
  digits: {
    screens: [
      { file: "digits", label: "Digit prediction", alt: "The trained model correctly classifies an uploaded handwritten seven", w: 1720, h: 1368 },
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
      { file: "docchat", label: "Document workspace", alt: "DocChat upload panel and chat with a verification report", w: 1800, h: 1185 },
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
      { file: "blazibyte", label: "Agency homepage", alt: "Blazibyte’s homepage featuring a reel of its video work", w: 2040, h: 1275 },
      { file: "blazibyte-mobile", label: "Mobile homepage", alt: "Blazibyte’s introduction and contact options on a phone", w: 780, h: 1688 },
      { file: "blazibyte-work", label: "Video portfolio", alt: "Client campaigns organized by video format", w: 2040, h: 1275 },
    ],
    group: "Web dev",
    year: "2026",
    flow: ["Routes", "Content", "Forms", "Validation"],
    focus: "How do you give an agency’s services a consistent experience?",
    proof:
      "The project organizes service and portfolio data separately from the reusable components. This keeps content changes independent of the layout.",
    path: "blob/main/README.md",
    link: "See the project structure",
  },
}
