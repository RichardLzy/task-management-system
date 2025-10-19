import React, { useEffect, useState } from "react";
import {getUserInfoLS} from "@/utils/index.jsx";
import axios from "axios";

const API_BASE = "https://task-backend-925111840449.australia-southeast2.run.app/api";




export default function InboxPage() {
  const userInfo = getUserInfoLS();
  const accId = userInfo.acc_id;

  const [notifications, setNotifications] = useState([]);
  const [view, setView] = useState("all"); // all | unread
  const [loading, setLoading] = useState(true);

  // Fetch notifications from backend
  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${API_BASE}/notifications/${accId}`);
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [accId]);

  // Mark as read/unread
  const toggleRead = async (notif) => {
    try {
      await axios.put(`${API_BASE}/notifications/${notif.notif_id}`, {
        checked: !notif.checked,
      });
      setNotifications((prev) =>
        prev.map((n) =>
          n.notif_id === notif.notif_id ? { ...n, checked: !n.checked } : n
        )
      );
    } catch (err) {
      console.error("Error toggling read state:", err);
    }
  };

  // Delete notification
  const deleteNotification = async (notifId) => {
    if (!window.confirm("Delete this notification?")) return;
    try {
      await axios.delete(`${API_BASE}/notifications/${notifId}`);
      setNotifications((prev) => prev.filter((n) => n.notif_id !== notifId));
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  // Filtered list (for unread tab)
  const visibleNotifications =
    view === "unread"
      ? notifications.filter((n) => !n.checked)
      : notifications;

  return (
    <div className="flex flex-col items-center mt-10 px-4">
      <div className="flex w-full max-w-3xl justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Inbox</h1>
        <div className="flex gap-3">
          <button
            className={`px-3 py-1 rounded ${
              view === "all" ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
            onClick={() => setView("all")}
          >
            All
          </button>
          <button
            className={`px-3 py-1 rounded ${
              view === "unread" ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
            onClick={() => setView("unread")}
          >
            Unread
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading notifications...</p>
      ) : visibleNotifications.length === 0 ? (
        <p className="text-gray-500">No notifications available.</p>
      ) : (
        <div className="w-full max-w-3xl space-y-4">
          {visibleNotifications.map((notif) => (
            <div
              key={notif.notif_id}
              className={`relative bg-white rounded-lg border p-4 shadow-sm hover:shadow-md transition-all duration-150 ${
                !notif.checked ? "border-blue-400" : "border-gray-200"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Left Accent */}
                <div
                  className={`w-1.5 h-12 rounded-full mt-1 ${
                    notif.checked ? "bg-gray-300" : "bg-blue-500"
                  }`}
                ></div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {notif.notif_title}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {new Date(notif.created_at).toLocaleString()}
                    </p>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{notif.notif_desc}</p>

                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => toggleRead(notif)}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {notif.checked ? "Mark as Unread" : "Mark as Read"}
                    </button>
                    <button
                      onClick={() => deleteNotification(notif.notif_id)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
