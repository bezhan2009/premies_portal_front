# ФИО на карте («Открыть именную карту», Фронтовик)

At the account step (`awaiting_account`) the employee can correct the name that
will be embossed. The value goes to abs_service as `card_holder` in
`POST /client/:code/card-opening/:id/account` and from there to
`RegisterCardApplicationRequest/cardHolder`; the client's record is not changed.

- `CardHolderField.jsx`, `cardHolder.js`, `card-holder.css` — the field and its rules
  (the same as `pkg/cardopen/holder.go`: A–Z, space, `.`, `'`, `-`, 2–26 characters).
- `productionPatch.mjs` — how the production build mounts it into the modal, which
  is not part of this repository.
