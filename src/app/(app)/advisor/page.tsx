"use client";

import { useChat } from "@/hooks/use-chat";
import { MessageList } from "@/components/advisor/message-list";
import { ChatInput } from "@/components/advisor/chat-input";

export default function AdvisorPage() {
  const { messages, typing, streaming, handleSend, handleAction } = useChat();

  const messagesWithHandlers = messages.map((m) => ({
    ...m,
    onAction: handleAction,
  }));

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <h1 className="sr-only">Ask the advisor</h1>
      <p className="bg-jacket px-5 pt-1 pb-4 text-on-jacket-mut">Scripted demo, using the sample data.</p>
      <MessageList messages={messagesWithHandlers} typing={typing} />
      <ChatInput onSend={handleSend} disabled={streaming || typing} />
    </div>
  );
}
