export interface IUser {
    userId: string;
    name: string;
    email: string;
    image?: string;
    bio?: string;
    location?: string;
    github?: string;
    linkedin?: string;
    portfolio?: string;
    skills?: string[];
    role: "student" | "mentor" | "admin";
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=user.interface.d.ts.map