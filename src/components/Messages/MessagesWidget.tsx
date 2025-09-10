import { useState, useRef, useEffect } from "react";
import "./messages.css";

type Message = {
  id: string;
  text: string;
  sender: "user" | "system";
};

function useMessages() {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("messages");
    const parsed: Message[] = saved ? JSON.parse(saved) : [];
    return parsed.map(msg => ({
      ...msg,
      id: msg.id || crypto.randomUUID(),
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

function MessageInput({ onSend }: { onSend: (text: string) => void }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message"
        required
      />
      <button type="submit">Send</button>
    </form>
  );
}

function MessageList({ messages }: { messages: Message[] }) {
  return (
    <ul>
      {messages.map((msg) => (
        <li key={msg.id} className={msg.sender}>
          <strong>{msg.sender === "user" ? "You" : "Bot"}:</strong> {msg.text}
        </li>
      ))}
    </ul>
  );
}

function getBotResponse(userText: string) {
  const text = userText.toLowerCase();
  if (text.includes("hi") || text.includes("hello")) return "Hello! How can I help you today?";
  if (text.includes("how are you")) return "I'm a bot, but I'm doing great! 😎";
  if (text.includes("help")) return "Sure! What do you need help with?";
  
  const randomReplies = [
    "Interesting, tell me more!",
    "Hmm, I see.",
    "Can you explain that further?",
    "That's cool!",
  ];
  return randomReplies[Math.floor(Math.random() * randomReplies.length)];
}

export default function MessagesWidget() {
  const [open, setOpen] = useState(false);
  const { messages, addMessage, removeMessageById } = useMessages();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const handleSend = (text: string) => {
    addMessage(text, "user");

    const typingId = crypto.randomUUID();
    addMessage("Bot is typing... 🤖", "system");

    setTimeout(() => {
      removeMessageById(typingId); 
      const botReply = getBotResponse(text);
      addMessage(botReply, "system");
    }, 1000);
  };

  return (
    <div className="messages-widget">
      <button
        className="toggle-button"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close Chat" : "Chat AI"}
      </button>

      {open && (
        <div className="chat-window">
          <div className="messages-list">
            <MessageList messages={messages} />
            <div ref={messagesEndRef} />
          </div>
          <div className="messages-input">
            <MessageInput onSend={handleSend} />
          </div>
        </div>
      )}
    </div>
  );
}
