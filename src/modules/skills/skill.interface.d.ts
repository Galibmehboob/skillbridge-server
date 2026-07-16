import { ObjectId } from "mongodb";
export interface ISkill {
    _id?: ObjectId;
    userId: string;
    category: string;
    title: string;
    level: string;
    hourlyRate: number;
    shortDescription: string;
    description: string;
    portfolio: string;
    liveProject: string;
    github: string;
    technologies: string[];
    availability: "Available" | "Busy" | "Unavailable";
    createdAt: Date;
}
//# sourceMappingURL=skill.interface.d.ts.map