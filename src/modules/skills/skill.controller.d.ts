import type { Request, Response } from "express";
declare const addSkill: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getMySkills: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getAllSkills: (_req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const deleteSkill: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const SkillController: {
    addSkill: typeof addSkill;
    getMySkills: typeof getMySkills;
    getAllSkills: typeof getAllSkills;
    deleteSkill: typeof deleteSkill;
};
export {};
//# sourceMappingURL=skill.controller.d.ts.map