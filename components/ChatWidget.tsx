"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = ["GST filing", "ITR pricing", "GST registration", "Service in Delhi"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const mutation = useMutation({
    mutationFn: async (conversation: Message[]) => {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      const data = await response.json();
      return String(data.reply || "Something went wrong. Please try again.");
    },
  });
  const loading = mutation.isPending;
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm CA Wala, your Tax Habit assistant. Ask me anything about GST filing, ITR, TDS, registrations or bookkeeping.",
    },
  ]);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = messagesRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages, loading]);

  useEffect(() => {
    if (!open || window.innerWidth >= 640) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  function sendMessage(text: string) {
    const value = text.trim();
    if (!value || mutation.isPending) return;

    const next: Message[] = [...messages, { role: "user", content: value }];
    setMessages(next);
    setInput("");

    mutation.mutate(next, {
      onSuccess: (reply) => setMessages([...next, { role: "assistant", content: reply }]),
      onError: () =>
        setMessages([
          ...next,
          { role: "assistant", content: "I couldn't connect right now. Please try again in a moment." },
        ]),
    });
  }

  return (
    <div className="fixed bottom-[64px] right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="CA Wala chat"
          className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-white shadow-2xl sm:inset-auto sm:bottom-[124px] sm:right-5 sm:h-[460px] sm:w-[360px] sm:rounded-2xl sm:border sm:border-navy/10"
        >
          <div className="flex items-center gap-3 bg-navy px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))] text-white sm:py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
              <Image
                src="/images/ca-wala-icon.svg"
                alt=""
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </span>
            <div className="flex-1">
              <p className="text-[17px] font-bold leading-tight">CA Wala</p>
              <p className="flex items-center gap-1.5 text-[13px] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-green" />
                Tax Habit Assistant
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div ref={messagesRef} className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#F7FAFD] p-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-[1.6] shadow-sm ${
                    message.role === "user"
                      ? "rounded-br-sm bg-green text-white"
                      : "rounded-bl-sm border border-navy/10 bg-white text-[#333]"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <p className="rounded-2xl rounded-bl-sm border border-navy/10 bg-white px-4 py-3 text-[15px] text-[#666]">
                  <span className="animate-pulse">● ● ●</span>
                </p>
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t border-navy/10 bg-white px-3 py-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-full border border-green/30 px-3 py-1.5 text-[13px] font-medium text-navy transition hover:bg-green/10"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-navy/10 bg-white p-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:pb-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question..."
              aria-label="Chat message"
              className="h-11 flex-1 rounded-lg border border-navy/15 px-3 text-[16px] outline-none focus:border-green focus:ring-2 focus:ring-green/20 sm:h-10 sm:text-[15px]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green text-white transition hover:brightness-110 disabled:opacity-50 sm:h-10 sm:w-10"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                <path d="M3 20l18-8L3 4v6l12 2-12 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close CA Wala chat" : "Open CA Wala chat"}
        className={`${open ? "hidden sm:flex" : "flex"} items-center gap-2 rounded-full bg-[#00A832] px-4 py-3 text-[16px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition hover:brightness-110`}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <Image src="/images/ca-wala-icon.svg" alt="" width={24} height={24} className="h-6 w-6 object-contain" />
        )}
        CA Wala
      </button>
    </div>
  );
}
