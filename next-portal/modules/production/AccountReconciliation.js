// Recovered from the production release. Shared dependencies are bound once.
export default function bindAccountReconciliation({
  Button$2,
  Card$1,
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
        const ee = await apiClient.get("/account-reconciliation/rules"), ne = Array.isArray(ee.data) ? ee.data : [];
        u(ne), !d && ne.length > 0 && f(ne[0]);
      } catch (ee) {
        console.error("Failed to load reconciliation rules:", ee), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0441\u0432\u0435\u0440\u043A\u0438");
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
    const C = async (ee) => {
      var _a, _b;
      try {
        const ne = await apiClient.post("/account-reconciliation/rules", {
          name: ee.name,
          terminal_id: ee.terminal_id,
          account_number: ee.account_number
        });
        staticMethods.success("\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u0432\u0435\u0440\u043A\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u043E"), E(false), j.resetFields(), f(ne.data), await S();
      } catch (ne) {
        console.error("Failed to create reconciliation rule:", ne), staticMethods.error(((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E");
      }
    }, _ = async (ee) => {
      try {
        await apiClient.delete(`/account-reconciliation/rules/${ee.ID || ee.id}`), staticMethods.success("\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u043E"), m(null), f(null), await S();
      } catch (ne) {
        console.error("Failed to delete reconciliation rule:", ne), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E");
      }
    }, R = async (ee) => {
      var _a, _b;
      if (!d) {
        staticMethods.warning("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u0432\u0435\u0440\u043A\u0438");
        return;
      }
      const [ne, ie] = ee.period || [];
      if (!ne || !ie) {
        staticMethods.warning("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u043E\u0442 \u0438 \u0434\u0430\u0442\u0443 \u0434\u043E");
        return;
      }
      A(true);
      try {
        const se = await apiClient.post("/account-reconciliation/run", {
          rule_id: d.ID || d.id,
          from_date: ne.format("YYYY-MM-DD"),
          to_date: ie.format("YYYY-MM-DD")
        });
        m(se.data), staticMethods.success("\u0421\u0432\u0435\u0440\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430");
      } catch (se) {
        console.error("Failed to run reconciliation:", se), staticMethods.error(((_b = (_a = se == null ? void 0 : se.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0441\u0432\u0435\u0440\u043A\u0443");
      } finally {
        A(false);
      }
    }, [D, T] = reactExports.useState(""), O = (p == null ? void 0 : p.rows) || [], M = (d == null ? void 0 : d.ID) || (d == null ? void 0 : d.id), H = reactExports.useMemo(() => {
      if (!D) return O;
      const ee = D.toLowerCase();
      return O.filter((ne) => Object.keys(ne).some((ie) => {
        const se = ne[ie];
        return se != null ? se.toString().toLowerCase().includes(ee) : false;
      }));
    }, [
      O,
      D
    ]), Y = reactExports.useMemo(() => [
      {
        title: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
        dataIndex: "payment_purpose",
        key: "payment_purpose",
        width: 360,
        sorter: (ee, ne) => (ee.payment_purpose || "").localeCompare(ne.payment_purpose || ""),
        render: (ee) => jsxRuntimeExports.jsx(Text$6, {
          style: {
            maxWidth: 340
          },
          ellipsis: {
            tooltip: ee
          },
          children: ee || "\u2014"
        })
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_amount",
        key: "operation_amount",
        width: 140,
        sorter: (ee, ne) => parseFloat(ee.operation_amount || 0) - parseFloat(ne.operation_amount || 0),
        render: (ee) => jsxRuntimeExports.jsx("strong", {
          children: ee || "\u2014"
        })
      },
      {
        title: "\u041F\u043B\u0430\u0442\u0435\u043B\u044C\u0449\u0438\u043A",
        dataIndex: "payer",
        key: "payer",
        width: 220,
        sorter: (ee, ne) => (ee.payer || "").localeCompare(ne.payer || ""),
        render: (ee) => ee || "\u2014"
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_date",
        key: "operation_date",
        width: 140,
        sorter: (ee, ne) => new Date(ee.operation_date || 0) - new Date(ne.operation_date || 0),
        render: (ee) => ee || "\u2014"
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u0432 \u041E\u0421\u041E\u041D",
        dataIndex: "oson_operation_number",
        key: "oson_operation_number",
        width: 170,
        sorter: (ee, ne) => (ee.oson_operation_number || "").localeCompare(ne.oson_operation_number || ""),
        render: (ee) => ee || "\u2014"
      },
      {
        title: "\u0412\u0440\u0435\u043C\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "operation_time",
        key: "operation_time",
        width: 140,
        sorter: (ee, ne) => (ee.operation_time || "").localeCompare(ne.operation_time || ""),
        render: (ee) => ee || "\u2014"
      },
      {
        title: "\u041A\u0430\u0440\u0442\u0430",
        dataIndex: "card",
        key: "card",
        width: 180,
        sorter: (ee, ne) => (ee.card || "").localeCompare(ne.card || ""),
        render: (ee) => ee || "\u2014"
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
        onFilter: (ee, ne) => ne.reimbursement_found === ee,
        sorter: (ee, ne) => ee.reimbursement_found === ne.reimbursement_found ? 0 : ee.reimbursement_found ? -1 : 1,
        render: (ee) => jsxRuntimeExports.jsx(Tag, {
          color: ee ? "green" : "red",
          children: ee ? "\u0414\u0430" : "\u041D\u0435\u0442"
        })
      }
    ], []);
    return jsxRuntimeExports.jsxs("div", {
      className: "daily-reconciliation",
      style: {
        padding: 24,
        background: "#f6f7fb",
        minHeight: "100%"
      },
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "daily-reconciliation__heading",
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
          className: "daily-reconciliation__layout",
          style: {
            display: "grid",
            gridTemplateColumns: "minmax(280px, 360px) 1fr",
            gap: 20,
            alignItems: "start"
          },
          children: [
            jsxRuntimeExports.jsx(Card$1, {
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
                children: i.map((ee) => {
                  const ne = ee.ID || ee.id, ie = ne === M;
                  return jsxRuntimeExports.jsx(Card$1, {
                    size: "small",
                    hoverable: true,
                    onClick: () => f(ee),
                    style: {
                      borderRadius: 12,
                      borderColor: ie ? "#eb2525" : void 0,
                      background: ie ? "#fff7f7" : "#fff"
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
                              children: ee.name
                            }),
                            jsxRuntimeExports.jsx(Popconfirm, {
                              title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u043E?",
                              okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                              cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                              onConfirm: () => _(ee),
                              children: jsxRuntimeExports.jsx(Button$2, {
                                size: "small",
                                danger: true,
                                type: "text",
                                icon: jsxRuntimeExports.jsx(Trash2, {
                                  size: 15
                                }),
                                onClick: (se) => se.stopPropagation()
                              })
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs(Text$6, {
                          type: "secondary",
                          children: [
                            "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u043B: ",
                            ee.terminal_id
                          ]
                        }),
                        jsxRuntimeExports.jsxs(Text$6, {
                          type: "secondary",
                          children: [
                            "\u0421\u0447\u0435\u0442: ",
                            ee.account_number
                          ]
                        })
                      ]
                    })
                  }, ne);
                })
              })
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              className: "daily-reconciliation__results",
              direction: "vertical",
              size: 20,
              style: {
                width: "100%"
              },
              children: [
                jsxRuntimeExports.jsxs(Card$1, {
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
                  className: "daily-reconciliation__stats",
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(160px, 1fr))",
                    gap: 16
                  },
                  children: [
                    jsxRuntimeExports.jsx(Card$1, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0412\u0441\u0435\u0433\u043E \u0441\u0442\u0440\u043E\u043A",
                        value: p.total || 0
                      })
                    }),
                    jsxRuntimeExports.jsx(Card$1, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0412\u043E\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
                        value: p.reimbursed || 0,
                        valueStyle: {
                          color: "#159947"
                        }
                      })
                    }),
                    jsxRuntimeExports.jsx(Card$1, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u041D\u0435\u0442 \u0432\u043E\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F",
                        value: p.not_reimbursed || 0,
                        valueStyle: {
                          color: "#cf1322"
                        }
                      })
                    }),
                    jsxRuntimeExports.jsx(Card$1, {
                      children: jsxRuntimeExports.jsx(Statistic, {
                        title: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u0432 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0438\u043D\u0433\u0435",
                        value: p.processing_match_count || 0
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Card$1, {
                  title: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u0432\u0435\u0440\u043A\u0438",
                  style: {
                    borderRadius: 16
                  },
                  extra: jsxRuntimeExports.jsx(Input$1.Search, {
                    placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430\u043C...",
                    allowClear: true,
                    onChange: (ee) => T(ee.target.value),
                    style: {
                      width: 300
                    }
                  }),
                  children: jsxRuntimeExports.jsx(ForwardTable, {
                    rowKey: (ee, ne) => `${ee.rrn || "no-rrn"}-${ne}`,
                    dataSource: H,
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
