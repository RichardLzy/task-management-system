import React, { useEffect, useMemo, useState } from "react";

/* --------------------------- Types & constants --------------------------- */

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Not Started", "In Progress", "Blocked", "Done"];

const STORAGE_KEY = "mytasks_v1";

const defaultChecklist = [
  { id: "c1", label: "Audit bundle size", done: false },
  { id: "c2", label: "Compress large images (header/banner)", done: false },
];

const seedTasks = [
  {
    id: 10,
    title: "Performance Optimization",
    description: "Optimize frontend load times and API response speeds",
    priority: "Medium",
    status: "Not Started",
    dateAdded: "10/05/2025",
    deadline: "11/20/2025",
    participants: "Sarah, Tom",
    comments: [
      {
        id: "cm1",
        author: "Sarah",
        date: "10/07/2025",
        content: "Will focus on image optimization first.",
      },
    ],
    checklist: defaultChecklist,
    archived: false,
    done: false,
  },
];

/* ------------------------------ Utilities -------------------------------- */

const fmtDate = (d) => {
  try {
    const date = new Date(d);
    if (Number.isNaN(date.getTime())) return "";
    return date.toISOString().slice(0, 10);
  } catch {
    return "";
  }
};

const isOverdue = (task) => {
  if (!task.deadline) return false;
  const today = new Date();
  const due = new Date(task.deadline);
  return due.setHours(0, 0, 0, 0) < today.setHours(0, 0, 0, 0) && task.status !== "Done";
};

const isDueSoon = (task, days = 7) => {
  if (!task.deadline) return false;
  const today = new Date();
  const due = new Date(task.deadline);
  const diff = (due - today) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= days && task.status !== "Done";
};

const priorityRank = (p) => ({ Low: 1, Medium: 2, High: 3 }[p] || 0);
const statusRank = (s) =>
  ({ "Not Started": 1, "In Progress": 2, Blocked: 3, Done: 4 }[s] || 0);

/* -------------------------------- Page ----------------------------------- */

const MyTaskPage = () => {
  /* ------------------------------- State -------------------------------- */
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : seedTasks;
  });

  const [activeTaskId, setActiveTaskId] = useState(() => tasks[0]?.id ?? null);

  // UI state
  const [filter, setFilter] = useState("All"); // All | Active | Done | Overdue | DueSoon
  const [sortBy, setSortBy] = useState("Deadline"); // Deadline | Priority | Status
  const [showArchived, setShowArchived] = useState(false);

  // Draft editors
  const activeTask = useMemo(
    () => tasks.find((t) => t.id === activeTaskId) || null,
    [tasks, activeTaskId]
  );
  const [descDraft, setDescDraft] = useState(activeTask?.description || "");
  const [commentDraft, setCommentDraft] = useState("");

  // Add-task modal
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState("Low");
  const [newStatus, setNewStatus] = useState("Not Started");
  const [newDeadline, setNewDeadline] = useState("");

  // undo delete buffer
  const [undo, setUndo] = useState(null); // {task, timeoutId}

  /* ---------------------------- Effects/Persist -------------------------- */

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Keep drafts synced with active task
  useEffect(() => {
    setDescDraft(activeTask?.description || "");
    setCommentDraft("");
  }, [activeTaskId]); // eslint-disable-line

  /* ----------------------------- Derived data ---------------------------- */

  const visibleTasks = useMemo(() => {
    let list = tasks.filter((t) => (showArchived ? t.archived : !t.archived));

    switch (filter) {
      case "Active":
        list = list.filter((t) => t.status !== "Done");
        break;
      case "Done":
        list = list.filter((t) => t.status === "Done");
        break;
      case "Overdue":
        list = list.filter((t) => isOverdue(t));
        break;
      case "DueSoon":
        list = list.filter((t) => isDueSoon(t));
        break;
      default:
        break;
    }

    const byDeadline = (a, b) =>
      (a.deadline ? 1 : 0) - (b.deadline ? 1 : 0) ||
      (fmtDate(a.deadline) || "").localeCompare(fmtDate(b.deadline) || "");

    const byPriority = (a, b) => priorityRank(b.priority) - priorityRank(a.priority);
    const byStatus = (a, b) => statusRank(a.status) - statusRank(b.status);

    const sorter = sortBy === "Priority" ? byPriority : sortBy === "Status" ? byStatus : byDeadline;

    return [...list].sort(sorter);
  }, [tasks, filter, sortBy, showArchived]);

  const stats = useMemo(() => {
    const active = tasks.filter((t) => !t.archived);
    const done = active.filter((t) => t.status === "Done").length;
    const overdue = active.filter((t) => isOverdue(t)).length;
    return { total: active.length, done, overdue };
  }, [tasks]);

  const upcoming = useMemo(() => {
    const active = tasks.filter((t) => !t.archived && t.deadline);
    return [...active]
      .sort((a, b) =>
        (fmtDate(a.deadline) || "").localeCompare(fmtDate(b.deadline) || "")
      )
      .slice(0, 5);
  }, [tasks]);

  const checklistProgress = useMemo(() => {
    if (!activeTask?.checklist?.length) return 0;
    const done = activeTask.checklist.filter((c) => c.done).length;
    return Math.round((done / activeTask.checklist.length) * 100);
  }, [activeTask]);

  /* ------------------------------- Actions ------------------------------- */

  const selectTask = (id) => setActiveTaskId(id);

  const updateTask = (id, patch) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  const archiveTask = (id) => updateTask(id, { archived: true });
  const unarchiveTask = (id) => updateTask(id, { archived: false });

  const markDone = (id) => updateTask(id, { status: "Done", done: true });

  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.filter((t) => t.id !== id));

    // prepare undo
    const timeoutId = setTimeout(() => setUndo(null), 6000);
    setUndo({ task, timeoutId });
    // move selection
    if (activeTaskId === id) {
      setActiveTaskId(tasks.find((t) => t.id !== id)?.id ?? null);
    }
  };

  const undoDelete = () => {
    if (!undo) return;
    clearTimeout(undo.timeoutId);
    setTasks((prev) => [undo.task, ...prev]);
    setActiveTaskId(undo.task.id);
    setUndo(null);
  };

  const saveDescription = () => {
    if (!activeTask) return;
    updateTask(activeTask.id, { description: descDraft });
  };

  const postComment = () => {
    const text = commentDraft.trim();
    if (!text || !activeTask) return;
    const newComment = {
      id: "cm" + Math.random().toString(36).slice(2, 8),
      author: "You",
      date: new Date().toLocaleDateString(),
      content: text,
    };
    updateTask(activeTask.id, { comments: [...(activeTask.comments || []), newComment] });
    setCommentDraft("");
  };

  const toggleChecklist = (cid) => {
    if (!activeTask) return;
    const next = (activeTask.checklist || []).map((c) =>
      c.id === cid ? { ...c, done: !c.done } : c
    );
    updateTask(activeTask.id, { checklist: next });
  };

  const addChecklistItem = (label) => {
    if (!activeTask) return;
    const trimmed = label.trim();
    if (!trimmed) return;
    const next = [
      ...(activeTask.checklist || []),
      { id: "ck" + Math.random().toString(36).slice(2, 8), label: trimmed, done: false },
    ];
    updateTask(activeTask.id, { checklist: next });
  };

  const removeChecklistItem = (cid) => {
    if (!activeTask) return;
    const next = (activeTask.checklist || []).filter((c) => c.id !== cid);
    updateTask(activeTask.id, { checklist: next });
  };

  const createTask = () => {
    if (!newTitle.trim()) return;
    const t = {
      id: Date.now(),
      title: newTitle.trim(),
      description: "Describe the task...",
      priority: newPriority,
      status: newStatus,
      dateAdded: new Date().toLocaleDateString(),
      deadline: newDeadline || "",
      participants: "",
      comments: [],
      checklist: defaultChecklist,
      archived: false,
      done: newStatus === "Done",
    };
    setTasks((prev) => [t, ...prev]);
    setActiveTaskId(t.id);
    // reset modal
    setNewTitle("");
    setNewPriority("Low");
    setNewStatus("Not Started");
    setNewDeadline("");
    setShowAdd(false);
  };

  /* -------------------------------- Render ------------------------------- */

  return (
    <div className="space-y-4">
      {/* Top stats row */}
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12 md:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-slate-600 text-sm">My Tasks</div>
            <div className="text-4xl font-semibold">{stats.total}</div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-slate-600 text-sm">Done</div>
            <div className="text-4xl font-semibold">{stats.done}</div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-4">
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 shadow-sm">
            <div className="text-rose-700 text-sm">Overdue</div>
            <div className="text-4xl font-semibold text-rose-700">{stats.overdue}</div>
          </div>
        </div>
      </div>

      {/* Controls row */}
      <div className="grid grid-cols-12 gap-3">
        {/* Left: filters + list */}
        <div className="col-span-12 lg:col-span-5 space-y-3">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: "All", label: "All" },
              { key: "Active", label: "Active" },
              { key: "Done", label: "Done" },
              { key: "Overdue", label: "Overdue" },
              { key: "DueSoon", label: "Due soon" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1 rounded-full border text-sm ${
                  filter === f.key
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Upcoming deadlines */}
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-slate-700 font-medium mb-2">Upcoming deadlines</div>
            {upcoming.length === 0 ? (
              <div className="text-slate-500 text-sm">No upcoming deadlines</div>
            ) : (
              <ul className="divide-y">
                {upcoming.map((t) => (
                  <li key={t.id} className="py-2 flex items-center justify-between">
                    <button
                      className="text-left hover:underline"
                      onClick={() => selectTask(t.id)}
                      title="Open task"
                    >
                      <span className="font-medium">{t.title}</span>
                      <span className="mx-2 text-slate-400">•</span>
                      <span className="text-slate-500">{t.priority}</span>
                    </button>
                    <span className="text-slate-500">{fmtDate(t.deadline)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Sorting + archive + add */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              className="border rounded-md px-2 py-1 text-sm"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="Deadline">Sort: Deadline</option>
              <option value="Priority">Sort: Priority</option>
              <option value="Status">Sort: Status</option>
            </select>

            <button
              onClick={() => setShowArchived((s) => !s)}
              className="border rounded-md px-3 py-1 text-sm bg-white"
            >
              {showArchived ? "Hide archived" : "Show archived"}
            </button>

            <button
              onClick={() => setShowAdd(true)}
              className="ml-auto rounded-md bg-blue-600 text-white text-sm px-3 py-1"
            >
              + New task
            </button>
          </div>

          {/* Task list */}
          <div className="space-y-2">
            {visibleTasks.length === 0 ? (
              <div className="text-slate-500 text-sm border rounded-lg p-4 bg-white">
                No conversations
              </div>
            ) : (
              visibleTasks.map((t) => (
                <div
                  key={t.id}
                  className={`rounded-lg border p-3 bg-white ${
                    activeTaskId === t.id ? "border-blue-400 ring-1 ring-blue-200" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <button
                      className="font-medium hover:underline text-left"
                      onClick={() => selectTask(t.id)}
                    >
                      {t.title}
                    </button>
                    <div className="text-xs text-slate-500">
                      {t.deadline ? `Due ${fmtDate(t.deadline)}` : ""}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-3 text-sm">
                    {/* Priority */}
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">Priority:</span>
                      <select
                        value={t.priority}
                        onChange={(e) => updateTask(t.id, { priority: e.target.value })}
                        className="border rounded px-1 py-0.5 text-sm"
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">Status:</span>
                      <select
                        value={t.status}
                        onChange={(e) => updateTask(t.id, { status: e.target.value })}
                        className="border rounded px-1 py-0.5 text-sm"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="ml-auto flex items-center gap-3">
                      {!t.archived ? (
                        <>
                          <button
                            className="text-blue-600 text-sm hover:underline"
                            onClick={() => markDone(t.id)}
                          >
                            Mark done
                          </button>
                          <button
                            className="text-slate-600 text-sm hover:underline"
                            onClick={() => archiveTask(t.id)}
                          >
                            Archive
                          </button>
                        </>
                      ) : (
                        <button
                          className="text-slate-600 text-sm hover:underline"
                          onClick={() => unarchiveTask(t.id)}
                        >
                          Unarchive
                        </button>
                      )}

                      <button
                        className="text-rose-600 text-sm hover:underline"
                        onClick={() => deleteTask(t.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Undo toast */}
          {undo && (
            <div className="mt-2 rounded-md bg-amber-50 border border-amber-200 p-2 text-sm flex items-center justify-between">
              <span className="text-amber-800">
                Deleted “{undo.task.title}”. You can undo this action.
              </span>
              <button
                className="px-3 py-1 rounded bg-amber-700 text-white"
                onClick={undoDelete}
              >
                Undo
              </button>
            </div>
          )}
        </div>

        {/* Middle: details */}
        <div className="col-span-12 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-blue-50 p-4 h-full">
            {activeTask ? (
              <>
                {/* Description editor — larger height */}
                <div className="mb-4">
                  <div className="font-semibold text-slate-800 mb-1">Description</div>
                  <textarea
                    className="w-full min-h-[240px] md:min-h-[280px] bg-blue-50 rounded-lg border border-blue-200 p-3 resize-y focus:outline-none focus:ring-2 focus:ring-blue-300"
                    value={descDraft}
                    onChange={(e) => setDescDraft(e.target.value)}
                    onBlur={saveDescription}
                    placeholder="Describe the task..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Priority */}
                  <div>
                    <div className="text-slate-600 text-sm">Priority</div>
                    <div className="mt-1">
                      <select
                        className="border rounded px-2 py-1 bg-white"
                        value={activeTask.priority}
                        onChange={(e) =>
                          updateTask(activeTask.id, { priority: e.target.value })
                        }
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <div className="text-slate-600 text-sm">Status</div>
                    <div className="mt-1">
                      <select
                        className="border rounded px-2 py-1 bg-white"
                        value={activeTask.status}
                        onChange={(e) =>
                          updateTask(activeTask.id, { status: e.target.value })
                        }
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date added */}
                  <div>
                    <div className="text-slate-600 text-sm">Date added</div>
                    <div className="mt-1 text-slate-800">{activeTask.dateAdded}</div>
                  </div>

                  {/* Deadline */}
                  <div>
                    <div className="text-slate-600 text-sm">Deadline</div>
                    <div className="mt-1 flex items-center gap-2">
                      <input
                        type="date"
                        className="border rounded px-2 py-1 bg-white"
                        value={fmtDate(activeTask.deadline)}
                        onChange={(e) =>
                          updateTask(activeTask.id, { deadline: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  {/* Participants */}
                  <div className="col-span-2">
                    <div className="text-slate-600 text-sm">Participants</div>
                    <input
                      className="mt-1 w-full border rounded px-2 py-1 bg-white"
                      placeholder="e.g., Alice, Bob"
                      value={activeTask.participants || ""}
                      onChange={(e) =>
                        updateTask(activeTask.id, { participants: e.target.value })
                      }
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="text-slate-500 h-full flex items-center justify-center">
                Select a task to view details
              </div>
            )}
          </div>
        </div>

        {/* Right: comments + checklist */}
        <div className="col-span-12 lg:col-span-3">
          <div className="rounded-xl border border-slate-200 bg-blue-200/40 p-4 h-full">
            {activeTask ? (
              <>
                {/* Comment editor — larger height */}
                <div className="mb-3">
                  <textarea
                    className="w-full min-h-[240px] md:min-h-[280px] bg-blue-200/40 rounded-lg border border-blue-200 p-3 resize-y focus:outline-none focus:ring-2 focus:ring-blue-300"
                    placeholder="Enter your comment here."
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      className="rounded bg-blue-600 text-white px-4 py-2"
                      onClick={postComment}
                    >
                      Post Comment
                    </button>
                  </div>
                </div>

                {/* Comments list */}
                <div className="mb-4">
                  <div className="font-semibold text-slate-800 mb-1">Comments:</div>
                  <div className="space-y-2">
                    {(activeTask.comments || []).map((c) => (
                      <div
                        key={c.id}
                        className="rounded-md bg-white border border-slate-200 p-2"
                      >
                        <div className="text-sm text-slate-600">
                          <span className="font-medium">{c.author}</span> • {c.date}
                        </div>
                        <div className="text-slate-800">{c.content}</div>
                      </div>
                    ))}
                    {(!activeTask.comments || activeTask.comments.length === 0) && (
                      <div className="text-slate-500 text-sm">No comments yet.</div>
                    )}
                  </div>
                </div>

                {/* Checklist */}
                <div>
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-slate-800">Checklist</div>
                    <div className="text-slate-500 text-sm">{checklistProgress}%</div>
                  </div>

                  <div className="mt-2 space-y-2">
                    {(activeTask.checklist || []).map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center gap-2 bg-white border border-slate-200 rounded-md p-2"
                      >
                        <input
                          type="checkbox"
                          checked={!!item.done}
                          onChange={() => toggleChecklist(item.id)}
                        />
                        <span className={`${item.done ? "line-through text-slate-400" : ""}`}>
                          {item.label}
                        </span>
                        <button
                          className="ml-auto text-rose-600 text-xs hover:underline"
                          onClick={() => removeChecklistItem(item.id)}
                          title="Remove"
                        >
                          remove
                        </button>
                      </label>
                    ))}
                  </div>

                  {/* Add checklist item */}
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      className="flex-1 border rounded px-2 py-1 bg-white"
                      placeholder="Add item…"
                      id="checklist-input"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          addChecklistItem(e.currentTarget.value);
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <button
                      className="rounded bg-slate-700 text-white px-3 py-1"
                      onClick={() => {
                        const el = document.getElementById("checklist-input");
                        if (el) {
                          addChecklistItem(el.value);
                          el.value = "";
                        }
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-slate-500 h-full flex items-center justify-center">
                Select a task to comment
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
            <div className="text-lg font-semibold mb-3">Create a new task</div>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-slate-600">Title</div>
                <input
                  className="mt-1 w-full border rounded px-3 py-2"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Task title"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-sm text-slate-600">Priority</div>
                  <select
                    className="mt-1 w-full border rounded px-2 py-2"
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="text-sm text-slate-600">Status</div>
                  <select
                    className="mt-1 w-full border rounded px-2 py-2"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="text-sm text-slate-600">Deadline (optional)</div>
                <input
                  type="date"
                  className="mt-1 w-full border rounded px-2 py-2"
                  value={newDeadline}
                  onChange={(e) => setNewDeadline(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                className="px-4 py-2 rounded border"
                onClick={() => setShowAdd(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white"
                onClick={createTask}
                disabled={!newTitle.trim()}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTaskPage;
