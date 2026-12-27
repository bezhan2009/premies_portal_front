// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardWorkerTests({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardWorkerTests() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0422\u0435\u0441\u0442\u044B"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "worker_tests"
        })
      ]
    });
  };
}
