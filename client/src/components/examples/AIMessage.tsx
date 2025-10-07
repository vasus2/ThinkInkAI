import AIMessage from '../AIMessage'

export default function AIMessageExample() {
  return (
    <div className="space-y-4 p-4">
      <AIMessage 
        role="user" 
        content="Can you summarize this note for me?" 
      />
      <AIMessage 
        role="assistant" 
        content="Of course! Based on your handwritten note, here's a concise summary: The meeting covered Q4 planning with focus on new feature development and team resource allocation." 
      />
    </div>
  )
}
