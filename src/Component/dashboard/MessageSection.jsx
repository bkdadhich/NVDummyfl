"use client";

import { useState } from "react";
import { MessageSquare, X } from "lucide-react";

const fieldClass =
  "mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-slate-600 dark:bg-darkBlue dark:text-white";
const labelClass = "block text-xs font-bold text-slate-700 dark:text-slate-200";

export default function MessageSection({ audience = "provider" }) {
  const [newMessageOpen, setNewMessageOpen] = useState(false);
  const [recipient, setRecipient] = useState("Freevance Admin");
  const [activeConversation, setActiveConversation] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");

  const recipientOptions =
    audience === "client"
      ? ["Freevance Admin", "Provider"]
      : ["Freevance Admin", "Client"];

  const sendMessage = (event) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setMessages((items) => [...items, value]);
    setDraft("");
  };

  return (
    <section className="mt-2">
      <div className="mb-5 rounded-t-2xl bg-primary-gradient px-5 py-4 text-center text-white">
        <h2 className="text-xl font-bold">Messages</h2>
        <p className="mt-1 text-xs text-blue-100">Dashboard / Messages</p>
      </div>

      <div className="mx-auto grid min-h-[390px] max-w-[1050px] gap-3 rounded-2xl bg-bgWhite p-3 sm:grid-cols-[260px_minmax(0,1fr)] dark:bg-darkBackground">
        <aside className="rounded-xl border border-aboutCardBg bg-white p-4 dark:border-slate-700 dark:bg-darkBackground">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-darkBlue dark:text-white">Inbox</h3>
            <button
              type="button"
              onClick={() => setNewMessageOpen(true)}
              className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-white shadow-sm"
            >
              + New
            </button>
          </div>

          {activeConversation ? (
            <button
              type="button"
              onClick={() => setActiveConversation(true)}
              className="w-full rounded-xl bg-blue-50 p-3 text-left text-xs font-semibold text-darkBlue dark:bg-slate-800 dark:text-white"
            >
              {recipient}
              <span className="mt-1 block truncate font-normal text-slate-500 dark:text-slate-400">
                {messages.at(-1) || "No messages yet"}
              </span>
            </button>
          ) : (
            <p className="text-xs text-slate-400">No conversations yet.</p>
          )}
        </aside>

        <div className="flex min-h-[350px] flex-col rounded-xl border border-aboutCardBg bg-white dark:border-slate-700 dark:bg-darkBackground">
          {activeConversation ? (
            <>
              <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-700">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-darkBlue">
                  {recipient.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-darkBlue dark:text-white">{recipient}</p>
                  <p className="text-[11px] text-slate-400">
                    {recipient === "Freevance Admin" ? "Freevance team" : "Freevance member"}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                {messages.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center">
                    <p className="rounded-full bg-violet-50 px-4 py-2 text-[11px] text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                      No messages yet — say hello!
                    </p>
                  </div>
                ) : (
                  messages.map((message, index) => (
                    <div
                      key={`${index}-${message.slice(0, 12)}`}
                      className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-darkBlue  px-4 py-2.5 text-sm text-white"
                    >
                      {message}
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={sendMessage} className="border-t border-slate-100 p-3 dark:border-slate-700">
                <div className="flex gap-2">
                  <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Write a message... (text only)"
                    className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-primary dark:border-slate-600 dark:bg-darkBlue dark:text-white"
                  />
                  <button type="submit" className="rounded-full bg-primary px-4 text-xs font-bold text-white btn-style">
                    Send
                  </button>
                </div>
                <p className="mt-2 text-[10px] leading-4 text-slate-400">
                  Text only — attachments aren't supported. Emails and phone numbers are hidden automatically. Keep work and payments on Freevance.
                </p>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-500">
                <MessageSquare size={23} />
              </div>
              <h3 className="text-sm font-bold text-darkBlue dark:text-white">Select a conversation</h3>
              <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
                {audience === "client"
                  ? "Message the Freevance team or a provider."
                  : "Reply to clients, or message the Freevance team."}
              </p>
              <button
                type="button"
                onClick={() => setNewMessageOpen(true)}
                className="mt-4 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-sm"
              >
                New message
              </button>
            </div>
          )}
        </div>
      </div>

      {newMessageOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setNewMessageOpen(false);
          }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby="new-message-title" className="w-full max-w-[390px] rounded-2xl bg-white p-5 shadow-2xl dark:bg-darkBlue">
            <div className="mb-4 flex items-center justify-between">
              <h3 id="new-message-title" className="text-base font-bold text-darkBlue dark:text-white">New message</h3>
              <button type="button" onClick={() => setNewMessageOpen(false)} aria-label="Close" className="rounded-full p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X size={17} />
              </button>
            </div>
            <label className={labelClass}>
              To
              <select value={recipient} onChange={(event) => setRecipient(event.target.value)} className={fieldClass}>
                {recipientOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <button
              type="button"
              onClick={() => {
                setActiveConversation(true);
                setMessages([]);
                setNewMessageOpen(false);
              }}
              className="mt-4 h-11 w-full rounded-full bg-primary text-sm font-bold text-white shadow-sm"
            >
              Open chat
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
