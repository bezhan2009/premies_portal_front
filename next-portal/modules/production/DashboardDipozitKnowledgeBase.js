// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardDipozitKnowledgeBase({
  GetBlockInfo,
  HeaderDipozit,
  HelmetExport,
  jsxRuntimeExports
}) {
  return function DashboardDipozitKnowledgeBase() {
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "dashboard-container",
          children: [
            jsxRuntimeExports.jsx("header", {
              className: "dashboard-header",
              children: jsxRuntimeExports.jsx(HeaderDipozit, {
                activeLink: "knowledge"
              })
            }),
            jsxRuntimeExports.jsx(GetBlockInfo, {
              page: "worker_knowledge_base"
            })
          ]
        })
      ]
    });
  };
}
