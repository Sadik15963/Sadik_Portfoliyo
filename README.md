# 🚀 Sadikul Islam Portfolio — Setup Guide

## Tech Stack
- **React 18** — Component-based UI
- **Vite 6** — Lightning-fast dev server
- **Tailwind CSS 4** — Utility-first styling

---

## Step-by-Step VS Code Setup

### STEP 1 — Install Node.js
Download from: https://nodejs.org (choose LTS version)
Verify: open terminal → `node -v` and `npm -v`

### STEP 2 — Open project in VS Code
```
File → Open Folder → select "sadik-portfolio" folder
```

### STEP 3 — Open the terminal in VS Code
```
Terminal → New Terminal  (or Ctrl + ` )
```

### STEP 4 — Install dependencies
```bash
npm install
```

### STEP 5 — Add your photo
Copy your photo `Sadik.jpeg` into:
```
src/assets/Sadik.jpeg
```

### STEP 6 — Start the dev server
```bash
npm run dev
```
Opens at: http://localhost:5173

### STEP 7 — Build for production
```bash
npm run build
```

---

## Project Structure
```
sadik-portfolio/
├── src/
│   ├── assets/
│   │   └── Sadik.jpeg        ← your photo here
│   ├── components/
│   │   ├── Cursor.jsx         ← custom cursor
│   │   ├── Navbar.jsx         ← navigation
│   │   ├── Hero.jsx           ← landing section
│   │   ├── About.jsx          ← about me
│   │   ├── Education.jsx      ← education timeline
│   │   ├── Skills.jsx         ← skill bars
│   │   ├── Projects.jsx       ← project cards
│   │   ├── Contact.jsx        ← contact form
│   │   └── Footer.jsx         ← footer
│   ├── App.jsx                ← root component
│   ├── main.jsx               ← entry point
│   └── index.css              ← global styles + Tailwind
├── index.html
├── vite.config.js
└── package.json
```

## Recommended VS Code Extensions
- **ES7+ React/Redux** (dsznajder.es7-react-js-snippets)
- **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
- **Prettier** (esbenp.prettier-vscode)
- **Auto Rename Tag** (formulahendry.auto-rename-tag)
