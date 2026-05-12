# React Debug Checkpoint

A hands-on React debugging project featuring **four classic bugs**, diagnosed with
**React Developer Tools**, and fixed with targeted one-line corrections.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — overview, bug index, navigation |
| `/buggy` | Live buggy components — interact to observe failures |
| `/fixed` | Fixed components — all bugs resolved |
| `/walkthrough` | 7-step debug walkthrough with interactive progress tracking |
| `/summary` | Full bug report: symptoms, DevTools signals, root causes, fixes |

## Bugs Covered

| # | Component | Bug Type | Fix |
|---|-----------|----------|-----|
| 1 | `BuggyCounter` | Dead state expression | `setCount(c => c + 1)` |
| 2 | `BuggyUserCard` | Missing prop | Pass `name="Alice"` from parent |
| 3 | `BuggyTimer` | Stale closure in useEffect | Functional updater + correct deps |
| 4 | `BuggyList` | Missing key prop | `key={item}` on each `<li>` |

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Using React Developer Tools

1. Install the **React Developer Tools** extension for
   [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
   or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/).
2. Open the app, press **F12**, and select the **⚛ Components** tab.
3. Navigate to the **Buggy** page and interact with each component while
   watching the props/state panel on the right — you'll see exactly where
   each bug manifests.
4. Follow the **Walkthrough** page for step-by-step debugging instructions.

## Project Structure

```
react-debug-app/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # Entry point
    ├── App.jsx                   # Router + layout
    ├── index.css                 # Global styles & design tokens
    ├── components/
    │   ├── Navbar.jsx            # Navigation bar
    │   ├── Navbar.css
    │   ├── BuggyComponents.jsx   # Four broken components
    │   └── FixedComponents.jsx   # Four corrected components
    ├── data/
    │   └── debugSteps.js         # Shared step & list data
    └── pages/
        ├── Home.jsx              # Landing page
        ├── Home.css
        ├── BuggyPage.jsx         # Buggy demos + DevTools hints
        ├── FixedPage.jsx         # Fixed demos + diff table
        ├── WalkthroughPage.jsx   # Interactive 7-step walkthrough
        └── SummaryPage.jsx       # Full bug report
```
