import type { Request, Response } from "express";

import { UserService } from "./user.service.js";
import { auth } from "../../config/auth.js";


type UserParams = {
  id: string;
};

const getMe = async (req: Request, res: Response) => {
  try {
   const session = await auth.api.getSession({
  headers: new Headers(req.headers as HeadersInit),
});

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await UserService.getMe(session.user.id);

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const updateMe = async (req: Request, res: Response) => {
  try {
    console.log(req.body);
   const session = await auth.api.getSession({
  headers: new Headers(req.headers as HeadersInit),
});

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await UserService.updateMe(session.user.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const getUsers = async (req: Request, res: Response) => {
  try {
    const {
      search = "",
      skill = "",
      page = "1",
      limit = "9",
    } = req.query;

    const result = await UserService.getUsers({
      search: String(search),
      skill: String(skill),
      page: Number(page),
      limit: Number(limit),
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong",
    });
  }
};

const getUserById = async (
  req: Request<UserParams>,
  res: Response
) => {
  try {
    const { id } = req.params;

    const result = await UserService.getUserById(id);

    return res.json({
      success: true,
      data: result,
    });
  } catch {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
};

export const UserController = {
  getUsers,
  getMe,
  updateMe,
  getUserById,
};