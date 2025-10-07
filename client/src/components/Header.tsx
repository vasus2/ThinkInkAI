import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, PenTool, FileText, MessageSquare, User } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/canvas", label: "New Note", icon: PenTool },
    { path: "/ai-chat", label: "AI Chat", icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between gap-4 px-4 md:px-8">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer" data-testid="link-home">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <PenTool className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">ThinkInk</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button
                variant={location === item.path ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
                data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" data-testid="button-user-profile">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <nav className="md:hidden flex items-center gap-1 border-t bg-background px-4 py-2">
        {navItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <Button
              variant={location === item.path ? "secondary" : "ghost"}
              size="sm"
              className="gap-1 flex-1"
              data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
    </header>
  );
}
