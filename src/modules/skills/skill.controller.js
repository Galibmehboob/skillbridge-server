import { auth } from "../../config/auth.js";
import { SkillService } from "./skill.service.js";
const addSkill = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        await SkillService.addSkill({
            userId: session.user.id,
            category: req.body.category,
            title: req.body.title,
            level: req.body.level,
            hourlyRate: Number(req.body.hourlyRate),
            shortDescription: req.body.shortDescription,
            description: req.body.description,
            portfolio: req.body.portfolio,
            liveProject: req.body.liveProject,
            github: req.body.github,
            technologies: req.body.technologies,
            availability: req.body.availability,
            createdAt: new Date(),
        });
        return res.json({
            success: true,
            message: "Skill added successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
const getMySkills = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const skills = await SkillService.getMySkills(session.user.id);
        return res.json({
            success: true,
            data: skills,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
const getAllSkills = async (_req, res) => {
    try {
        const skills = await SkillService.getAllSkills();
        return res.json({
            success: true,
            data: skills,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
const deleteSkill = async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const id = String(req.params.id);
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Skill id is required",
            });
        }
        await SkillService.deleteSkill(id, session.user.id);
        return res.json({
            success: true,
            message: "Skill deleted",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong",
        });
    }
};
export const SkillController = {
    addSkill,
    getMySkills,
    getAllSkills,
    deleteSkill,
};
//# sourceMappingURL=skill.controller.js.map