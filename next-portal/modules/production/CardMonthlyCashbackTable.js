// Recovered from the production release. Shared dependencies are bound once.
export default function bindCardMonthlyCashbackTable({
  CardClientMonthlyLimitTable,
  CardLimitsTable,
  Tabs,
  jsxRuntimeExports
}) {
  return function CardMonthlyCashbackTable() {
    return jsxRuntimeExports.jsx(Tabs, {
      defaultActiveKey: "cards",
      items: [
        {
          key: "cards",
          label: "\u041B\u0438\u043C\u0438\u0442\u044B \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C",
          children: jsxRuntimeExports.jsx(CardLimitsTable, {})
        },
        {
          key: "clients",
          label: "\u041B\u0438\u043C\u0438\u0442\u044B \u043F\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u0430\u043C",
          children: jsxRuntimeExports.jsx(CardClientMonthlyLimitTable, {})
        }
      ]
    });
  };
}
