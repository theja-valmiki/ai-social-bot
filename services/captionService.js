const captions = [
  "Discipline beats motivation.",
  "Small steps. Daily progress.",
  "Build while others sleep.",
  "Success starts with consistency.",
  "Focus on becoming, not proving.",
  "One day or day one.",
  "Keep building.",
];

export function generateCaption() {
  const randomCaption = captions[Math.floor(Math.random() * captions.length)];

  return randomCaption;
}
