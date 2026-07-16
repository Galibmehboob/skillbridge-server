import type { Request, Response } from "express";
type UserParams = {
    id: string;
};
declare const getMe: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const updateMe: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getUsers: (req: Request, res: Response) => Promise<void>;
declare const getUserById: (req: Request<UserParams>, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const UserController: {
    getUsers: typeof getUsers;
    getMe: typeof getMe;
    updateMe: typeof updateMe;
    getUserById: typeof getUserById;
};
export {};
//# sourceMappingURL=user.controller.d.ts.map