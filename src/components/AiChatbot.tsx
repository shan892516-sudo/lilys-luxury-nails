import { useMemo, useState } from "react";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
};

const quickReplies = [
  "What services do you offer?",
  "How do I book?",
  "What are your hours?",
  "Do you take walk-ins?",
];

const AiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi love ✨ I’m Lily’s AI assistant. I can help with bookings, services, hours, and general questions.",
      sender: "bot",
    },
  ]);

  const nextId = useMemo(() => messages.length + 1, [messages.length]);

  const getBotReply = (userText: string) => {
    const text = userText.toLowerCase();

    if (
      text.includes("book") ||
      text.includes("appointment") ||
      text.includes("schedule") ||
      text.includes("reserve")
    ) {
      return "You can book your appointment directly through our booking section on the website. If you want, I can also help you decide which service fits you best.";
    }

    if (
      text.includes("service") ||
      text.includes("offer") ||
      text.includes("menu") ||
      text.includes("price")
    ) {
      return "We offer luxury nail services designed to keep your nails looking clean, polished, and elevated. You can scroll through the services section for the full menu and details.";
    }

    if (
      text.includes("hour") ||
      text.includes("open") ||
      text.includes("close") ||
      text.includes("time")
    ) {
      return "Our hours may vary by day, so please check the booking section or contact us directly for the most accurate availability.";
    }

    if (
      text.includes("walk in") ||
      text.includes("walk-in") ||
      text.includes("walkins")
    ) {
      return "Walk-ins may be limited depending on availability. Booking ahead is the best way to secure your preferred time.";
    }

    if (
      text.includes("address") ||
      text.includes("location") ||
      text.includes("where")
    ) {
      return "You can find our location details on the website footer or contact section. If you'd like, I can also help guide you to the booking area.";
    }

    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey")
    ) {
      return "Hey gorgeous ✨ How can I help you today? You can ask about bookings, services, hours, or availability.";
    }

    return "I can help with bookings, services, hours, and general salon questions. For anything specific, please use the booking form or contact the salon directly.";
  };

  const sendMessage = (customText?: string) => {
    const messageText = (customText ?? input).trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: nextId,
      text: messageText,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const reply = getBotReply(messageText);

    setTimeout(() => {
      const botMessage: Message = {
        id: nextId + 1,
        text: reply,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/20 bg-black/90 px-5 py-3 text-white shadow-2xl backdrop-blur-md transition hover:scale-105 hover:bg-black"
          aria-label="Open AI chat"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-500 to-yellow-300 text-black shadow-lg">
            <Sparkles size={18} />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold leading-tight">AI Assistant</p>
            <p className="text-xs text-white/70 leading-tight">
              Ask about bookings
            </p>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[540px] w-[360px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-neutral-950 text-white shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-black via-neutral-900 to-black px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-500 to-yellow-300 text-black shadow-lg">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Lily’s AI Assistant</h3>
                <p className="text-xs text-emerald-400">Online now</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close AI chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_35%)] px-4 py-4">
            <div className="mb-4 rounded-2xl border border-pink-300/10 bg-white/5 p-3">
              <p className="text-xs text-white/70">
                This is a demo assistant for customer questions. It can be
                upgraded later to a real AI chatbot.
              </p>
            </div>

            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white"
                        : "border border-white/10 bg-white/8 text-white"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm text-white/75">
                    Typing...
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-white/10 bg-black/80 px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  {reply}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-2">
              <div className="pl-2 text-white/60">
                <MessageCircle size={18} />
              </div>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask a question..."
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
              />

              <button
                onClick={() => sendMessage()}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white transition hover:scale-105"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiChatbot;