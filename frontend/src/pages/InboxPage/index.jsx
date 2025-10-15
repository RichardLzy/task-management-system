// src/pages/InboxPage.jsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * Storage
 */
const LS_KEY = "tms_inbox_v2";

function loadThreads() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  // seed (you can extend freely)
  const seed = [
    {
      id: "t1",
      title: "Zuoyi",
      star: false,
      unread: false,
      status: "inbox", // inbox | archived | trash
      messages: [
        { id: "t1-m1", author: "Alice", date: "2025-02-10T09:00:00Z", content: "Initial draft completed. Need review." },
        { id: "t1-m2", author: "Alice", date: "2026-02-10T09:00:00Z", content: "Need review." },
      ],
    },
    {
      id: "t10",
      title: "Meng",
      star: true,
      unread: false,
      status: "inbox",
      messages: [
        { id: "t10-m1", author: "Sarah", date: "2025-07-10T09:00:00Z", content: "Will focus on image optimization first." },
      ],
    },
  ];
  localStorage.setItem(LS_KEY, JSON.stringify(seed));
  return seed;
}

function saveThreads(threads) {
  localStorage.setItem(LS_KEY, JSON.stringify(threads));
}

/**
 * Helpers
 */
const isoToNice = (iso) => new Date(iso).toLocaleString();
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

/**
 * InboxPage
 */
export default function InboxPage() {
  const [threads, setThreads] = useState(loadThreads);
  const [activeId, setActiveId] = useState(null);
  const [view, setView] = useState("inbox"); // inbox | archived | trash
  const [draft, setDraft] = useState("");

  useEffect(() => saveThreads(threads), [threads]);

  const visibleThreads = useMemo(
    () => threads.filter((t) => t.status === view),
    [threads, view]
  );
  const counts = useMemo(
    () => ({
      inbox: threads.filter((t) => t.status === "inbox").length,
      archived: threads.filter((t) => t.status === "archived").length,
      trash: threads.filter((t) => t.status === "trash").length,
    }),
    [threads]
  );

  const active = threads.find((t) => t.id === activeId && t.status === view) || null;

  // ---- actions ----
  const selectFirstIfNeeded = (nextView) => {
    const list = threads.filter((t) => t.status === nextView);
    setActiveId(list[0]?.id ?? null);
  };

  const switchView = (nextView) => {
    setView(nextView);
    // keep selection sensible across tabs
    setTimeout(() => selectFirstIfNeeded(nextView), 0);
  };

  const archive = (id) =>
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "archived" } : t))
    );

  const unarchive = (id) =>
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "inbox" } : t))
    );

  const moveToTrash = (id) =>
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "trash" } : t))
    );

  const restoreFromTrash = (id) =>
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "inbox" } : t))
    );

  const hardDelete = (id) =>
    setThreads((prev) => prev.filter((t) => t.id !== id));

  const emptyTrash = () =>
    setThreads((prev) => prev.filter((t) => t.status !== "trash"));

  const addComment = () => {
    if (!active || !draft.trim()) return;
    const newMsg = {
      id: uid(),
      author: "You",
      date: new Date().toISOString(),
      content: draft.trim(),
    };
    setThreads((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? { ...t, messages: [...t.messages, newMsg], unread: false }
          : t
      )
    );
    setDraft("");
  };

  // ---- UI ----
  return (
    <div className="flex h-[calc(100vh-140px)] w-full gap-3">
      {/* left: conversations list + tabs */}
      <div className="w-[32%] min-w-[320px] rounded border bg-white">
        <div className="flex items-center justify-between border-b px-3 py-2">
          <div className="font-semibold">Inbox</div>
          <div className="text-sm text-gray-500">
            {counts.inbox} inbox • {counts.archived} archived • {counts.trash} in trash
          </div>
        </div>

        {/* tabs */}
        <div className="flex gap-2 border-b px-3 py-2">
          {["inbox", "archived", "trash"].map((tab) => (
            <button
              key={tab}
              onClick={() => switchView(tab)}
              className={`rounded px-3 py-1 text-sm capitalize ${
                view === tab ? "bg-blue-600 text-white" : "bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* list */}
        <div className="thin-scrollbar max-h-[calc(100%-96px)] overflow-y-auto px-2 py-2">
          {visibleThreads.length === 0 ? (
            <div className="flex h-40 items-center justify-center text-gray-400">
              No conversations
            </div>
          ) : (
            visibleThreads.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveId(t.id)}
                className={`mb-2 w-full rounded border p-3 text-left hover:bg-gray-50 ${
                  activeId === t.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{t.title}</div>
                  {t.unread && <span className="rounded bg-blue-600 px-2 py-0.5 text-xs text-white">unread</span>}
                </div>
                <div className="mt-1 line-clamp-1 text-sm text-gray-500">
                  {t.messages[t.messages.length - 1]?.content ?? ""}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* right: thread */}
      <div className="flex-1 rounded border bg-white">
        {!active ? (
          <div className="flex h-full items-center justify-center text-gray-400">
            Select a conversation on the left
          </div>
        ) : (
          <>
            {/* header + actions */}
            <div className="flex items-center justify-between border-b px-4 py-3">
              <div className="text-lg font-semibold">{active.title}</div>
              <div className="flex gap-2">
                {view === "inbox" && (
                  <>
                    <button
                      onClick={() => archive(active.id)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Archive
                    </button>
                    <button
                      onClick={() => moveToTrash(active.id)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Delete
                    </button>
                  </>
                )}
                {view === "archived" && (
                  <>
                    <button
                      onClick={() => unarchive(active.id)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Restore to Inbox
                    </button>
                    <button
                      onClick={() => moveToTrash(active.id)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Move to Trash
                    </button>
                  </>
                )}
                {view === "trash" && (
                  <>
                    <button
                      onClick={() => restoreFromTrash(active.id)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Restore
                    </button>
                    <button
                      onClick={() => hardDelete(active.id)}
                      className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                    >
                      Delete Forever
                    </button>
                    <button
                      onClick={emptyTrash}
                      className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
                    >
                      Empty Trash
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* messages */}
            <div className="thin-scrollbar h-[calc(100%-160px)] space-y-3 overflow-y-auto px-4 py-3">
              {active.messages.map((m) => (
                <div key={m.id} className="rounded border border-gray-200 p-3">
                  <div className="mb-1 text-sm text-gray-500">
                    <span className="font-medium">{m.author}</span> · {isoToNice(m.date)}
                  </div>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>
              ))}
              {active.messages.length === 0 && (
                <div className="text-gray-400">No messages yet.</div>
              )}
            </div>

            {/* composer */}
            {view !== "trash" && (
              <div className="flex gap-2 border-t p-3">
                <textarea
                  rows={2}
                  placeholder="Enter your comment here…"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="thin-scrollbar h-20 flex-1 resize-none rounded border p-2 outline-none"
                />
                <button
                  onClick={addComment}
                  className="h-20 rounded bg-blue-600 px-4 text-white hover:bg-blue-700"
                >
                  Post Comment
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
