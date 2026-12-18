"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  MessageSquare,
  Plus,
  Send,
  ThumbsUp,
} from "lucide-react";
import { Navbar, type NavUser } from "@/components/Navbar";
import { NOTE_CARD_PALETTES, PushPin } from "@/components/PushPin";

type TopicTag = "All" | "Architecture" | "Debugging" | "Interview & Career" | "Project Feedback";

interface ReplyItem {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

interface DiscussionThread {
  id: string;
  topic: Exclude<TopicTag, "All">;
  title: string;
  body: string;
  author: string;
  votes: number;
  createdAt: string;
  replies: ReplyItem[];
}

const STARTER_THREADS: DiscussionThread[] = [
  {
    id: "disc-1",
    topic: "Architecture",
    title: "When should we choose PostgreSQL over MongoDB for full-stack capstones?",
    body: "For multi-user apps with relational data (users, modules, stages, submissions, peer reviews), PostgreSQL gives ACID transactions, foreign keys, and predictable joins. When do you actually reach for a document store?",
    author: "@masud",
    votes: 14,
    createdAt: "2h ago",
    replies: [
      {
        id: "rep-1",
        author: "@senior_mentor",
        body: "Use Postgres by default—even for semi-structured metadata you can use `jsonb` columns with GIN indexes. Only add a document DB if your workload genuinely needs schemaless write-heavy ingestion.",
        createdAt: "1h ago",
      },
    ],
  },
  {
    id: "disc-2",
    topic: "Debugging",
    title: "How I diagnosed an N+1 Prisma query slowing down the section page",
    body: "Running `EXPLAIN ANALYZE` and logging query counts showed 40+ sequential queries per request. Switching to a single `include` + `select` dropped response latency from 380ms to 18ms.",
    author: "@masud",
    votes: 11,
    createdAt: "5h ago",
    replies: [],
  },
  {
    id: "disc-3",
    topic: "Interview & Career",
    title: "Best way to explain the 4-stage mastery loop on a resume or interview?",
    body: "Hiring managers love hearing about concrete engineering gates: debugging without AI, writing architecture trade-off logs, and deploying live apps with CI checks.",
    author: "@tariq_dev",
    votes: 9,
    createdAt: "1d ago",
    replies: [],
  },
  {
    id: "disc-4",
    topic: "Project Feedback",
    title: "Looking for Peer PR Reviews on my Bookmark Manager (PostgreSQL + Next.js)",
    body: "Implemented many-to-many tag filtering, Zod validation, and rate limiting. Would appreciate feedback on SQL index choices and error handling!",
    author: "@amina_codes",
    votes: 7,
    createdAt: "2d ago",
    replies: [],
  },
];

const TOPICS: TopicTag[] = [
  "All",
  "Architecture",
  "Debugging",
  "Interview & Career",
  "Project Feedback",
];

export default function DiscussPage() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [threads, setThreads] = useState<DiscussionThread[]>(STARTER_THREADS);
  const [topic, setTopic] = useState<TopicTag>("All");
  const [composerOpen, setComposerOpen] = useState(false);
  const [newTopic, setNewTopic] = useState<Exclude<TopicTag, "All">>("Architecture");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [openThreadId, setOpenThreadId] = useState<string | null>("disc-1");
  const [replyText, setReplyText] = useState("");
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setUser(j.user ?? null))
      .catch(() => {});

    try {
      const saved = localStorage.getItem("bootcamp_discuss_threads");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setThreads(parsed);
      }
      const savedVotes = localStorage.getItem("bootcamp_discuss_votes");
      if (savedVotes) {
        const parsedVotes = JSON.parse(savedVotes);
        if (Array.isArray(parsedVotes)) setUpvotedIds(parsedVotes);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistThreads = (next: DiscussionThread[]) => {
    setThreads(next);
    try {
      localStorage.setItem("bootcamp_discuss_threads", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleUpvote = (id: string) => {
    const already = upvotedIds.includes(id);
    const nextVotes = already
      ? upvotedIds.filter((v) => v !== id)
      : [...upvotedIds, id];
    setUpvotedIds(nextVotes);
    try {
      localStorage.setItem("bootcamp_discuss_votes", JSON.stringify(nextVotes));
    } catch {
      // ignore
    }
    persistThreads(
      threads.map((t) =>
        t.id === id ? { ...t, votes: Math.max(0, t.votes + (already ? -1 : 1)) } : t
      )
    );
  };

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const created: DiscussionThread = {
      id: `disc-${Date.now()}`,
      topic: newTopic,
      title: newTitle.trim(),
      body: newBody.trim(),
      author: user ? `@${user.username}` : "@guest_builder",
      votes: 1,
      createdAt: "Just now",
      replies: [],
    };
    persistThreads([created, ...threads]);
    setNewTitle("");
    setNewBody("");
    setComposerOpen(false);
    setOpenThreadId(created.id);
  };

  const handleAddReply = (e: React.FormEvent, threadId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const reply: ReplyItem = {
      id: `rep-${Date.now()}`,
      author: user ? `@${user.username}` : "@guest_builder",
      body: replyText.trim(),
      createdAt: "Just now",
    };
    persistThreads(
      threads.map((t) =>
        t.id === threadId ? { ...t, replies: [...t.replies, reply] } : t
      )
    );
    setReplyText("");
  };

  const filtered = useMemo(() => {
    if (topic === "All") return threads;
    return threads.filter((t) => t.topic === topic);
  }, [threads, topic]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0B132B] dark:bg-[#060d1f] dark:text-slate-100">
      <Navbar user={user} />

      <section className="border-b border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#081229]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0F7F8E] dark:text-teal-400">
                Cohort Q&amp;A &amp; Engineering Notes
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Community{" "}
                <span className="font-hand text-[#0F7F8E] dark:text-teal-400">
                  Discuss
                </span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Ask debugging questions, share architecture trade-offs, and request
                feedback on your module builds.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F7F8E] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0C6A77]"
            >
              <Plus className="h-4 w-4" />
              New Discussion
            </button>
          </div>
        </div>
      </section>

      <main className="bg-exercise-book w-full px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
        {composerOpen && (
          <form
            onSubmit={handleCreateThread}
            className="space-y-4 rounded-2xl border border-teal-200/80 bg-white p-6 shadow-xs dark:border-teal-900/50 dark:bg-[#0b1733]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-extrabold">Start a Discussion</h2>
              <select
                value={newTopic}
                onChange={(e) =>
                  setNewTopic(e.target.value as Exclude<TopicTag, "All">)
                }
                className="rounded-full border border-slate-200 bg-transparent px-3.5 py-1.5 text-xs font-semibold dark:border-slate-700"
              >
                {TOPICS.filter((t) => t !== "All").map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <input
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title (e.g., Best way to structure Next.js Server Actions?)"
              className="w-full rounded-xl border border-slate-200 bg-transparent px-4 py-2.5 text-sm focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
            />
            <textarea
              required
              rows={3}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Share what you tried, what broke, or your architectural question..."
              className="w-full rounded-xl border border-slate-200 bg-transparent p-3.5 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-500 dark:border-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F7F8E] px-5 py-1.5 text-xs font-semibold text-white hover:bg-[#0C6A77]"
              >
                Post Thread
              </button>
            </div>
          </form>
        )}

        {/* Topic Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                topic === t
                  ? "bg-[#0F7F8E] text-white shadow-2xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#0F7F8E] dark:border-slate-800 dark:bg-[#0b1733] dark:text-slate-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Threads (PushPin Note Cards) */}
        <div className="space-y-7 pt-2">
          {filtered.map((thread, idx) => {
            const isOpen = openThreadId === thread.id;
            const voted = upvotedIds.includes(thread.id);
            const pal = NOTE_CARD_PALETTES[idx % NOTE_CARD_PALETTES.length];
            const tiltClass = idx % 2 === 0 ? "-rotate-[0.4deg]" : "rotate-[0.4deg]";

            return (
              <div
                key={thread.id}
                className={`group relative rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:rotate-0 hover:-translate-y-0.5 dark:border-slate-700/70 dark:bg-[#111c33] ${tiltClass}`}
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2">
                  <PushPin color={pal.pinColor} />
                </span>
                <div className={`relative overflow-hidden rounded-xl p-6 ${pal.inner}`}>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-2 -bottom-4 -rotate-12 select-none text-7xl leading-none opacity-[0.10] ${pal.num}`}
                  >
                    ♞
                  </span>
                <div className="relative flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                      <span className={pal.num}>
                        {thread.topic}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-400">{thread.author}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-400">{thread.createdAt}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenThreadId(isOpen ? null : thread.id)}
                      className="text-left text-base font-extrabold text-[#0B132B] hover:text-[#0F7F8E] dark:text-white dark:hover:text-teal-400"
                    >
                      {thread.title}
                    </button>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {thread.body}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleUpvote(thread.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      voted
                        ? "border-[#0F7F8E] bg-teal-50 text-[#0F7F8E] dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-300"
                        : "border-slate-200 text-slate-600 hover:border-[#0F7F8E] dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {thread.votes}
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setOpenThreadId(isOpen ? null : thread.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F7F8E] hover:underline dark:text-teal-400"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    {thread.replies.length}{" "}
                    {thread.replies.length === 1 ? "Reply" : "Replies"}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {thread.replies.map((rep) => (
                      <div
                        key={rep.id}
                        className="rounded-xl bg-slate-50 px-4 py-3 text-xs dark:bg-slate-900/70"
                      >
                        <div className="font-mono text-[10px] font-bold text-[#0F7F8E] dark:text-teal-400">
                          {rep.author} • {rep.createdAt}
                        </div>
                        <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
                          {rep.body}
                        </p>
                      </div>
                    ))}

                    <form
                      onSubmit={(e) => handleAddReply(e, thread.id)}
                      className="flex gap-2 pt-1"
                    >
                      <input
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a helpful reply..."
                        className="flex-1 rounded-xl border border-slate-200 bg-transparent px-3.5 py-2 text-xs focus:border-[#0F7F8E] focus:outline-none dark:border-slate-700"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F7F8E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0C6A77]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Reply
                      </button>
                    </form>
                  </div>
                )}
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </main>
    </div>
  );
}

