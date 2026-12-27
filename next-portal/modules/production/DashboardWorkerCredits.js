// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardWorkerCredits({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardWorkerCredits() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041A\u0440\u0435\u0434\u0438\u0442\u044B"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "und"
        })
      ]
    });
  };
}
