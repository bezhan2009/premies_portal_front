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
