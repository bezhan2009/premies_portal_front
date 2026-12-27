// Recovered from the test release. Shared dependencies are bound once.
export default function bindFrontovikComplianceRequests({
  Button$2,
  Card,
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
  useSearchParams
}) {
  return function FrontovikComplianceRequests() {
    const [i, u] = useSearchParams(), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState([]), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(null), S = async ({ silent: D = false } = {}) => {
      D || m(true);
      try {
        const O = await fetchMyComplianceRequests();
        f(Array.isArray(O) ? O : []);
      } catch (O) {
        D || staticMethods.error(O.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        D || m(false);
      }
    };
    reactExports.useEffect(() => {
      S();
      const D = window.setInterval(() => S({
        silent: true
      }), 15e3), O = () => S({
        silent: true
      });
      return window.addEventListener("focus", O), () => {
        window.clearInterval(D), window.removeEventListener("focus", O);
      };
    }, []), reactExports.useEffect(() => {
      const D = i.get("requestId");
      if (!D || !d.length) return;
      const O = d.find((q) => String(q.id) === String(D));
      O && g(O);
    }, [
      d,
      i
    ]), reactExports.useEffect(() => {
      if (!(h == null ? void 0 : h.client_identifier)) {
        A([]), E(false);
        return;
      }
      let D = false;
      return E(true), getClientDocumentsByINN(h.client_identifier).then((O) => {
        D || A(Array.isArray(O) ? O : []);
      }).catch((O) => {
        console.error("Error fetching client documents:", O), D || A([]);
      }).finally(() => {
        D || E(false);
      }), () => {
        D = true;
      };
    }, [
      h == null ? void 0 : h.client_identifier
    ]);
    const C = () => {
      if (g(null), A([]), w(null), i.has("requestId")) {
        const D = new URLSearchParams(i);
        D.delete("requestId"), u(D, {
          replace: true
        });
      }
    }, _ = [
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
        render: (D) => D || "\u2014"
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        render: (D) => {
          const O = statusMeta$2[D] || statusMeta$2.pending;
          return jsxRuntimeExports.jsx(Tag, {
            color: O.color,
            children: O.label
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
        render: (D, O) => jsxRuntimeExports.jsx(Button$2, {
          onClick: () => g(O),
          children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
        })
      }
    ], R = v.filter((D, O, q) => {
      const Y = resolveClientDocumentUrl(D);
      return Y && q.findIndex((te) => resolveClientDocumentUrl(te) === Y) === O;
    }), M = [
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
    ].map((D) => ({
      ...D,
      document: findDocumentByType$1(R, D.type)
    })), T = M.filter((D) => D.document).length;
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs(Card, {
          title: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 Compliance",
          extra: jsxRuntimeExports.jsx(Button$2, {
            onClick: () => S(),
            loading: p,
            children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
          }),
          style: {
            margin: 20
          },
          children: [
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "id",
              dataSource: d,
              columns: _,
              loading: p,
              pagination: {
                pageSize: 10,
                showSizeChanger: true
              },
              scroll: {
                x: 1050
              },
              locale: {
                emptyText: "\u0412\u044B \u0435\u0449\u0451 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u043B\u0438 \u0437\u0430\u044F\u0432\u043E\u043A \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 Compliance"
              }
            }),
            jsxRuntimeExports.jsx(Modal$2, {
              title: null,
              open: !!h,
              onCancel: C,
              footer: null,
              width: 980,
              className: "compliance-request-modal",
              closeIcon: null,
              children: h && jsxRuntimeExports.jsxs("div", {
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
                                  h.id
                                ]
                              }),
                              jsxRuntimeExports.jsx(Tag, {
                                color: (statusMeta$2[h.status] || statusMeta$2.pending).color,
                                children: (statusMeta$2[h.status] || statusMeta$2.pending).label
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("p", {
                            children: emptyValue$1(h.client_full_name)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: C,
                        "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                        children: "\xD7"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("section", {
                    className: "compliance-detail-grid",
                    children: requestDetailCards(h).map(({ icon: D, label: O, value: q }) => {
                      const Y = D;
                      return jsxRuntimeExports.jsxs("article", {
                        className: "compliance-detail-tile",
                        children: [
                          jsxRuntimeExports.jsx(Y, {
                            size: 20
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: O
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue$1(q)
                          })
                        ]
                      }, O);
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
                              T,
                              " \u0438\u0437 3"
                            ]
                          })
                        ]
                      }),
                      b ? jsxRuntimeExports.jsxs("div", {
                        className: "compliance-documents__loading",
                        children: [
                          jsxRuntimeExports.jsx(Spin, {
                            size: "small"
                          }),
                          " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                        ]
                      }) : jsxRuntimeExports.jsx("div", {
                        className: "compliance-passport-grid",
                        children: M.map((D) => jsxRuntimeExports.jsx(PassportScanCard$1, {
                          title: D.title,
                          document: D.document,
                          onPreview: w
                        }, D.type))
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
                              R.length,
                              " \u0444\u0430\u0439\u043B(\u043E\u0432)"
                            ]
                          })
                        ]
                      }),
                      b ? jsxRuntimeExports.jsxs("div", {
                        className: "compliance-documents__loading",
                        children: [
                          jsxRuntimeExports.jsx(Spin, {
                            size: "small"
                          }),
                          " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                        ]
                      }) : R.length ? jsxRuntimeExports.jsx("div", {
                        className: "compliance-documents",
                        children: R.map((D) => jsxRuntimeExports.jsx(Button$2, {
                          icon: jsxRuntimeExports.jsx(FileText, {
                            size: 16
                          }),
                          onClick: () => w(D),
                          children: getClientDocumentTypeLabel(D.document_type, D.title)
                        }, D.id || D.ID || D.path))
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
                        children: requestInfoRows(h).map(([D, O]) => jsxRuntimeExports.jsxs("div", {
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: D
                            }),
                            jsxRuntimeExports.jsx("strong", {
                              children: emptyValue$1(O)
                            })
                          ]
                        }, D))
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("section", {
                    className: "compliance-section-card",
                    children: jsxRuntimeExports.jsx(Button$2, {
                      onClick: C,
                      children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
                    })
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx(DocumentPreviewModal, {
          isOpen: !!j,
          onClose: () => w(null),
          document: j
        })
      ]
    });
  };
}
