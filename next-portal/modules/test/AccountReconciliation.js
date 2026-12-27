// Recovered from the test release. Shared dependencies are bound once.
export default function bindAccountReconciliation({
  Button$2,
  Card,
  DatePicker,
  Empty,
  FileSpreadsheet,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  Plus$1,
  Popconfirm,
  RefreshCw,
  Search$1,
  Space$1,
  Statistic,
  Tag,
  Text$6,
  Title$5,
  Trash2,
  apiClient,
  dayjs,
  jsxRuntimeExports,
  reactExports,
  staticMethods
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j] = Form$1.useForm(), [w] = Form$1.useForm(), S = async () => {
      g(true);
      try {
        const te = await apiClient.get("/account-reconciliation/rules"), ne = Array.isArray(te.data) ? te.data : [];
        u(ne), !d && ne.length > 0 && f(ne[0]);
      } catch (te) {
        console.error("Failed to load reconciliation rules:", te), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0441\u0432\u0435\u0440\u043A\u0438");
      } finally {
        g(false);
      }
    };
    reactExports.useEffect(() => {
      S(), w.setFieldsValue({
        period: [
          dayjs().startOf("day"),
          dayjs().endOf("day")
        ]
      });
    }, []);
    const C = async (te) => {
      var _a, _b;
      try {
        const ne = await apiClient.post("/account-reconciliation/rules", {
          name: te.name,
          terminal_id: te.terminal_id,
          account_number: te.account_number
        });
        staticMethods.success("\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u0432\u0435\u0440\u043A\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u043E"), E(false), j.resetFields(), f(ne.data), await S();
      } catch (ne) {
        console.error("Failed to create reconciliation rule:", ne), staticMethods.error(((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E");
      }
    }, _ = async (te) => {
      try {
        await apiClient.delete(`/account-reconciliation/rules/${te.ID || te.id}`), staticMethods.success("\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u043E"), m(null), f(null), await S();
      } catch (ne) {
        console.error("Failed to delete reconciliation rule:", ne), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E");
      }
    }, R = async (te) => {
      var _a, _b;
      if (!d) {
        staticMethods.warning("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u0432\u0435\u0440\u043A\u0438");
        return;
      }
      const [ne, le] = te.period || [];
      if (!ne || !le) {
        staticMethods.warning("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u043E\u0442 \u0438 \u0434\u0430\u0442\u0443 \u0434\u043E");
        return;
      }
      A(true);
      try {
        const ce = await apiClient.post("/account-reconciliation/run", {
          rule_id: d.ID || d.id,
          from_date: ne.format("YYYY-MM-DD"),
          to_date: le.format("YYYY-MM-DD")
        });
        m(ce.data), staticMethods.success("\u0421\u0432\u0435\u0440\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430");
      } catch (ce) {
        console.error("Failed to run reconciliation:", ce), staticMethods.error(((_b = (_a = ce == null ? void 0 : ce.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0441\u0432\u0435\u0440\u043A\u0443");
      } finally {
        A(false);
      }
    }, [M, T] = reactExports.useState(""), D = (p == null ? void 0 : p.rows) || [], O = (d == null ? void 0 : d.ID) || (d == null ? void 0 : d.id), q = reactExports.useMemo(() => {
      if (!M) return D;
      const te = M.toLowerCase();
      return D.filter((ne) => Object.keys(ne).some((le) => {
        const ce = ne[le];
        return ce != null ? ce.toString().toLowerCase().includes(te) : false;
      }));
    }, [
      D,
      M
    ]), Y = reactExports.useMemo(() => [
      {
        title: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
        dataIndex: "payment_purpose",
        key: "payment_purpose",
        width: 360,
        sorter: (te, ne) => (te.payment_purpose || "").localeCompare(ne.payment_purpose || ""),
        render: (te) => jsxRuntimeExports.jsx(Text$6, {
          style: {
            maxWidth: 340
          },
          ellipsis: {
            tooltip: te
          },
          children: te || "\u2014"
        })
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_amount",
        key: "operation_amount",
        width: 140,
        sorter: (te, ne) => parseFloat(te.operation_amount || 0) - parseFloat(ne.operation_amount || 0),
        render: (te) => jsxRuntimeExports.jsx("strong", {
          children: te || "\u2014"
        })
      },
      {
        title: "\u041F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A",
        dataIndex: "payer",
        key: "payer",
        width: 220,
        sorter: (te, ne) => (te.payer || "").localeCompare(ne.payer || ""),
        render: (te) => te || "\u2014"
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_date",
        key: "operation_date",
        width: 140,
        sorter: (te, ne) => new Date(te.operation_date || 0) - new Date(ne.operation_date || 0),
        render: (te) => te || "\u2014"
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u0432 \u041E\u0421\u041E\u041D",
        dataIndex: "oson_operation_number",
        key: "oson_operation_number",
        width: 170,
        sorter: (te, ne) => (te.oson_operation_number || "").localeCompare(ne.oson_operation_number || ""),
        render: (te) => te || "\u2014"
      },
      {
        title: "\u0412\u0440\u0435\u043C\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_time",
        key: "operation_time",
        width: 140,
        sorter: (te, ne) => (te.operation_time || "").localeCompare(ne.operation_time || ""),
        render: (te) => te || "\u2014"
      },
      {
        title: "\u041A\u0430\u0440\u0442\u0430",
        dataIndex: "card",
        key: "card",
        width: 180,
        sorter: (te, ne) => (te.card || "").localeCompare(ne.card || ""),
        render: (te) => te || "\u2014"
      },
      {
        title: "\u0412\u043E\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E",
        dataIndex: "reimbursement_found",
        key: "reimbursement_found",
        width: 170,
        filters: [
          {
            text: "\u0414\u0430",
            value: true
          },
          {
            text: "\u041D\u0435\u0442",
            value: false
          }
        ],
        onFilter: (te, ne) => ne.reimbursement_found === te,
        sorter: (te, ne) => te.reimbursement_found === ne.reimbursement_found ? 0 : te.reimbursement_found ? -1 : 1,
        render: (te) => jsxRuntimeExports.jsx(Tag, {
          color: te ? "green" : "red",
          children: te ? "\u0414\u0430" : "\u041D\u0435\u0442"
        })
      }
    ], []);
    return jsxRuntimeExports.jsxs("div", {
      style: {
        padding: 24,
        background: "#f6f7fb",
        minHeight: "100%"
      },
      children: [
        jsxRuntimeExports.jsxs("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            alignItems: "center",
            marginBottom: 24
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Title$5, {
                  level: 2,
                  style: {
                    margin: 0
                  },
                  children: "\u0421\u0432\u0435\u0440\u043A\u0430 \u0441\u0447\u0435\u0442\u043E\u0432"
                }),
                jsxRuntimeExports.jsx(Text$6, {
                  type: "secondary",
                  children: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0441\u0432\u0435\u0440\u043A\u0438, \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443 \u0438 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0441 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433\u043E\u043C \u043F\u043E RRN."
                })
              ]
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefreshCw, {
                    size: 16
                  }),
                  onClick: S,
                  loading: h,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  icon: jsxRuntimeExports.jsx(Plus$1, {
                    size: 16
                  }),
                  onClick: () => E(true),
                  children: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u0432\u0435\u0440\u043A\u0438"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "minmax(280px, 360px) 1fr",
            gap: 20,
            alignItems: "start"
          },
          children: [
            jsxRuntimeExports.jsx(Card, {
              title: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0441\u0432\u0435\u0440\u043A\u0438",
              style: {
                borderRadius: 16
              },
              children: i.length === 0 && !h ? jsxRuntimeExports.jsx(Empty, {
                description: "\u041F\u0440\u0430\u0432\u0438\u043B \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
              }) : jsxRuntimeExports.jsx(Space$1, {
                direction: "vertical",
                style: {
                  width: "100%"
                },
                children: i.map((te) => {
                  const ne = te.ID || te.id, le = ne === O;
                  return jsxRuntimeExports.jsx(Card, {
                    size: "small",
                    hoverable: true,
                    onClick: () => f(te),
                    style: {
                      borderRadius: 12,
                      borderColor: le ? "#eb2525" : void 0,
                      background: le ? "#fff7f7" : "#fff"
                    },
                    children: jsxRuntimeExports.jsxs(Space$1, {
                      direction: "vertical",
                      size: 2,
                      style: {
                        width: "100%"
                      },
                      children: [
                        jsxRuntimeExports.jsxs(Space$1, {
                          style: {
                            justifyContent: "space-between",
                            width: "100%"
                          },
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: te.name
                            }),
                            jsxRuntimeExports.jsx(Popconfirm, {
                              title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E?",
                              okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                              cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                              onConfirm: () => _(te),
                              children: jsxRuntimeExports.jsx(Button$2, {
                                size: "small",
                                danger: true,
                                type: "text",
                                icon: jsxRuntimeExports.jsx(Trash2, {
                                  size: 15
                                }),
                                onClick: (ce) => ce.stopPropagation()
                              })
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs(Text$6, {
                          type: "secondary",
                          children: [
                            "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B: ",
                            te.terminal_id
                          ]
                        }),
                        jsxRuntimeExports.jsxs(Text$6, {
                          type: "secondary",
                          children: [
                            "\u0421\u0447\u0435\u0442: ",
                            te.account_number
                          ]
                        })
                      ]
                    })
                  }, ne);
                })
              })
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              direction: "vertical",
              size: 20,
              style: {
                width: "100%"
              },
              children: [
                jsxRuntimeExports.jsxs(Card, {
                  title: jsxRuntimeExports.jsxs(Space$1, {
                    children: [
                      jsxRuntimeExports.jsx(FileSpreadsheet, {
                        size: 18
                      }),
                      " \u0417\u0430\u043F\u0443\u0441\u043A \u0441\u0432\u0435\u0440\u043A\u0438"
                    ]
                  }),
                  style: {
                    borderRadius: 16
                  },
                  children: [
                    jsxRuntimeExports.jsxs(Form$1, {
                      form: w,
                      layout: "inline",
                      onFinish: R,
                      children: [
                        jsxRuntimeExports.jsx(Form$1.Item, {
                          name: "period",
                          label: "\u041F\u0435\u0440\u0438\u043E\u0434",
                          rules: [
                            {
                              required: true,
                              message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0435\u0440\u0438\u043E\u0434"
                            }
                          ],
                          children: jsxRuntimeExports.jsx(DatePicker.RangePicker, {
                            format: "YYYY-MM-DD"
                          })
                        }),
                        jsxRuntimeExports.jsx(Form$1.Item, {
                          children: jsxRuntimeExports.jsx(Button$2, {
                            type: "primary",
                            htmlType: "submit",
                            icon: jsxRuntimeExports.jsx(Search$1, {
                              size: 16
                            }),
                            loading: v,
                            disabled: !d,
                            children: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0441\u0432\u0435\u0440\u043A\u0443"
                          })
                        })
                      ]
                    }),
                    d && jsxRuntimeExports.jsxs(Text$6, {
                      type: "secondary",
                      style: {
                        display: "block",
                        marginTop: 12
                      },
                      children: [
                        "\u0412\u044B\u0431\u0440\u0430\u043D\u043E: ",
                        d.name,
                        " \xB7 ",
                        d.terminal_id,
                        " \xB7 ",
                        d.account_number
                      ]
                    })
                  ]
                }),
                p && jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(160px, 1fr))",
                    gap: 16
                  },
                  children: [
                    jsxRuntimeExports.jsx(Card, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0412\u0441\u0435\u0433\u043E \u0441\u0442\u0440\u043E\u043A",
                        value: p.total || 0
                      })
                    }),
                    jsxRuntimeExports.jsx(Card, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0412\u043E\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
                        value: p.reimbursed || 0,
                        valueStyle: {
                          color: "#159947"
                        }
                      })
                    }),
                    jsxRuntimeExports.jsx(Card, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u041D\u0435\u0442 \u0432\u043E\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F",
                        value: p.not_reimbursed || 0,
                        valueStyle: {
                          color: "#cf1322"
                        }
                      })
                    }),
                    jsxRuntimeExports.jsx(Card, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433\u0435",
                        value: p.processing_match_count || 0
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Card, {
                  title: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u0432\u0435\u0440\u043A\u0438",
                  style: {
                    borderRadius: 16
                  },
                  extra: jsxRuntimeExports.jsx(Input$1.Search, {
                    placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430\u043C...",
                    allowClear: true,
                    onChange: (te) => T(te.target.value),
                    style: {
                      width: 300
                    }
                  }),
                  children: jsxRuntimeExports.jsx(ForwardTable, {
                    rowKey: (te, ne) => `${te.rrn || "no-rrn"}-${ne}`,
                    dataSource: q,
                    columns: Y,
                    loading: v,
                    scroll: {
                      x: 1500
                    },
                    pagination: {
                      pageSize: 20,
                      showSizeChanger: true
                    }
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0441\u0432\u0435\u0440\u043A\u0438",
          open: b,
          onCancel: () => E(false),
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: () => j.submit(),
          destroyOnClose: true,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: j,
            layout: "vertical",
            onFinish: C,
            children: [
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "name",
                label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
                rules: [
                  {
                    required: true,
                    message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: \u041E\u0421\u041E\u041D M1000001"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "terminal_id",
                label: "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B",
                rules: [
                  {
                    required: true,
                    message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  placeholder: "M1000001"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "account_number",
                label: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430",
                rules: [
                  {
                    required: true,
                    message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  placeholder: "17507972090808713010"
                })
              })
            ]
          })
        })
      ]
    });
  };
}
