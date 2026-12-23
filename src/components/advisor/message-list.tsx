"use client";

import { useRef, useEffect } from "react";
import { ChatBubble } from "@/components/shared/chat-bubble";
import { TypingDots } from "@/components/shared/typing-dots";
import type { Message } from "@/types";

interface MessageListProps {
  messages: Message[];
  typing: boolean;
}

export function MessageList({ messages, typing }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const behavior = isFirstRender.current ? "instant" : "smooth";
    isFirstRender.current = false;
    bottomRef.current?.scrollIntoView({ behavior });
  }, [messages, typing]);

  return (
    <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-6">
      {messages.map((m, i) => (
        <ChatBubble key={m.id} msg={m} isLast={i === messages.length - 1 && !typing} />
      ))}
      {typing && <TypingDots />}
      <div ref={bottomRef} />
    </div>
  );
}
