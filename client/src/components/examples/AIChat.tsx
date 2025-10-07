import { Router } from 'wouter'
import AIChat from '../../pages/AIChat'

export default function AIChatExample() {
  return (
    <Router>
      <div className="h-screen">
        <AIChat />
      </div>
    </Router>
  )
}
