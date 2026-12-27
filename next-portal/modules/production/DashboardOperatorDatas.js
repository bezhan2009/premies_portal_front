// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardOperatorDatas({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardOperatorDatas() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "operator_data"
        })
      ]
    });
  };
}
