export const CINE_FRAME_COUNT = 169;

export const cineFramePath = (n: number) =>
  `/frames2/frame_${String(n).padStart(4, "0")}.jpg`;

export type Beat = {
  id: string;
  show: number;
  hide: number;
  label: string;
  quote: string;
  speaker: string;
  film: string;
};

export const BEATS: Beat[] = [
  {
    id: "b1",
    show: 0.1,
    hide: 0.3,
    label: "01 — About",
    quote:
      "AI/ML Engineer focused on building intelligent, practical systems with modern machine learning and Generative AI.",
    speaker: "Dhananjay Karena",
    film: "PROFILE",
  },
  {
    id: "b2",
    show: 0.35,
    hide: 0.55,
    label: "02 — Skills",
    quote:
      "Python, PyTorch, NumPy, Pandas, scikit-learn, OpenCV, Generative AI, RAG, LangChain, FAISS, Hugging Face Embeddings, FastAPI, and SQL.",
    speaker: "Technical Stack",
    film: "SKILLS",
  },
  {
    id: "b3",
    show: 0.6,
    hide: 0.8,
    label: "03 — Project",
    quote:
      "AI Research Assistant — an agentic RAG application using PDF search, web search, Wikipedia, and Arxiv tools.",
    speaker: "AI Research Assistant",
    film: "PROJECT 01",
  },
];

export const CINE_INTRO_FADE_END = 0.08;
