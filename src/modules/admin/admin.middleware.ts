import type { Request, Response, NextFunction } from "express";
import { auth } from "../../config/auth.js";
import { db } from "../../db/mongodb.js";
import { ObjectId } from "mongodb";


const userCollection = db.collection("user");


export const adminMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const session = await auth.api.getSession({
    headers: new Headers(req.headers as HeadersInit),
  });
console.log(session);

  if(!session){
    return res.status(401).json({
      success:false,
      message:"Unauthorized"
    });
  }


 const user = await userCollection.findOne({
  _id: new ObjectId(session.user.id),
});


  if(user?.role !== "admin"){
    return res.status(403).json({
      success:false,
      message:"Forbidden"
    });
  }


  next();
};