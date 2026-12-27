// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardOperatorProcessingTransactionUniversal({
  DashboardOperatorProcessingTransactions$1,
  GetBlockInfo,
  HelmetExport,
  RequireRole,
  jsxRuntimeExports,
  parsePosHistoryQuery,
  useSearchParams
}) {
  return function DashboardOperatorProcessingTransactionUniversal() {
    const [i] = useSearchParams(), u = parsePosHistoryQuery(i.get("clientCode"), i.get("atmIds"));
    return i.get("tsp") === "1" && u.isPosHistory ? jsxRuntimeExports.jsx(RequireRole, {
      allowedRoles: [
        13
      ],
      children: jsxRuntimeExports.jsx(DashboardOperatorProcessingTransactions$1, {})
    }) : jsxRuntimeExports.jsxs(RequireRole, {
      allowedRoles: [
        21,
        53
      ],
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433 - \u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "operator_processing_transactions_search"
        })
      ]
    });
  };
}
