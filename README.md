# To-Do List App - Cabin in the Woods Theme 🏡

A modern, production-quality single-page To-Do list application built with React, TypeScript, and Tailwind CSS. Features a cozy **Cabin in the Woods** theme with rustic wooden textures, warm candlelight glows, and ambient animations. Includes persistent storage using localStorage, drag-and-drop reordering, filtering, sorting, and comprehensive accessibility support.

## 🚀 Features

### Core Functionality
- ✅ **Create tasks** with title (required), optional details, and optional due date
- ✏️ **Edit tasks** inline (title, details, due date)
- ☑️ **Toggle completion** status
- 🗑️ **Delete tasks** with confirmation
- 🔄 **Drag-and-drop reordering** using HTML5 drag-and-drop API
- 🔍 **Filter tasks** by status (All / Active / Completed)
- 📊 **Sort tasks** by creation date or due date
- 🔎 **Search tasks** by title or description
- 📈 **Task statistics** showing total, completed, and overdue counts
- 💾 **Persistent storage** using localStorage with versioned schema
- 🛡️ **Error handling** for corrupt localStorage data with recovery options
- ♿ **Accessible** with ARIA attributes and keyboard navigation
- 📱 **Responsive design** that works on all screen sizes
- 🧪 **Unit tests** for core functionality

### Cabin Theme Features
- 🏡 **Cabin in the Woods Theme** - Rustic, cozy forest cabin aesthetic
- 🌙 **Night Mode** - Deep dark backgrounds with warm candlelight glows and ambient fog
- ☀️ **Day Mode** - Warm sunlight tones with lighter woods and falling autumn leaves
- 🎨 **Theme Toggle** - Switch between night and day modes (top-right corner)
- 🪵 **Wooden Textures** - Hand-crafted wooden signboards and note plaques
- 🕯️ **Glowing Effects** - Flickering lantern-style glows on buttons and interactive elements
- 📜 **Parchment Cards** - Task items styled as wooden notes pinned to a board
- ✍️ **Handwritten Fonts** - "Caveat" and "Reenie Beanie" fonts for a natural feel
- 🍂 **Ambient Animations** - Slow-moving fog (night) and falling leaves (day)

## 🌌 Calm Background Setup

- **Background modes**: CSS animated gradient (default) lives in `src/index.css` via `body::before`/`body::after`. Add `bg-image-variant` to `<body>` if you prefer the misty cabin photo (recommended 2400×1600px, low-contrast, `loading="lazy"` if referenced in HTML). Both layers include a desaturated overlay for readability.
- **Color palettes**: Update the CSS variables in `:root` for Dark Calm (`--text-primary: #F5F1EA`, `--card-bg: rgba(255,255,255,0.09)`, `--accent: #8FB7A8`) or opt into Light Calm by adding `light-calm` to `<body>` (palette uses `#1B2430` text, `rgba(255,255,255,0.85)` cards, `#7A9EA6` accent). All components read from these tokens, so layout/styling stay untouched.
- **Animation control**: Animations pause automatically under `@media (prefers-reduced-motion: reduce)` or by adding `bg-static` to `<body>`. This halts gradient drift, floating bokeh, and any optional canvas particles.
- **Optional canvas particles**: `src/theme/calmParticles.ts` exports `startCalmParticles()` which appends a low-cost canvas layer (≤48 particles desktop / ≤18 mobile, `requestAnimationFrame`, `will-change: transform`). Import it in `main.tsx` if desired:

  ```ts
  import { startCalmParticles } from './theme/calmParticles';
  const stopParticles = startCalmParticles();
  // later: stopParticles();
  ```

  The helper auto-disables itself for `prefers-reduced-motion`, `Save-Data`, or low-end devices and falls back to the static gradient.
- **Manual toggles**: Comment/uncomment the provided CSS snippet in `src/index.css` or toggle classes to switch between gradient, image, or static backgrounds without touching component markup or logic.

## 🛠️ Tech Stack

- **React 18** - UI library with functional components and hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Jest + React Testing Library** - Unit testing framework

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🏗️ Build

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory. You can preview the production build with:

```bash
npm run preview
```

## 🧪 Testing

Run the test suite:

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Plan

#### Automated Tests
- ✅ ID generation utilities
- ✅ Date formatting utilities
- ✅ Schema migration and validation
- ✅ localStorage hook (persistence, error handling, migration)
- ✅ Todo management hook (add, update, delete, toggle, reorder, filter, sort, search)

#### Manual Test Cases

1. **Persistence:**
   - Create tasks → Refresh page → Tasks should remain
   - Edit task → Refresh → Changes should persist
   - Mark complete → Refresh → Status should persist
   - Delete task → Refresh → Task should remain deleted

2. **Error Recovery:**
   - Open browser console
   - Run: `localStorage.setItem('todo-list-app-data', 'invalid json{')`
   - Refresh page → App should recover and show default state
   - Use "Reset Data" button to clear corrupted data

3. **Drag-and-Drop:**
   - Drag a task item by the ⋮⋮ handle
   - Drop it in a new position
   - Refresh page → Order should persist

4. **Filtering and Sorting:**
   - Create multiple tasks (some completed, some with due dates)
   - Test each filter (All, Active, Completed)
   - Test sorting by creation date and due date
   - Verify search works with title and description

5. **Accessibility:**
   - Navigate using only keyboard (Tab, Enter, Escape)
   - Use screen reader to verify ARIA labels
   - Test focus indicators are visible

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AddTodoForm.tsx  # Form for adding new tasks
│   ├── Filters.tsx      # Filter, sort, and search controls
│   ├── Footer.tsx       # Statistics and error display
│   ├── Header.tsx       # App header (wooden signboard)
│   ├── ThemeToggle.tsx  # Theme switcher (night/day)
│   ├── TodoItem.tsx     # Individual todo item (wooden note plaque)
│   └── TodoList.tsx     # List container with drag-and-drop
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.ts  # localStorage hook with versioning
│   ├── useTheme.ts        # Theme management hook
│   └── useTodos.ts         # Todo state management hook
├── theme/              # Theme configuration
│   └── cabinTheme.ts      # Color palettes and theme tokens
├── types/              # TypeScript type definitions
│   └── todo.ts
├── utils/              # Utility functions
│   ├── dateFormatter.ts   # Date formatting utilities
│   ├── idGenerator.ts     # ID generation
│   └── migration.ts       # Schema migration logic
├── test/               # Test setup
│   └── setup.ts
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles with Tailwind + Cabin theme
```

## 💾 Persistence

### localStorage Key

The app stores data in localStorage under the key: **`todo-list-app-data`**

### Schema Versioning

The storage uses a versioned schema to support future migrations:

```typescript
{
  version: number,  // Current version: 1
  todos: Todo[]
}
```

### Migration Strategy

- Unversioned data is automatically migrated to version 1
- Future schema changes can be handled by adding migration functions
- Invalid or corrupt data falls back to default empty state

### Error Handling

The app gracefully handles:
- **Corrupt JSON**: Falls back to default state, shows error message
- **Invalid schema**: Validates structure, migrates if possible
- **Storage errors**: Shows user-friendly error with recovery options

To manually reset data:
1. Click "Reset Data" button in footer, or
2. Open browser console and run: `localStorage.removeItem('todo-list-app-data')`

## 🎨 Design Decisions

### Cabin Theme Design

- **Rustic Aesthetic**: Wooden textures, parchment cards, and warm lighting create a cozy cabin atmosphere
- **Dual Mode System**: Night mode (dark, candlelit) and Day mode (lighter, sunlit) for different moods
- **Natural Feel**: Handwritten fonts, irregular rounded corners, and organic animations
- **Ambient Effects**: Subtle fog (night) and falling leaves (day) add depth without distraction
- **Warm Color Palette**: Amber, gold, and orange glows evoke firelight and lanterns
- **Theme Persistence**: Theme preference saved to localStorage

### Why localStorage?

- **No backend required**: Simplifies deployment and reduces costs
- **Fast access**: Instant data retrieval without network latency
- **Offline support**: Works without internet connection
- **Privacy**: Data stays on user's device

### Schema Versioning

- **Future-proof**: Allows adding features without breaking existing data
- **Migration path**: Can transform old data formats to new ones
- **Validation**: Ensures data integrity across versions

### HTML5 Drag-and-Drop

- **Zero dependencies**: No external libraries needed
- **Small bundle size**: Keeps app lightweight
- **Native support**: Works across modern browsers

### Accessibility

- **ARIA labels**: Screen reader support
- **Keyboard navigation**: Full functionality without mouse
- **Focus management**: Clear focus indicators with warm glows
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **High Contrast**: Text remains readable on dark backgrounds

### Component Structure

- **Separation of concerns**: Each component has a single responsibility
- **Reusable hooks**: Business logic separated from UI
- **Type safety**: TypeScript ensures correctness at compile time
- **Theme system**: Centralized theme configuration for easy customization

## 🚢 Deployment

### Static Hosting

This app can be deployed to any static hosting service:

1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to:
   - Vercel: `vercel --prod`
   - Netlify: Drag and drop `dist/` folder
   - GitHub Pages: Configure to serve `dist/` folder
   - AWS S3 + CloudFront
   - Any other static hosting service

### Environment Variables

No environment variables required for basic functionality.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

## 🤝 Contributing

This is a standalone project, but if you want to extend it:

1. Follow the existing code structure
2. Add tests for new features
3. Maintain TypeScript types
4. Follow accessibility best practices
5. Update this README if needed

## 📄 License

This project is provided as-is for educational and personal use.

## 🎨 Theme Customization

The theme system is fully configurable through `src/theme/cabinTheme.ts`. You can easily:

- Modify color palettes for night and day modes
- Adjust glow intensities and shadow effects
- Change font families
- Customize animation speeds
- Add new theme modes

All colors use CSS variables that are dynamically set based on the selected theme mode.

## 🖼️ Preview Instructions

### Local Preview

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser** to `http://localhost:5173`

3. **Try the theme toggle:**
   - Click the lantern button in the top-right corner
   - Switch between Night Mode (🌙) and Day Mode (☀️)
   - Notice the ambient effects: fog in night mode, falling leaves in day mode

4. **Explore the features:**
   - Add tasks with the parchment form
   - Drag and drop tasks to reorder (notice the wooden note plaques)
   - Edit tasks inline (click the ✏️ icon)
   - Toggle completion (completed tasks have an etched effect)
   - Use filters and search
   - Check the statistics in the footer

### Visual Features to Notice

- **Wooden Signboard Header**: Engraved text with corner brackets
- **Parchment Cards**: Each task looks like a note pinned to a board
- **Glowing Buttons**: Hover over buttons to see the lantern glow effect
- **Flickering Effects**: Subtle animation on interactive elements
- **Natural Rounded Corners**: Irregular, hand-crafted feel
- **Warm Lighting**: Amber and gold glows throughout

## 🐛 Known Limitations

- Drag-and-drop is mouse/touch only (keyboard reordering not implemented)
- Bulk delete requires individual selection (could be enhanced with checkboxes)
- No undo/redo functionality
- No task categories or tags
- No recurring tasks
- Theme toggle requires page interaction (theme loads from localStorage on mount)

## ✨ Future Enhancements

Potential features that could be added:
- Task categories/tags
- Recurring tasks
- Task priorities
- Dark mode
- Export/import functionality
- Keyboard shortcuts for common actions
- Undo/redo functionality

