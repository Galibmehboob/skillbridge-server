import cors from "cors";
import "dotenv/config";
import router from "./routes/index.js";
import type { Request, Response } from "express";
import express from "express";


const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "SkillBridge Server is running.",
  });
});


app.use("/api", router);


app.use(express.json());

export default app;