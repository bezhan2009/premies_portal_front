// Recovered from the test release. Shared dependencies are bound once.
export default function bindDashboardOperatorProcessingTransactionUniversal({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardOperatorProcessingTransactionUniversal() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
