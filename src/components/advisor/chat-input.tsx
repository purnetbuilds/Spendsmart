"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled = false }: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const isActive = value.trim().length > 0 && !disabled;

  return (
    <div className="px-5 py-3 bg-ground border-t border-line flex items-center gap-2">
      <input
        type="text"
        aria-label="Ask the advisor"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={disabled ? "Waiting for the answer" : "Ask about spending or EMIs"}
        disabled={disabled}
        className="flex-1 min-w-0 h-12 px-3.5 pt-1 rounded-ui border-[1.5px] border-field bg-panel text-ink placeholder:text-mut disabled:cursor-not-allowed"
      />
      <button
        onClick={handleSend}
        disabled={!isActive}
        aria-label="Send"
        className={cn(
          "size-12 rounded-ui flex items-center justify-center flex-shrink-0",
          isActive ? "bg-action text-on-action" : "bg-soft text-mut"
        )}
      >
        <ArrowUp size={22} />
      </button>
    </div>
  );
}
