import type {Request,Response} from "express";
import {AdminService} from "./admin.service.js";



const stats = async(
req:Request,
res:Response
)=>{

const result =
await AdminService.getStats();

res.json({
 success:true,
 data:result
});

};



const users = async(
req:Request,
res:Response
)=>{

const result =
await AdminService.getAllUsers();


res.json({
 success:true,
 data:result
});

};



const deleteUser = async(
req:Request,
res:Response
)=>{

await AdminService.deleteUser(
 String(req.params.id)
);


res.json({
 success:true
});

};



const blockUser = async(
req:Request,
res:Response
)=>{


await AdminService.blockUser(
String(req.params.id)
);


res.json({
success:true
});


};



const unblockUser = async(
req:Request,
res:Response
)=>{


await AdminService.unblockUser(
String(req.params.id)
);


res.json({
success:true
});


};



export const AdminController={
 stats,
 users,
 deleteUser,
 blockUser,
 unblockUser
};