import { useState, useEffect } from "react";

export type Message = {
  id: string;
  text: string;
  sender: "user" | "system";
};

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("messages");
    const parsed: Message[] = saved ? JSON.parse(saved) : [];

    return parsed.map(msg => ({
      ...msg,
      id: typeof msg.id === "string" ? msg.id : crypto.randomUUID(),
    }));
  });

  const addMessage = (text: string, sender: "user" | "system") => {
    const newMsg: Message = {
      id: crypto.randomUUID(),
      text,
      sender,
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const removeMessageById = (id: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  return { messages, addMessage, removeMessageById };
}
