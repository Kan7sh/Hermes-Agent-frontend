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
