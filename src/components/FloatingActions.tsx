import { MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FloatingActionsProps {
  onOpenChatbot: () => void;
}

// Shared look for both buttons: a circle that grows into a pill on hover
const pillBase =
  "group flex items-center h-12 rounded-full px-3.5 text-white shadow-lg overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

// The label is hidden (zero width) until the button is hovered or focused
const labelBase =
  "max-w-0 opacity-0 whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[220px] group-hover:opacity-100 group-hover:ml-2 group-focus-visible:max-w-[220px] group-focus-visible:opacity-100 group-focus-visible:ml-2";

export function FloatingActions({ onOpenChatbot }: FloatingActionsProps) {
  const { toast } = useToast();

  const handleTelegramClick = () => {
    window.open("https://t.me/khalid122112", "_blank", "noopener,noreferrer");
    toast({
      title: "Opening Telegram",
      description: "Connecting you to my Telegram chat.",
      variant: "default",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      <button
        onClick={onOpenChatbot}
        aria-label="Open FAQ"
        className={`${pillBase} bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus-visible:ring-indigo-500`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className={labelBase}>Have a question?</span>
      </button>

      <button
        onClick={handleTelegramClick}
        aria-label="Message me on Telegram"
        className={`${pillBase} bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 focus-visible:ring-sky-500`}
      >
        <Send className="h-5 w-5 shrink-0" />
        <span className={labelBase}>Message me on Telegram</span>
      </button>
    </div>
  );
}