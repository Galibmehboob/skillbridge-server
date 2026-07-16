import { Router } from "express";
import { AdminController } from "./admin.controller.js";
import { adminMiddleware } from "./admin.middleware.js";
const router = Router();
router.use(adminMiddleware);
router.get("/stats", AdminController.stats);
router.get("/users", AdminController.users);
router.delete("/users/:id", AdminController.deleteUser);
router.patch("/users/:id/block", AdminController.blockUser);
router.patch("/users/:id/unblock", AdminController.unblockUser);
export default router;
//# sourceMappingURL=admin.route.js.map