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

// Second step, on top of the replacements above (release card-name-fix): the
// same field after Colvir refused the name (CR-00702). `can_correct_card_holder`
// comes from abs_service; the card is registered again on the open account.
const button = `(M == null ? void 0 : M.status) === "awaiting_account" && jsxRuntimeExports.jsx(Button$2, {`;
const field = `M.status === "awaiting_account" && jsxRuntimeExports.jsx(CardHolder.default, { value: holderValue, original: holderOriginal, disabled: se, onChange: setHolderEdit }),`;
export const correctionReplacements = [
  ['correction api', 'selectCardAccount = async (i, u, d, holder) =>',
    'correctCardHolder = async (i, u, holder) => (await apiClientABS_Frontovik.post(`${path(i)}/${encodeURIComponent(u)}/card-holder`, { card_holder: holder }, options)).data, selectCardAccount = async (i, u, d, holder) =>'],
  ['shown name', 'holderOriginal = (M && M.client && M.client.card_holder) || "", holderValue = holderEdit === null ? holderOriginal : holderEdit,',
    'holderFix = !!(M && M.can_correct_card_holder), holderOriginal = (M && M.client && M.client.card_holder) || "", holderValue = holderEdit === null ? holderFix && M.card_holder || holderOriginal : holderEdit,'],
  ['correction handler', '    }, jt = async () => {\n      var _a2, _b2;\n      if (!(le.current || !M)) {', `    }, fixHolder = async () => {
      if (le.current || !holderFix) return;
      le.current = true, fe(true), he("");
      try {
        const job = await correctCardHolder(p, je, holderName);
        __activAudit.log({ action: "Изменено ФИО на карте", client_name: (M.client && M.client.name) || "", details: \`client=\${p} Заявка \${je}: АБС отклонила «\${M.card_holder || holderOriginal}», на карте «\${holderName}»\` });
        Se(job);
      } catch (it) {
        ue.current && he(errorText(it)), await ke();
      } finally {
        le.current = false, ue.current && fe(false);
      }
    }, jt = async () => {
      var _a2, _b2;
      if (!(le.current || !M)) {`],
  ['correction button', button, `holderFix && jsxRuntimeExports.jsx(Button$2, {
            type: "primary",
            loading: se,
            disabled: !!CardHolder.cardHolderError(holderValue),
            onClick: fixHolder,
            children: "Исправить ФИО и выпустить карту"
          }),
          ` + button],
  ['correction field', field, field.replace('M.status === "awaiting_account" &&', '(M.status === "awaiting_account" || holderFix) &&')],
];
