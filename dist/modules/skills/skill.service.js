import { ObjectId } from "mongodb";
import { db } from "../../db/mongodb.js";
import { SKILL_COLLECTION } from "./skill.constant.js";
const collection = db.collection(SKILL_COLLECTION);
const addSkill = async (payload) => {
    await collection.insertOne({
        ...payload,
        createdAt: new Date(),
    });
    return true;
};
const getMySkills = async (userId) => {
    return await collection
        .find({
        userId,
    })
        .sort({
        createdAt: -1,
    })
        .toArray();
};
const getAllSkills = async () => {
    return await collection
        .find({})
        .sort({
        createdAt: -1,
    })
        .toArray();
};
const deleteSkill = async (id, userId) => {
    await collection.deleteOne({
        _id: new ObjectId(id),
        userId,
    });
    return true;
};
export const SkillService = {
    addSkill,
    getAllSkills,
    getMySkills,
    deleteSkill,
};
//# sourceMappingURL=skill.service.js.map