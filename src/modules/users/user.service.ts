

import { db } from "../../db/mongodb.js";
import { USER_COLLECTION } from "./user.constant.js";
import { ObjectId } from "mongodb";
import { SKILL_COLLECTION } from "../skills/skill.constant.js";


const getUserById = async (id: string) => {
  const user = await profileCollection.findOne({
    _id: new ObjectId(id),
  });

  if (!user) {
    throw new Error("User not found");
  }

  const skills = await skillCollection
    .find({
      userId: user.userId,
    })
    .toArray();

  return {
    ...user,
    skills,
  };
};


const profileCollection = db.collection(USER_COLLECTION);
const authUserCollection = db.collection("user");
const skillCollection = db.collection(SKILL_COLLECTION);


const getMe = async (userId: string) => {
  return await profileCollection.findOne({
    userId,
  });
};

const updateMe = async (
  userId: string,
  payload: Record<string, unknown>
) => {
  // Profile collection
  await profileCollection.updateOne(
    { userId },
    {
      $set: {
        ...payload,
        updatedAt: new Date(),
      },
      $setOnInsert: {
        createdAt: new Date(),
      },
    },
    {
      upsert: true,
    }
  );

  // Better Auth user collection
  const authUpdate: Record<string, unknown> = {};

  if (payload.name) {
    authUpdate.name = payload.name;
  }

  if (payload.image) {
    authUpdate.image = payload.image;
  }

  if (Object.keys(authUpdate).length) {
    await authUserCollection.updateOne(
      {
        _id: new ObjectId(userId),
      },
      {
        $set: authUpdate,
      }
    );
  }

  return true;
};
const updateUserDefaultFields = async () => {
  await authUserCollection.updateMany(
    {
      role: { $exists: false },
    },
    {
      $set: {
        role: "user",
        status: "active",
      },
    }
  );
};








type GetUsersOptions = {
  search: string;
  skill: string;
  page: number;
  limit: number;
};

const getUsers = async ({
  search,
  skill,
  page,
  limit,
}: GetUsersOptions) => {
  const filter: Record<string, unknown> = {};
  

  if (search) {
    filter.name = {
      $regex: search,
      $options: "i",
    };
  }

  if (skill) {
    filter.skills = skill;
  }

  const skip = (page - 1) * limit;

  const total = await profileCollection.countDocuments(filter);

 const users = await profileCollection
  .find(filter)
  .skip(skip)
  .limit(limit)
  .toArray();

  return {
    success: true,
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
    data: users,
  };
};


export const UserService = {
  getUsers,
  getMe,
  updateMe,
  getUserById,
  updateUserDefaultFields
};