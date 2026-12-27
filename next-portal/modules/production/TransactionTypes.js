// Recovered from the production release. Shared dependencies are bound once.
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
        const ie = ((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (ne == null ? void 0 : ne.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${ie}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", ne);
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
        const ie = ((_b = (_a = ne == null ? void 0 : ne.response) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || (ne == null ? void 0 : ne.message) || "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438";
        y$1.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${ie}`), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", ne);
      } finally {
        m(false);
      }
    }, D = (ee, ne) => {
      E((ie) => ({
        ...ie,
        [ee]: ne
      }));
    }, T = async () => {
      try {
        const ee = await getTransactions();
        g(ee.data.map((ne) => ({
          type: String(ne.type),
          name: ne.name,
          number: String(ne.number),
          id: String(ne.id)
        })));
      } catch (ee) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438:", ee);
      }
    }, M = ((ee, ne) => Array.isArray(ee) ? ee.filter((ie) => {
      var _a, _b, _c, _d;
      return ((_a = ie == null ? void 0 : ie.type) == null ? void 0 : _a.includes((ne == null ? void 0 : ne.type) || "")) && ((_b = ie == null ? void 0 : ie.name) == null ? void 0 : _b.includes((ne == null ? void 0 : ne.name) || "")) && ((_c = ie == null ? void 0 : ie.number) == null ? void 0 : _c.includes((ne == null ? void 0 : ne.number) || "")) && ((_d = ie == null ? void 0 : ie.id) == null ? void 0 : _d.includes((ne == null ? void 0 : ne.id) || ""));
    }) : [])(h, b), H = (ee) => {
      j === ee ? C((ne) => ne === "asc" ? "desc" : "asc") : (w(ee), C("asc"));
    }, Y = reactExports.useMemo(() => {
      const ee = [
        ...M
      ];
      return ee.sort((ne, ie) => {
        const se = ne[j], fe = ie[j];
        if (se == null && fe == null) return 0;
        if (se == null) return 1;
        if (fe == null) return -1;
        const de = String(se).localeCompare(String(fe), "ru", {
          numeric: true
        });
        return S === "asc" ? de : -de;
      }), ee;
    }, [
      M,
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
                  onChange: (ee) => D("type", ee.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                  value: b.name,
                  onChange: (ee) => D("name", ee.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "\u0412\u0438\u0434 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                  value: b.number,
                  onChange: (ee) => D("number", ee.target.value)
                }),
                jsxRuntimeExports.jsx("input", {
                  placeholder: "id",
                  value: b.id,
                  onChange: (ee) => D("id", ee.target.value)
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
                        ].map((ee) => jsxRuntimeExports.jsxs("th", {
                          className: "sort-th",
                          onClick: () => H(ee.key),
                          children: [
                            jsxRuntimeExports.jsx("span", {
                              children: ee.label
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: "sort-icon",
                              children: j === ee.key ? S === "asc" ? jsxRuntimeExports.jsx(BsArrowUp, {}) : jsxRuntimeExports.jsx(BsArrowDown, {}) : jsxRuntimeExports.jsx(BsArrowDownUp, {
                                className: "sort-icon--idle"
                              })
                            })
                          ]
                        }, ee.key))
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: Y.map((ee, ne) => {
                        var _a, _b;
                        return jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("td", {
                              children: ee.type
                            }),
                            jsxRuntimeExports.jsx("td", {
                              onClick: () => {
                                A({
                                  type: "name",
                                  id: ee.id
                                }), d("type", ee.type), d("number", ee.number), d("id", ee.id);
                              },
                              children: (v == null ? void 0 : v.type) === "name" && (v == null ? void 0 : v.id) === ee.id ? jsxRuntimeExports.jsx(Input, {
                                type: "text",
                                defValue: (i == null ? void 0 : i.name) || ee.name,
                                onChange: (ie) => d("name", ie),
                                value: (_a = v == null ? void 0 : v.user) == null ? void 0 : _a.name,
                                onEnter: _
                              }) : ee.name
                            }),
                            jsxRuntimeExports.jsx("td", {
                              onClick: () => {
                                A({
                                  type: "number",
                                  id: ee.id
                                }), d("type", ee.type), d("name", ee.name), d("id", ee.id);
                              },
                              children: (v == null ? void 0 : v.type) === "number" && (v == null ? void 0 : v.id) === ee.id ? jsxRuntimeExports.jsx(Select, {
                                onChange: (ie) => d("number", ie),
                                value: (i == null ? void 0 : i.number) || ee.number,
                                onEnter: () => R(),
                                options: transactionTypes
                              }) : (_b = transactionTypes.find((ie) => ie.value == (ee == null ? void 0 : ee.number))) == null ? void 0 : _b.label
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: ee.id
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
