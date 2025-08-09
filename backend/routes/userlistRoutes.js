// routes/userRoutes.js
import express from "express";
import {
  getUsers,
  addUser,
  editUser,
  deleteUser,
} from "../controllers/UserListController.js";

const router = express.Router();

router.get("/get", getUsers);
router.post("/add", addUser);
router.put("/:id", editUser);
router.delete("/:id", deleteUser);

export default router;
