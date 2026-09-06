import { makeHttpReq } from "@/helper/makeHttpReq"

export type ChatMessage = {
  role: 'ai' | 'user'
  content: string
  thinking: string
  userId: string
  threadId: string
  loading?: boolean
}


export type ChatHistoryReturnType = { messages: ChatMessage[] }

export interface IFetchChatHistoryProps { userId: string, threadId: string }

export async function fetchChatHistory(props: IFetchChatHistoryProps): Promise<ChatHistoryReturnType> {
  const { userId, threadId } = props
  const data = await makeHttpReq('GET', `chathistories?userId=${userId}&threadId=${threadId}`) as ChatHistoryReturnType
  return data
}

export type ChatInput = {
  message: string;
  userId: string;
  threadId: string;
};

export async function chat(props: ChatInput) {
  const { userId, threadId, message } = props

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId, threadId, message }),
  });

  return res
} 
