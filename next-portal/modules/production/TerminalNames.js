// Recovered from the production release. Shared dependencies are bound once.
export default function bindTerminalNames({
  Button$2,
  Input$1,
  RefIcon$G,
  RefIcon$s,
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
        const M = {
          ...i,
          currency: i.currency || null
        }, H = await putTerminalNames(M);
        (H.status === 200 || H.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D!"), A(null), _());
      } catch (M) {
        const H = ((_b = (_a = M == null ? void 0 : M.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (M == null ? void 0 : M.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${H}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", M);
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
        const O = {
          ...b,
          currency: b.currency || null
        }, M = await postTerminalNames(O);
        (M.status === 200 || M.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D!"), A(null), E({
          transactionType: "",
          description: "",
          atmId: "",
          id: "",
          currency: ""
        }), _());
      } catch (O) {
        const M = ((_b = (_a = O == null ? void 0 : O.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (O == null ? void 0 : O.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${M}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438:", O);
      } finally {
        m(false);
      }
    }, S = async (O) => {
      var _a, _b;
      m(true);
      try {
        const M = await deleteTerminalNames(O);
        (M.status === 200 || M.status === 201) && (y$1.success("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0451\u043D!"), A(null), _());
      } catch (M) {
        const H = ((_b = (_a = M == null ? void 0 : M.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (M == null ? void 0 : M.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${H}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438:", M);
      } finally {
        m(false);
      }
    }, C = (O, M) => {
      E((H) => ({
        ...H,
        [O]: M
      }));
    }, _ = async () => {
      m(true);
      try {
        const O = await getTerminalNames();
        g(O.data.map((M) => ({
          transactionType: String(M.transactionType),
          description: M.description,
          atmId: String(M.atmId),
          id: String(M.id),
          currency: M.currency ? String(M.currency) : null
        })));
      } catch (O) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445:", O), y$1.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435");
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      _();
    }, []);
    const R = (O) => O ? `${getCurrencyCode$1(O)} (${O})` : "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430", D = (O, M) => ({
      filterDropdown: ({ setSelectedKeys: H, selectedKeys: Y, confirm: ee, clearFilters: ne }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${M}`,
            value: Y[0],
            onChange: (ie) => H(ie.target.value ? [
              ie.target.value
            ] : []),
            onPressEnter: () => ee(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => ee(),
                icon: jsxRuntimeExports.jsx(RefIcon$G, {}),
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
      filterIcon: (H) => jsxRuntimeExports.jsx(RefIcon$G, {
        style: {
          color: H ? "#1890ff" : void 0
        }
      }),
      onFilter: (H, Y) => Y[O] ? O === "currency" ? R(Y[O]).toLowerCase().includes(H.toLowerCase()) : Y[O].toString().toLowerCase().includes(H.toLowerCase()) : false
    }), T = reactExports.useMemo(() => [
      {
        title: "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
        dataIndex: "transactionType",
        key: "transactionType",
        sorter: (O, M) => String(O.transactionType).localeCompare(String(M.transactionType), "ru", {
          numeric: true
        }),
        ...D("transactionType", "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"),
        render: (O, M) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === M.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.transactionType) || "",
          onChange: (H) => d("transactionType", H.target.value),
          onPressEnter: j
        }) : O
      },
      {
        title: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
        dataIndex: "description",
        key: "description",
        sorter: (O, M) => O.description.localeCompare(M.description, "ru"),
        ...D("description", "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435"),
        render: (O, M) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === M.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.description) || "",
          onChange: (H) => d("description", H.target.value),
          onPressEnter: j
        }) : jsxRuntimeExports.jsx("span", {
          onClick: () => {
            A({
              type: "update",
              id: M.id
            }), d("transactionType", M.transactionType), d("description", M.description), d("atmId", M.atmId), d("id", M.id), d("currency", M.currency || "");
          },
          style: {
            cursor: "pointer",
            textDecoration: "underline"
          },
          children: O
        })
      },
      {
        title: "ATM ID",
        dataIndex: "atmId",
        key: "atmId",
        sorter: (O, M) => O.atmId.localeCompare(M.atmId, "ru", {
          numeric: true
        }),
        ...D("atmId", "ATM ID"),
        render: (O, M) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === M.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.atmId) || "",
          onChange: (H) => d("atmId", H.target.value),
          onPressEnter: j
        }) : O
      },
      {
        title: "\u0412\u0430\u043B\u044E\u0442\u0430",
        dataIndex: "currency",
        key: "currency",
        sorter: (O, M) => String(O.currency || "").localeCompare(String(M.currency || ""), "ru", {
          numeric: true
        }),
        ...D("currency", "\u0412\u0430\u043B\u044E\u0442\u0430"),
        render: (O, M) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === M.id ? jsxRuntimeExports.jsx(Input$1, {
          value: (i == null ? void 0 : i.currency) || "",
          onChange: (H) => d("currency", H.target.value),
          onPressEnter: j,
          placeholder: "\u041A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 643)"
        }) : R(O)
      },
      {
        title: "id",
        dataIndex: "id",
        key: "id",
        sorter: (O, M) => String(O.id).localeCompare(String(M.id), "ru", {
          numeric: true
        }),
        ...D("id", "id")
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        render: (O, M) => (v == null ? void 0 : v.type) === "update" && (v == null ? void 0 : v.id) === M.id ? jsxRuntimeExports.jsxs(Space$1, {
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
                  id: M.id
                }), d("transactionType", M.transactionType), d("description", M.description), d("atmId", M.atmId), d("id", M.id), d("currency", M.currency || "");
              },
              children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              danger: true,
              size: "small",
              onClick: () => {
                window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0443 \u0437\u0430\u043F\u0438\u0441\u044C?") && S(M.id);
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
                  icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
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
                      onChange: (O) => C("transactionType", O.target.value),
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
                      onChange: (O) => C("description", O.target.value),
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
                      onChange: (O) => C("atmId", O.target.value),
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
                      onChange: (O) => C("currency", O.target.value),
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
          rowKey: (O) => O.id,
          loading: {
            spinning: p,
            indicator: jsxRuntimeExports.jsx(Spinner, {
              size: "small"
            })
          },
          pagination: {
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (O) => `\u0412\u0441\u0435\u0433\u043E ${O} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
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
