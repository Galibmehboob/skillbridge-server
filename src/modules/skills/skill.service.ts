import { ObjectId } from "mongodb";

import { db } from "../../db/mongodb.js";
import { SKILL_COLLECTION } from "./skill.constant.js";
import type { ISkill } from "./skill.interface.js";


const collection = db.collection<ISkill>(
  SKILL_COLLECTION
);

const addSkill = async (
  payload: ISkill
) => {
  await collection.insertOne({
    ...payload,
    createdAt: new Date(),
  });

  return true;
};

const getMySkills = async (
  userId: string
) => {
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


const deleteSkill = async (
  id: string,
  userId: string
) => {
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