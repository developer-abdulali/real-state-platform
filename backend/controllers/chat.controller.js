import Chat from "../models/chat.model.js";

// Create a chat
export const startChat = async (req, res) => {
  try {
    const { propertyId, sellerId, buyerId: providedBuyerId } = req.body;

    let buyerId, finalSellerId;

    if (req.user.role === "seller") {
      buyerId = providedBuyerId;
      finalSellerId = req.user._id;
    } else {
      buyerId = req.user._id;
      finalSellerId = sellerId;
    }

    if (!buyerId || !finalSellerId) {
      return res.json({
        message: "Missing buyer or seller IDs",
      });
    }

    // Check for an existing chat between buyer and seller
    let chat = await Chat.findOne({
      buyer: buyerId,
      seller: finalSellerId,
    });

    // Create chat
    if (!chat) {
      chat = await Chat.create({
        property: propertyId,
        buyer: buyerId,
        seller: finalSellerId,
        messages: [],
      });
    }

    chat = await Chat.findById(chat._id)
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .populate("property", "title price images");

    res.json(chat);
  } catch (err) {
    res.status(500).json({
      message: "Error creating chat or getting previous one",
      error: err.message,
    });
  }
};

export const sendMessage = async (res, req) => {
  try {
    const { chatId, text, image } = req.body;
    const userId = req.user.id;

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    if (
      !chat.buyer.toString() !== userId &&
      chat.seller.toString() !== userId
    ) {
      return res.status(403).json({
        message: "Not authorized to send message in this chat",
      });
    }

    const newMessage = {
      sender: userId,
      text,
      image,
      createdAt: new Date(),
    };

    chat.messages.push(newMessage);
    await chat.save();

    const savedMessage = chat.messages[chat.messages.length - 1];
    res.json({ chat, newMessage: savedMessage });
  } catch (err) {
    res.status(500).json({
      message: "Error sending message",
      error: err.message,
    });
  }
};

// Get chats for user(all)
export const getUserMessages = async (res, req) => {
  try {
    const userId = req.user._id;
    const chats = await Chat.find({
      $or: [{ buyer: userId }, { seller: userId }],
    })
      .populate("buyer", "name email phone")
      .populate("seller", "name email phone")
      .populate("property", "title price images")
      .sort({ createdAt: -1 });

    res.json(chats);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user chats",
      error: err.message,
    });
  }
};

// Get chat message
export const getChatMessage = async (res, req) => {
  try {
    const chat = await Chat.findById(req.params.chatId).populate(
      "messages.sender",
      "name profilePic",
    );

    if (!chat) return res.satus(404).json({ message: "Chat not found" });

    const message = chat.messages.id(req.params.messageId);
    if (!message) return res.satus(404).json({ message: "Message not found" });

    // Only sender can delete their message
    if (message.sender.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "Not authorized to delete the message",
      });
    }

    chat.messages.pull(req.params.messageId);
    await chat.save();

    res.json({ message: "Message deleted successfully", chat });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user chats",
      error: err.message,
    });
  }
};
