// Recovered from the production release. Shared dependencies are bound once.
export default function bindPageNotFound({
  HelmetExport,
  Link$1,
  clearSessionPreservingPresentation,
  jsxRuntimeExports,
  preserveImportantKeys,
  restoreImportantKeys,
  useNavigate
}) {
  return function PageNotFound() {
    const i = useNavigate(), u = () => {
      const d = preserveImportantKeys();
      clearSessionPreservingPresentation(localStorage), restoreImportantKeys(d), i("/");
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430"
          })
        }),
        jsxRuntimeExports.jsx("div", {
          className: "page page--not-found",
          children: jsxRuntimeExports.jsxs("div", {
            className: "section__not_found",
            children: [
              jsxRuntimeExports.jsx("div", {
                className: "item__suptitle",
                children: "404"
              }),
              jsxRuntimeExports.jsx("div", {
                className: "item__title"
              }),
              jsxRuntimeExports.jsx("div", {
                className: "item__subtitle",
                children: "\u0417\u0430\u0442\u043E \u0435\u0441\u0442\u044C \u043C\u043D\u043E\u0433\u043E \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u043E\u0431 \u0443\u0441\u043B\u0443\u0433\u0430\u0445 \u043F\u043E\u0440\u0442\u0430\u043B\u0430 Activ Daily"
              }),
              jsxRuntimeExports.jsxs("ul", {
                className: "list-inline",
                children: [
                  jsxRuntimeExports.jsx("li", {
                    children: jsxRuntimeExports.jsx(Link$1, {
                      to: "/",
                      children: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430"
                    })
                  }),
                  jsxRuntimeExports.jsx("li", {
                    children: jsxRuntimeExports.jsx("button", {
                      onClick: u,
                      style: {
                        marginTop: "15px",
                        background: "#e74c3c",
                        border: "none",
                        padding: "10px 20px",
                        color: "#fff",
                        cursor: "pointer",
                        borderRadius: "6px",
                        fontSize: "14px"
                      },
                      children: "\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C (\u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435)"
                    })
                  })
                ]
              })
            ]
          })
        })
      ]
    });
  };
}
