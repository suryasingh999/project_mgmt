import { Request, Response } from "express";
import { User } from "../models/User";
import { Role } from "../models/Role";

export const getAllUsers = async (req: Request, res: Response) => {
  const users = await User.find().populate("role");
  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const user = await User.create(req.body);
  res.json(user);
};

export const deleteUser = async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

export const updateUserRole = async (req: Request, res: Response) => {
  const { userId } = req.params;
  const { roleId } = req.body;

  const updated = await User.findByIdAndUpdate(
    userId,
    { role: roleId },
    { new: true }
  ).populate("role");

  res.json(updated);
};
