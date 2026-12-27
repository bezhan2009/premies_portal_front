// Recovered from the test release. Shared dependencies are bound once.
export default function bindTerminalNames({
  Button$2,
  Input$1,
  RefIcon$C,
  RefIcon$o,
  Space$1,
  Spinner,
  Table,
  ValidData,
  deleteTerminalNames,
  getCurrencyCode$1,
  getTerminalNames,
  jsxRuntimeExports,
  postTerminalNames,
  putTerminalNames,
  reactExports,
  useFormStore,
  y$1
}) {
  return function TerminalNames() {
    const { data: i, errors: u, setData: d, validate: f } = useFormStore(), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState({
      transactionType: "",
      description: "",
      atmId: "",
      id: "",
      currency: ""
    }), j = async () => {
      var _a, _b;
      if (!f(ValidData)) {
        y$1.error("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E!");
        return;
      }
      m(true);
      try {
        const O = {
          ...i,
          currency: i.currency || null
        }, q = await putTerminalNames(O);
        (q.status === 200 || q.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D!"), A(null), _());
      } catch (O) {
        const q = ((_b = (_a = O == null ? void 0 : O.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (O == null ? void 0 : O.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${q}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", O);
      } finally {
        m(false);
      }
    }, w = async () => {
      var _a, _b;
      if (!b.transactionType || !b.description || !b.atmId) {
        y$1.error("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438, \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 ATM ID!");
        return;
      }
      m(true);
      try {
        const D = {
          ...b,
          currency: b.currency || null
        }, O = await postTerminalNames(D);
        (O.status === 200 || O.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D!"), A(null), E({
          transactionType: "",
          description: "",
          atmId: "",
          id: "",
          currency: ""
        }), _());
      } catch (D) {
        const O = ((_b = (_a = D == null ? void 0 : D.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (D == null ? void 0 : D.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${O}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438:", D);
      } finally {
        m(false);
      }
    }, S = async (D) => {
      var _a, _b;
      m(true);
      try {
        const O = await deleteTerminalNames(D);
        (O.status === 200 || O.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0451\u043D!"), A(null), _());
      } catch (O) {
        const q = ((_b = (_a = O == null ? void 0 : O.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (O == null ? void 0 : O.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${q}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438:", O);
      } finally {
        m(false);
      }
    }, C = (D, O) => {
      E((q) => ({
        ...q,
        [D]: O
      }));
    }, _ = async () => {
      m(true);
      try {
        const D = await getTerminalNames();
        g(D.data.map((O) => ({
          transactionType: String(O.transactionType),
          description: O.description,
          atmId: String(O.atmId),
          id: String(O.id),
          currency: O.currency ? String(O.currency) : null
        })));
      } catch (D) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445:", D), y$1.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435");
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      _();
    }, []);
    const R = (D) => D ? `${getCurrencyCode$1(D)} (${D})` : "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430", M = (D, O) => ({
      filterDropdown: ({ setSelectedKeys: q, selectedKeys: Y, confirm: te, clearFilters: ne }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${O}`,
            value: Y[0],
            onChange: (le) => q(le.target.value ? [
              le.target.value
            ] : []),
            onPressEnter: () => te(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => te(),
                icon: jsxRuntimeExports.jsx(RefIcon$C, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => ne(),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u0421\u0431\u0440\u043E\u0441"
              })
            ]
          })
        ]
      }),
      filterIcon: (q) => jsxRuntimeExports.jsx(RefIcon$C, {
        style: {
          color: q ? "#1890ff" : void 0
        }
      }),
      onFilter: (q, Y) => Y[D] ? D === "currency" ? R(Y[D]).toLowerCase().includes(q.toLowerCase()) : Y[D].toString().toLowerCase().includes(q.toLowerCase()) : false
    }), T = reactExports.useMemo(() => [
      {
        title: "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
        dataIndex: "transactionType",
        key: "transactionType",
        sorter: (D, O) => String(D.transactionType).localeCompare(String(O.transactionType), "ru", {
          numeric: true
        }),
        ...M("transactionType", "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"),
        render: (D, O) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === O.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.transactionType) || "",
          onChange: (q) => d("transactionType", q.target.value),
          onPressEnter: j
        }) : D
      },
      {
        title: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
        dataIndex: "description",
        key: "description",
        sorter: (D, O) => D.description.localeCompare(O.description, "ru"),
        ...M("description", "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435"),
        render: (D, O) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === O.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.description) || "",
          onChange: (q) => d("description", q.target.value),
          onPressEnter: j
        }) : jsxRuntimeExports.jsx("span", {
          onClick: () => {
            A({
              type: "update",
              id: O.id
            }), d("transactionType", O.transactionType), d("description", O.description), d("atmId", O.atmId), d("id", O.id), d("currency", O.currency || "");
          },
          style: {
            cursor: "pointer",
            textDecoration: "underline"
          },
          children: D
        })
      },
      {
        title: "ATM ID",
        dataIndex: "atmId",
        key: "atmId",
        sorter: (D, O) => D.atmId.localeCompare(O.atmId, "ru", {
          numeric: true
        }),
        ...M("atmId", "ATM ID"),
        render: (D, O) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === O.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.atmId) || "",
          onChange: (q) => d("atmId", q.target.value),
          onPressEnter: j
        }) : D
      },
      {
        title: "\u0412\u0430\u043B\u044E\u0442\u0430",
        dataIndex: "currency",
        key: "currency",
        sorter: (D, O) => String(D.currency || "").localeCompare(String(O.currency || ""), "ru", {
          numeric: true
        }),
        ...M("currency", "\u0412\u0430\u043B\u044E\u0442\u0430"),
        render: (D, O) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === O.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.currency) || "",
          onChange: (q) => d("currency", q.target.value),
          onPressEnter: j,
          placeholder: "\u041A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 643)"
        }) : R(D)
      },
      {
        title: "id",
        dataIndex: "id",
        key: "id",
        sorter: (D, O) => String(D.id).localeCompare(String(O.id), "ru", {
          numeric: true
        }),
        ...M("id", "id")
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        render: (D, O) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === O.id ? jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              type: "primary",
              size: "small",
              onClick: j,
              loading: p,
              children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              size: "small",
              onClick: () => A(null),
              children: "\u041E\u0442\u043C\u0435\u043D\u0430"
            })
          ]
        }) : jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              size: "small",
              onClick: () => {
                A({
                  type: "update",
                  id: O.id
                }), d("transactionType", O.transactionType), d("description", O.description), d("atmId", O.atmId), d("id", O.id), d("currency", O.currency || "");
              },
              children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              danger: true,
              size: "small",
              onClick: () => {
                window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0443 \u0437\u0430\u043F\u0438\u0441\u044C?") && S(O.id);
              },
              loading: p,
              children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
            })
          ]
        })
      }
    ], [
      v,
      i,
      p
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [
            jsxRuntimeExports.jsx("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "16px"
              },
              children: jsxRuntimeExports.jsx("h2", {
                style: {
                  margin: 0
                },
                children: "\u0418\u043C\u0435\u043D\u0430 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u043E\u0432"
              })
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  onClick: () => {
                    (v == null ? void 0 : v.type) === "create" ? A(null) : (A({
                      type: "create",
                      id: null
                    }), E({
                      transactionType: "",
                      description: "",
                      atmId: "",
                      id: "",
                      currency: ""
                    }));
                  },
                  children: (v == null ? void 0 : v.type) === "create" ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0440\u043C\u0443" : "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefIcon$o, {}),
                  onClick: _,
                  loading: p,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                })
              ]
            })
          ]
        }),
        (v == null ? void 0 : v.type) === "create" && jsxRuntimeExports.jsxs("div", {
          className: "filters animate-slideIn",
          style: {
            margin: "16px",
            padding: "16px",
            backgroundColor: "#f9f9f9",
            borderRadius: "8px",
            border: "1px solid #eee"
          },
          children: [
            jsxRuntimeExports.jsx("h4", {
              style: {
                marginTop: 0,
                marginBottom: "12px"
              },
              children: "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C"
            }),
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "flex-end"
              },
              children: [
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        fontSize: "12px",
                        color: "#666"
                      },
                      children: "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 *"
                    }),
                    jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 774",
                      value: b.transactionType,
                      onChange: (D) => C("transactionType", D.target.value),
                      style: {
                        width: "150px"
                      }
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        fontSize: "12px",
                        color: "#666"
                      },
                      children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 *"
                    }),
                    jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Dushanbe Kassa 1",
                      value: b.description,
                      onChange: (D) => C("description", D.target.value),
                      style: {
                        width: "250px"
                      }
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        fontSize: "12px",
                        color: "#666"
                      },
                      children: "ATM ID *"
                    }),
                    jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: J526026",
                      value: b.atmId,
                      onChange: (D) => C("atmId", D.target.value),
                      style: {
                        width: "150px"
                      }
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        fontSize: "12px",
                        color: "#666"
                      },
                      children: "\u0412\u0430\u043B\u044E\u0442\u0430 (\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0439 \u043A\u043E\u0434)"
                    }),
                    jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 972",
                      value: b.currency,
                      onChange: (D) => C("currency", D.target.value),
                      style: {
                        width: "150px"
                      }
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs(Space$1, {
                  style: {
                    alignSelf: "flex-end"
                  },
                  children: [
                    jsxRuntimeExports.jsx(Button$2, {
                      type: "primary",
                      onClick: w,
                      loading: p,
                      children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      onClick: () => A(null),
                      children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Table, {
          tableId: "terminal-names-list",
          columns: T,
          dataSource: h,
          rowKey: (D) => D.id,
          loading: {
            spinning: p,
            indicator: jsxRuntimeExports.jsx(Spinner, {
              size: "small"
            })
          },
          pagination: {
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (D) => `\u0412\u0441\u0435\u0433\u043E ${D} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
          },
          bordered: true,
          scroll: {
            x: "max-content"
          },
          locale: {
            emptyText: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
          }
        })
      ]
    });
  };
}
