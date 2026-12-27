// Recovered from the production release. Shared dependencies are bound once.
export default function bindAuditLogsPage({
  loadWorkbook,
  Alert,
  Button$2,
  Col,
  Download,
  Funnel,
  Input$1,
  RangePicker,
  RefreshCw,
  Row$1,
  Space$1,
  Table,
  Tag,
  Title$6,
  UserProfileLink,
  apiClient,
  auditDateParams,
  auditLogErrorMessage,
  createAuditLogsLoader,
  jsxRuntimeExports,
  reactExports,
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(0), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(null), [D, T] = reactExports.useState({
      current: 1,
      pageSize: 20
    }), O = reactExports.useRef(null);
    O.current || (O.current = createAuditLogsLoader(apiClient));
    const M = async (ie = 1, se = 20) => {
      const fe = {
        size: se,
        from: (ie - 1) * se
      };
      v && (fe.action = v), b && (fe.username = b), j && (fe.client_phone = j), S && (fe.client_inn = S), Object.assign(fe, auditDateParams(_)), await O.current(fe, {
        onStart: () => {
          m(true), g("");
        },
        onSuccess: (de) => {
          u(de.logs || []), f(de.total || 0), T({
            current: ie,
            pageSize: se
          });
        },
        onError: (de) => {
          console.error("Failed to fetch audit logs:", de), u([]), f(0), g(auditLogErrorMessage(de));
        },
        onFinish: () => m(false)
      });
    };
    reactExports.useEffect(() => {
      M(1, D.pageSize);
    }, [
      v,
      b,
      j,
      S,
      _
    ]);
    const H = (ie) => {
      M(ie.current, ie.pageSize);
    }, Y = [
      {
        title: "\u0412\u0440\u0435\u043C\u044F",
        dataIndex: "timestamp",
        key: "timestamp",
        render: (ie) => new Date(ie).toLocaleString(),
        width: 170
      },
      {
        title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C (\u0424\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A)",
        dataIndex: "username",
        key: "username",
        render: (ie) => jsxRuntimeExports.jsx(Tag, {
          color: "blue",
          children: jsxRuntimeExports.jsx(UserProfileLink, {
            username: ie,
            displayName: ie
          })
        }),
        width: 180
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
        dataIndex: "action",
        key: "action",
        render: (ie) => {
          let se = "orange";
          return ie.includes("\u041F\u043E\u0438\u0441\u043A") && (se = "cyan"), ie.includes("\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430") && (se = "red"), ie.includes("\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430") && (se = "green"), ie.includes("\u0421\u0431\u0440\u043E\u0441") && (se = "gold"), ie.includes("\u0421\u043C\u0435\u043D\u0430 PIN") && (se = "geekblue"), ie.includes("\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435") && (se = "purple"), ie.includes("\u041F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0435") && (se = "success"), jsxRuntimeExports.jsx(Tag, {
            color: se,
            children: ie
          });
        },
        width: 220
      },
      {
        title: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        key: "client",
        render: (ie, se) => jsxRuntimeExports.jsxs("div", {
          style: {
            fontSize: "13px"
          },
          children: [
            se.client_name && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0424\u0418\u041E:"
                }),
                " ",
                se.client_name
              ]
            }),
            se.client_phone && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0422\u0435\u043B:"
                }),
                " ",
                se.client_phone
              ]
            }),
            se.client_inn && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0418\u041D\u041D:"
                }),
                " ",
                se.client_inn
              ]
            }),
            !se.client_name && !se.client_phone && !se.client_inn && jsxRuntimeExports.jsx("span", {
              style: {
                color: "#bfbfbf"
              },
              children: "-"
            })
          ]
        }),
        width: 280
      },
      {
        title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u043E\u0431\u044A\u0435\u043A\u0442\u044B",
        key: "objects",
        render: (ie, se) => jsxRuntimeExports.jsxs("div", {
          style: {
            fontSize: "13px"
          },
          children: [
            se.card_number && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u041A\u0430\u0440\u0442\u0430:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: se.card_number
                })
              ]
            }),
            se.account_number && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0421\u0447\u0435\u0442:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: se.account_number
                })
              ]
            }),
            se.credit_id && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u041A\u0440\u0435\u0434\u0438\u0442 ID:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: se.credit_id
                })
              ]
            }),
            se.deposit_id && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0414\u0435\u043F\u043E\u0437\u0438\u0442 ID:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: se.deposit_id
                })
              ]
            }),
            !se.card_number && !se.account_number && !se.credit_id && !se.deposit_id && jsxRuntimeExports.jsx("span", {
              style: {
                color: "#bfbfbf"
              },
              children: "-"
            })
          ]
        }),
        width: 280
      },
      {
        title: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438",
        dataIndex: "details",
        key: "details",
        render: (ie) => jsxRuntimeExports.jsx("div", {
          style: {
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: "13px",
            color: "var(--text-color)",
            background: "rgba(0,0,0,0.02)",
            padding: "6px 8px",
            borderRadius: "4px"
          },
          children: ie
        })
      }
    ], ee = () => {
      A(""), E(""), w(""), C(""), R(null);
    }, ne = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      m(true), g("");
      try {
        const ie = {
          size: 1e4,
          from: 0
        };
        v && (ie.action = v), b && (ie.username = b), j && (ie.client_phone = j), S && (ie.client_inn = S), Object.assign(ie, auditDateParams(_));
        const fe = (await apiClient.get("/audit/logs", {
          params: ie
        })).data.logs || [];
        if (fe.length === 0) return;
        const de = fe.map((oe) => ({
          \u0412\u0440\u0435\u043C\u044F: new Date(oe.timestamp).toLocaleString(),
          \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C: oe.username,
          \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435: oe.action,
          "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430": oe.client_name || "-",
          "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043A\u043B\u0438\u0435\u043D\u0442\u0430": oe.client_phone || "-",
          "\u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430": oe.client_inn || "-",
          "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B": oe.card_number || "-",
          "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430": oe.account_number || "-",
          "\u041A\u0440\u0435\u0434\u0438\u0442 ID": oe.credit_id || "-",
          "\u0414\u0435\u043F\u043E\u0437\u0438\u0442 ID": oe.deposit_id || "-",
          \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438: oe.details || "-"
        })), he = utils$1.json_to_sheet(de), Ae = utils$1.book_new();
        utils$1.book_append_sheet(Ae, he, "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439");
        const ce = Object.keys(de[0]).map((oe) => ({
          wch: Math.max(oe.length, ...de.map((pe) => String(pe[oe] || "").length)) + 2
        }));
        he["!cols"] = ce, writeFileSync(Ae, `audit_logs_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
      } catch (ie) {
        console.error("Failed to export audit logs:", ie), g(auditLogErrorMessage(ie));
      } finally {
        m(false);
      }
    };
    return jsxRuntimeExports.jsxs("div", {
      style: {
        padding: "24px"
      },
      children: [
        jsxRuntimeExports.jsx("div", {
          style: {
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: jsxRuntimeExports.jsx(Title$6, {
            level: 2,
            children: "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u0444\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A\u043E\u0432 (ElasticSearch)"
          })
        }),
        h && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          closable: true,
          message: h,
          onClose: () => g(""),
          style: {
            marginBottom: 16
          }
        }),
        jsxRuntimeExports.jsx(Row$1, {
          gutter: [
            16,
            16
          ],
          children: jsxRuntimeExports.jsx(Col, {
            span: 24,
            children: jsxRuntimeExports.jsx("div", {
              style: {
                marginTop: "16px"
              },
              children: jsxRuntimeExports.jsx(Table, {
                quickSearch: false,
                tableToolbar: (ie) => jsxRuntimeExports.jsxs("div", {
                  className: "frontovik-audit-toolbar",
                  children: [
                    jsxRuntimeExports.jsx("div", {
                      className: "frontovik-audit-filters",
                      children: jsxRuntimeExports.jsxs(Space$1, {
                        wrap: true,
                        size: [
                          16,
                          16
                        ],
                        children: [
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsxs("span", {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6
                                },
                                children: [
                                  jsxRuntimeExports.jsx(Funnel, {
                                    size: 16
                                  }),
                                  "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435:"
                                ]
                              }),
                              jsxRuntimeExports.jsx(Input$1, {
                                placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430",
                                value: v,
                                onChange: (se) => A(se.target.value),
                                style: {
                                  width: 180
                                },
                                allowClear: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                children: "\u0424\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A:"
                              }),
                              jsxRuntimeExports.jsx(Input$1, {
                                placeholder: "\u0418\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F",
                                value: b,
                                onChange: (se) => E(se.target.value),
                                style: {
                                  width: 150
                                },
                                allowClear: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                children: "\u0422\u0435\u043B. \u043A\u043B\u0438\u0435\u043D\u0442\u0430:"
                              }),
                              jsxRuntimeExports.jsx(Input$1, {
                                placeholder: "992XXXXXXXXX",
                                value: j,
                                onChange: (se) => w(se.target.value),
                                style: {
                                  width: 150
                                },
                                allowClear: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                children: "\u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430:"
                              }),
                              jsxRuntimeExports.jsx(Input$1, {
                                placeholder: "\u0418\u041D\u041D",
                                value: S,
                                onChange: (se) => C(se.target.value),
                                style: {
                                  width: 150
                                },
                                allowClear: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Space$1, {
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                children: "\u041F\u0435\u0440\u0438\u043E\u0434:"
                              }),
                              jsxRuntimeExports.jsx(RangePicker, {
                                value: _,
                                onChange: R,
                                placeholder: [
                                  "\u041D\u0430\u0447\u0430\u043B\u043E",
                                  "\u041A\u043E\u043D\u0435\u0446"
                                ]
                              })
                            ]
                          }),
                          (v || b || j || S || _) && jsxRuntimeExports.jsx(Button$2, {
                            type: "link",
                            onClick: ee,
                            children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "frontovik-audit-actions",
                      children: [
                        jsxRuntimeExports.jsxs(Space$1, {
                          children: [
                            jsxRuntimeExports.jsx(Button$2, {
                              icon: jsxRuntimeExports.jsx(Download, {
                                size: 16
                              }),
                              onClick: ne,
                              loading: p,
                              children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                            }),
                            jsxRuntimeExports.jsx(Button$2, {
                              icon: jsxRuntimeExports.jsx(RefreshCw, {
                                size: 16
                              }),
                              onClick: () => M(D.current, D.pageSize),
                              loading: p,
                              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          children: ie
                        })
                      ]
                    })
                  ]
                }),
                dataSource: i,
                columns: Y,
                loading: p,
                pagination: {
                  current: D.current,
                  pageSize: D.pageSize,
                  total: d,
                  showSizeChanger: true,
                  showTotal: (ie) => `\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439: ${ie}`
                },
                onChange: H,
                rowKey: (ie, se) => ie.timestamp + ie.username + se
              })
            })
          })
        })
      ]
    });
  };
}
