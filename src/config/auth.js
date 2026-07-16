import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "../db/mongodb.js";
export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
    },
    trustedOrigins: [
        process.env.CLIENT_URL,
    ],
    experimental: {
        joins: true,
    },
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "user",
            },
            status: {
                type: "string",
                defaultValue: "active",
            },
        },
    },
    session: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "user",
            },
            status: {
                type: "string",
                defaultValue: "active",
            },
        },
    },
});
//# sourceMappingURL=auth.js.map