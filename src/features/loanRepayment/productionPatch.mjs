// The early repayment window (RepayModal for a client) exists only in the
// production bundle. Exact replacements, each must match once.
export const replacements = [
  // After a reset the first step opens even if the accounts fail to load.
  ['reset', `        setLoading(true);
        try {
          const next = await getLoanRepaymentOptions(clientCode, reference);
          if (mounted.current) setOptions(next);
        } finally {`, `        setOptions(null);
        setLogID("");
        setLogDetail(null);
        setLoading(true);
        try {
          const next = await getLoanRepaymentOptions(clientCode, reference);
          if (mounted.current) {
            setOptions(next);
            if (next.active_operation) setDetail({ operation: next.active_operation, reset: next.reset, resume_fingerprint: next.resume_fingerprint, resume_confirm: next.resume_confirm, busy: next.busy, logs: [] });
          }
        } catch (e) {
          if (mounted.current) setError("Попытка сброшена, но счета не загрузились: " + textError(e) + ". Закройте окно и откройте его снова.");
        } finally {`],
  ['reset error text', 'errorText[state] || "Не удалось завершить операцию. Подробности — в логах."',
    'errorText[state] || (error.startsWith("Попытка сброшена") ? error : "Не удалось завершить операцию. Подробности — в логах.")'],
  // Money already moved by the reset attempt.
  ['left funds', `chosen && /* @__PURE__ */ import_react.default.createElement("p", { className: "lr-sub" }, "Доступно "`,
    `options?.left_funds && /* @__PURE__ */ import_react.default.createElement("p", { className: "lr-notice", role: "note" }, "Сброшенная попытка уже перевела ", money(options.left_funds.amount_minor / 100), " ", options.left_funds.currency, " на счёт кредита ", options.left_funds.account, ". ", options.accounts.some((a) => a.number === options.left_funds.account) ? "Если деньги ещё там, выберите этот счёт: второй перевод не понадобится." : "Погашение с другого счёта переведёт деньги ещё раз."), chosen && /* @__PURE__ */ import_react.default.createElement("p", { className: "lr-sub" }, "Доступно "`],
  ['paused text', '"Продолжение выполнит только погашение."', '"Продолжение выполнит только погашение. Сброс вернёт к выбору счёта и суммы."'],
];

// Second step (release mass-activate): the account list looks like the picker of
// the internet banking. `LoanAccountSelect` is AccountSelect.jsx.
export const accountReplacements = [
  ['account select', '/* @__PURE__ */ import_react.default.createElement("label", { className: "lr-field" }, "Счёт для списания", /* @__PURE__ */ import_react.default.createElement("select", { className: "lr-input", value: account, onChange: (e) => setAccount(e.target.value), required: true, disabled: busy }, /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "Выберите счёт"), cards.length > 0 ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("optgroup", { label: "Текущие счета" }, (options?.accounts || []).map((a) => /* @__PURE__ */ import_react.default.createElement("option", { key: a.number, value: a.number }, a.number, " \\xB7 ", money(a.balance), " ", a.currency))), /* @__PURE__ */ import_react.default.createElement("optgroup", { label: "Карточные счета" }, cards.map((c) => /* @__PURE__ */ import_react.default.createElement("option", { key: cardValue(c), value: cardValue(c) }, c.number, " \\xB7 ", money(c.balance), " ", c.currency, " \\xB7 ", c.card_mask)))) : (options?.accounts || []).map((a) => /* @__PURE__ */ import_react.default.createElement("option", { key: a.number, value: a.number }, a.number, " \\xB7 ", money(a.balance), " ", a.currency))))',
    '/* @__PURE__ */ import_react.default.createElement(LoanAccountSelect, { label: "Счёт списания", accounts: options?.accounts, cards, cardValue, value: account, disabled: busy, onChange: setAccount })'],
  // The balance is in the picker now.
  ['balance line', `, chosen && /* @__PURE__ */ import_react.default.createElement("p", { className: "lr-sub" }, "Доступно ", money(chosen.balance), " ", currency)`, ''],
];
