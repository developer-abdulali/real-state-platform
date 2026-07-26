import { useLocation } from "react-router-dom";
import { chatMessagesStyles as styles } from "../../assets/dummyStyles";
import { useAuthContext } from "../../context/authContext";
import { useChatContext } from "../../context/chatContext";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../../config";
import Navbar from "../../components/navigation/navbar";
import {
  HiChevronLeft,
  HiOutlineChatAlt2,
  HiOutlineTrash,
  HiPaperAirplane,
} from "react-icons/hi";

const ChatMessages = () => {
  const { user, token } = useAuthContext();
  const location = useLocation();
  const messagesEndRef = useRef(null);

  const { socket, activeChat, setActiveChat, joinChat, sendMsg } =
    useChatContext();

  const [conversation, setConversation] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Get the partner
  const getChatPartner = (chat) => {
    if (!chat?.buyer?._id || !chat?.seller?._id) return null;
    return String(user._id) === String(chat.buyer._id) ? chat.seller : chat.buyer;
  };

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !activeChat) return;

    const textToSend = newMessage;
    setNewMessage("");

    try {
      const res = await axios.post(
        `${BACKEND_API_URL}/chat/send`,
        { chatId: activeChat._id, text: textToSend },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const { chat: updatedChat, newMessage: newMsg } = res.data;
      if (newMsg) {
        setMessages((prev) => [...prev, newMsg]);
        setConversation((prev) =>
          prev.map((c) =>
            c._id === updatedChat._id
              ? { ...c, messages: updatedChat.messages }
              : c,
          ),
        );
        const partner = getChatPartner(activeChat);
        sendMsg(
          activeChat._id,
          textToSend,
          newMsg._id,
          newMsg.createdAt,
          newMsg.image,
          partner?._id,
        );
      }

      scrollToBottom();
    } catch (err) {
      console.error("Error sending message", err);
      if (err.response?.status === 404) {
        setActiveChat(null);
        setConversation((prev) => prev.filter((c) => c._id !== activeChat._id));
      } else {
        alert("Error sending message");
      }
    }
  };

  // Delete message
  const deleteChatMessage = async (chatId, messageId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }
    try {
      const res = await axios.delete(
        `${BACKEND_API_URL}/chat/${chatId}/message/${messageId}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setMessages(res.data.messages);
    } catch (err) {
      console.error("Failed to delete chat", err);
      alert("Failed to delete chat");
    }
  };

  // Delete chat conversation
  const deleteChatConversation = async (e, chatId) => {
    e.stopPropagation();

    if (!window.confirm("Are you sure you want to delete this conversation?")) {
      return;
    }
    try {
      await axios.delete(`${BACKEND_API_URL}/chat/${chatId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConversation((prev) => prev.filter((c) => c._id !== chatId));
      if (activeChat?._id === chatId) setActiveChat(null);
    } catch (err) {
      console.error("Failed to delete chat conversation", err);
      alert("Failed to delete chat conversation");
    }
  };

  useEffect(() => {
    // Fetch conversation between buyer and seller
    const fetchConversation = async () => {
      try {
        const res = await axios.get(`${BACKEND_API_URL}/chat/user`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const fetchedConversation = res.data;
        setConversation(fetchedConversation);

        if (location.state?.chat) {
          const existingChat = fetchedConversation.find(
            (c) => c._id === location.state.chat._id,
          );

          setActiveChat(existingChat || location.state.chat);
        }
      } catch (err) {
        console.error("Error fetching conversation", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConversation();
  }, [user, location.state]);

  useEffect(() => {
    if (activeChat?._id) {
      const fetchMessages = async () => {
        try {
          const res = await axios.get(
            `${BACKEND_API_URL}/chat/${activeChat._id}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            },
          );
          setMessages(res.data.message || []);
          joinChat(activeChat._id);
          scrollToBottom();
        } catch (err) {
          console.error("Error fetching messages:", err);
          if (err.response?.status === 404) {
            setActiveChat(null);
            setConversation((prev) =>
              prev.filter((c) => c._id !== activeChat._id),
            );
          } else {
            alert("Error fetching messages");
          }
        }
      };
      fetchMessages();
    }
  }, [activeChat?._id]);

  // Updating the chat when new message is received
  useEffect(() => {
    if (socket) {
      const handleReceiveMessage = (data) => {
        if (activeChat && data.chatId === activeChat._id) {
          setMessages((prev) => {
            if (prev.some((m) => m._id === data._id)) return prev;
            return [...prev, data];
          });
        }

        setConversation((prev) => {
          const exists = prev.some((c) => c._id === data.chatId);
          if (exists) {
            return prev.map((c) =>
              c._id === data.chatId
                ? { ...c, messages: [...(c.messages || []), data] }
                : c,
            );
          } else {
            axios
              .get(`${BACKEND_API_URL}/chat/user`, {
                headers: { Authorization: `Bearer ${token}` },
              })
              .then((res) => setConversation(res.data))
              .catch((err) => console.error("Error updating conversations", err));
            return prev;
          }
        });
      };

      socket.on("receiveMessage", handleReceiveMessage);

      return () => {
        socket.off("receiveMessage", handleReceiveMessage);
      };
    }
  }, [socket, activeChat, token]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (activeChat) {
      const timer = setTimeout(() => scrollToBottom(), 100);
      return () => clearTimeout(timer);
    }
  }, [messages]);

  if (loading)
    return (
      <div className={styles.loaderFullPage}>
        <div className={styles.loader} />
      </div>
    );

  return (
    <div
      className={`${styles.chatContainer} ${styles.user?.role === "seller" ? styles.chatContainerSeller : styles.chatContainerNonSeller}`}
    >
      {user.role !== "seller" && <Navbar />}

      <div className={`lg:${styles.chatWrapper}`}>
        <div
          className={`${styles.sidebar} ${activeChat ? styles.sidebarHidden : ""}`}
        >
          <div className={styles.sidebarHeader}>
            <h2 className={styles.sidebarTitle}>Messages</h2>
          </div>

          <div className={styles.sidebarContent}>
            {conversation.length === 0 ? (
              <div className={styles.emptyConversations}>
                <HiOutlineChatAlt2 className={styles.emptyIcon} />
                <p>No conversation yet.</p>
              </div>
            ) : (
              conversation?.map((chat, i) => {
                return (
                  <div
                    key={i}
                    className={`${styles.conversationItem} ${activeChat?._id === chat._id ? styles.conversationItemActive : ""}`}
                    onClick={() => setActiveChat(chat)}
                  >
                    <div className={styles.avatar}>
                      {getChatPartner(chat)?.profilePic ? (
                        <img
                          src={getChatPartner(chat)?.profilePic}
                          alt="img"
                          className={styles.avatar}
                        />
                      ) : (
                        getChatPartner(chat)?.name?.charAt(0)
                      )}
                    </div>

                    <div className={styles.conversationInfo}>
                      <div className={styles.conversationName}>
                        {getChatPartner(chat)?.name}
                      </div>
                      <div className={styles.conversationPreview}>
                        {chat.messages.at(-1)?.text || "Started a conversation"}
                      </div>
                    </div>

                    <button
                      onClick={(e) => deleteChatConversation(e, chat._id)}
                      className={styles.deleteChatButton}
                      title="Delete Conversation"
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Main chat area */}

        <div className={styles.chatArea}>
          {activeChat ? (
            <>
              <div className={styles.chatHeader}>
                <div className={styles.chatHeaderLeft}>
                  <button
                    className={styles.backButton}
                    onClick={() => setActiveChat(null)}
                  >
                    <HiChevronLeft size={24} />
                  </button>
                  <div className={styles.avatar}>
                    {getChatPartner(activeChat)?.profilePic ? (
                      <img
                        className={styles.avatarImg}
                        src={getChatPartner(activeChat).profilePic}
                        alt=""
                      />
                    ) : (
                      getChatPartner(activeChat)?.name?.charAt(0)
                    )}
                  </div>
                  <div className={styles.chatPartnerName}>
                    {getChatPartner(activeChat)?.name}
                  </div>
                </div>
              </div>

              <div className={styles.messagesArea}>
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`${styles.messageBubble} ${String(msg.sender?._id || msg.sender) === String(user._id) ? styles.messageOwn : styles.messageOther}`}
                  >
                    <div className={styles.messageContent}>
                      {msg.image && (
                        <div className={styles.messageImageWrapper}>
                          <img
                            src={msg.image}
                            alt="Property Reference"
                            className={styles.messageImage}
                          />
                        </div>
                      )}
                      <div className={styles.messageText}>{msg.text}</div>
                      {String(msg.sender?._id || msg.sender) === String(user._id) && (
                        <button
                          className={styles.deleteMessageButton}
                          onClick={() =>
                            deleteChatMessage(activeChat._id, msg._id)
                          }
                          title="Delete Message"
                        >
                          <HiOutlineTrash size={14} />
                        </button>
                      )}
                    </div>
                    <span className={styles.messageTime}>
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <form className={styles.messageForm} onSubmit={handleSendMessage}>
                <input
                  type="text"
                  className={styles.messageInput}
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button type="submit" className={styles.sendButton}>
                  <HiPaperAirplane className={styles.sendIcon} />
                </button>
              </form>
            </>
          ) : (
            <div className={styles.noChatSelected}>
              <HiOutlineChatAlt2 className={styles.noChatIcon} />
              <h3 className={styles.noChatTitle}>No Property Chats Yet</h3>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessages;
