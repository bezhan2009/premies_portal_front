// Recovered from the production release. Shared dependencies are bound once.
export default function bindUnderDevelopmentPage({
  GetBlockInfo,
  HeaderWorker,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function UnderDevelopmentPage() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0430"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "dashboard-container",
          children: [
            jsxRuntimeExports.jsx("header", {
              className: "dashboard-header",
              children: jsxRuntimeExports.jsx(HeaderWorker, {
                activeLink: "cards"
              })
            }),
            jsxRuntimeExports.jsx(GetBlockInfo, {
              page: "und"
            })
          ]
        })
      ]
    });
  };
}
