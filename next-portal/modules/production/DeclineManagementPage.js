// Recovered from the production release. Shared dependencies are bound once.
export default function bindDeclineManagementPage({
  Alert,
  Button$2,
  Card$1,
  CreditCard,
  ForwardTable,
  HelmetExport,
  RefreshCw,
  ShieldOff,
  Space$1,
  Tag,
  Text$4,
  Title$3,
  VSMModal,
  fetchDeclineBlocks,
  jsxRuntimeExports,
  reactExports
}) {
  return function DeclineManagementPage() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(null), v = reactExports.useCallback(async () => {
      var _a, _b;
      f(true), m("");
      try {
        const E = await fetchDeclineBlocks();
        u(Array.isArray(E == null ? void 0 : E.blocks) ? E.blocks : []);
      } catch (E) {
        m(((_b = (_a = E.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || E.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438");
      } finally {
        f(false);
      }
    }, []);
    reactExports.useEffect(() => {
      v();
    }, [
      v
    ]);
    const A = reactExports.useMemo(() => [
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "masked_card_number",
        key: "masked_card_number",
        render: (E) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(CreditCard, {
              size: 16
            }),
            jsxRuntimeExports.jsx(Text$4, {
              code: true,
              children: E || "\u2014"
            })
          ]
        })
      },
      {
        title: "\u0424\u0418\u041E",
        dataIndex: "full_name",
        key: "full_name",
        render: (E) => E || "\u041D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u043E"
      },
      {
        title: "ID \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_id",
        key: "card_id",
        render: (E) => jsxRuntimeExports.jsx(Text$4, {
          copyable: true,
          children: E
        })
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438",
        dataIndex: "blocked_at",
        key: "blocked_at",
        render: (E) => E ? new Date(E).toLocaleString("ru-RU") : "\u2014",
        sorter: (E, j) => new Date(E.blocked_at || 0) - new Date(j.blocked_at || 0),
        defaultSortOrder: "descend"
      },
      {
        title: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430",
        key: "reason",
        render: (E, j) => jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: 2,
          children: [
            jsxRuntimeExports.jsxs(Tag, {
              color: "red",
              children: [
                "915: ",
                j.decline_count,
                " \u043E\u0442\u043A\u0430\u0437\u043E\u0432"
              ]
            }),
            jsxRuntimeExports.jsxs(Text$4, {
              type: "secondary",
              children: [
                "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u043F\u043E\u0434\u043F\u0438\u0441\u043E\u043A: ",
                j.subscription_count
              ]
            })
          ]
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        fixed: "right",
        render: (E, j) => jsxRuntimeExports.jsx(Button$2, {
          type: "primary",
          onClick: () => g(j),
          children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430\u043C\u0438"
        })
      }
    ], []), b = h ? {
      cardId: h.card_id,
      CardNumber: h.masked_card_number,
      type: "\u041A\u0430\u0440\u0442\u0430",
      details: {
        cardNumberMask: h.masked_card_number,
        cardTypeName: "\u041A\u0430\u0440\u0442\u0430",
        accounts: [
          {
            number: h.account_number
          }
        ]
      }
    } : null;
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0435\u043A\u043B\u0430\u0439\u043D\u0430\u043C\u0438"
          })
        }),
        jsxRuntimeExports.jsx("div", {
          style: {
            padding: 8
          },
          children: jsxRuntimeExports.jsxs(Card$1, {
            children: [
              jsxRuntimeExports.jsxs("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  marginBottom: 20
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsxs(Title$3, {
                        level: 3,
                        style: {
                          margin: 0,
                          display: "flex",
                          alignItems: "center",
                          gap: 10
                        },
                        children: [
                          jsxRuntimeExports.jsx(ShieldOff, {
                            size: 24
                          }),
                          " \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0435\u043A\u043B\u0430\u0439\u043D\u0430\u043C\u0438"
                        ]
                      }),
                      jsxRuntimeExports.jsx(Text$4, {
                        type: "secondary",
                        children: "\u041A\u0430\u0440\u0442\u044B Visa \u0441 \u0431\u043E\u043B\u0435\u0435 \u0447\u0435\u043C \u0442\u0440\u0435\u043C\u044F \u043E\u0442\u043A\u0430\u0437\u0430\u043C\u0438 915 \u0437\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0434\u0432\u0430 \u0434\u043D\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E \u0432 09:00."
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx(Button$2, {
                    icon: jsxRuntimeExports.jsx(RefreshCw, {
                      size: 16
                    }),
                    onClick: v,
                    loading: d,
                    children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                  })
                ]
              }),
              p && jsxRuntimeExports.jsx(Alert, {
                type: "error",
                showIcon: true,
                message: p,
                style: {
                  marginBottom: 16
                }
              }),
              jsxRuntimeExports.jsx(ForwardTable, {
                rowKey: "ID",
                columns: A,
                dataSource: i,
                loading: d,
                scroll: {
                  x: 1050
                },
                pagination: {
                  pageSize: 25,
                  showSizeChanger: true,
                  showTotal: (E) => `\u0412\u0441\u0435\u0433\u043E: ${E}`
                },
                locale: {
                  emptyText: "\u0417\u0430\u043F\u0438\u0441\u0435\u0439 \u043E \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430\u0445 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
                }
              })
            ]
          })
        }),
        h && b && jsxRuntimeExports.jsx(VSMModal, {
          isOpen: true,
          onClose: () => g(null),
          card: b,
          accountsData: b.details.accounts,
          selectedClient: {
            LongName: h.full_name,
            long_name: h.full_name
          }
        })
      ]
    });
  };
}
