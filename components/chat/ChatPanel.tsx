"use client";

import { memo, useEffect, useRef, useState } from "react";

import { cn, showError } from "@/lib/utils";

import ChatInput from "./ChatInput";
import { chatMessages } from "./constants";
import { MessageBubble } from "./MessageBubble";
import { getChatHistory } from "@/store/chatSlice";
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
    loading: true
  })
);
  try {
    // code here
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
        sendMessage={() => ""}
        loading={loading}
      />
    </div>
  );
}
