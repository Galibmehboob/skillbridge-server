import { Router } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "../config/auth.js";
import collaborationRoutes from "../modules/collaboration/collaboration.route.js";
import skillRoutes from "../modules/skills/skill.route.js";
const router = Router();
router.all("/auth/*splat", toNodeHandler(auth));
import userRoutes from "../modules/users/user.routes.js";
router.use("/users", userRoutes);
router.use("/collaborations", collaborationRoutes);
router.use("/skills", skillRoutes);
export default router;
//# sourceMappingURL=index.js.map