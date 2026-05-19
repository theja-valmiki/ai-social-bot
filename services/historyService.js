import fs from "fs";

const HISTORY_FILE = "history.json";

export function getHistory() {
  if (!fs.existsSync(HISTORY_FILE)) {
    return [];
  }

  return JSON.parse(fs.readFileSync(HISTORY_FILE));
}

export function saveHistory(prompt) {
  const history = getHistory();

  history.push(prompt);

  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
}
