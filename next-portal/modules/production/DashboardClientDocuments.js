// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardClientDocuments({
  AlertMessage,
  ClientDocumentUploadModal,
  ClientDocumentsTable,
  DocumentPreviewModal,
  HelmetExport,
  getClientDocumentsByINN,
  getClientSelfieDocument,
  jsxRuntimeExports,
  reactExports
}) {
  return function DashboardClientDocuments() {
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), j = i.replace(/\s+/g, "").trim(), w = reactExports.useMemo(() => getClientSelfieDocument(d), [
      d
    ]), S = (D, T = "success") => {
      E({
        show: true,
        message: D,
        type: T
      });
    }, C = () => {
      E({
        show: false,
        message: "",
        type: "success"
      });
    }, _ = async () => {
      if (!j) {
        S("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "warning");
        return;
      }
      try {
        m(true);
        const D = await getClientDocumentsByINN(j);
        f(D || []), (D == null ? void 0 : D.length) ? S(`\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432: ${D.length}`, "success") : S("\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u0418\u041D\u041D \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B", "warning");
      } catch (D) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043A\u043B\u0438\u0435\u043D\u0442\u0430:", D), f([]), S("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "error");
      } finally {
        m(false);
      }
    }, R = () => {
      u(""), f([]), A(null), C();
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0411\u0430\u0437\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "block_info_prems content-page",
          align: "center",
          children: [
            b.show && jsxRuntimeExports.jsx(AlertMessage, {
              message: b.message,
              type: b.type,
              onClose: C,
              duration: 3e3
            }),
            jsxRuntimeExports.jsx("div", {
              className: "processing-integration",
              children: jsxRuntimeExports.jsxs("div", {
                className: "processing-integration__container",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "search-card",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "client-documents-page__toolbar",
                        children: [
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            className: "client-documents-page__input",
                            placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                            value: i,
                            onChange: (D) => u(D.target.value),
                            onKeyDown: (D) => {
                              D.key === "Enter" && _();
                            }
                          }),
                          jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "search-card__button",
                            onClick: _,
                            disabled: p,
                            children: p ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"
                          }),
                          jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "search-card__button search-card__button--secondary",
                            onClick: R,
                            disabled: p,
                            children: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C"
                          })
                        ]
                      }),
                      d.length > 0 && jsxRuntimeExports.jsxs("div", {
                        className: "client-documents-page__summary",
                        children: [
                          jsxRuntimeExports.jsxs("span", {
                            className: "client-documents-page__chip",
                            children: [
                              "\u0418\u041D\u041D: ",
                              j
                            ]
                          }),
                          jsxRuntimeExports.jsxs("span", {
                            className: "client-documents-page__chip",
                            children: [
                              "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432: ",
                              d.length
                            ]
                          }),
                          w && jsxRuntimeExports.jsx("button", {
                            type: "button",
                            className: "client-documents-table__preview-btn",
                            onClick: () => A(w),
                            children: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0435\u043B\u0444\u0438"
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "processing-integration__limits-table",
                    children: jsxRuntimeExports.jsxs("div", {
                      className: "limits-table",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "limits-table__header",
                          style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                          },
                          children: [
                            jsxRuntimeExports.jsx("h2", {
                              className: "limits-table__title",
                              children: "\u0411\u0430\u0437\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              className: "primary-btn",
                              onClick: () => g(true),
                              style: {
                                background: "#3b82f6",
                                color: "white",
                                border: "none",
                                padding: "8px 16px",
                                borderRadius: "4px",
                                cursor: "pointer"
                              },
                              children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          className: "limits-table__wrapper",
                          children: p ? jsxRuntimeExports.jsx("div", {
                            className: "processing-integration__loading",
                            children: jsxRuntimeExports.jsx("div", {
                              className: "spinner"
                            })
                          }) : d.length > 0 ? jsxRuntimeExports.jsx(ClientDocumentsTable, {
                            documents: d,
                            onPreview: A,
                            tableId: "client-documents-page",
                            scrollY: 520
                          }) : jsxRuntimeExports.jsx("div", {
                            className: "client-documents-modal__empty",
                            children: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0418\u041D\u041D, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                          })
                        })
                      ]
                    })
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx(DocumentPreviewModal, {
          isOpen: !!v,
          onClose: () => A(null),
          document: v
        }),
        jsxRuntimeExports.jsx(ClientDocumentUploadModal, {
          isOpen: h,
          onClose: () => g(false),
          inn: j,
          onUploadSuccess: () => {
            S("\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D!", "success"), j && _();
          }
        })
      ]
    });
  };
}
