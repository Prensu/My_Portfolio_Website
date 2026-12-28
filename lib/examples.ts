// Each entry connects one of the keyboard shortcuts to a specific implementation.
export const examples: Record<string, { project: string; detail: string }> = {
  P: {
    project: "review",
    detail: "I use Python to check that each review comment points to a real line of code and to combine duplicate findings.",
  },
  L: {
    project: "docchat",
    detail: "I used LangChain to combine keyword search with embedding search so DocChat can find both exact terms and related passages.",
  },
  U: {
    project: "digits",
    detail: "The Streamlit interface takes an uploaded digit, shows the image and displays the model’s prediction.",
  },
  R: {
    project: "yatriko",
    detail: "I built a React cart where customers can change rental dates and buy supplies in the same order.",
  },
  N: {
    project: "docchat",
    detail: "I used Next.js to put document uploads and chat side by side, so readers can check the sources behind an answer.",
  },
  T: {
    project: "blazibyte",
    detail: "I used TypeScript to keep the agency’s services and portfolio entries consistent across reusable React components.",
  },
  J: {
    project: "audio",
    detail: "JavaScript splits large uploads into chunks and shows progress while the server cleans the audio.",
  },
  O: {
    project: "yatriko",
    detail: "My Express API runs on Node.js. It checks bookings and calculates daily rental charges separately from one-time purchases.",
  },
  M: {
    project: "yatriko",
    detail: "I check existing MongoDB bookings against the requested rental dates before confirming availability.",
  },
  W: {
    project: "blazibyte",
    detail: "I used Tailwind CSS to adapt the agency’s video portfolio and contact form to small screens.",
  },
  G: {
    project: "portfolio",
    detail: "I use Git to track changes to this site, from the keyboard’s geometry to each new project preview.",
  },
  H: {
    project: "portfolio",
    detail: "GitHub Actions builds and checks this site on every push to main, then publishes it to GitHub Pages.",
  },
  F: {
    project: "audio",
    detail: "FastAPI handles resumable uploads and tracks each cleanup job while FFmpeg processes the file.",
  },
  S: {
    project: "portfolio",
    detail: "I use Prisma and SQLite to build a single project catalog for the gallery, case studies and chat assistant.",
  },
  K: {
    project: "digits",
    detail: "I trained a convolutional neural network on 37,800 images to recognize handwritten digits from 0 to 9.",
  },
}
