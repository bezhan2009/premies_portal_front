# Отчеты оператора (`/operator/reports`)

Sources of the reports addon script served in production as
`terminal-statistics-*.js` (built with esbuild, loaded from `index.html`).

- `AtmReports.jsx`, `atm-reports.css` — report tabs: Карты, Банкоматы, ПВН.
- `CardPortfolio.jsx`, `card-portfolio.css` — «Все карты»: totals, a line chart of
  cards by opening month and card types. Data comes from go-backend
  `GET /premies/cards/portfolio` (latest load of the current month) and does not
  depend on the filters of the turnover report below it.
