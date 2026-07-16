import { ObjectId } from "mongodb";
declare const getUserById: (id: string) => Promise<{
    _id: ObjectId;
    skills: import("mongodb").WithId<import("bson").Document>[];
}>;
declare const getMe: (userId: string) => Promise<import("mongodb").WithId<import("bson").Document> | null>;
declare const updateMe: (userId: string, payload: Record<string, unknown>) => Promise<boolean>;
declare const updateUserDefaultFields: () => Promise<void>;
type GetUsersOptions = {
    search: string;
    skill: string;
    page: number;
    limit: number;
};
declare const getUsers: ({ search, skill, page, limit, }: GetUsersOptions) => Promise<{
    success: boolean;
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPage: number;
    };
    data: import("mongodb").WithId<import("bson").Document>[];
}>;
export declare const UserService: {
    getUsers: typeof getUsers;
    getMe: typeof getMe;
    updateMe: typeof updateMe;
    getUserById: typeof getUserById;
    updateUserDefaultFields: typeof updateUserDefaultFields;
};
export {};
//# sourceMappingURL=user.service.d.ts.map