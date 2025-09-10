export type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
};

type Conversation = {
  id: number;
  messages: Message[];
};

let conversations: Conversation[] = [];

export function createConversation(): number {
  const id = Date.now();
  conversations.push({ id, messages: [] });
  return id;
}

export function sendToChatwoot(conversationId: number, text: string): Message {
  const conversation = conversations.find(c => c.id === conversationId);
  if (!conversation) throw new Error("Conversation not found");

  const userMessage: Message = {
    id: Date.now(),
    text,
    sender: "user",
    timestamp: new Date().toISOString(),
  };
  conversation.messages.push(userMessage);

  const botMessage: Message = {
    id: Date.now() + 1,
    text: `Bot says: ${text}`,
    sender: "bot",
    timestamp: new Date().toISOString(),
  };
  conversation.messages.push(botMessage);

  return userMessage;
}

export function fetchMessagesFromChatwoot(conversationId: number): Message[] {
  const conversation = conversations.find(c => c.id === conversationId);
  if (!conversation) return [];
  return conversation.messages;
}
