// Recovered from the test release. Shared dependencies are bound once.
export default function bindAuditLogsPage({
  loadWorkbook,
  Button$2,
  Card,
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
  jsxRuntimeExports,
  reactExports,
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(0), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState({
      current: 1,
      pageSize: 20
    }), M = async (Y = 1, te = 20) => {
      m(true);
      try {
        const ne = {
          size: te,
          from: (Y - 1) * te
        };
        h && (ne.action = h), v && (ne.username = v), b && (ne.client_phone = b), j && (ne.client_inn = j), S && S[0] && S[1] && (ne.startDate = S[0].toISOString(), ne.endDate = S[1].toISOString());
        const le = await apiClient.get("/audit/logs", {
          params: ne
        });
        u(le.data.logs || []), f(le.data.total || 0), R({
          current: Y,
          pageSize: te
        });
      } catch (ne) {
        console.error("Failed to fetch audit logs:", ne);
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      M(1, _.pageSize);
    }, [
      h,
      v,
      b,
      j,
      S
    ]);
    const T = (Y) => {
      M(Y.current, Y.pageSize);
    }, D = [
      {
        title: "\u0412\u0440\u0435\u043C\u044F",
        dataIndex: "timestamp",
        key: "timestamp",
        render: (Y) => new Date(Y).toLocaleString(),
        width: 170
      },
      {
        title: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C (\u0424\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A)",
        dataIndex: "username",
        key: "username",
        render: (Y) => jsxRuntimeExports.jsx(Tag, {
          color: "blue",
          children: jsxRuntimeExports.jsx(UserProfileLink, {
            username: Y,
            displayName: Y
          })
        }),
        width: 180
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
        dataIndex: "action",
        key: "action",
        render: (Y) => {
          let te = "orange";
          return Y.includes("\u041F\u043E\u0438\u0441\u043A") && (te = "cyan"), Y.includes("\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430") && (te = "red"), Y.includes("\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430") && (te = "green"), Y.includes("\u0421\u0431\u0440\u043E\u0441") && (te = "gold"), Y.includes("\u0421\u043C\u0435\u043D\u0430 PIN") && (te = "geekblue"), Y.includes("\u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435") && (te = "purple"), Y.includes("\u041F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0435") && (te = "success"), jsxRuntimeExports.jsx(Tag, {
            color: te,
            children: Y
          });
        },
        width: 220
      },
      {
        title: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        key: "client",
        render: (Y, te) => jsxRuntimeExports.jsxs("div", {
          style: {
            fontSize: "13px"
          },
          children: [
            te.client_name && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0424\u0418\u041E:"
                }),
                " ",
                te.client_name
              ]
            }),
            te.client_phone && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0422\u0435\u043B:"
                }),
                " ",
                te.client_phone
              ]
            }),
            te.client_inn && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0418\u041D\u041D:"
                }),
                " ",
                te.client_inn
              ]
            }),
            !te.client_name && !te.client_phone && !te.client_inn && jsxRuntimeExports.jsx("span", {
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
        render: (Y, te) => jsxRuntimeExports.jsxs("div", {
          style: {
            fontSize: "13px"
          },
          children: [
            te.card_number && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u041A\u0430\u0440\u0442\u0430:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: te.card_number
                })
              ]
            }),
            te.account_number && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0421\u0447\u0435\u0442:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: te.account_number
                })
              ]
            }),
            te.credit_id && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u041A\u0440\u0435\u0434\u0438\u0442 ID:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: te.credit_id
                })
              ]
            }),
            te.deposit_id && jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("b", {
                  children: "\u0414\u0435\u043F\u043E\u0437\u0438\u0442 ID:"
                }),
                " ",
                jsxRuntimeExports.jsx("span", {
                  style: {
                    fontFamily: "monospace"
                  },
                  children: te.deposit_id
                })
              ]
            }),
            !te.card_number && !te.account_number && !te.credit_id && !te.deposit_id && jsxRuntimeExports.jsx("span", {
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
        render: (Y) => jsxRuntimeExports.jsx("div", {
          style: {
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: "13px",
            color: "var(--text-color)",
            background: "rgba(0,0,0,0.02)",
            padding: "6px 8px",
            borderRadius: "4px"
          },
          children: Y
        })
      }
    ], O = () => {
      g(""), A(""), E(""), w(""), C(null);
    }, q = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync} = workbook;
      m(true);
      try {
        const Y = {
          size: 1e4,
          from: 0
        };
        h && (Y.action = h), v && (Y.username = v), b && (Y.client_phone = b), j && (Y.client_inn = j), S && S[0] && S[1] && (Y.startDate = S[0].toISOString(), Y.endDate = S[1].toISOString());
        const ne = (await apiClient.get("/audit/logs", {
          params: Y
        })).data.logs || [];
        if (ne.length === 0) return;
        const le = ne.map((ge) => ({
          \u0412\u0440\u0435\u043C\u044F: new Date(ge.timestamp).toLocaleString(),
          \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C: ge.username,
          \u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435: ge.action,
          "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430": ge.client_name || "-",
          "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043A\u043B\u0438\u0435\u043D\u0442\u0430": ge.client_phone || "-",
          "\u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430": ge.client_inn || "-",
          "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B": ge.card_number || "-",
          "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430": ge.account_number || "-",
          "\u041A\u0440\u0435\u0434\u0438\u0442 ID": ge.credit_id || "-",
          "\u0414\u0435\u043F\u043E\u0437\u0438\u0442 ID": ge.deposit_id || "-",
          \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438: ge.details || "-"
        })), ce = utils$1.json_to_sheet(le), fe = utils$1.book_new();
        utils$1.book_append_sheet(fe, ce, "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439");
        const ue = Object.keys(le[0]).map((ge) => ({
          wch: Math.max(ge.length, ...le.map((me) => String(me[ge] || "").length)) + 2
        }));
        ce["!cols"] = ue, writeFileSync(fe, `audit_logs_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.xlsx`);
      } catch (Y) {
        console.error("Failed to export audit logs:", Y);
      } finally {
        m(false);
      }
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
            jsxRuntimeExports.jsx(Title$6, {
              level: 2,
              children: "\u0416\u0443\u0440\u043D\u0430\u043B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u0444\u0440\u043E\u043D\u0442\u043E\u0432\u0438\u043A\u043E\u0432 (ElasticSearch)"
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(Download, {
                    size: 16
                  }),
                  onClick: q,
                  loading: p,
                  type: "primary",
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefreshCw, {
                    size: 16
                  }),
                  onClick: () => M(_.current, _.pageSize),
                  loading: p,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                })
              ]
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
              jsxRuntimeExports.jsx(Card, {
                title: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B",
                children: jsxRuntimeExports.jsxs(Space$1, {
                  wrap: true,
                  size: [
                    16,
                    16
                  ],
                  children: [
                    jsxRuntimeExports.jsxs(Space$1, {
                      children: [
                        jsxRuntimeExports.jsx(Funnel, {
                          size: 16
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435:"
                        }),
                        jsxRuntimeExports.jsx(Input$1, {
                          placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430",
                          value: h,
                          onChange: (Y) => g(Y.target.value),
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
                          value: v,
                          onChange: (Y) => A(Y.target.value),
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
                          value: b,
                          onChange: (Y) => E(Y.target.value),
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
                          value: j,
                          onChange: (Y) => w(Y.target.value),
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
                          showTime: true,
                          value: S,
                          onChange: C,
                          placeholder: [
                            "\u041D\u0430\u0447\u0430\u043B\u043E",
                            "\u041A\u043E\u043D\u0435\u0446"
                          ]
                        })
                      ]
                    }),
                    (h || v || b || j || S) && jsxRuntimeExports.jsx(Button$2, {
                      type: "link",
                      onClick: O,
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
                  columns: D,
                  loading: p,
                  pagination: {
                    current: _.current,
                    pageSize: _.pageSize,
                    total: d,
                    showSizeChanger: true,
                    showTotal: (Y) => `\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439: ${Y}`
                  },
                  onChange: T,
                  rowKey: (Y, te) => Y.timestamp + Y.username + te
                })
              })
            ]
          })
        })
      ]
    });
  };
}
