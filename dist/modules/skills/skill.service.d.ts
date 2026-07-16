import type { ISkill } from "./skill.interface.js";
declare const addSkill: (payload: ISkill) => Promise<boolean>;
declare const getMySkills: (userId: string) => Promise<import("mongodb").WithId<ISkill>[]>;
declare const getAllSkills: () => Promise<import("mongodb").WithId<ISkill>[]>;
declare const deleteSkill: (id: string, userId: string) => Promise<boolean>;
export declare const SkillService: {
    addSkill: typeof addSkill;
    getAllSkills: typeof getAllSkills;
    getMySkills: typeof getMySkills;
    deleteSkill: typeof deleteSkill;
};
export {};
//# sourceMappingURL=skill.service.d.ts.map