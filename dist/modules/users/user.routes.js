import { Router } from "express";
import { UserController } from "./user.controller.js";
const router = Router();
router.get("/", UserController.getUsers);
router.get("/me", UserController.getMe);
router.patch("/me", UserController.updateMe);
router.get("/:id", UserController.getUserById);
export default router;
//# sourceMappingURL=user.routes.js.map