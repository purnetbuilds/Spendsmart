"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/types";

interface ChatBubbleProps {
  msg: Message;
  isLast: boolean;
}

function renderText(text: string) {
  return text.split("\n").map((line, lineIdx) => (
    <span key={lineIdx}>
      {lineIdx > 0 && <br />}
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIdx) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={partIdx} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={partIdx}>{part}</span>
        )
      )}
    </span>
  ));
}

/** The advisor writes straight on the page. Only what you say sits in a bubble. */
export function ChatBubble({ msg, isLast }: ChatBubbleProps) {
  const isAI = msg.role === "ai";

  return (
    <div className={cn("flex flex-col", !isAI && "items-end")}>
      <p className={cn(!isAI && "max-w-[85%] px-4 pt-2.5 pb-2 rounded-ui bg-jacket text-on-jacket")}>
        <span className="sr-only">{isAI ? "Advisor: " : "You: "}</span>
        {renderText(msg.text)}
      </p>

      {msg.actions && isLast && (
        <ul className="mt-4 border-t border-line">
          {msg.actions.map((action) => (
            <li key={action} className="border-b border-line">
              <button
                onClick={() => msg.onAction?.(action)}
                className="w-full min-h-12 pt-1 text-left font-semibold text-good"
              >
                {action}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
