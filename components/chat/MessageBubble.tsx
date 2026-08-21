"use client";

import { memo, useState } from "react";
import {
  Image as ImageIcon,
  ChevronDown,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { cn, showError } from "@/lib/utils";
import { ConvertMarkdownToText } from "./ConvertMarkdownToText";

export const MessageBubble = memo(function MessageBubble({
  message,
  loading,
}: {
  message: any;
  loading: boolean;
}) {
  const isUser = message?.role === "user";
  const [showThinking, setShowThinking] = useState(false);

  return (
    <div className={cn("flex group", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-red-500 text-white"
            : "bg-white border border-slate-200 text-slate-900"
        )}
      >
        {!isUser && (
          <p className="mb-1 text-[11px] font-semibold text-slate-500">
            AI
          </p>
        )}

        {!isUser && message?.thinking && (
          <div className="mb-2">
            <button
              onClick={() => setShowThinking((v) => !v)}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700"
            >
              {showThinking ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}

              {loading ? (
                <Loader2
                  size={12}
                  className="ml-1 animate-spin text-slate-400"
                />
              ) : null}

              Thinking
            </button>

            {showThinking && (
              <div className="mt-2 rounded-lg bg-slate-50 border px-3 py-2 text-xs text-slate-600 whitespace-pre-wrap">
                {message.thinking}
              </div>
            )}
          </div>
        )}
        {isUser?(
            <p className="whitespace-pre-line leading-relaxed">
                {message?.content}
            </p>
        ):(
            <div className="prose prose-sm max-w-none leading-relaxed">
                <ConvertMarkdownToText text={message.content} />
            </div>
        )}
      </div>
    </div>
  );
});

MessageBubble.displayName = "MessageBubble";