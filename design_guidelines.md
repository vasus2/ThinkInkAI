# ThinkInk Design Guidelines

## Design Approach: Productivity-Focused System Design

**Rationale**: ThinkInk is a utility-first productivity tool where efficiency, clarity, and functional excellence drive user value. Drawing inspiration from modern productivity tools like Notion, Linear, and Apple Notes, combined with Material Design principles for web accessibility.

**Core Design Principles**:
- Clarity over decoration: Every element serves a functional purpose
- Seamless workflows: Minimize friction between handwriting, OCR, and AI interactions
- Content-first: Notes and user-generated content take center stage
- Intelligent assistance: AI features feel integrated, not intrusive

---

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary: 220 90% 56% (Trustworthy blue for primary actions)
- Background: 0 0% 100% (Pure white for canvas clarity)
- Surface: 220 14% 96% (Subtle gray for cards/panels)
- Text Primary: 220 13% 18% (Near black)
- Text Secondary: 220 9% 46% (Medium gray)
- Border: 220 13% 91% (Soft dividers)
- Success: 142 76% 36% (OCR success states)
- AI Accent: 271 81% 56% (AI chat indicators)

**Dark Mode**:
- Primary: 220 90% 56% (Same blue, works in dark)
- Background: 220 13% 9% (Deep charcoal)
- Surface: 220 13% 13% (Elevated surfaces)
- Text Primary: 220 14% 96% (Off-white)
- Text Secondary: 220 9% 66% (Light gray)
- Border: 220 13% 20% (Subtle dark borders)
- Success: 142 76% 36% (Consistent success)
- AI Accent: 271 81% 56% (Vibrant AI purple)

### B. Typography

**Font Stack**:
- Primary: 'Inter' (Google Fonts) - UI, buttons, labels
- Monospace: 'JetBrains Mono' (Google Fonts) - Code snippets, OCR text preview

**Type Scale**:
- Display: 2.5rem/3rem, font-weight 700 (Hero titles)
- H1: 2rem/2.5rem, font-weight 700 (Page headers)
- H2: 1.5rem/2rem, font-weight 600 (Section titles)
- H3: 1.25rem/1.75rem, font-weight 600 (Card headers)
- Body: 1rem/1.5rem, font-weight 400 (Primary text)
- Small: 0.875rem/1.25rem, font-weight 400 (Metadata, captions)
- Tiny: 0.75rem/1rem, font-weight 500 (Labels, badges)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16** (e.g., p-4, gap-8, mt-12, py-16)
- Micro spacing: 2, 4 (tight elements, icons)
- Component spacing: 8, 12 (cards, buttons)
- Section spacing: 16, 24 (major layout divisions)

**Grid System**:
- Container: max-w-7xl with px-4 md:px-8 
- Note list: Grid with gap-6, responsive columns (1/2/3)
- Canvas area: Full-width with constrained inner content

### D. Component Library

**Navigation**:
- Top navbar: Sticky header with logo, main nav, user profile
- Sidebar (optional): Collapsible note organization on desktop
- Bottom nav (mobile): Fixed navigation for primary actions
- Breadcrumbs: Show current location in note hierarchy

**Canvas Components**:
- Drawing toolbar: Floating or fixed toolbar with pen, eraser, color picker, undo/redo
- Canvas area: Full-screen white/dark canvas with minimal chrome
- OCR trigger: Prominent "Convert to Text" action button
- Progress indicators: Show OCR processing with percentage/spinner

**Note Management**:
- Note cards: Elevation shadow, thumbnail of handwriting, title, timestamp, tags
- Note detail view: Split view with canvas preview + converted text
- Search bar: Prominent with instant filtering
- Quick actions: Edit, delete, duplicate, share icons

**AI Chat Interface**:
- Chat bubbles: User messages (right-aligned, primary color), AI responses (left-aligned, surface color)
- Input area: Fixed bottom with text field, send button, character count
- Context indicator: Show which note text is being analyzed
- Streaming responses: Animated typing indicator for AI

**Form Elements**:
- Text inputs: Outlined style with focus ring, proper dark mode contrast
- Buttons: Primary (filled), Secondary (outlined), Text-only
- Toggles: Firebase auth UI, settings switches
- Dropdowns: Model selection (Zephyr/Mistral), export options

**Data Display**:
- Note list grid: Masonry or uniform grid with hover states
- OCR results panel: Side-by-side handwriting + text with copy button
- AI suggestions: Chips or cards with expandable summaries
- Empty states: Illustrations with helpful onboarding text

**Overlays**:
- Modals: Settings, note deletion confirmation, export options
- Toast notifications: OCR success, AI errors, save confirmations (top-right)
- Loading states: Skeleton screens for note loading, shimmer effects

### E. Animations

**Minimal & Purposeful**:
- Page transitions: Simple fade (200ms)
- Button interactions: Scale on press (100ms)
- OCR processing: Smooth progress bar fill
- AI typing: Subtle ellipsis animation
- Note cards: Subtle lift on hover (transform + shadow)

**Avoid**: Complex scroll animations, parallax effects, decorative motion

---

## Page-Specific Guidelines

### Home Dashboard
- Hero: NO large hero image - utility apps prioritize immediate access to notes
- Quick actions: Prominent "New Note" FAB (floating action button)
- Recent notes grid: 3-column on desktop, 1-column mobile
- Stats cards: Notes count, OCR conversions, AI interactions

### Note Canvas
- Fullscreen mode toggle
- Minimal UI during drawing (hide toolbars on inactive)
- Responsive canvas that scales to viewport
- Clear visual feedback for pen/eraser selection

### Note Detail
- Two-panel layout: Handwriting preview (left) + Converted text (right)
- Edit mode: In-place editing of text with save/cancel
- AI actions: "Summarize", "Explain", "Ask Question" buttons prominently placed

### AI Chat
- Persistent context: Show note snippet being discussed
- Chat history: Scrollable with clear visual separation
- Model selector: Dropdown to switch between Zephyr/Mistral
- Export conversation: Download chat as markdown

---

## Accessibility & Responsiveness

- **Contrast**: WCAG AA minimum (4.5:1 for text)
- **Focus indicators**: 3px solid ring on keyboard navigation
- **Touch targets**: Minimum 44x44px for mobile
- **Responsive breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Dark mode**: Consistent implementation across all views, including canvas background toggle

---

## Images

**No decorative hero images** - ThinkInk is utility-first. Use images strategically:
- Empty states: Simple illustrations for "No notes yet" (single color, minimal)
- Onboarding: Step-by-step screenshots showing handwriting → OCR → AI flow
- User avatars: Firebase profile pictures in navbar
- OCR previews: Actual handwriting thumbnails in note cards