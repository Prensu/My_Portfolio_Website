// Public facts only. One source supplies project details, links and chat answers.
export const catalog = [
  {
    id: "lending-policy-assistant",
    title: "Lending Policy Assistant",
    kind: "Agentic RAG",
    summary:
      "Bank staff can look up the lending rule that applied on a specific date and trace it to the original clause or memo.",
    story:
      "A loan application can predate a policy change. An employee needs the rule in force when the customer applied, including any amendments. I built a research agent that can check the policy version and return sources for the employee to inspect.",
    detail:
      "Docling identifies headings, text and table locations. PyMuPDF extracts the tables and memo text. I organize clauses, annexes, changes and memo sections in SQLite and use FTS5 with BM25 to rank keyword matches.",
    stack: "Python, FastAPI, LangGraph, MCP, Docling, PyMuPDF, SQLite FTS5, Next.js",
    repo: "Lending_policy_assistant",
    demo: null,
    published: true,
  },
  {
    id: "loan-quote-assistant",
    title: "Loan Quote Assistant",
    kind: "Tool-calling AI agent",
    summary:
      "Compare estimated monthly payments for home, auto, personal and education loans using a fictional product catalog.",
    story:
      "A borrower can ask for a quote and then ask what would change with a longer term. I built a chat agent that remembers the product and amount, asks for missing details and calls Python tools to calculate the payment.",
    detail:
      "The web and terminal chats use the same agent loop. Pydantic validates tool inputs. The payment tool looks up the rate, checks both the amount and term against the catalog, and returns either a monthly estimate or the limits that were exceeded.",
    stack: "Python, LiteLLM, FastAPI, Pydantic, Next.js, Langfuse",
    repo: "Loan_Quote_Assistant",
    demo: null,
    published: true,
  },
  {
    id: "review",
    title: "AI Code Reviewer",
    kind: "Developer tools",
    summary: "Review Python files, diffs or entire repositories. Each finding points back to a verified line of code.",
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
    id: "docchat",
    title: "DocChat",
    kind: "Document AI",
    summary: "Ask questions about uploaded documents and check the answer against the passages that support it.",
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
    id: "digits",
    title: "Handwritten Digit Recognizer",
    kind: "Machine learning",
    summary: "Upload a handwritten number to see how a neural network trained on 37,800 images identifies the digit.",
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
    id: "shikali-threads",
    title: "Shikali Threads",
    kind: "Fashion storefront",
    summary:
      "A responsive clothing store where shoppers can filter collections, choose sizes and review their cart before checkout.",
    story:
      "A shopper can order the same shirt in two sizes. I used React Context to track each size separately, so changing the quantity of one leaves the other alone. The order view carries those choices through checkout.",
    detail:
      "The collection page combines text search, category filters and price sorting. The cart tracks quantities by size. The checkout demonstrates delivery and payment selection in the browser without processing real payments.",
    stack: "React, JavaScript, Vite, React Router, Tailwind CSS, Framer Motion",
    repo: "Shikali-Threads",
    demo: "https://frontend-fyw5.vercel.app/",
    published: true,
  },
  {
    id: "yatriko",
    title: "Yatriko Gears",
    kind: "Full-stack commerce",
    summary: "Rent a tent by the night and buy supplies in the same checkout. The store checks availability for each trip.",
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
    id: "blazibyte",
    title: "Blazibyte",
    kind: "Agency website",
    summary:
      "A video portfolio for a Lalitpur agency where clients can browse campaigns by format and request a quote.",
    story:
      "I used a shared React component system for the agency’s pages. Keeping the motion and typography consistent helped each service feel like part of the same site.",
    detail:
      "React Router handles navigation and Framer Motion animates the page elements. The form uses Zod for validation, including Nepali phone formats.",
    stack: "React, TypeScript, Vite, Tailwind CSS, Framer Motion, Zod",
    repo: "Blazibyte",
    demo: "https://blazibyte.com.np",
    published: true,
  },
  {
    id: "audio",
    title: "Audio Noise Cleaner",
    kind: "Media processing",
    summary: "Upload a recording in the browser and remove background noise while keeping the original video intact.",
    story:
      "A large video can take a long time to upload. I built resumable uploads so a dropped connection doesn’t mean starting over.",
    detail:
      "A FastAPI service hands work to FFmpeg. The worker compensates for audio filter delay and copies the original video and telemetry streams. Regression tests check the timing and metadata in the exported file.",
    stack: "Python, FastAPI, FFmpeg, Pytest",
    repo: "Audio-Noise-Cleaner",
    demo: null,
    published: true,
  },
]
