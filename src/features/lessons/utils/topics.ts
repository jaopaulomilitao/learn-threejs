// lists the heading texts (h1–h3) of a lesson html, in order. used for the sidebar topics,
// the "nesta lição" rail and the topics saved with the lesson. runs only in the browser.
export const extractTopics = (html?: string | null): string[] => {
  if (!html || typeof window === "undefined") return [];

  const doc = new DOMParser().parseFromString(html, "text/html");
  return Array.from(doc.querySelectorAll("h1, h2, h3"))
    .map((heading) => heading.textContent?.trim() || "")
    .filter((text) => text.length > 0);
};

// prefers the topics saved with the lesson and falls back to reading the headings
export const lessonTopics = (lesson: { topics?: string[]; content?: string | null }) =>
  lesson.topics && lesson.topics.length > 0 ? lesson.topics : extractTopics(lesson.content);
