import express from "express";
import {
  addProperty,
  deleteProperty,
  getAllProperties,
  getMyProperties,
  getPropertyCounts,
  getPropertyDetails,
  getSellerDashboard,
  updateProperty,
  updatePropertyStatus,
} from "../controllers/property.controller.js";
import {
  authMiddleware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const propertyRouter = express.Router();

propertyRouter.get("/", getAllProperties);

// Protect the routes that only seller can do these works
propertyRouter.post(
  "/",
  authMiddleware,
  authorizeRoles("seller"),
  upload.array("images", 10),
  addProperty,
);

propertyRouter.get(
  "/my",
  authMiddleware,
  authorizeRoles("seller"),
  getMyProperties,
);
propertyRouter.put(
  "/:id",
  authMiddleware,
  authorizeRoles("seller"),
  upload.array("images", 10),
  updateProperty,
);

propertyRouter.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("seller"),
  deleteProperty,
);
propertyRouter.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("seller"),
  updatePropertyStatus,
);

propertyRouter.get("/counts", getPropertyCounts);
propertyRouter.get("/:id", getPropertyDetails);

propertyRouter.get(
  "/seller/dashboard",
  authMiddleware,
  authorizeRoles("seller"),
  getSellerDashboard,
);

export default propertyRouter;
