"use client";

import { memo, useMemo } from "react";
import { Loader2, SendHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatInputProps = {
  input: string;
  setInput: (value: string) => void;
  sendMessage: () => void;
  loading: boolean;
};

const ChatInput = memo(function ChatInput({
  input,
  setInput,
  sendMessage,
  loading,
}: ChatInputProps) {
  return (
    <div className="bg-slate-50 px-60 py-4">
      <div className="rounded-2xl border border-red-200 p-3 shadow-sm">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Ask assistant..."
          className="w-full resize-none border-none bg-transparent text-sm outline-none placeholder:text-slate-400"
        />

        <div className="mt-3 flex items-center justify-between">
          <div />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full transition",
              input.trim()
                ? "bg-red-500 hover:bg-red-600"
                : "bg-red-300 cursor-not-allowed"
            )}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <SendHorizontal className="h-4 w-4 text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
});

export default ChatInput;
