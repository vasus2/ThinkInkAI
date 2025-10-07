import { Router } from 'wouter'
import NoteCanvas from '../../pages/NoteCanvas'

export default function NoteCanvasExample() {
  return (
    <Router>
      <div className="h-screen">
        <NoteCanvas />
      </div>
    </Router>
  )
}
