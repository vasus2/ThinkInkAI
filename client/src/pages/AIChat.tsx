import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, Send, Loader2, Sparkles } from "lucide-react";
import { Link } from "wouter";
import AIMessage from "@/components/AIMessage";

interface Message {
  role: "user" | "assistant";
  content: string;
}

// TODO: remove mock functionality
const mockContext = "Q4 Planning Meeting\n\nKey Points:\n• Launch new AI features in November\n• Hire 2 frontend developers";

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm here to help you understand and work with your notes. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [model, setModel] = useState("zephyr-7b");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        role: "assistant",
        content: `Based on your note about Q4 planning, I can see you're focusing on AI features and team expansion. ${input.toLowerCase().includes('summarize') ? 'Here\'s a summary: The team plans to launch AI features in November and hire 2 frontend developers for Q4.' : 'How else can I help you analyze this note?'}`,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    "Summarize this note",
    "Extract action items",
    "Find key insights",
    "Translate to bullet points",
  ];

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] flex flex-col">
      <div className="border-b bg-background p-4">
        <div className="container flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-chart-2" />
              <h1 className="text-xl font-semibold">AI Chat</h1>
            </div>
          </div>
          <Select value={model} onValueChange={setModel}>
            <SelectTrigger className="w-40" data-testid="select-ai-model">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="zephyr-7b">Zephyr 7B</SelectItem>
              <SelectItem value="mistral-7b">Mistral 7B</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4">
            <div className="container max-w-4xl space-y-4">
              <Card className="p-4 bg-muted/50">
                <p className="text-sm font-semibold mb-2">Note Context:</p>
                <p className="text-sm text-muted-foreground font-mono whitespace-pre-wrap">
                  {mockContext}
                </p>
              </Card>

              {messages.map((message, index) => (
                <AIMessage key={index} {...message} />
              ))}

              {isLoading && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chart-2">
                    <Loader2 className="h-4 w-4 animate-spin text-white" />
                  </div>
                  <Card className="p-3">
                    <p className="text-sm text-muted-foreground">Thinking...</p>
                  </Card>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="border-t bg-background p-4">
            <div className="container max-w-4xl">
              <div className="flex gap-2 mb-3 flex-wrap">
                {quickActions.map((action) => (
                  <Button
                    key={action}
                    variant="outline"
                    size="sm"
                    onClick={() => setInput(action)}
                    data-testid={`button-quick-${action.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {action}
                  </Button>
                ))}
              </div>
              <div className="flex gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about your note..."
                  className="resize-none"
                  rows={2}
                  data-testid="textarea-chat-input"
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className="shrink-0"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
