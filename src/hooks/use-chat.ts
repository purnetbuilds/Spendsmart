"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AI_INIT } from "@/lib/data/ai-responses";
import { demoReply } from "@/lib/data/demo-replies";
import type { Message } from "@/types";

let nextId = 1;
function uid() {
  return nextId++;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);       // waiting for first token
  const [streaming, setStreaming] = useState(false);  // tokens actively arriving

  // Always-current reference so callbacks can read state without stale closures
  const messagesRef = useRef<Message[]>([]);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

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
    const reply = demoReply(userText);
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
      send(action);
    },
    [send]
  );

  // Initial AI greeting — keeps the action chips from the original design
  useEffect(() => {
    setTyping(true);
    const timer = setTimeout(() => {
      const initMsg: Message = {
        id: uid(),
        role: "ai",
        text: AI_INIT,
        actions: ["Analyze restaurants", "Review subscriptions", "Check BNPL health"],
      };
      setMessages([initMsg]);
      messagesRef.current = [initMsg];
      setTyping(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  return { messages, typing, streaming, handleSend, handleAction };
}
