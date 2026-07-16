import { Router } from "express";
import { SkillController } from "./skill.controller.js";
const router = Router();
router.post("/", SkillController.addSkill);
router.get("/me", SkillController.getMySkills);
router.delete("/:id", SkillController.deleteSkill);
router.get("/", SkillController.getAllSkills);
export default router;
//# sourceMappingURL=skill.route.js.map