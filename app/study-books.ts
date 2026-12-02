export type BookCrop = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export const cambridgeCovers = {
  18: { x: 451, y: 413, width: 158, height: 218 },
  19: { x: 633, y: 410, width: 162, height: 220 },
  20: { x: 816, y: 414, width: 159, height: 218 },
} satisfies Record<number, BookCrop>;

export const studyBooks = [
  {
    id: "practice-tests",
    title: "Cambridge IELTS Academic",
    category: "Practice tests",
    cover: cambridgeCovers[19],
    coverAlt: "Cambridge IELTS 19 Academic book cover",
    description: "Volumes 11–20 for practice across Listening, Reading, Writing, and Speaking.",
  },
  {
    id: "writing",
    title: "IELTS Writing Task 1 & 2",
    category: "Writing",
    cover: { x: 606, y: 674, width: 154, height: 244 },
    coverAlt: "IELTS Writing Task 1 and 2 study guide cover",
    description: "Work on describing charts and tables in Task 1 and structuring essays in Task 2.",
  },
  {
    id: "speaking",
    title: "IELTS Speaking Practice",
    category: "Speaking",
    cover: { x: 1162, y: 678, width: 158, height: 240 },
    coverAlt: "IELTS Speaking Guesswork study guide cover",
    description: "Practise with cue cards, record your answers, and listen back for fluency and vocabulary.",
  },
];
