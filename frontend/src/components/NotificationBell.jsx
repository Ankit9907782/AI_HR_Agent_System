import React, { useContext, useState } from "react";
import { NotificationContext } from "../context/NotificationContext";
import { Bell } from "lucide-react";

export default function NotificationBell() {
  const { notifications, markAsRead, clearAll } =
    useContext(NotificationContext);

  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full"
      >
        <Bell size={22} />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-4 z-50">
          <h3 className="font-bold mb-3">Notifications</h3>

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
                className={`p-3 rounded-lg cursor-pointer ${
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
              className="mt-3 text-sm text-red-500"
            >
              Clear All
            </button>
          )}
        </div>
      )}
    </div>
  );
}
