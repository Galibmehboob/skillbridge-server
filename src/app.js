import cors from "cors";
import "dotenv/config";
import router from "./routes/index.js";
import adminRoutes from "./modules/admin/admin.route.js";
import express from "express";
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "SkillBridge Server is running.",
    });
});
app.use("/api/admin", adminRoutes);
app.use(express.json());
app.use("/api", router);
export default app;
//# sourceMappingURL=app.js.map