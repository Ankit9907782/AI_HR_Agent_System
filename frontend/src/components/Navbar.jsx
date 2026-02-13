

// import React from "react";

// export default function Navbar({ darkMode, setDarkMode }) {
//   return (
//     <header className="md:ml-64 bg-white dark:bg-gray-800 shadow-md fixed w-full z-30 top-0">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">AI HR Agent Dashboard</h1>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="bg-gray-200 dark:bg-gray-700 p-2 rounded"
//         >
//           {darkMode ? "☀️ Light" : "🌙 Dark"}
//         </button>
//       </div>
//     </header>
//   );
// }


// import React from "react";

// export default function Navbar({ darkMode, setDarkMode }) {
//   return (
//     <header className="md:ml-64 bg-white dark:bg-gray-800 shadow-md fixed w-full z-30 top-0">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
//           AI HR Agent Dashboard
//         </h1>

//         {/* Always visible toggle */}
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="px-4 py-2 rounded text-sm font-medium
//                      bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100
//                      hover:bg-gray-300 dark:hover:bg-gray-600 transition"
//         >
//           {darkMode ? "☀️ Light" : "🌙 Dark"}
//         </button>
//       </div>
//     </header>
//   );
// }

import React, { useContext, useEffect, useRef, useState } from "react";
import { AiOutlineBell, AiOutlineMenu } from "react-icons/ai";
import { NotificationContext } from "../context/NotificationContext";

export default function Navbar({ darkMode, setDarkMode, setMobileOpen }) {
  const { notifications, markAsRead, clearAll } =
    useContext(NotificationContext);

  const [open, setOpen] = useState(false);
  const audioRef = useRef(null);
  const prevCountRef = useRef(0);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // 🎵 Enable sound after first user interaction (fix autoplay issue)
  useEffect(() => {
    const enableAudio = () => {
      audioRef.current = new Audio("/sounds/notification.mp3");
      audioRef.current.volume = 0.7;
      window.removeEventListener("click", enableAudio);
    };

    window.addEventListener("click", enableAudio);
  }, []);

  // 🔔 Play sound when new notification arrives
  useEffect(() => {
    if (notifications.length > prevCountRef.current) {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    }

    prevCountRef.current = notifications.length;
  }, [notifications]);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md dark:bg-gray-800/80 shadow-md z-30 flex items-center justify-between px-6">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden text-gray-700 dark:text-gray-200"
        >
          <AiOutlineMenu size={24} />
        </button>

        <h1 className="text-lg md:text-xl font-bold text-indigo-600 dark:text-indigo-400">
          AI HR Agent
        </h1>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-6 relative">

        {/* 🔔 Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="relative text-gray-600 dark:text-gray-300"
          >
            <AiOutlineBell size={22} />

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {open && (
            <div className="absolute right-0 mt-4 w-80 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-4 z-50">
              <h3 className="font-semibold mb-3">Notifications</h3>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {notifications.length === 0 && (
                  <p className="text-sm text-gray-400">
                    No notifications available
                  </p>
                )}

                {notifications.map((n) => (
                  <div
                    key={n._id}
                    onClick={() => markAsRead(n._id)}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      n.isRead
                        ? "bg-gray-100 dark:bg-gray-700"
                        : "bg-indigo-100 dark:bg-indigo-900"
                    }`}
                  >
                    <p className="text-sm">{n.message}</p>
                    <span className="text-xs text-gray-400">
                      {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  className="mt-3 text-sm text-red-500 hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
          )}
        </div>

        {/* 🌙 Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded text-sm font-medium
                     bg-gray-200 text-gray-800
                     dark:bg-gray-700 dark:text-gray-100"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* 👤 Avatar */}
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">
          HR
        </div>
      </div>
    </header>
  );
}
