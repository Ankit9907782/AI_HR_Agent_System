import React, { createContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";

export const NotificationContext = createContext();

const socket = io("http://localhost:5000");

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const audioRef = useRef(null);

  // Load existing notifications
  useEffect(() => {
    fetchNotifications();

    audioRef.current = new Audio("/sounds/notification.mp3");
    audioRef.current.volume = 0.7;
  }, []);

  const fetchNotifications = async () => {
    const { data } = await axios.get("http://localhost:5000/api/notifications");
    setNotifications(data);
  };

  useEffect(() => {
    socket.on("new_notification", (data) => {
      setNotifications((prev) => [data, ...prev]);

      // 🔊 Play sound
      audioRef.current.play().catch(() => {});
    });

    return () => socket.off("new_notification");
  }, []);

  const markAsRead = async (id) => {
    await axios.put(`http://localhost:5000/api/notifications/${id}`);
    fetchNotifications();
  };

  const clearAll = async () => {
    await axios.delete("http://localhost:5000/api/notifications");
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{ notifications, markAsRead, clearAll }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
