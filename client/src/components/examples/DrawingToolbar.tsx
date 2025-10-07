import { useState } from 'react'
import DrawingToolbar from '../DrawingToolbar'

export default function DrawingToolbarExample() {
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(3);

  return (
    <div className="p-4">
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
    </div>
  )
}
