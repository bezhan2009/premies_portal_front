// Recovered from the production release. Shared dependencies are bound once.
export default function bindLogsPage({
  renderChart,
  Button$2,
  Card$1,
  Col,
  Funnel,
  Option,
  RangePicker$1,
  RefreshCw,
  Row$1,
  Select$1,
  Space$1,
  Table,
  Tag,
  Title$8,
  apiClient,
  jsxRuntimeExports,
  reactExports
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(null), j = async () => {
      m(true);
      try {
        const C = {};
        h && (C.level = h), v && (C.service = v), b && b[0] && b[1] && (C.startDate = b[0].toISOString(), C.endDate = b[1].toISOString());
        const [_, R] = await Promise.all([
          apiClient.get("/logs", {
            params: C
          }),
          apiClient.get("/logs/stats", {
            params: C
          })
        ]);
        u(_.data.logs || []);
        const D = Object.entries(R.data).map(([T, O]) => ({
          name: T,
          count: O
        }));
        f(D);
      } catch (C) {
        console.error("Failed to fetch logs:", C);
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      j();
    }, [
      h,
      v,
      b
    ]);
    const w = [
      {
        title: "\u0412\u0440\u0435\u043C\u044F",
        dataIndex: "timestamp",
        key: "timestamp",
        render: (C) => new Date(C).toLocaleString(),
        sorter: (C, _) => new Date(C.timestamp) - new Date(_.timestamp)
      },
      {
        title: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C",
        dataIndex: "level",
        key: "level",
        render: (C) => {
          let _ = "blue";
          return C === "ERROR" && (_ = "red"), C === "WARN" && (_ = "orange"), C === "DEBUG" && (_ = "gray"), jsxRuntimeExports.jsx(Tag, {
            color: _,
            children: C
          });
        },
        filters: [
          {
            text: "INFO",
            value: "INFO"
          },
          {
            text: "ERROR",
            value: "ERROR"
          },
          {
            text: "WARN",
            value: "WARN"
          },
          {
            text: "DEBUG",
            value: "DEBUG"
          }
        ],
        onFilter: (C, _) => _.level === C
      },
      {
        title: "\u0421\u0435\u0440\u0432\u0438\u0441",
        dataIndex: "service",
        key: "service",
        render: (C) => jsxRuntimeExports.jsx(Tag, {
          color: "purple",
          children: C
        })
      },
      {
        title: "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
        dataIndex: "message",
        key: "message",
        render: (C) => jsxRuntimeExports.jsx("div", {
          style: {
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontFamily: "monospace",
            fontSize: "13px",
            lineHeight: "1.5",
            color: "var(--text-color)",
            background: "rgba(0,0,0,0.02)",
            padding: "8px",
            borderRadius: "4px"
          },
          children: C
        })
      }
    ], S = {
      INFO: "#1890ff",
      ERROR: "#f5222d",
      WARN: "#faad14",
      DEBUG: "#8c8c8c"
    };
    return jsxRuntimeExports.jsxs("div", {
      style: {
        padding: "24px"
      },
      children: [
        jsxRuntimeExports.jsxs("div", {
          style: {
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [
            jsxRuntimeExports.jsx(Title$8, {
              level: 2,
              children: "\u041B\u043E\u0433\u0438 \u0441\u0438\u0441\u0442\u0435\u043C\u044B (ElasticSearch)"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              icon: jsxRuntimeExports.jsx(RefreshCw, {
                size: 16
              }),
              onClick: j,
              loading: p,
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
            })
          ]
        }),
        jsxRuntimeExports.jsx(Row$1, {
          gutter: [
            16,
            16
          ],
          children: jsxRuntimeExports.jsxs(Col, {
            span: 24,
            children: [
              jsxRuntimeExports.jsx(Card$1, {
                title: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B",
                children: jsxRuntimeExports.jsxs(Space$1, {
                  wrap: true,
                  children: [
                    jsxRuntimeExports.jsxs(Space$1, {
                      children: [
                        jsxRuntimeExports.jsx(Funnel, {
                          size: 16
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C:"
                        }),
                        jsxRuntimeExports.jsxs(Select$1, {
                          style: {
                            width: 120
                          },
                          placeholder: "\u0412\u0441\u0435",
                          allowClear: true,
                          value: h,
                          onChange: g,
                          children: [
                            jsxRuntimeExports.jsx(Option, {
                              value: "INFO",
                              children: "INFO"
                            }),
                            jsxRuntimeExports.jsx(Option, {
                              value: "ERROR",
                              children: "ERROR"
                            }),
                            jsxRuntimeExports.jsx(Option, {
                              value: "WARN",
                              children: "WARN"
                            }),
                            jsxRuntimeExports.jsx(Option, {
                              value: "DEBUG",
                              children: "DEBUG"
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs(Space$1, {
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0421\u0435\u0440\u0432\u0438\u0441:"
                        }),
                        jsxRuntimeExports.jsxs(Select$1, {
                          style: {
                            width: 150
                          },
                          placeholder: "\u0412\u0441\u0435",
                          allowClear: true,
                          value: v,
                          onChange: A,
                          children: [
                            jsxRuntimeExports.jsx(Option, {
                              value: "premies_portal",
                              children: "premies_portal"
                            }),
                            jsxRuntimeExports.jsx(Option, {
                              value: "daily_tasks",
                              children: "daily_tasks"
                            })
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs(Space$1, {
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          children: "\u041F\u0435\u0440\u0438\u043E\u0434:"
                        }),
                        jsxRuntimeExports.jsx(RangePicker$1, {
                          showTime: true,
                          value: b,
                          onChange: E,
                          placeholder: [
                            "\u041D\u0430\u0447\u0430\u043B\u043E",
                            "\u041A\u043E\u043D\u0435\u0446"
                          ]
                        })
                      ]
                    }),
                    (h || v || b) && jsxRuntimeExports.jsx(Button$2, {
                      type: "link",
                      onClick: () => {
                        g(""), A(""), E(null);
                      },
                      children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C"
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsx("div", {
                style: {
                  marginTop: "16px"
                },
                children: jsxRuntimeExports.jsx(Table, {
                  dataSource: i,
                  columns: w,
                  loading: p,
                  pagination: {
                    pageSize: 10
                  },
                  rowKey: (C, _) => C.timestamp + C.message + _
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Row$1, {
          gutter: [
            16,
            16
          ],
          style: {
            marginTop: "24px"
          },
          children: jsxRuntimeExports.jsx(Col, {
            span: 24,
            children: jsxRuntimeExports.jsxs(Card$1, {
              title: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043B\u043E\u0433\u043E\u0432",
              style: {
                minHeight: "400px"
              },
              children: [
                renderChart(({ResponsiveContainer,AreaChart,BarChart,Legend,Tooltip,CartesianGrid,Area,Bar,XAxis,YAxis,Cell})=>jsxRuntimeExports.jsx(ResponsiveContainer, {
                  width: "100%",
                  height: 350,
                  children: jsxRuntimeExports.jsxs(BarChart, {
                    data: d,
                    children: [
                      jsxRuntimeExports.jsx(CartesianGrid, {
                        strokeDasharray: "3 3"
                      }),
                      jsxRuntimeExports.jsx(XAxis, {
                        dataKey: "name"
                      }),
                      jsxRuntimeExports.jsx(YAxis, {}),
                      jsxRuntimeExports.jsx(Tooltip, {}),
                      jsxRuntimeExports.jsx(Bar, {
                        dataKey: "count",
                        onClick: (C) => g(C.name),
                        children: d.map((C, _) => jsxRuntimeExports.jsx(Cell, {
                          fill: S[C.name] || "#8884d8"
                        }, `cell-${_}`))
                      })
                    ]
                  })
                })),
                jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    color: "#8c8c8c",
                    fontSize: "12px",
                    marginTop: "8px"
                  },
                  children: "\u041A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u043D\u0430 \u0441\u0442\u043E\u043B\u0431\u0435\u0446 \u0434\u043B\u044F \u0444\u0438\u043B\u044C\u0442\u0440\u0430\u0446\u0438\u0438 \u043F\u043E \u0443\u0440\u043E\u0432\u043D\u044E"
                })
              ]
            })
          })
        })
      ]
    });
  };
}
