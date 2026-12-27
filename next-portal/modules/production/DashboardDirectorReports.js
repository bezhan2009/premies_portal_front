// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardDirectorReports({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardDirectorReports() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041C\u043E\u0439 \u043E\u0444\u0444\u0438\u0441"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "director_reports"
        })
      ]
    });
  };
}
