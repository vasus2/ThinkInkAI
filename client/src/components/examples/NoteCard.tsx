import { Router } from 'wouter'
import NoteCard from '../NoteCard'

export default function NoteCardExample() {
  return (
    <Router>
      <div className="p-8 max-w-sm">
        <NoteCard
          id="1"
          title="Meeting Notes - Q4 Planning"
          preview="Discussed new feature roadmap and team allocation for next quarter"
          createdAt={new Date('2025-10-05')}
          hasText={true}
        />
      </div>
    </Router>
  )
}
