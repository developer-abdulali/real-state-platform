import express from "express";
import {
  deleteConversation,
  deleteMessage,
  getChatMessage,
  getUserMessages,
  sendMessage,
  startChat,
} from "../controllers/chat.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const chatRouter = express.Router();

chatRouter.use(authMiddleware);

chatRouter.post("/start", startChat);
chatRouter.post("/send", sendMessage);
chatRouter.get("/user", getUserMessages);
chatRouter.delete("/:chatId/message/:messageId", deleteMessage);
chatRouter.delete("/:chatId", deleteConversation);
chatRouter.get("/:chatId", getChatMessage);

export default chatRouter;
