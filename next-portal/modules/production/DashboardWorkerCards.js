// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardWorkerCards({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardWorkerCards() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041A\u0430\u0440\u0442\u044B"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "und"
        })
      ]
    });
  };
}
