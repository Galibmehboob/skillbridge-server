import type { Request, Response } from "express";
declare const sendRequest: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getReceivedRequests: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const updateStatus: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const CollaborationController: {
    sendRequest: typeof sendRequest;
    getReceivedRequests: typeof getReceivedRequests;
    updateStatus: typeof updateStatus;
};
export {};
//# sourceMappingURL=collaboration.controller.d.ts.map