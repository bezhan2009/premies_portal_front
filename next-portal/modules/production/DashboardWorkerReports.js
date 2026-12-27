// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardWorkerReports({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardWorkerReports() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041E\u0442\u0447\u0435\u0442\u044B"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "worker_report"
        })
      ]
    });
  };
}
