export function generateHashtags(prompt) {
  const hashtagMap = {
    programmer: ["#developer", "#coding", "#programmer", "#tech"],

    startup: ["#startup", "#entrepreneur", "#founder"],

    anime: ["#anime", "#animeart", "#otaku"],

    cyberpunk: ["#cyberpunk", "#future", "#neon"],

    discipline: ["#discipline", "#mindset", "#motivation"],
  };

  for (const key in hashtagMap) {
    if (prompt.includes(key)) {
      return hashtagMap[key];
    }
  }

  return ["#ai", "#art"];
}
