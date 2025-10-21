import React, { useEffect, useState } from "react";
import axios from "axios";
import { getUserInfoLS } from "@/utils/index.jsx";

const API_BASE = "https://task-backend-925111840449.australia-southeast2.run.app/api";

export default function MyTasksPage() {
  const userInfo = getUserInfoLS();
  const accId = userInfo?.acc_id;

  const [tasks, setTasks] = useState([]);
  const [sortedTasks, setSortedTasks] = useState([]);
  const [sortOption, setSortOption] = useState("default");
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  /* --------------------------- Fetch Assigned Tasks --------------------------- */
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`${API_BASE}/tasks`);
        const allTasks = res.data || [];
        const assigned = allTasks.filter(
          (task) =>
            Array.isArray(task.assigned_to) &&
            task.assigned_to.includes(accId)
        );
        setTasks(assigned);
        setSortedTasks(assigned);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [accId]);

  /* --------------------------- Sorting Logic --------------------------- */
  const sortTasks = (option) => {
    setSortOption(option);

    if (option === "default") {
      setSortedTasks(tasks);
      return;
    }

    if (option === "priority") {
      const priorityOrder = { H: 1, M: 2, L: 3 };
      const sorted = [...tasks].sort((a, b) => {
        return (priorityOrder[a.task_priority] || 4) - (priorityOrder[b.task_priority] || 4);
      });
      setSortedTasks(sorted);
      return;
    }

    if (option === "deadline") {
      const sorted = [...tasks].sort((a, b) => {
        const dateA = new Date(a.task_deadline);
        const dateB = new Date(b.task_deadline);
        return dateA - dateB;
      });
      setSortedTasks(sorted);
    }
  };

  /* --------------------------- Fetch Comments --------------------------- */
  const fetchComments = async (taskId) => {
    try {
      const res = await axios.get(`${API_BASE}/tasks/${taskId}/comments`);
      setComments(res.data || []);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  };

  /* --------------------------- Handle Comment Post --------------------------- */
  const handlePost = async () => {
    if (!newComment.trim() || !selectedTask) return;
    setSending(true);
    try {
      const res = await axios.post(
        `${API_BASE}/tasks/${selectedTask.task_id}/comments`,
        {
          acc_id: accId,
          comment_text: newComment.trim(),
        }
      );
      const newCommentObj = res.data;
      setComments((prev) => [...prev, newCommentObj]);
      setNewComment("");
    } catch (err) {
      console.error("Error posting comment:", err);
    } finally {
      setSending(false);
    }
  };

  /* --------------------------- Handle Comment Delete --------------------------- */
  const handleDelete = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await axios.delete(`${API_BASE}/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => c.comment_id !== commentId));
    } catch (err) {
      console.error("Error deleting comment:", err);
    }
  };

  /* --------------------------- Select Task --------------------------- */
  const selectTask = (task) => {
    setSelectedTask(task);
    setComments([]);
    fetchComments(task.task_id);
  };

  /* --------------------------- Auto-refresh comments --------------------------- */
  useEffect(() => {
    if (!selectedTask) return;
    const interval = setInterval(() => {
      fetchComments(selectedTask.task_id);
    }, 2000);
    return () => clearInterval(interval);
  }, [selectedTask]);

  /* --------------------------- Utility functions --------------------------- */
  const formatDate = (dateString) => {
    if (!dateString) return "No deadline";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Invalid date";
    }
  };

  const daysLeft = (deadline) => {
    if (!deadline) return null;
    const today = new Date();
    const dueDate = new Date(deadline);
    const diff = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return <span className="text-red-600">Overdue</span>;
    if (diff === 0) return <span className="text-orange-500">Due today</span>;
    return <span className="text-slate-500">{diff} days left</span>;
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "H":
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-medium">
            High
          </span>
        );
      case "M":
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 font-medium">
            Medium
          </span>
        );
      case "L":
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium">
            Low
          </span>
        );
      default:
        return (
          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
            —
          </span>
        );
    }
  };

  /* --------------------------- UI --------------------------- */
  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-slate-500 text-lg">Loading your tasks…</div>
      </div>
    );

  return (
    <div className="flex h-[calc(100vh-80px)] bg-slate-50">
      {/* LEFT COLUMN - Task List */}
      <div className="w-1/3 border-r border-slate-200 bg-white overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-100">
          <div className="font-semibold text-slate-700">Assigned Tasks</div>

          {/* Sort Dropdown */}
          <select
            value={sortOption}
            onChange={(e) => sortTasks(e.target.value)}
            className="border text-sm rounded-md px-2 py-1 text-slate-700"
          >
            <option value="default">Default</option>
            <option value="priority">Priority</option>
            <option value="deadline">Deadline</option>
          </select>
        </div>

        {sortedTasks.length === 0 ? (
          <div className="p-4 text-slate-500 text-sm">
            No tasks assigned to you.
          </div>
        ) : (
          <ul>
            {sortedTasks.map((task) => (
              <li
                key={task.task_id}
                onClick={() => selectTask(task)}
                className={`cursor-pointer p-4 border-b border-slate-100 hover:bg-blue-50 ${
                  selectedTask?.task_id === task.task_id ? "bg-blue-100" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium text-slate-800">
                    {task.task_name}
                  </div>
                  {getPriorityBadge(task.task_priority)}
                </div>
                <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
                  <span>{formatDate(task.task_deadline)}</span>
                  <span>{daysLeft(task.task_deadline)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* RIGHT COLUMN - Chat/Comments */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-100 flex items-center justify-between">
          <div className="font-semibold text-slate-700">
            {selectedTask ? selectedTask.task_name : "Select a task"}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {selectedTask ? (
            comments.length === 0 ? (
              <div className="text-slate-400 text-sm text-center mt-10">
                No comments yet.
              </div>
            ) : (
              comments.map((c) => (
                <div
                  key={c.comment_id}
                  className={`flex ${
                    c.acc_id === accId ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] p-3 rounded-lg shadow-sm ${
                      c.acc_id === accId
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    <div className="text-sm break-words">{c.comment_text}</div>
                    <div
                      className={`text-xs mt-1 ${
                        c.acc_id === accId
                          ? "text-blue-100"
                          : "text-slate-500"
                      }`}
                    >
                      {c.acc_name || "Unknown"} •{" "}
                      {new Date(c.created_at).toLocaleString()}
                    </div>
                    {c.acc_id === accId && (
                      <button
                        onClick={() => handleDelete(c.comment_id)}
                        className="text-xs mt-1 underline opacity-80 hover:opacity-100"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))
            )
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm">
              Select a task to view comments
            </div>
          )}
        </div>

        {/* Comment input */}
        {selectedTask && (
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Type your message…"
                className="flex-1 border rounded-lg p-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
                rows={2}
              />
              <button
                onClick={handlePost}
                disabled={!newComment.trim() || sending}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {sending ? "Sending…" : "Send"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
