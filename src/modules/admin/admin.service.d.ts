declare const getStats: () => Promise<{
    totalUsers: number;
    blockedUsers: number;
    totalSkills: number;
    totalRequests: number;
    pendingRequests: number;
}>;
declare const getAllUsers: () => Promise<import("mongodb").WithId<import("bson").Document>[]>;
declare const deleteUser: (id: string) => Promise<boolean>;
declare const blockUser: (id: string) => Promise<boolean>;
declare const unblockUser: (id: string) => Promise<boolean>;
export declare const AdminService: {
    getStats: typeof getStats;
    getAllUsers: typeof getAllUsers;
    deleteUser: typeof deleteUser;
    blockUser: typeof blockUser;
    unblockUser: typeof unblockUser;
};
export {};
//# sourceMappingURL=admin.service.d.ts.map