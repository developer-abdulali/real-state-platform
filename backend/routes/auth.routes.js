import express from "express";
import {
  forgotUserPassword,
  getUserProfile,
  loginUser,
  logoutUser,
  registerUser,
  resetPassword,
  verifyUserEmail,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);

authRouter.get("/me", authMiddleware, getUserProfile);
authRouter.post("/verify-email", verifyUserEmail);

authRouter.post("/logout", logoutUser);
authRouter.post("/forgot-password", forgotUserPassword);
authRouter.post("/reset-password/:token", resetPassword);

export default authRouter;
