// Public facts only. One source supplies project details, links and chat answers.
export const catalog = [
  {
    id: "yatriko",
    title: "Yatriko Gears",
    kind: "Full-stack commerce",
    summary: "A trekking store where customers can rent gear and buy supplies in the same order.",
    story:
      "A sleeping bag costs more to rent for a week than for a night. A pair of socks costs the same either way. I built one checkout that handles both rules, plus a separate dashboard for the team managing the gear.",
    detail:
      "The Express API checks dates against existing MongoDB bookings and applies daily rates only to rentals. The React storefront also has a Gemini assistant that can look up gear and answer trip questions.",
    stack: "React, TypeScript, Express, MongoDB, Gemini",
    repo: "Yatriko-Gears",
    demo: "https://www.yatrikogears.com.np/gear",
    published: true,
  },
  {
    id: "review",
    title: "AI Code Reviewer",
    kind: "Developer tools",
    summary: "A Python code reviewer that pairs language model feedback with static analysis.",
    story:
      "A good review should point to a real line of code. I built a pipeline that checks every reference, combines duplicate findings and lets fixed rules decide whether to approve a change, comment or request edits.",
    detail:
      "It accepts Python files, ZIP archives, public GitHub repositories and diffs. I included 15 labeled evaluation cases to measure the quality of the findings and the final verdict.",
    stack: "Python, Streamlit, Pydantic, Ruff, Pytest",
    repo: "AI-Code-Reviewer",
    demo: "https://ai-code-reviewer-prensu.streamlit.app/",
    published: true,
  },
  {
    id: "audio",
    title: "Audio Noise Cleaner",
    kind: "Media processing",
    summary: "A tool for cleaning up noisy GoPro audio while keeping the original video intact.",
    story:
      "I wanted to clean up my GoPro recordings without re-encoding hours of footage. I built resumable uploads so a dropped connection doesn’t mean starting over with a large video.",
    detail:
      "A FastAPI service hands work to FFmpeg. The worker compensates for audio filter delay and copies the original video and telemetry streams. Synthetic GoPro tests check the results.",
    stack: "Python, FastAPI, FFmpeg, Pytest",
    repo: "Audio-Noise-Cleaner",
    demo: null,
    published: true,
  },
  {
    id: "digits",
    title: "Handwritten Digit Recognizer",
    kind: "Machine learning",
    summary: "A small neural network that reads handwritten digits from uploaded images.",
    story:
      "A handwritten seven looks different on every page. I trained a convolutional neural network in Keras on 37,800 digit images and held back 4,200 more for validation.",
    detail:
      "The Streamlit app turns each upload into a 28 × 28 grayscale image, normalizes its pixel values and passes it to the model to predict a digit from 0 to 9.",
    stack: "Python, Keras, TensorFlow, Streamlit",
    repo: "Handwritten_Digit_Recognizer_Using_CNN",
    demo: null,
    published: true,
  },
  {
    id: "docchat",
    title: "DocChat",
    kind: "Document AI",
    summary: "A document assistant that checks its answers against the passages it retrieved.",
    story:
      "A table buried deep in a report can change the answer to a question. I built a retrieval pipeline that checks the scope of the question before searching the document, then verifies the answer against the source.",
    detail:
      "Docling parses documents into Markdown. LangChain and ChromaDB combine keyword and embedding search. LangGraph coordinates the research and verification steps behind a FastAPI service.",
    stack: "Python, LangGraph, LangChain, ChromaDB, FastAPI",
    repo: "DocChat-Multi-Agent-RAG",
    demo: null,
    published: true,
  },
  {
    id: "blazibyte",
    title: "Blazibyte",
    kind: "Agency website",
    summary:
      "A responsive site for a creative agency in Lalitpur, with animated page transitions and a locally validated contact form.",
    story:
      "I used a shared React component system for the agency’s pages. Keeping the motion and typography consistent helped each service feel like part of the same site.",
    detail:
      "React Router handles navigation and Framer Motion animates the page elements. The form uses Zod for validation, including Nepali phone formats.",
    stack: "React, TypeScript, Vite, Tailwind CSS, Framer Motion, Zod",
    repo: "Blazibyte",
    demo: "https://blazibyte.com.np",
    published: true,
  },
]
