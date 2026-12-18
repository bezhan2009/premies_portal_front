# Массовый выпуск: карты, история выпусков, уведомления (SMS + 3DS)

Sources of the mass-issuance page as deployed in production
(`releases/winter-audit-mass-20261217-v1` on the portal host). Production builds
this folder with esbuild and swaps it into the live bundle in place of
`MassIssuancePage`, with routes `/mass-issuance/{clients,cards,history,notifications}`
(roles 17 / 44) and the matching side-menu entries.

- `MassIssuancePage.jsx` — page shell with the same section tabs as Премии
  (`premium-heading` + `premium-tabs`, SPA switching), upload/issue panel
  (cards need ИНН or код клиента **and** телефон), issuance history
  (abs_service `/bulk-issuance/cards/batches`, click a row to see its cards).
- `NotifyParts.jsx`, `notify.js` — SMS + 3-D Secure installation through
  go-backend `/card-notifications` (role 44): after a mass issuance
  («Установить SMS и 3DS») or from an uploaded file (ID карты + Телефон).
  The backend waits up to 30 min for cards that are not yet in processing
  and stores every processing request/response (shown under «Запросы»).
- Branch («Филиал») is mandatory for cards and applies to the whole file. The list
  comes from `/bulk-issuance/cards/capabilities` (`branches`). abs_service sends it only as
  `client/department` of the card application; the SCA is always opened in the client's own
  branch (first part of the client code), and `scaDep` is the branch of that SCA.
- `mass-branch.css` — layout of the five upload fields (addon stylesheet).
- `mass-notify.css` — styles for the new parts (served as an addon stylesheet).
- `fields.json` — field schema for the «Картотека» template.

External imports resolved by the production build: `react`, `xlsx`,
`frontovik-client-creation-logs` (the Frontovik `ClientCreationLogs` component).

Related app-level modules (imported from `src/main.jsx`):
`src/utils/activAudit.js` (Frontovik audit: opening a client's картотека,
card opening for a client and its result, dossier creation) and
`src/components/general/winter.js` + `src/styles/components/Winter.scss`
(winter theme with a per-user switch in the header and on /settings).
