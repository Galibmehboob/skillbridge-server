// import dotenv from "dotenv";
// import app from "./app.js";



// dotenv.config();

// const PORT = Number(process.env.PORT) || 5000;

// app.listen(PORT, () => {
//   console.log(`SkillBridge Server running on http://localhost:${PORT}`);
// });

import "dotenv/config";
import app from "./app.js";
import { client } from "./db/mongodb.js";

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await client.connect();

    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(` SkillBridge Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(" MongoDB Connection Failed:", error);
    process.exit(1);
  }
}

startServer();