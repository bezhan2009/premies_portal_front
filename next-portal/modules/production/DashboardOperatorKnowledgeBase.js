// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardOperatorKnowledgeBase({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardOperatorKnowledgeBase() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "operator_knowledge_base"
        })
      ]
    });
  };
}
