export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

export type Dialogue = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  speaker: string;
  film: string;
};

export const DIALOGUES: Dialogue[] = [
  {
    id: "d1",
    show: 0.08,
    hide: 0.28,
    quote:
      "Bachelor of Engineering in Information Technology at V.V.P Engineering College, Rajkot — graduating July 2026.",
    speaker: "Education",
    film: "V.V.P ENGINEERING",
  },
  {
    id: "d2",
    show: 0.34,
    hide: 0.54,
    quote:
      "AI/ML Intern at Indian Space Research Organisation (ISRO), Space Applications Centre (SAC), Ahmedabad — 2 months.",
    speaker: "Experience",
    film: "ISRO // SAC",
  },
  {
    id: "d3",
    show: 0.60,
    hide: 0.82,
    quote:
      "Worked with Python, PyTorch, OpenCV, NumPy, Pandas, Matplotlib, Scikit-learn and Git on tropical cyclone satellite imagery and deep learning prediction pipelines.",
    speaker: "AI/ML Intern",
    film: "REMOTE SENSING",
  },
];

export const HERO_TEXT_FADE_END = 0.08;
