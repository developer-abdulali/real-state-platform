import express from "express";
import {
  createContact,
  getAllContactMsgs,
} from "../controllers/contact.controller.js";
import {
  authMiddleware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const contactRouter = express.Router();

contactRouter.post("/", createContact);
contactRouter.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  getAllContactMsgs,
);

export default contactRouter;
