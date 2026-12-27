// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardFrontovikAbsSearch({
  ABSClientSearch,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardFrontovikAbsSearch({ historyPage: i = false }) {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: i ? "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u043E \u0432\u0441\u0435\u043C \u0441\u0447\u0435\u0442\u0430\u043C" : "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0410\u0411\u0421"
          })
        }),
        jsxRuntimeExports.jsx(ABSClientSearch, {
          historyPage: i
        })
      ]
    });
  };
}
