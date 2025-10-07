import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Sparkles, Save, ChevronLeft } from "lucide-react";
import DrawingCanvas from "@/components/DrawingCanvas";
import DrawingToolbar from "@/components/DrawingToolbar";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function NoteCanvas() {
  const [title, setTitle] = useState("Untitled Note");
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(3);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const canvasDataRef = useRef<string>("");
  const { toast } = useToast();

  const handleCanvasSave = (dataUrl: string) => {
    canvasDataRef.current = dataUrl;
  };

  const handleOCR = async () => {
    if (!canvasDataRef.current) {
      toast({
        title: "No drawing found",
        description: "Please draw something before converting to text",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    // Simulate OCR processing
    setTimeout(() => {
      const mockText = "This is a sample OCR conversion of your handwritten note. In a real implementation, Tesseract.js would analyze the canvas and extract the actual text.";
      setExtractedText(mockText);
      setIsProcessing(false);
      toast({
        title: "Text extracted successfully",
        description: "Your handwriting has been converted to text",
      });
    }, 2000);
  };

  const handleSaveNote = () => {
    console.log('Saving note:', { title, canvasData: canvasDataRef.current, extractedText });
    toast({
      title: "Note saved",
      description: "Your note has been saved successfully",
    });
  };

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-4rem)] flex flex-col">
      <div className="border-b bg-background p-4">
        <div className="container flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="max-w-md"
              placeholder="Note title..."
              data-testid="input-note-title"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleOCR}
              disabled={isProcessing}
              className="gap-2"
              data-testid="button-extract-text"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Extract Text
                </>
              )}
            </Button>
            <Button onClick={handleSaveNote} className="gap-2" data-testid="button-save-note">
              <Save className="h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col p-4 gap-4">
          <DrawingToolbar
            tool={tool}
            onToolChange={setTool}
            color={color}
            onColorChange={setColor}
            lineWidth={lineWidth}
            onLineWidthChange={setLineWidth}
            onUndo={() => console.log('Undo')}
            onRedo={() => console.log('Redo')}
            onClear={() => console.log('Clear')}
            onDownload={() => console.log('Download')}
          />
          <div className="flex-1 border rounded-md overflow-hidden">
            <DrawingCanvas
              onSave={handleCanvasSave}
              color={color}
              lineWidth={lineWidth}
              tool={tool}
            />
          </div>
        </div>

        {extractedText && (
          <div className="w-full md:w-96 border-t md:border-t-0 md:border-l p-4 overflow-auto">
            <Card className="p-4 h-full">
              <h3 className="font-semibold mb-2">Extracted Text</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Your handwriting converted to text
              </p>
              <div className="p-3 bg-muted rounded-md">
                <p className="text-sm font-mono" data-testid="text-ocr-result">{extractedText}</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
