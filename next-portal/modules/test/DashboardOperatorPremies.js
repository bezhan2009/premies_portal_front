// Recovered from the test release. Shared dependencies are bound once.
export default function bindDashboardOperatorPremies({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardOperatorPremies() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041C\u043E\u044F \u043F\u0440\u0435\u043C\u0438\u044F"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "operator_premi"
        })
      ]
    });
  };
}
