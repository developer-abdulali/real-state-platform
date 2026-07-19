import User from "../models/user.model.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// Get profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get public profile
export const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      "name email role profilePic createdAt updatedAt",
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, removeProfilePic } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (address !== undefined) user.address = address;

    let imageMessage = null;
    if (req.file) {
      try {
        const uploadResult = await uploadToCloudinary(req.file, "profile_pics");
        user.profilePic = uploadResult.secure_url;
      } catch (uploadError) {
        imageMessage = "Profile picture upload failed: " + uploadError.message;
      }
    } else if (removeProfilePic === "true") {
      user.profilePic = null;
    }

    await user.save();
    const updatedUser = await User.findById(user._id).select("-password");
    res.json({
      success: true,
      message: imageMessage || "Profile Updated",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
