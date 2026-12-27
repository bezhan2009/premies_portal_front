// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardOperatorProcessing({
  HelmetExport,
  LimitsChangeForm,
  jsxRuntimeExports
}) {
  return function DashboardOperatorProcessing() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433 - \u041B\u0438\u043C\u0438\u0442\u044B"
          })
        }),
        jsxRuntimeExports.jsx("div", {
          style: {
            padding: "40px 20px"
          },
          children: jsxRuntimeExports.jsx(LimitsChangeForm, {})
        })
      ]
    });
  };
}
