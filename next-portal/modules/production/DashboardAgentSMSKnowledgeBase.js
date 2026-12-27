// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardAgentSMSKnowledgeBase({
  GetBlockInfo,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardAgentSMSKnowledgeBase() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439"
          })
        }),
        jsxRuntimeExports.jsx(GetBlockInfo, {
          page: "worker_knowledge_base"
        })
      ]
    });
  };
}
