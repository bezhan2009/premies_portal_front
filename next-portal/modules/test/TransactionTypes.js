// Recovered from the test release. Shared dependencies are bound once.
export default function bindTransactionTypes({
  BsArrowDown,
  BsArrowDownUp,
  BsArrowUp,
  Input,
  Select,
  ValidData$1,
  getTransactions,
  jsxRuntimeExports,
  putTransactions,
  putTransactionsNumber,
  reactExports,
  tableDataDef,
  transactionTypes,
  useFormStore,
  y$1
}) {
  return function TransactionTypes() {
    const { data: i, errors: u, setData: d, validate: f } = useFormStore(), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(tableDataDef), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState({
      type: "",
      name: "",
      number: "",
      id: ""
    }), [j, w] = reactExports.useState("id"), [S, C] = reactExports.useState("asc"), _ = async () => {
      var _a, _b;
      if (!f(ValidData$1)) {
        y$1.error("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E!");
        return;
      }
      m(true);
      try {
        const ne = await putTransactions(i);
        (ne.status === 200 || ne.status === 201) && (y$1.success("\u041D\u043E\u043C\u0435\u0440 \u0442\u0438\u043F\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D!"), A(null), T());
      } catch (ne) {
        const le = ((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (ne == null ? void 0 : ne.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${le}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", ne);
      } finally {
        m(false);
      }
    }, R = async () => {
      var _a, _b;
      if (!f(ValidData$1)) {
        y$1.error("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E!");
        return;
      }
      m(true);
      try {
        const ne = await putTransactionsNumber(i);
        (ne.status === 200 || ne.status === 201) && (y$1.success("\u041D\u043E\u043C\u0435\u0440 \u0442\u0438\u043F\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D!"), A(null), T());
      } catch (ne) {
        const le = ((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (ne == null ? void 0 : ne.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${le}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", ne);
      } finally {
        m(false);
      }
    }, M = (te, ne) => {
      E((le) => ({
        ...le,
        [te]: ne
      }));
    }, T = async () => {
      try {
        const te = await getTransactions();
        g(te.data.map((ne) => ({
          type: String(ne.type),
          name: ne.name,
          number: String(ne.number),
          id: String(ne.id)
        })));
      } catch (te) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", te);
      }
    }, O = ((te, ne) => Array.isArray(te) ? te.filter((le) => {
      var _a, _b, _c, _d;
      return ((_a = le == null ? void 0 : le.type) == null ? void 0 : _a.includes((ne == null ? void 0 : ne.type) || "")) && ((_b = le == null ? void 0 : le.name) == null ? void 0 : _b.includes((ne == null ? void 0 : ne.name) || "")) && ((_c = le == null ? void 0 : le.number) == null ? void 0 : _c.includes((ne == null ? void 0 : ne.number) || "")) && ((_d = le == null ? void 0 : le.id) == null ? void 0 : _d.includes((ne == null ? void 0 : ne.id) || ""));
    }) : [])(h, b), q = (te) => {
      j === te ? C((ne) => ne === "asc" ? "desc" : "asc") : (w(te), C("asc"));
    }, Y = reactExports.useMemo(() => {
      const te = [
        ...O
      ];
      return te.sort((ne, le) => {
        const ce = ne[j], fe = le[j];
        if (ce == null && fe == null) return 0;
        if (ce == null) return 1;
        if (fe == null) return -1;
        const ue = String(ce).localeCompare(String(fe), "ru", {
          numeric: true
        });
        return S === "asc" ? ue : -ue;
      }), te;
    }, [
      O,
      j,
      S
    ]);
    return reactExports.useEffect(() => {
      T();
    }, []), console.log("data", i), jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsx("div", {
        className: "my-applications content-page",
        children: jsxRuntimeExports.jsxs("main", {
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "filters animate-slideIn",
              children: [
                jsxRuntimeExports.jsx("input", {
                  placeholder: "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438",
                  value: b.type,
                  onChange: (te) => M("type", te.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                  value: b.name,
                  onChange: (te) => M("name", te.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "\u0412\u0438\u0434 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                  value: b.number,
                  onChange: (te) => M("number", te.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "id",
                  value: b.id,
                  onChange: (te) => M("id", te.target.value)
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "my-applications-content",
              children: jsxRuntimeExports.jsx("div", {
                className: "sort-table-scroll",
                children: jsxRuntimeExports.jsxs("table", {
                  className: "sort-table",
                  children: [
                    jsxRuntimeExports.jsx("thead", {
                      children: jsxRuntimeExports.jsx("tr", {
                        children: [
                          {
                            key: "type",
                            label: "\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438"
                          },
                          {
                            key: "name",
                            label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                          },
                          {
                            key: "number",
                            label: "\u0412\u0438\u0434 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
                          },
                          {
                            key: "id",
                            label: "id"
                          }
                        ].map((te) => jsxRuntimeExports.jsxs("th", {
                          className: "sort-th",
                          onClick: () => q(te.key),
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: te.label
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: "sort-icon",
                              children: j === te.key ? S === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                className: "sort-icon--idle"
                              })
                            })
                          ]
                        }, te.key))
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: Y.map((te, ne) => {
                        var _a, _b;
                        return jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("td", {
                              children: te.type
                            }),
                            jsxRuntimeExports.jsx("td", {
                              onClick: () => {
                                A({
                                  type: "name",
                                  id: te.id
                                }), d("type", te.type), d("number", te.number), d("id", te.id);
                              },
                              children: (v == null ? void 0 : v.type) === "name" && (v == null ? void 0 : v.id) === te.id ? jsxRuntimeExports.jsx(Input, {
                                type: "text",
                                defValue: (i == null ? void 0 : i.name) || te.name,
                                onChange: (le) => d("name", le),
                                value: (_a = v == null ? void 0 : v.user) == null ? void 0 : _a.name,
                                onEnter: _
                              }) : te.name
                            }),
                            jsxRuntimeExports.jsx("td", {
                              onClick: () => {
                                A({
                                  type: "number",
                                  id: te.id
                                }), d("type", te.type), d("name", te.name), d("id", te.id);
                              },
                              children: (v == null ? void 0 : v.type) === "number" && (v == null ? void 0 : v.id) === te.id ? jsxRuntimeExports.jsx(Select, {
                                onChange: (le) => d("number", le),
                                value: (i == null ? void 0 : i.number) || te.number,
                                onEnter: () => R(),
                                options: transactionTypes
                              }) : (_b = transactionTypes.find((le) => le.value == (te == null ? void 0 : te.number))) == null ? void 0 : _b.label
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: te.id
                            }),
                            (v == null ? void 0 : v.type) ? jsxRuntimeExports.jsx("td", {
                              children: jsxRuntimeExports.jsxs("button", {
                                className: "button-edit-roles",
                                onClick: () => {
                                  (v == null ? void 0 : v.type) === "number" ? R() : _();
                                },
                                children: [
                                  "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
                                  " "
                                ]
                              })
                            }) : ""
                          ]
                        }, ne);
                      })
                    })
                  ]
                })
              })
            })
          ]
        })
      })
    });
  };
}
