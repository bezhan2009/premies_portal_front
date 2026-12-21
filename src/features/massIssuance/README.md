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
- `NameCorrection.jsx` — rows Colvir refused because of the name (CR-00702): the
  name is corrected in the list and the card is issued on the open account
  (abs_service `POST …/items/:id/card-holder`). The Tajik letters are replaced as a
  suggestion, nothing is sent without the employee.
- `ActivationPanel.jsx` — «Активировать все карты» (go-backend `/card-activations`,
  roles 44 and 51). The button appears when every issued card is known to
  processing; the activation runs on the server and repeats temporary refusals.
- `mass-cards.css` — styles of these two blocks.
- `mass-notify.css` — styles for the new parts (served as an addon stylesheet).
- `fields.json` — field schema for the «Картотека» template.

External imports resolved by the production build: `react`, `xlsx`,
`frontovik-client-creation-logs` (the Frontovik `ClientCreationLogs` component).

Related app-level modules (imported from `src/main.jsx`):
`src/utils/activAudit.js` (Frontovik audit: opening a client's картотека,
card opening for a client and its result, dossier creation) and
`src/components/general/winter.js` + `src/styles/components/Winter.scss`
(winter theme with a per-user switch in the header and on /settings).

## Access (since atm-interval-20261221)

The whole section is behind its own role 60 «Массовый выпуск» (menu, the four
routes, go-backend and abs_service). Roles 17 and 44 alone no longer open it;
mass activation needs roles 60 and 51. The production bundle patch for the menu,
the routes and the ATM page texts is `deploy/atm-interval-20261221/make_frontend.py`.
