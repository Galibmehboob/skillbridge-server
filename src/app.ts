import cors from "cors";
import "dotenv/config";
import router from "./routes/index.js";
import adminRoutes from "./modules/admin/admin.route.js";
import type { Request, Response } from "express";
import express from "express";


const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "SkillBridge Server is running.",
  });
});

app.use(
"/api/admin",
adminRoutes
);

app.use(express.json());

app.use("/api", router);



export default app;