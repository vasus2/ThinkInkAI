import DrawingCanvas from '../DrawingCanvas'

export default function DrawingCanvasExample() {
  return (
    <div className="h-96 border rounded-md">
      <DrawingCanvas 
        onSave={(dataUrl) => console.log('Canvas saved:', dataUrl.substring(0, 50) + '...')} 
      />
    </div>
  )
}
