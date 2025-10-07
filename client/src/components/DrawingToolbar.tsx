import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Pen, Eraser, Undo, Redo, Trash2, Download } from "lucide-react";

interface DrawingToolbarProps {
  tool: "pen" | "eraser";
  onToolChange: (tool: "pen" | "eraser") => void;
  color: string;
  onColorChange: (color: string) => void;
  lineWidth: number;
  onLineWidthChange: (width: number) => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onClear?: () => void;
  onDownload?: () => void;
}

const colors = [
  { name: "Black", value: "#000000" },
  { name: "Blue", value: "#2563eb" },
  { name: "Red", value: "#dc2626" },
  { name: "Green", value: "#16a34a" },
  { name: "Purple", value: "#9333ea" },
];

const lineWidths = [
  { name: "Thin", value: 2 },
  { name: "Medium", value: 3 },
  { name: "Thick", value: 5 },
];

export default function DrawingToolbar({
  tool,
  onToolChange,
  color,
  onColorChange,
  lineWidth,
  onLineWidthChange,
  onUndo,
  onRedo,
  onClear,
  onDownload,
}: DrawingToolbarProps) {
  return (
    <div className="flex items-center gap-2 p-2 bg-card border rounded-md flex-wrap">
      <div className="flex items-center gap-1">
        <Button
          variant={tool === "pen" ? "secondary" : "ghost"}
          size="icon"
          onClick={() => onToolChange("pen")}
          data-testid="button-tool-pen"
        >
          <Pen className="h-4 w-4" />
        </Button>
        <Button
          variant={tool === "eraser" ? "secondary" : "ghost"}
          size="icon"
          onClick={() => onToolChange("eraser")}
          data-testid="button-tool-eraser"
        >
          <Eraser className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8" />

      <div className="flex items-center gap-1">
        {colors.map((c) => (
          <button
            key={c.value}
            className={`h-8 w-8 rounded-md border-2 ${
              color === c.value ? "border-primary" : "border-border"
            }`}
            style={{ backgroundColor: c.value }}
            onClick={() => onColorChange(c.value)}
            aria-label={c.name}
            data-testid={`button-color-${c.name.toLowerCase()}`}
          />
        ))}
      </div>

      <Separator orientation="vertical" className="h-8" />

      <div className="flex items-center gap-1">
        {lineWidths.map((w) => (
          <Button
            key={w.value}
            variant={lineWidth === w.value ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onLineWidthChange(w.value)}
            data-testid={`button-width-${w.name.toLowerCase()}`}
          >
            {w.name}
          </Button>
        ))}
      </div>

      <Separator orientation="vertical" className="h-8" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={onUndo}
          data-testid="button-undo"
        >
          <Undo className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onRedo}
          data-testid="button-redo"
        >
          <Redo className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClear}
          data-testid="button-clear"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDownload}
          data-testid="button-download"
        >
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
