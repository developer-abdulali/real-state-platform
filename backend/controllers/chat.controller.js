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
      return res.status(400).json({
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
    return res.status(500).json({
      message: "Error creating chat or getting previous one",
      error: err.message,
    });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { chatId, text, image } = req.body;
    const userId = req.user._id;

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    if (
      chat.buyer.toString() !== userId.toString() &&
      chat.seller.toString() !== userId.toString()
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

    const populatedChat = await Chat.findById(chat._id)
      .populate("buyer", "name email phone profilePic")
      .populate("seller", "name email phone profilePic")
      .populate("property", "title price images");

    const savedMessage =
      populatedChat.messages[populatedChat.messages.length - 1];
    res.json({ chat: populatedChat, newMessage: savedMessage });
  } catch (err) {
    return res.status(500).json({
      message: "Error sending message",
      error: err.message,
    });
  }
};

// Get chats for user(all)
export const getUserMessages = async (req, res) => {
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
  } catch (err) {
    return res.status(500).json({
      message: "Error fetching user chats",
      error: err.message,
    });
  }
};

// Delete a message
export const deleteMessage = async (req, res) => {
  try {
    const { chatId, messageId } = req.params;
    const userId = req.user._id;

    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found" });

    if (
      chat.buyer.toString() !== userId.toString() &&
      chat.seller.toString() !== userId.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const message = chat.messages.id(messageId);
    if (!message) return res.status(404).json({ message: "Message not found" });

    if (message.sender.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this message" });
    }

    chat.messages.pull(messageId);
    await chat.save();

    res.json({
      message: "Message deleted successfully",
      messages: chat.messages,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting message",
      error: error.message,
    });
  }
};

// Delete a conversation
export const deleteConversation = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user._id;

    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found" });

    if (
      chat.buyer.toString() !== userId.toString() &&
      chat.seller.toString() !== userId.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Chat.findByIdAndDelete(chatId);

    res.json({ message: "Conversation deleted successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting conversation",
      error: error.message,
    });
  }
};

// Get chat messages
export const getChatMessage = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId)
      .populate("buyer", "name email phone profilePic")
      .populate("seller", "name email phone profilePic")
      .populate("property", "title price images")
      .populate("messages.sender", "name profilePic");

    if (!chat) return res.status(404).json({ message: "Chat not found" });

    res.json({ chat, message: chat.messages });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching chat messages",
      error: error.message,
    });
  }
};
