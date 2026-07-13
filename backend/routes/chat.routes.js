import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  getChatMessage,
  getUserMessages,
  sendMessage,
  startChat,
} from "../controllers/chat.controller.js";

const chatRouter = express.Router();

chatRouter.use(authMiddleware);

chatRouter.post("/start", startChat);
chatRouter.post("/send", sendMessage);
chatRouter.get("/user", getUserMessages);
chatRouter.get("/:chatId", getChatMessage);

export default chatRouter;
