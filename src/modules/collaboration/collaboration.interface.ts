export interface CollaborationRequest {
  senderId: string;
  receiverId: string;

  status: "pending" | "accepted" | "rejected";

  createdAt: Date;
  updatedAt?: Date;
}