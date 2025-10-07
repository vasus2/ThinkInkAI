import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import NoteCard from "@/components/NoteCard";
import { Link } from "wouter";

// TODO: remove mock functionality
const mockNotes = [
  {
    id: "1",
    title: "Meeting Notes - Q4 Planning",
    preview: "Discussed new feature roadmap and team allocation for next quarter",
    createdAt: new Date("2025-10-05"),
    hasText: true,
  },
  {
    id: "2",
    title: "Brainstorming Session",
    preview: "Ideas for improving user onboarding flow and reducing friction",
    createdAt: new Date("2025-10-04"),
    hasText: true,
  },
  {
    id: "3",
    title: "Quick Sketch",
    preview: "",
    createdAt: new Date("2025-10-03"),
    hasText: false,
  },
  {
    id: "4",
    title: "Daily Standup Notes",
    preview: "Team updates and blockers discussion",
    createdAt: new Date("2025-10-02"),
    hasText: true,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = mockNotes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container py-8 px-4 md:px-8">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Notes</h1>
          <p className="text-muted-foreground">
            {mockNotes.length} {mockNotes.length === 1 ? "note" : "notes"} total
          </p>
        </div>
        <Link href="/canvas">
          <Button className="gap-2" data-testid="button-new-note">
            <Plus className="h-4 w-4" />
            New Note
          </Button>
        </Link>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search notes..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          data-testid="input-search-notes"
        />
      </div>

      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} {...note} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No notes found</h3>
          <p className="text-muted-foreground mb-6">
            Try a different search term or create a new note
          </p>
          <Link href="/canvas">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Note
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
