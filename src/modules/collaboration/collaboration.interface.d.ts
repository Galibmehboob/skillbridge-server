export interface CollaborationRequest {
    senderId: string;
    receiverId: string;
    status: "pending" | "accepted" | "rejected";
    createdAt: Date;
    updatedAt?: Date;
}
//# sourceMappingURL=collaboration.interface.d.ts.map