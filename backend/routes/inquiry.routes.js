import express from "express";
import {
  authMiddleware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import {
  getInquires,
  markAsRead,
  sendIquiry,
} from "../controllers/inquiry.controller.js";

const inquiryRouter = express.Router();

inquiryRouter.post("/", authMiddleware, authorizeRoles("buyer"), sendIquiry);
inquiryRouter.get(
  "/seller",
  authMiddleware,
  authorizeRoles("seller"),
  getInquires,
);
inquiryRouter.patch("/:id/read", authMiddleware, markAsRead);

export default inquiryRouter;
