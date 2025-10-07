import { Card } from "@/components/ui/card";
import { Bot, User } from "lucide-react";

interface AIMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function AIMessage({ role, content }: AIMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
        isUser ? "bg-primary" : "bg-chart-2"
      }`}>
        {isUser ? (
          <User className="h-4 w-4 text-primary-foreground" />
        ) : (
          <Bot className="h-4 w-4 text-white" />
        )}
      </div>
      <Card className={`max-w-[80%] p-3 ${isUser ? "bg-primary text-primary-foreground" : ""}`}>
        <p className="text-sm whitespace-pre-wrap" data-testid={`text-message-${role}`}>
          {content}
        </p>
      </Card>
    </div>
  );
}
