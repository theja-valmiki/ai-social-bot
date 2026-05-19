import axios from "axios";
import fs from "fs";
import dotenv from "dotenv";
import { generateCaption } from "./captionService.js";
import { generateHashtags } from "./hashtagService.js";
import { getHistory, saveHistory } from "./historyService.js";
import { uploadImage } from "./uploadService.js";

dotenv.config();

export async function generateImage() {
  try {
    const themes = [
      "dark cinematic programmer",
      "startup founder working late",
      "anime motivational scene",
      "cyberpunk city at night",
      "discipline mindset",
    ];

    // Load history
    const history = getHistory();

    // Remove already-used themes
    let availableThemes = themes.filter((theme) => !history.includes(theme));

    // Reset if all themes are used
    if (availableThemes.length === 0) {
      console.log("🔄 Resetting theme history...");

      fs.writeFileSync("history.json", JSON.stringify([], null, 2));

      availableThemes = themes;
    }

    // Pick random theme
    const randomPrompt =
      availableThemes[Math.floor(Math.random() * availableThemes.length)];

    const model = process.env.IMAGE_MODEL || "black-forest-labs/FLUX.1-schnell";

    console.log(`🎨 Generating: ${randomPrompt}`);

    const response = await axios({
      method: "post",
      url: `https://router.huggingface.co/hf-inference/models/${model}`,
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`,
        Accept: "image/png",
      },
      data: {
        inputs: `${randomPrompt}, ultra realistic, instagram aesthetic`,
        parameters: {
          num_inference_steps: 4,
        },
      },
      responseType: "arraybuffer",
    });

    if (!fs.existsSync("generated")) {
      fs.mkdirSync("generated");
    }

    const timestamp = Date.now();

    const imageFile = `generated/${timestamp}.png`;

    fs.writeFileSync(imageFile, response.data);

    const caption = generateCaption();

    const hashtags = generateHashtags(randomPrompt);

    const imageUrl = await uploadImage(imageFile);
    console.log("☁️ URL:", imageUrl);
    const metadata = {
      prompt: randomPrompt,
      image: imageFile,
      imageFile,
      caption,
      hashtags,
      createdAt: new Date(),
    };

    fs.writeFileSync(
      `generated/${timestamp}.json`,
      JSON.stringify(metadata, null, 2),
    );

    // Save used prompt to history
    saveHistory(randomPrompt);

    console.log("✅ Image Generated");
    console.log("📝 Caption:", caption);
    console.log("🏷️ Hashtags:", hashtags.join(" "));
  } catch (error) {
    console.log("❌ Error:", error.response?.data?.toString() || error.message);
  }
}
