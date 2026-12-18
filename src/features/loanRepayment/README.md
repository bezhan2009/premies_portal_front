# Досрочное погашение: сброс попытки

«Сбросить попытку» always returns to the first step (account and amount). The
server part is `internal/loanrepayment/reset.go` in the go-backend. If the reset
attempt had already moved money to the loan account, the first step shows
`left_funds` so that the employee does not debit the client twice.

`productionPatch.mjs` — exact replacements for the window, which exists only in the
production bundle.
