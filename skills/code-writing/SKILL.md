---
name: code-writing
description: Write or revise readable TypeScript, React, and JSX in this repository. Use for implementation work where source layout and maintainability matter.
---

# Write readable code

Prefer code that can be scanned without mentally separating several operations on one line. Put each statement on its own line. Expand conditionals, callbacks, and error handling when they perform multiple actions. Use names that explain the state or action, and keep related logic together.

In TSX, give nested JSX elements their own lines and indent them to show the hierarchy. Do not place multiple HTML opening tags on one source line. Break long prop lists and event handlers across lines when that makes the element easier to read. Keep simple text inside a single element on one line when it remains clear.

Preserve behavior while formatting. Run Prettier on changed TSX files, then run `npm run check:jsx-tags` and the relevant project checks. Review the resulting diff for readable control flow; formatting alone cannot repair compressed logic.
