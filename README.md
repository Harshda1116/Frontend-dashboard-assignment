
# Frontend Dashboard Assignment (React + TypeScript + Redux Toolkit + Tailwind + Vite)

A dynamic dashboard page that renders categories and widgets from JSON, with the ability to add and remove widgets per category and search across all widgets.

## ✅ Features
- JSON-driven categories and widgets
- Add widget (name + text) to a specific category
- Remove widget via ❌ on each widget
- Global search across all widgets
- State management with Redux Toolkit
- Styled with Tailwind CSS
- Built on Vite + React + TypeScript

## 🗂️ JSON Shape
```json
{
  "categories": [
    {
      "id": "cat-1",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        { "id": "w-101", "title": "Risk Overview", "text": "Random text for risk overview" }
      ]
    }
  ]
}
```

## 🚀 Getting Started (Local Setup)
```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build

# 4) Preview production build
npm run preview
```

## 📁 Tech Stack
- React 18, TypeScript, Vite
- Redux Toolkit, React-Redux
- Tailwind CSS
- react-feather (icons)
```

## 📌 Notes
- Seed data lives in `src/data/seed.json`. You can edit this to change initial categories/widgets.
- All state updates (add/remove/search) are handled in `src/features/dashboard/dashboardSlice.ts`.
- For the assignment, widget content uses simple random/placeholder text as allowed.
