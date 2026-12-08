# CLAUDE.md

Ali's product analysis report: a small web page built from `data/sales.csv`. README.md says what Ali needs.

- Plain HTML, CSS and JavaScript (ES modules). No frameworks and no npm packages.
- Calculations live in `src/report.js` as plain functions. The page only shows their results.
- Tests live in `test/` and use `node:test` and `node:assert`. Run `npm test` after every change.
- Never change `data/sales.csv` or `serve.js`.
- Money is shown as RM with 2 decimals and a thousands separator, for example `RM 1,234.50`.
