import type { Request, Response } from "express";
declare const stats: (req: Request, res: Response) => Promise<void>;
declare const users: (req: Request, res: Response) => Promise<void>;
declare const deleteUser: (req: Request, res: Response) => Promise<void>;
declare const blockUser: (req: Request, res: Response) => Promise<void>;
declare const unblockUser: (req: Request, res: Response) => Promise<void>;
export declare const AdminController: {
    stats: typeof stats;
    users: typeof users;
    deleteUser: typeof deleteUser;
    blockUser: typeof blockUser;
    unblockUser: typeof unblockUser;
};
export {};
//# sourceMappingURL=admin.controller.d.ts.map