import cron from "node-cron";
import { generateImage } from "./imageService.js";

export function startScheduler() {
  cron.schedule("* * * * *", async () => {
    console.log("Generating today's image...");

    await generateImage();
  });
}
