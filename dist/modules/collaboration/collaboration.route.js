import { Router } from "express";
import { CollaborationController } from "./collaboration.controller.js";
const router = Router();
router.post("/request", CollaborationController.sendRequest);
router.get("/received", CollaborationController.getReceivedRequests);
router.patch("/:id", CollaborationController.updateStatus);
export default router;
//# sourceMappingURL=collaboration.route.js.map