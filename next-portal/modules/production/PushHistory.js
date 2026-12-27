// Recovered from the production release. Shared dependencies are bound once.
export default function bindPushHistory({
  Alert,
  Button$2,
  Card$1,
  DatePicker,
  ForwardTable,
  Input$1,
  Link$1,
  Modal$2,
  PushContent,
  Select$1,
  Space$1,
  Tag,
  Typography,
  apiClient,
  formatCreationXML,
  jsxRuntimeExports,
  pushDate,
  pushStatus,
  reactExports
}) {
  return function PushHistory() {
    var _a, _b;
    const [i, u] = reactExports.useState({}), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(1), [v, A] = reactExports.useState(30), [b, E] = reactExports.useState({
      items: [],
      total: 0
    }), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(null), [D, T] = reactExports.useState(""), [O, M] = reactExports.useState(false), [H, Y] = reactExports.useState(0), ee = reactExports.useRef(0), ne = reactExports.useRef(0);
    reactExports.useEffect(() => {
      const se = ++ee.current;
      let fe = true;
      return w(true), C(""), apiClient.get("/sms/push-history", {
        params: {
          ...i,
          page: h,
          pageSize: v
        },
        timeout: 2e4
      }).then((de) => {
        fe && ee.current === se && E(de.data);
      }).catch((de) => {
        fe && ee.current === se && C(de.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E");
      }).finally(() => {
        fe && ee.current === se && w(false);
      }), () => {
        fe = false;
      };
    }, [
      i,
      h,
      v,
      H
    ]);
    async function ie(se) {
      const fe = ++ne.current;
      R({
        item: se
      }), T(""), M(true);
      try {
        const de = await apiClient.get(`/sms/push-history/${encodeURIComponent(se.id)}`, {
          timeout: 15e3
        });
        ne.current === fe && R(de.data);
      } catch (de) {
        ne.current === fe && T(de.message);
      } finally {
        ne.current === fe && M(false);
      }
    }
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      style: {
        padding: 24
      },
      children: [
        jsxRuntimeExports.jsxs(Space$1, {
          wrap: true,
          style: {
            marginBottom: 16
          },
          children: [
            jsxRuntimeExports.jsx(Link$1, {
              to: "/agent-sms/sms-history",
              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F SMS"
            }),
            jsxRuntimeExports.jsx(Typography.Text, {
              strong: true,
              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0443\u0448"
            })
          ]
        }),
        jsxRuntimeExports.jsxs(Card$1, {
          title: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0443\u0448",
          extra: jsxRuntimeExports.jsx(Button$2, {
            loading: j,
            onClick: () => Y((se) => se + 1),
            children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
          }),
          children: [
            jsxRuntimeExports.jsxs(Space$1, {
              wrap: true,
              style: {
                marginBottom: 16
              },
              children: [
                jsxRuntimeExports.jsx(Input$1.Search, {
                  "aria-label": "\u041F\u043E\u0438\u0441\u043A \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u0443\u0448",
                  placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D, \u0442\u0435\u043A\u0441\u0442, \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
                  value: d,
                  onChange: (se) => f(se.target.value),
                  onSearch: () => {
                    u((se) => ({
                      ...se,
                      search: d.trim()
                    })), g(1);
                  },
                  style: {
                    width: 290
                  }
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0421\u0440\u0435\u0434\u0430 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u0443\u0448",
                  allowClear: true,
                  placeholder: "\u0422\u0435\u0441\u0442 / \u0411\u043E\u0439",
                  style: {
                    width: 150
                  },
                  onChange: (se) => {
                    u((fe) => ({
                      ...fe,
                      environment: se
                    })), g(1);
                  },
                  options: [
                    {
                      value: "test",
                      label: "\u0422\u0435\u0441\u0442"
                    },
                    {
                      value: "prod",
                      label: "\u0411\u043E\u0439"
                    }
                  ]
                }),
                jsxRuntimeExports.jsx(DatePicker.RangePicker, {
                  value: p,
                  format: "DD.MM.YYYY",
                  onChange: (se) => {
                    m(se), u((fe) => {
                      var _a2, _b2;
                      return {
                        ...fe,
                        fromDate: (_a2 = se == null ? void 0 : se[0]) == null ? void 0 : _a2.format("YYYY-MM-DD"),
                        toDate: (_b2 = se == null ? void 0 : se[1]) == null ? void 0 : _b2.format("YYYY-MM-DD")
                      };
                    }), g(1);
                  }
                })
              ]
            }),
            S && jsxRuntimeExports.jsx(Alert, {
              type: "error",
              showIcon: true,
              message: S,
              style: {
                marginBottom: 16
              }
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "id",
              dataSource: b.items || [],
              loading: j,
              scroll: {
                x: 1100
              },
              pagination: {
                current: h,
                pageSize: v,
                total: b.total,
                showSizeChanger: true,
                pageSizeOptions: [
                  10,
                  30,
                  50,
                  100
                ],
                onChange: (se, fe) => {
                  g(fe !== v ? 1 : se), A(fe);
                }
              },
              columns: [
                {
                  title: "\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F",
                  dataIndex: "created_at",
                  render: pushDate,
                  width: 180
                },
                {
                  title: "\u0421\u0440\u0435\u0434\u0430",
                  dataIndex: "environment",
                  width: 90,
                  render: (se) => jsxRuntimeExports.jsx(Tag, {
                    color: se === "prod" ? "red" : "blue",
                    children: se === "prod" ? "\u0411\u043E\u0439" : "\u0422\u0435\u0441\u0442"
                  })
                },
                {
                  title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                  dataIndex: "phone",
                  width: 160
                },
                {
                  title: "\u0422\u0435\u043A\u0441\u0442",
                  dataIndex: "text",
                  render: (se, fe) => jsxRuntimeExports.jsxs("div", {
                    style: {
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                      maxWidth: 450
                    },
                    children: [
                      fe.header_ru && jsxRuntimeExports.jsxs(Typography.Text, {
                        strong: true,
                        children: [
                          fe.header_ru,
                          jsxRuntimeExports.jsx("br", {})
                        ]
                      }),
                      fe.text_ru || se
                    ]
                  })
                },
                {
                  title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
                  dataIndex: "sender_name",
                  width: 190
                },
                {
                  title: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",
                  render: (se, fe) => {
                    var _a2, _b2;
                    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx(Tag, {
                          color: (_a2 = pushStatus[fe.status]) == null ? void 0 : _a2[1],
                          children: ((_b2 = pushStatus[fe.status]) == null ? void 0 : _b2[0]) || fe.status
                        }),
                        jsxRuntimeExports.jsx("div", {
                          children: fe.message
                        })
                      ]
                    });
                  }
                },
                {
                  title: "\u0414\u0435\u0442\u0430\u043B\u0438",
                  width: 100,
                  render: (se, fe) => jsxRuntimeExports.jsx(Button$2, {
                    onClick: () => ie(fe),
                    children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
                  })
                }
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs(Modal$2, {
          open: !!_,
          title: "\u0417\u0430\u043F\u0440\u043E\u0441 \u0438 \u043E\u0442\u0432\u0435\u0442 SIC",
          width: 1e3,
          styles: {
            body: {
              maxHeight: "65vh",
              overflowY: "auto"
            }
          },
          onCancel: () => {
            ne.current++, R(null);
          },
          footer: jsxRuntimeExports.jsx(Button$2, {
            onClick: () => {
              ne.current++, R(null);
            },
            children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
          }),
          children: [
            D && jsxRuntimeExports.jsx(Alert, {
              type: "error",
              message: D
            }),
            jsxRuntimeExports.jsxs(Typography.Paragraph, {
              children: [
                "\u0417\u0430\u043F\u0440\u043E\u0441: ",
                (_a = _ == null ? void 0 : _.item) == null ? void 0 : _a.sic_request_id,
                " \xB7 ",
                ((_b = _ == null ? void 0 : _.item) == null ? void 0 : _b.environment) === "prod" ? "\u0411\u043E\u0439" : "\u0422\u0435\u0441\u0442"
              ]
            }),
            jsxRuntimeExports.jsx(Typography.Paragraph, {
              children: "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u044E\u0442\u0441\u044F."
            }),
            jsxRuntimeExports.jsx(PushContent, {
              value: _ == null ? void 0 : _.item
            }),
            O ? jsxRuntimeExports.jsx(Typography.Text, {
              children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026"
            }) : [
              "request_xml",
              "response_xml"
            ].map((se) => jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Typography.Title, {
                  level: 5,
                  children: se === "request_xml" ? "\u0417\u0430\u043F\u0440\u043E\u0441" : "\u041E\u0442\u0432\u0435\u0442"
                }),
                jsxRuntimeExports.jsx("pre", {
                  style: {
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    maxHeight: 380,
                    overflow: "auto",
                    background: "var(--background-color, #f7f8fa)",
                    padding: 12,
                    borderRadius: 8
                  },
                  children: formatCreationXML((_ == null ? void 0 : _[se]) || "\u041E\u0442\u0432\u0435\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442")
                })
              ]
            }, se))
          ]
        })
      ]
    });
  };
}
