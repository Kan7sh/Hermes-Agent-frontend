"use client";

import { memo, useEffect, useRef, useState } from "react";

import { cn, showError } from "@/lib/utils";

import ChatInput from "./ChatInput";
import { chatMessages } from "./constants";
import { MessageBubble } from "./MessageBubble";
import { addUserAndAiPlaceholder, appendToLastAiMessage, getChatHistory } from "@/store/chatSlice";
import { getUserFromLocalStorage } from "@/helper/getUserData";

export default function ChatPanel({ threadId }: { threadId: string }) {
  const userData = getUserFromLocalStorage();
  const userId: string = userData?._id as string;
  const [messages, setMessage] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const dispatch = useDispatch<AppDispatch>();
  const { messages } = useSelector((state: RootState) => state.chat);


  const userMessageRef = useRef<string[]>([]);
const typingRef = useRef(false);

const typeNextUserMessage = () => {
  if (userMessageRef.current.length === 0) {
    typingRef.current = false;
    return;
  }

  typingRef.current = true;
  const chunk = userMessageRef.current
    .splice(0, 18)
    .join("");

  dispatch(appendToLastAiMessage(chunk));
  setTimeout(typeNextUserMessage, 3);
};

  const sendMessage = async (input: string) => {
    const userMessage = input.trim();
    if (!userMessage) return;
    userMessageRef.current = [];

    dispatch(
      addUserAndAiPlaceholder({
        role: "ai",
        userId,
        thinking: "",
        threadId,
        content: userMessage,
        loading: true,
      }),
    );
    try {
      setLoading(true);

      const res = await chat({
        userId,
        threadId,
        message: userMessage,
      });

      if (!res.body) return;

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        let currentEvent = "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          if (trimmed.startsWith("event:")) {
  currentEvent = trimmed.replace("event:", "").trim();
} else if (trimmed.startsWith("data:")) {
  const payload = trimmed.replace("data:", "").trim();
  const data = JSON.parse(payload);

  if (data.message !== undefined && data.message !== null) {
    for (const char of data.message) {
      userMessageRef.current.push(char);
    }

    if (!typingRef.current) typeNextUserMessage();
  }
}

if (currentEvent === "updateThread") {
  if (userId) {
    dispatch(fetchThreads(userId))
  }
}

// Handle End/Error
if (currentEvent === "end" || currentEvent === "error") {
  setLoading(false);
  reader.cancel();
}
        }
      }
    } catch (err) {
      setLoading(false);
      console.error("Streaming error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      dispatch(
        getChatHistory({
          userId,
          threadId,
        }),
      );
    }
  }, [userId, dispatch]);

  return (
    <div className="flex h-full w-full flex-col bg-slate-50">
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-55 py-4 space-y-4"
      >
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} loading={loading} />
        ))}
        <div ref={bottomRef} className="mb-10" />
      </div>
      <ChatInput
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        loading={loading}
      />
    </div>
  );
}
