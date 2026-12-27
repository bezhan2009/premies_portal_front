// Recovered from the production release. Shared dependencies are bound once.
export default function bindFrontovikComplianceRequests({
  Button$2,
  Card$1,
  DocumentPreviewModal,
  Empty,
  FileText,
  ForwardTable,
  Modal$2,
  PassportScanCard$1,
  Spin,
  Tag,
  emptyValue$1,
  fetchMyComplianceRequests,
  findDocumentByType$1,
  formatDateTime$5,
  getClientDocumentTypeLabel,
  getClientDocumentsByINN,
  jsxRuntimeExports,
  reactExports,
  requestDetailCards,
  requestInfoRows,
  resolveClientDocumentUrl,
  staticMethods,
  statusMeta$2,
  useAppearanceStore,
  useSearchParams
}) {
  return function FrontovikComplianceRequests() {
    const i = useAppearanceStore((M) => M.style === "neumorphic"), [u, d] = useSearchParams(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState([]), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState(null), C = async ({ silent: M = false } = {}) => {
      M || h(true);
      try {
        const H = await fetchMyComplianceRequests();
        p(Array.isArray(H) ? H : []);
      } catch (H) {
        M || staticMethods.error(H.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        M || h(false);
      }
    };
    reactExports.useEffect(() => {
      C();
      const M = window.setInterval(() => C({
        silent: true
      }), 15e3), H = () => C({
        silent: true
      });
      return window.addEventListener("focus", H), () => {
        window.clearInterval(M), window.removeEventListener("focus", H);
      };
    }, []), reactExports.useEffect(() => {
      const M = u.get("requestId");
      if (!M || !f.length) return;
      const H = f.find((Y) => String(Y.id) === String(M));
      H && v(H);
    }, [
      f,
      u
    ]), reactExports.useEffect(() => {
      if (!(g == null ? void 0 : g.client_identifier)) {
        b([]), j(false);
        return;
      }
      let M = false;
      return j(true), getClientDocumentsByINN(g.client_identifier).then((H) => {
        M || b(Array.isArray(H) ? H : []);
      }).catch((H) => {
        console.error("Error fetching client documents:", H), M || b([]);
      }).finally(() => {
        M || j(false);
      }), () => {
        M = true;
      };
    }, [
      g == null ? void 0 : g.client_identifier
    ]);
    const _ = () => {
      if (v(null), b([]), S(null), u.has("requestId")) {
        const M = new URLSearchParams(u);
        M.delete("requestId"), d(M, {
          replace: true
        });
      }
    }, R = [
      {
        title: "\u2116 \u0437\u0430\u044F\u0432\u043A\u0438",
        dataIndex: "id",
        key: "id",
        width: 110
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        dataIndex: "created_at",
        key: "created_at",
        render: formatDateTime$5
      },
      {
        title: "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        dataIndex: "client_full_name",
        key: "client_full_name"
      },
      {
        title: "\u0418\u041D\u041D / \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440",
        dataIndex: "client_identifier",
        key: "client_identifier",
        render: (M) => M || "\u2014"
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        render: (M) => {
          const H = statusMeta$2[M] || statusMeta$2.pending;
          return jsxRuntimeExports.jsx(Tag, {
            color: H.color,
            children: H.label
          });
        }
      },
      {
        title: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435",
        dataIndex: "updated_at",
        key: "updated_at",
        render: formatDateTime$5
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        render: (M, H) => jsxRuntimeExports.jsx(Button$2, {
          onClick: () => v(H),
          children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
        })
      }
    ], D = A.filter((M, H, Y) => {
      const ee = resolveClientDocumentUrl(M);
      return ee && Y.findIndex((ne) => resolveClientDocumentUrl(ne) === ee) === H;
    }), T = [
      {
        type: "front_side_of_the_passport",
        title: "\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430"
      },
      {
        type: "back_side_of_the_passport",
        title: "\u0417\u0430\u0434\u043D\u044F\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430"
      },
      {
        type: "selfie_with_passport",
        title: "\u0421\u043A\u0430\u043D \u0441 \u043B\u0438\u0446\u043E\u043C"
      }
    ].map((M) => ({
      ...M,
      document: findDocumentByType$1(D, M.type)
    })), O = T.filter((M) => M.document).length;
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs(Card$1, {
          className: "frontovik-compliance-requests",
          title: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 Compliance",
          extra: jsxRuntimeExports.jsx(Button$2, {
            onClick: () => C(),
            loading: m,
            children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
          }),
          style: {
            margin: 20
          },
          children: [
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "id",
              dataSource: f,
              columns: R,
              loading: m,
              pagination: {
                defaultPageSize: 10,
                showSizeChanger: true,
                position: i ? [
                  "topRight"
                ] : [
                  "topRight",
                  "bottomRight"
                ]
              },
              scroll: {
                x: 1050,
                y: "55vh"
              },
              locale: {
                emptyText: "\u0412\u044B \u0435\u0449\u0451 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u043B\u0438 \u0437\u0430\u044F\u0432\u043E\u043A \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 Compliance"
              }
            }),
            jsxRuntimeExports.jsx(Modal$2, {
              title: null,
              open: !!g,
              onCancel: _,
              footer: null,
              width: 980,
              className: "compliance-request-modal",
              closeIcon: null,
              children: g && jsxRuntimeExports.jsxs("div", {
                className: "compliance-request-details",
                children: [
                  jsxRuntimeExports.jsxs("header", {
                    className: "compliance-request-hero",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "compliance-request-title-row",
                            children: [
                              jsxRuntimeExports.jsxs("h2", {
                                children: [
                                  "\u0417\u0430\u044F\u0432\u043A\u0430 #",
                                  g.id
                                ]
                              }),
                              jsxRuntimeExports.jsx(Tag, {
                                color: (statusMeta$2[g.status] || statusMeta$2.pending).color,
                                children: (statusMeta$2[g.status] || statusMeta$2.pending).label
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("p", {
                            children: emptyValue$1(g.client_full_name)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: _,
                        "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                        children: "\xD7"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("section", {
                    className: "compliance-detail-grid",
                    children: requestDetailCards(g).map(({ icon: M, label: H, value: Y }) => {
                      const ee = M;
                      return jsxRuntimeExports.jsxs("article", {
                        className: "compliance-detail-tile",
                        children: [
                          jsxRuntimeExports.jsx(ee, {
                            size: 20
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: H
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue$1(Y)
                          })
                        ]
                      }, H);
                    })
                  }),
                  jsxRuntimeExports.jsxs("section", {
                    className: "compliance-section-card",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-section-title",
                        children: [
                          jsxRuntimeExports.jsx("h3", {
                            children: "\u0421\u043A\u0430\u043D\u044B \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsxs("span", {
                            children: [
                              "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ",
                              O,
                              " \u0438\u0437 3"
                            ]
                          })
                        ]
                      }),
                      E ? jsxRuntimeExports.jsxs("div", {
                        className: "compliance-documents__loading",
                        children: [
                          jsxRuntimeExports.jsx(Spin, {
                            size: "small"
                          }),
                          " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                        ]
                      }) : jsxRuntimeExports.jsx("div", {
                        className: "compliance-passport-grid",
                        children: T.map((M) => jsxRuntimeExports.jsx(PassportScanCard$1, {
                          title: M.title,
                          document: M.document,
                          onPreview: S
                        }, M.type))
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("section", {
                    className: "compliance-section-card",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-section-title",
                        children: [
                          jsxRuntimeExports.jsx("h3", {
                            children: "\u0412\u0441\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"
                          }),
                          jsxRuntimeExports.jsxs("span", {
                            children: [
                              D.length,
                              " \u0444\u0430\u0439\u043B(\u043E\u0432)"
                            ]
                          })
                        ]
                      }),
                      E ? jsxRuntimeExports.jsxs("div", {
                        className: "compliance-documents__loading",
                        children: [
                          jsxRuntimeExports.jsx(Spin, {
                            size: "small"
                          }),
                          " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                        ]
                      }) : D.length ? jsxRuntimeExports.jsx("div", {
                        className: "compliance-documents",
                        children: D.map((M) => jsxRuntimeExports.jsx(Button$2, {
                          icon: jsxRuntimeExports.jsx(FileText, {
                            size: 16
                          }),
                          onClick: () => S(M),
                          children: getClientDocumentTypeLabel(M.document_type, M.title)
                        }, M.id || M.ID || M.path))
                      }) : jsxRuntimeExports.jsx(Empty, {
                        image: Empty.PRESENTED_IMAGE_SIMPLE,
                        description: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("section", {
                    className: "compliance-section-card",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-section-title",
                        children: [
                          jsxRuntimeExports.jsx("h3", {
                            children: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438"
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0412\u0441\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0437\u0430\u044F\u0432\u043A\u0438"
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("div", {
                        className: "compliance-info-list",
                        children: requestInfoRows(g).map(([M, H]) => jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: M
                            }),
                            jsxRuntimeExports.jsx("strong", {
                              children: emptyValue$1(H)
                            })
                          ]
                        }, M))
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("section", {
                    className: "compliance-section-card",
                    children: jsxRuntimeExports.jsx(Button$2, {
                      onClick: _,
                      children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
                    })
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx(DocumentPreviewModal, {
          isOpen: !!w,
          onClose: () => S(null),
          document: w
        })
      ]
    });
  };
}
