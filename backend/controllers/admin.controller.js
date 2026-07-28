import Inquiry from "../models/inquiry.model.js";
import Property from "../models/property.model.js";
import User from "../models/user.model.js";

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 50));
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find().select("-password").skip(skip).limit(limit).sort({ createdAt: -1 }),
      User.countDocuments(),
    ]);

    res.json({
      success: true,
      count: users.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Block particular user
export const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      success: true,
      message: user.isBlocked ? "User Blocked" : "User unblocked",
      isBlocked: user.isBlocked,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete particular user
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all user properties
export const getAllProperties = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 50));
    const skip = (page - 1) * limit;

    const [properties, total] = await Promise.all([
      Property.find()
        .populate("seller", "name email")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Property.countDocuments(),
    ]);

    if (!properties) {
      return res.status(404).json({ message: "Properties not found" });
    }

    res.json({
      success: true,
      count: properties.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      properties,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get particular user property
export const deleteProperty = async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Property deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all inquiries
export const getAllInquiries = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 50));
    const skip = (page - 1) * limit;

    const [inquiries, total] = await Promise.all([
      Inquiry.find()
        .populate("buyer", "name email")
        .populate("seller", "name email")
        .populate("property", "title price")
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      Inquiry.countDocuments(),
    ]);

    res.json({
      success: true,
      count: inquiries.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      inquiries,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProperties = await Property.countDocuments();

    const activeListings = await Property.countDocuments({ status: "sale" });
    const soledProperties = await Property.countDocuments({ status: "sold" });

    res.json({
      success: true,
      stats: { totalUsers, totalProperties, activeListings, soledProperties },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get pending seller accounts
export const getPendingSellerAccount = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 50));
    const skip = (page - 1) * limit;

    const query = { role: "seller", isApproved: false };

    const [pendingSellers, total] = await Promise.all([
      User.find(query).select("-password").skip(skip).limit(limit).sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    res.json({
      success: true,
      count: pendingSellers.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      pendingSellers,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Approve seller account function
export const approveSellerAccount = async (req, res) => {
  try {
    const seller = await User.findById(req.params.id);

    if (!seller || seller.role !== "seller") {
      return res.json({
        success: false,
        message: "You are not seller or seller not found",
      });
    }

    ((seller.isApproved = true), await seller.save());

    res.json({
      success: true,
      message: "Seller approved successfully",
      seller,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: err.message });
  }
};
