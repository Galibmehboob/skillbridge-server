  import { ObjectId } from "mongodb";

  import { db } from "../../db/mongodb.js";
  import { COLLABORATION_COLLECTION } from "./collaboration.constant.js";
  import { USER_COLLECTION } from "../users/user.constant.js";

  const collection = db.collection(COLLABORATION_COLLECTION);
  const profileCollection =
    db.collection(USER_COLLECTION);

  const sendRequest = async (
    senderId: string,
    receiverId: string
  ) => {
    if (senderId === receiverId) {
      throw new Error(
        "You cannot collaborate with yourself."
      );
    }

    const already = await collection.findOne({
      senderId,
      receiverId,
    });

    if (already) {
      throw new Error("Already requested");
    }
console.log({
  senderId,
  receiverId,
});
    await collection.insertOne({
      senderId,
      receiverId,
      status: "pending",
      createdAt: new Date(),
    });

    return true;
  };


const getReceivedRequests = async (
  receiverId: string
) => {
  // console.log("Logged User:", receiverId);
    const profile = await profileCollection.findOne({
    userId: receiverId,
  });

  // console.log("Profile:", profile);

const allRequests = await collection.find({}).toArray();

console.log("ALL REQUESTS:", allRequests);

  const requests = await collection
    .find({
      receiverId,
      status: "pending",
    })
    .toArray();

  // console.log("DB Requests:", requests);

  const result = await Promise.all(
    requests.map(async (request) => {
      const sender = await profileCollection.findOne({
        userId: request.senderId,
      });

      // console.log("Sender Profile:", sender);

      return {
        ...request,
        sender,
      };
    })
  );
// console.log(
//   "Final Result:",
//   JSON.stringify(result, null, 2)
// );
  return result;
};

  const updateStatus = async (
    id: string,
    status: "accepted" | "rejected"
  ) => {
    await collection.updateOne(
      {
        _id: new ObjectId(id),
      },
      {
        $set: {
          status,
        },
      }
    );

    return true;
  };
  export const CollaborationService = {
    sendRequest,
    getReceivedRequests,
    updateStatus
  };