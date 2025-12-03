import express from "express";
import {
  getAllUsers,
  createUser,
  deleteUser,
  updateUserRole
} from "../controllers/user.controller";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.delete("/:id", deleteUser);
router.put("/:userId/role", updateUserRole);

export default router;
