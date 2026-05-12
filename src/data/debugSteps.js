export const debugSteps = [
  {
    id: 1,
    icon: '🔍',
    title: 'Install & Open React Developer Tools',
    detail:
      'Install the React Developer Tools extension for Chrome or Firefox from the respective browser store. Once installed, open your app in the browser, press F12 to open DevTools, and select the "⚛ Components" tab. You will see the full component tree of your app on the left and the selected component\'s props/state on the right.',
  },
  {
    id: 2,
    icon: '🌲',
    title: 'Inspect the Component Tree',
    detail:
      'Expand the tree to find BuggyCounter, BuggyUserCard, BuggyTimer, and BuggyList. Click each node. The right-hand panel shows live props and state. Watch for props that read "undefined" or state values that never change when you interact with the component — both are clear red flags.',
  },
  {
    id: 3,
    icon: '⚠️',
    title: 'Bug #1 — Dead State Expression (BuggyCounter)',
    detail:
      'Select BuggyCounter in the Components panel. Click the "+ Increment" button several times. Notice that state.count stays at 0 in the DevTools panel. Opening the source reveals the culprit: "count + 1" is evaluated but the result is discarded — setCount is never called. Fix: replace with setCount(c => c + 1).',
    bug: 'const handleIncrement = () => {\n  count + 1; // dead expression\n};',
    fix: 'const handleIncrement = () => {\n  setCount(c => c + 1);\n};',
  },
  {
    id: 4,
    icon: '⚠️',
    title: 'Bug #2 — Missing Prop (BuggyUserCard)',
    detail:
      'Select BuggyUserCard. The props panel shows { email, role } — there is no "name" prop. The component reads {name} which is undefined, so the UI displays "Hello, undefined!". Fix: pass name="Alice" (or the real user name) from the parent component.',
    bug: '// Parent renders:\n<BuggyUserCard\n  email="alice@corp.dev"\n  role="Admin"\n/>',
    fix: '// Parent renders:\n<FixedUserCard\n  name="Alice"\n  email="alice@corp.dev"\n  role="Admin"\n/>',
  },
  {
    id: 5,
    icon: '⚠️',
    title: 'Bug #3 — Stale Closure in useEffect (BuggyTimer)',
    detail:
      'Select BuggyTimer and click Start. Watch the state panel — "seconds" flickers between 0 and 1, never growing. The useEffect dependency array is empty [], so the interval callback captures the initial value of seconds (0) forever. Using a functional updater (s => s + 1) and adding [running] to the deps array completely fixes the stale closure.',
    bug: 'useEffect(() => {\n  if (!running) return;\n  const id = setInterval(() => {\n    setSeconds(seconds + 1); // stale: always 0+1\n  }, 1000);\n  return () => clearInterval(id);\n}, []); // ← missing deps',
    fix: 'useEffect(() => {\n  if (!running) return;\n  const id = setInterval(() => {\n    setSeconds(s => s + 1); // functional updater\n  }, 1000);\n  return () => clearInterval(id);\n}, [running]); // ← correct deps',
  },
  {
    id: 6,
    icon: '⚠️',
    title: 'Bug #4 — Missing key Prop (BuggyList)',
    detail:
      'Switch to the browser Console tab. React prints: "Warning: Each child in a list should have a unique \'key\' prop." In the Components panel, the <li> elements show no key attribute. Without keys, React cannot efficiently reconcile list updates and may produce incorrect UI mutations. Fix: add key={item} (or a stable unique id) to each list element.',
    bug: '{items.map((item) => (\n  <li>{item}</li> // ← no key!\n))}',
    fix: '{items.map((item) => (\n  <li key={item}>{item}</li>\n))}',
  },
  {
    id: 7,
    icon: '✅',
    title: 'Verify All Fixes',
    detail:
      'After applying every fix, re-run the app. In DevTools: counter state increments on each click, user card displays the real name, stopwatch accumulates seconds without stalling, and the Console shows zero warnings. All four components should behave predictably and the Components panel should reflect the correct state/props at all times.',
  },
]

export const ITEMS = ['Apples 🍎', 'Bread 🍞', 'Eggs 🥚', 'Milk 🥛', 'Butter 🧈']
