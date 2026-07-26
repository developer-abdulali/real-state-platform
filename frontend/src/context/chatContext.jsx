import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAuthContext } from "./authContext";
import { io } from "socket.io-client";
import { BACKEND_API_URL } from "../config";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { user } = useAuthContext();
  const activeChatRef = useRef(null);

  const [socket, setSocket] = useState(null);
  const [activeChat, setActiveChat] = useState(null);
  const [notification, setNotification] = useState([]);

  useEffect(() => {
    activeChatRef.current = activeChat;
  }, [activeChat]);

  useEffect(() => {
    setActiveChat(null);
    setNotification([]);
  }, [user]);

  useEffect(() => {
    if (user) {
      const socketUrl = BACKEND_API_URL.replace(/\/api\/?$/, "");
      const newSocket = io(socketUrl);

      setSocket(newSocket);

      newSocket.emit("joinUser", user._id);

      newSocket.on("receiveMessage", (data) => {
        if (activeChatRef.current?._id !== data.chatId) {
          setNotification((prev) => [...prev, data]);
        }
      });

      return () => newSocket.close();
    }
  }, [user]);

  // Join a chat
  const joinChat = (chatId) => {
    if (socket && chatId) socket.emit("joinChat", chatId);
  };

  const sendMsg = (
    chatId,
    text,
    messageId = null,
    createdAt = new Date(),
    image = null,
    recipientId = null,
  ) => {
    if (socket && user) {
      const messageData = {
        chatId,
        sender: user._id,
        text,
        image,
        createdAt,
        _id: messageId,
        recipientId,
      };
      socket.emit("sendMessage", messageData);
      return messageData;
    }
    return null;
  };

  return (
    <ChatContext.Provider
      value={{
        socket,
        activeChat,
        setActiveChat,
        joinChat,
        sendMsg,
        notification,
        setNotification,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => useContext(ChatContext);
