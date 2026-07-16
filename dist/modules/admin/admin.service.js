import { ObjectId } from "mongodb";
import { db } from "../../db/mongodb.js";
const userCollection = db.collection("user");
const skillCollection = db.collection("skills");
const collaborationCollection = db.collection("collaborations");
const getStats = async () => {
    const totalUsers = await userCollection.countDocuments();
    const blockedUsers = await userCollection.countDocuments({
        status: "blocked"
    });
    const totalSkills = await skillCollection.countDocuments();
    const totalRequests = await collaborationCollection.countDocuments();
    const pendingRequests = await collaborationCollection.countDocuments({
        status: "pending"
    });
    return {
        totalUsers,
        blockedUsers,
        totalSkills,
        totalRequests,
        pendingRequests
    };
};
const getAllUsers = async () => {
    return await userCollection
        .find({})
        .toArray();
};
const deleteUser = async (id) => {
    await userCollection.deleteOne({
        _id: new ObjectId(id)
    });
    return true;
};
const blockUser = async (id) => {
    await userCollection.updateOne({
        _id: new ObjectId(id)
    }, {
        $set: {
            status: "blocked"
        }
    });
    return true;
};
const unblockUser = async (id) => {
    await userCollection.updateOne({
        _id: new ObjectId(id)
    }, {
        $set: {
            status: "active"
        }
    });
    return true;
};
export const AdminService = {
    getStats,
    getAllUsers,
    deleteUser,
    blockUser,
    unblockUser
};
//# sourceMappingURL=admin.service.js.map