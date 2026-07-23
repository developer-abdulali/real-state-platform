import Inquiry from "../models/inquiry.model.js";
import Property from "../models/property.model.js";

// Buyer send inquiry
export const sendIquiry = async (req, res) => {
  try {
    const { propertyId, message } = req.body;

    const property = await Property.findById(propertyId).populate("seller");

    if (!property) {
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    }

    const inquiry = await Inquiry.create({
      property: property._id,
      buyer: req.user._id,
      seller: property.seller._id,
      message,
    });

    res
      .status(201)
      .json({ success: true, mesage: "Inquiry sent succesfully", inquiry });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get buyer inquiry
export const getInquires = async (req, res) => {
  try {
    const inquires = await Inquiry.find({ seller: req.user._id })
      .populate("buyer", "name email phone")
      .populate("property", "title price images city")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: inquires.length, inquiries: inquires });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Mart buyer inquiry as read
export const markAsRead = async (req, res) => {
  try {
    const inquires = await Inquiry.findById(req.params.id);

    if (!inquires) {
      return res
        .status(404)
        .json({ success: false, message: "Inquiries not found" });
    }

    inquires.isRead = true;
    await inquires.save();

    res.json({ success: true, message: "Marked as read" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
