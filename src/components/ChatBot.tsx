import { useState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const TELEGRAM_URL = "https://t.me/khalid122112";

type FAQ = { question: string; answer: string };

// ADD OR EDIT QUESTIONS HERE. Each one becomes a clickable button.
const faqs: FAQ[] = [
  {
    question: "Why should we hire you?",
    answer:
      "I am an active, fast-growing developer who learns by building real projects, from a rental platform with accounts, rent tracking, and messaging to a subscription tracker API. I work hard to prove myself with every project I take on, I communicate clearly, and I collaborate through Git using branches and pull requests. I take feedback seriously, and I'm committed to delivering reliable work and improving with every task.",
  },
    {
    question: "How do you work in a team? ",
    answer:
      "On the Nahi Business Center rental platform, I worked with a teammate for a real business. We split the work: I built the backend and database, which handle user accounts, rent tracking, and messaging with the owner, while my teammate worked on the website's frontend. We collaborated through Git, using separate branches and pull requests, so that both of us could change the project without overwriting each other's work, and we kept in touch about how the frontend and backend fit together.",
  },
  {
    question: "Can you work with an existing system? ",
    answer:
      "Yes. I'm building my own frontend for the existing Nahi Business Center backend. To do that, I study the API's routes and data, connect to the endpoints for accounts, rent tracking, and messaging, and handle details like authentication and allowed origins. I add to the system without changing or breaking the endpoints that the original website already uses. It shows that I can read other people's code, plan around what already exists, and deliver working features on top of it.",
  },

  {
    question: "Are you available for freelance work?",
    answer:
      "Yes, I'm open to freelance projects and to junior or internship opportunities. Send me a short description of what you need, and I'll reply as soon as I can.",
  },
  {
    question: "How can I contact you??",
    answer:
      "The fastest way is Telegram, using the button at the bottom of this window. You can also use the contact form at the bottom of this page.",
  },
];

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatBotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ChatBot({ open, onOpenChange }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Khalid's FAQ assistant. Tap a question below to learn more about him.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  const handleAsk = (faq: FAQ) => {
    if (isTyping) return;
    setMessages((prev) => [...prev, { role: "user", content: faq.question }]);
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: faq.answer }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-indigo-500 bg-clip-text text-transparent">
            Frequently Asked Questions
          </DialogTitle>
          <DialogDescription>
            Tap a question to learn more about Khalid.
          </DialogDescription>
        </DialogHeader>

        <div
          ref={containerRef}
          className="bg-gray-50 dark:bg-gray-800/50 rounded-md p-4 h-64 overflow-y-auto"
        >
          <div className="flex flex-col gap-3">
            {messages.map((message, index) =>
              message.role === "assistant" ? (
                <div
                  key={index}
                  className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-lg rounded-tl-none max-w-[85%] self-start"
                >
                  <p className="text-sm text-gray-800 dark:text-gray-200">{message.content}</p>
                </div>
              ) : (
                <div
                  key={index}
                  className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-lg rounded-tr-none max-w-[85%] self-end"
                >
                  <p className="text-sm text-gray-800 dark:text-gray-200">{message.content}</p>
                </div>
              )
            )}
            {isTyping && (
              <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-lg rounded-tl-none self-start">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq) => (
            <Button
              key={faq.question}
              variant="outline"
              size="sm"
              className="h-auto justify-start whitespace-normal text-left py-2"
              onClick={() => handleAsk(faq)}
              disabled={isTyping}
            >
              {faq.question}
            </Button>
          ))}
        </div>

        <Button
          asChild
          className="w-full bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white"
        >
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
            <Send className="h-4 w-4 mr-2" />
            Still have a question? Message me on Telegram
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}