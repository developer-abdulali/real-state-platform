import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  addPropertyToWishlist,
  getWishlist,
  removeWishlist,
} from "../controllers/wishlist.controller.js";

const wishlistRouter = express.Router();

wishlistRouter.post("/:propertyId", authMiddleware, addPropertyToWishlist);
wishlistRouter.get("/", authMiddleware, getWishlist);

wishlistRouter.delete("/:propertyId", authMiddleware, removeWishlist);

export default wishlistRouter;
