export declare const auth: import("better-auth").Auth<{
    database: (options: import("better-auth").BetterAuthOptions) => import("better-auth").DBAdapter<import("better-auth").BetterAuthOptions>;
    emailAndPassword: {
        enabled: true;
        requireEmailVerification: false;
    };
    trustedOrigins: string[];
    experimental: {
        joins: true;
    };
    user: {
        additionalFields: {
            role: {
                type: "string";
                defaultValue: string;
            };
            status: {
                type: "string";
                defaultValue: string;
            };
        };
    };
    session: {
        additionalFields: {
            role: {
                type: "string";
                defaultValue: string;
            };
            status: {
                type: "string";
                defaultValue: string;
            };
        };
    };
}>;
//# sourceMappingURL=auth.d.ts.map