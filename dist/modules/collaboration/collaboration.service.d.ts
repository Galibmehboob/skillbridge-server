import { ObjectId } from "mongodb";
declare const sendRequest: (senderId: string, receiverId: string) => Promise<boolean>;
declare const getReceivedRequests: (receiverId: string) => Promise<{
    _id: ObjectId;
    sender: import("mongodb").WithId<import("bson").Document> | null;
}[]>;
declare const updateStatus: (id: string, status: "accepted" | "rejected") => Promise<boolean>;
export declare const CollaborationService: {
    sendRequest: typeof sendRequest;
    getReceivedRequests: typeof getReceivedRequests;
    updateStatus: typeof updateStatus;
};
export {};
//# sourceMappingURL=collaboration.service.d.ts.map