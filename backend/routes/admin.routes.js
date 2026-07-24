import express from "express";
import {
  approveSellerAccount,
  blockUser,
  deleteProperty,
  deleteUser,
  getAllInquiries,
  getAllProperties,
  getAllUsers,
  getDashboardStats,
  getPendingSellerAccount,
} from "../controllers/admin.controller.js";
import {
  authMiddleware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const adminRouter = express.Router();

adminRouter.use(authMiddleware, authorizeRoles("admin"));

adminRouter.get("/users", getAllUsers);
adminRouter.patch("/users/:id/block", blockUser);

adminRouter.delete("/users/:id", deleteUser);
adminRouter.get("/properties", getAllProperties);

adminRouter.delete("/properties/:id", deleteProperty);
adminRouter.get("/inquiries", getAllInquiries);

adminRouter.get("/stats", getDashboardStats);

adminRouter.get("/pending-sellers", getPendingSellerAccount);
adminRouter.patch("/approve-seller/:id", approveSellerAccount);

export default adminRouter;
