"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { advisorReply, greeting, OPEN_CHECKER, Q } from "@/lib/advisor-replies";
import { advisorContext } from "@/lib/data/summary";
import type { Message } from "@/types";

let nextId = 1;
function uid() {
  return nextId++;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function useChat() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(true);       // waiting for first token
  const [streaming, setStreaming] = useState(false);  // tokens actively arriving

  // Always-current reference so callbacks can read state without stale closures
  const messagesRef = useRef<Message[]>([]);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const send = useCallback(async (userText: string) => {
    // Prevent concurrent sends
    if (streaming || typing) return;

    // Strip action chips from all existing messages, add user message
    const cleared = messagesRef.current.map((m) => ({
      ...m,
      actions: undefined,
      onAction: undefined,
    }));
    const userMsg: Message = { id: uid(), role: "user", text: userText };
    const next = [...cleared, userMsg];

    setMessages(next);
    setTyping(true);
    setStreaming(true);

    // Demo mode: scripted replies, revealed word by word so it still feels like a live stream.
    const reply = advisorReply(userText, advisorContext(new Date()));
    await sleep(700 + Math.random() * 400);
    if (!alive.current) return;
    setTyping(false);
    const aiMsgId = uid();
    setMessages((prev) => [...prev, { id: aiMsgId, role: "ai", text: "" }]);

    const words = reply.text.split(/(\s+)/);
    let shown = "";
    for (let i = 0; i < words.length; i += 3) {
      shown += words.slice(i, i + 3).join("");
      const text = shown;
      setMessages((prev) => prev.map((m) => (m.id === aiMsgId ? { ...m, text } : m)));
      await sleep(28);
      if (!alive.current) return;
    }
    setMessages((prev) =>
      prev.map((m) => (m.id === aiMsgId ? { ...m, text: reply.text, actions: reply.actions } : m))
    );
    setStreaming(false);
  }, [streaming, typing]);

  const handleSend = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (trimmed) send(trimmed);
    },
    [send]
  );

  const handleAction = useCallback(
    (action: string) => {
      if (action === OPEN_CHECKER) router.push("/bnpl?tab=check");
      else send(action);
    },
    [send, router]
  );

  // Opens with a greeting, or with the answer to a question another screen linked to (?ask=gap).
  useEffect(() => {
    const ask = new URLSearchParams(window.location.search).get("ask") ?? "";
    const question = Object.hasOwn(Q, ask) ? Q[ask as keyof typeof Q] : null;
    const timer = setTimeout(() => {
      const context = advisorContext(new Date());
      const reply = question ? advisorReply(question, context) : greeting(context);
      const first: Message[] = question ? [{ id: uid(), role: "user", text: question }] : [];
      first.push({ id: uid(), role: "ai", text: reply.text, actions: reply.actions });
      setMessages(first);
      messagesRef.current = first;
      setTyping(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return { messages, typing, streaming, handleSend, handleAction };
}
