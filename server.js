// // import axios from "axios";
// // import fs from "fs";
// // import dotenv from "dotenv";

// // dotenv.config();

// // async function generateImage() {
// //   try {
// //     const model =
// //       process.env.IMAGE_MODEL || "black-forest-labs/FLUX.1-schnell";

// //     const response = await axios({
// //       method: "post",
// //       url: `https://router.huggingface.co/hf-inference/models/${model}`,
// //       proxy: false,
// //       headers: {
// //         Authorization: `Bearer ${process.env.HF_TOKEN}`,
// //         Accept: "image/png",
// //       },
// //       data: {
// //         inputs:
// //           "dark cinematic programmer, neon blue lighting, ultra realistic, 4k",
// //         parameters: {
// //           num_inference_steps: 4,
// //         },
// //       },
// //       responseType: "arraybuffer",
// //     });

// //     fs.writeFileSync("output.png", response.data);

// //     console.log("Image generated successfully");
// //   } catch (error) {
// //     console.log("Error:", error.response?.data?.toString() || error.message);
// //   }
// // }

// // generateImage();
// import axios from "axios";
// import fs from "fs";
// import path from "path";
// import dotenv from "dotenv";

// dotenv.config();

// async function generateImage() {
//   try {
//     const model = process.env.IMAGE_MODEL || "black-forest-labs/FLUX.1-schnell";

//     const promptThemes = [
//       "dark cinematic programmer",
//       "startup founder working late",
//       "village success story",
//       "anime motivational scene",
//       "cyberpunk city at night",
//       "discipline mindset",
//     ];

//     const randomPrompt =
//       promptThemes[Math.floor(Math.random() * promptThemes.length)];

//     const response = await axios({
//       method: "post",
//       url: `https://router.huggingface.co/hf-inference/models/${model}`,
//       headers: {
//         Authorization: `Bearer ${process.env.HF_TOKEN}`,
//         Accept: "image/png",
//       },
//       data: {
//         inputs: `${randomPrompt}, ultra realistic, instagram aesthetic, 4k`,
//         parameters: {
//           num_inference_steps: 4,
//         },
//       },
//       responseType: "arraybuffer",
//     });

//     if (!fs.existsSync("generated")) {
//       fs.mkdirSync("generated");
//     }

//     const fileName = `generated/${Date.now()}.png`;

//     fs.writeFileSync(fileName, response.data);

//     console.log(`✅ Generated: ${fileName}`);
//   } catch (error) {
//     console.log("Error:", error.response?.data?.toString() || error.message);
//   }
// }

// generateImage();
import { startScheduler } from "./services/scheduler.js";

console.log("Bot Started...");

startScheduler();
