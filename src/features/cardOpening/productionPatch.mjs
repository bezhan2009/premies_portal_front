// The card opening modal (OpenClientCardModal) exists only in the production
// bundle. These are the exact replacements that mount CardHolderField there;
// each one must match once. `CardHolder` is the compiled CardHolderField.jsx.
export const replacements = [
  ['api payload', 'selectCardAccount = async (i, u, d) =>', 'selectCardAccount = async (i, u, d, holder) =>'],
  ['api body', '/account`, cardAccountChoicePayload(d), options)).data;', '/account`, { ...cardAccountChoicePayload(d), ...(holder ? { card_holder: holder } : {}) }, options)).data;'],
  ['state', 'function OpenClientCardModal({ client: i, onClose: u, onOpened: d, initialProduct: f = "" }) {\n    var _a, _b, _c;\n',
    'function OpenClientCardModal({ client: i, onClose: u, onOpened: d, initialProduct: f = "" }) {\n    var _a, _b, _c;\n    const [holderEdit, setHolderEdit] = reactExports.useState(null);\n'],
  ['derived', '    const be = E.find((it) => it.code === w), Ee = openingProducts(',
    '    const holderOriginal = (M && M.client && M.client.card_holder) || "", holderValue = holderEdit === null ? holderOriginal : holderEdit, holderName = CardHolder.finalCardHolder(holderValue), holderChanged = holderName !== holderOriginal;\n    const be = E.find((it) => it.code === w), Ee = openingProducts('],
  ['submit', 'Se(await selectCardAccount(p, je, T));',
    'const job = await selectCardAccount(p, je, T, holderChanged ? holderName : "");\n          holderChanged && __activAudit.log({ action: "Изменено ФИО на карте", client_name: (M.client && M.client.name) || "", details: `client=${p} Заявка ${je}: в картотеке «${holderOriginal}», на карте «${holderName}»` });\n          Se(job);'],
  ['submit button', 'disabled: !T,\n', 'disabled: !T || !!CardHolder.cardHolderError(holderValue, holderOriginal),\n'],
  ['name in details', 'children: M.client.card_holder\n', 'children: M.card_holder || M.client.card_holder\n'],
  ['field', 'M.status === "awaiting_account" && jsxRuntimeExports.jsxs(Radio$1.Group, {',
    'M.status === "awaiting_account" && jsxRuntimeExports.jsx(CardHolder.default, { value: holderValue, original: holderOriginal, disabled: se, onChange: setHolderEdit }),\n                M.status === "awaiting_account" && jsxRuntimeExports.jsxs(Radio$1.Group, {'],
];
// Every reset of the modal also forgets the edited name (two places).
export const resets = { count: 2, from: 'cardOpeningVersion.current++; H(null)', to: 'cardOpeningVersion.current++; setHolderEdit(null); H(null)' };
