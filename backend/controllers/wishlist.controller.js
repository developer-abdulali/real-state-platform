import Wishlist from "../models/wishlist.model.js";

// Add property to wishlist
export const addPropertyToWishlist = async (req, res) => {
  try {
    const propertyId = req.params.propertyId;

    const existingProperty = await Wishlist.findOne({
      user: req.user._id,
      property: propertyId,
    });

    if (existingProperty) {
      return res.status(200).json({
        success: true,
        message: "Already in wishlist",
      });
    }

    const propertyInWishlist = await Wishlist.create({
      user: req.user._id,
      property: propertyId,
    });

    res.status(201).json({
      success: true,
      message: "Added to withlist",
      propertyInWishlist,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get the property that is in wishlist
export const getWishlist = async (req, res) => {
  try {
    const data = await Wishlist.find({
      user: req.user._id,
    }).pupulate("property");

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Wishlist is empty",
      });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Remove a property from wishlist
export const removeWishlist = async (req, res) => {
  try {
    const propertyId = req.params.propertyId;

    const result = await Wishlist.findOneAndDelete({
      user: req.user._id,
      property: propertyId,
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Wishlist is empty",
      });
    }

    res.status(200).json({ success: true, message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
