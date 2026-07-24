import express from "express";
import {
  getProfile,
  getPublicProfile,
  updateProfile,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const userRouter = express.Router();

userRouter.get("/profile", authMiddleware, getProfile);
userRouter.put(
  "/profile",
  authMiddleware,
  upload.single("profilePic"),
  updateProfile,
);

userRouter.get("/public/:id", getPublicProfile);

export default userRouter;
