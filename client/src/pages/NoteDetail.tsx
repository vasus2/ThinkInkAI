import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Edit, Save, Sparkles, MessageSquare, Copy } from "lucide-react";
import { Link, useParams, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

// TODO: remove mock functionality
const mockNote = {
  id: "1",
  title: "Meeting Notes - Q4 Planning",
  preview: "Discussed new feature roadmap and team allocation for next quarter",
  extractedText: "Q4 Planning Meeting\n\nKey Points:\n• Launch new AI features in November\n• Hire 2 frontend developers\n• Focus on mobile optimization\n• Update documentation\n\nAction Items:\n- Create hiring plan by Oct 15\n- Review budget allocation\n- Schedule design review",
  createdAt: new Date("2025-10-05"),
  hasText: true,
};

export default function NoteDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(mockNote.extractedText);
  const { toast } = useToast();

  const handleSave = () => {
    console.log('Saving edited text:', text);
    setIsEditing(false);
    toast({
      title: "Changes saved",
      description: "Your note has been updated successfully",
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Note text has been copied",
    });
  };

  const handleAIChat = () => {
    setLocation(`/ai-chat?noteId=${id}`);
  };

  return (
    <div className="container py-8 px-4 md:px-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="gap-2 mb-4" data-testid="button-back">
            <ChevronLeft className="h-4 w-4" />
            Back to Notes
          </Button>
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{mockNote.title}</h1>
            <p className="text-sm text-muted-foreground">
              Created {mockNote.createdAt.toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleCopy}
              data-testid="button-copy"
            >
              <Copy className="h-4 w-4" />
              Copy
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleAIChat}
              data-testid="button-ai-chat"
            >
              <MessageSquare className="h-4 w-4" />
              AI Chat
            </Button>
            {isEditing ? (
              <Button onClick={handleSave} className="gap-2" data-testid="button-save">
                <Save className="h-4 w-4" />
                Save
              </Button>
            ) : (
              <Button onClick={() => setIsEditing(true)} className="gap-2" data-testid="button-edit">
                <Edit className="h-4 w-4" />
                Edit
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-chart-2" />
            Handwritten Note
          </h2>
          <div className="aspect-[4/3] bg-muted rounded-md flex items-center justify-center">
            <p className="text-muted-foreground">Canvas preview would appear here</p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold mb-4">Extracted Text</h2>
          {isEditing ? (
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] font-mono text-sm"
              data-testid="textarea-note-content"
            />
          ) : (
            <div className="p-3 bg-muted rounded-md min-h-[300px]">
              <p className="text-sm font-mono whitespace-pre-wrap" data-testid="text-note-content">
                {text}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
