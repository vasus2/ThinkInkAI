import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreVertical, Calendar, FileText } from "lucide-react";
import { Link } from "wouter";

interface NoteCardProps {
  id: string;
  title: string;
  preview?: string;
  canvasData?: string;
  createdAt: Date;
  hasText: boolean;
}

export default function NoteCard({ id, title, preview, canvasData, createdAt, hasText }: NoteCardProps) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(createdAt);

  return (
    <Link href={`/note/${id}`}>
      <Card className="hover-elevate cursor-pointer overflow-hidden" data-testid={`card-note-${id}`}>
        <div className="aspect-[4/3] bg-muted relative">
          {canvasData ? (
            <img src={canvasData} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center justify-center h-full">
              <FileText className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold line-clamp-1" data-testid={`text-note-title-${id}`}>{title}</h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={(e) => {
                e.preventDefault();
                console.log('Note options clicked');
              }}
              data-testid={`button-note-options-${id}`}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
          {preview && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{preview}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formattedDate}</span>
            </div>
            {hasText && (
              <span className="text-chart-3">OCR Available</span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
