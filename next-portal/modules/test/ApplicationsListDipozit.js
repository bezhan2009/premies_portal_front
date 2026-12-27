// Recovered from the test release. Shared dependencies are bound once.
export default function bindApplicationsListDipozit({
  AiFillDelete,
  AiFillEdit,
  ImagePreviewModal$1,
  Input,
  Select,
  Spinner,
  apiClientApplicationDipozit,
  jsxRuntimeExports,
  reactExports,
  status,
  useFormStore,
  useNavigate
}) {
  return function ApplicationsListDipozit() {
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState([]), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, M] = reactExports.useState(null), [T, D] = reactExports.useState(true), [O, q] = reactExports.useState({
      client_code: "",
      type_of_deposit: "",
      accrued_account: "",
      withdraw_account: "",
      sum_of_deposit: "",
      deposit_currency: "",
      deposit_term_month: ""
    }), Y = useNavigate(), te = reactExports.useCallback(async (se = null, oe = false) => {
      var _a;
      try {
        v(true);
        const pe = "http://10.65.10.19:7878/";
        let xe = new URLSearchParams();
        se && xe.append("after", se), (i == null ? void 0 : i.month) && xe.append("month", i == null ? void 0 : i.month), (i == null ? void 0 : i.year) && xe.append("year", i == null ? void 0 : i.year), (i == null ? void 0 : i.status) && xe.append("status_id", i == null ? void 0 : i.status);
        const ie = `${pe}deposits${w ? "/archive" : ""}${xe.toString() ? `?${xe.toString()}` : ""}`, Ae = await (await fetch(ie)).json();
        h(oe ? Ae : (ye) => [
          ...ye,
          ...Ae
        ]), M((_a = Ae == null ? void 0 : Ae[(Ae == null ? void 0 : Ae.length) - 1]) == null ? void 0 : _a.ID), D(false);
      } catch (pe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", pe);
      } finally {
        v(false), D(false);
      }
    }, [
      w,
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status
    ]), ne = (se, oe) => {
      q((pe) => ({
        ...pe,
        [se]: oe
      }));
    }, le = (se) => Array.isArray(se) ? se.filter((oe) => Object.entries(O).every(([pe, xe]) => {
      if (!xe) return true;
      const ie = oe[pe];
      return ie == null ? false : String(ie).toLowerCase().includes(String(xe).toLowerCase());
    })) : [], ce = async (se) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C?")) try {
        await apiClientApplicationDipozit.delete(`/deposits/${se}`), te(null, true);
      } catch (pe) {
        console.error(pe);
      }
    }, fe = async () => {
      try {
        const se = "http://10.65.10.19:7575", oe = localStorage.getItem("access_token"), pe = await fetch(`${se}/automation/deposits`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${oe}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            deposits_ids: f
          })
        });
        if (!pe.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0444\u0430\u0439\u043B\u0430");
        const xe = await pe.blob(), ie = window.URL.createObjectURL(xe), be = document.createElement("a");
        be.href = ie, be.download = "\u041E\u0442\u0447\u0435\u0442_\u0434\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0432.xlsx", document.body.appendChild(be), be.click(), be.remove(), window.URL.revokeObjectURL(ie);
      } catch (se) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", se);
      }
    }, ue = (se) => {
      const oe = se.target;
      !T && !g && R !== void 0 && oe.scrollHeight - (oe.scrollTop + oe.clientHeight) < 1 && D(true);
    }, ge = le(m);
    reactExports.useEffect(() => {
      te(null, true);
    }, [
      w,
      te
    ]), reactExports.useEffect(() => {
      te(null, true);
    }, [
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status,
      te
    ]), reactExports.useEffect(() => {
      T && R !== void 0 && !g && te(R);
    }, [
      T,
      R,
      te,
      g
    ]), reactExports.useEffect(() => {
      (i.month || i.month === "") && localStorage.setItem("month", i.month), (i.year || i.year === "") && localStorage.setItem("year", i.year);
    }, [
      i
    ]), reactExports.useEffect(() => {
      const se = localStorage.getItem("month"), oe = localStorage.getItem("year");
      se && d("month", se), oe && d("year", oe);
    }, [
      d
    ]);
    const me = (se) => se ? new Date(se).toLocaleString() : "";
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "applications-list content-page",
          children: jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "my-applications-header",
                children: [
                  jsxRuntimeExports.jsx(Select, {
                    id: "status",
                    value: i == null ? void 0 : i.status,
                    onChange: (se) => d("status", se),
                    options: status,
                    error: u,
                    style: {
                      width: "200px"
                    }
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "Unloading",
                    onClick: fe,
                    children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "filter-toggle",
                    onClick: () => j(!E),
                    children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: w ? "archive-toggle active" : "archive-toggle",
                    onClick: () => S(!w),
                    children: "\u0410\u0440\u0445\u0438\u0432"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: C ? "selectAll-toggle active" : "selectAll-toggle",
                    onClick: () => {
                      const se = !C;
                      _(se), p(se ? ge.map((oe) => oe.ID) : []);
                    },
                    children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                  })
                ]
              }),
              E && jsxRuntimeExports.jsxs("div", {
                className: "filters animate-slideIn",
                children: [
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                    onChange: (se) => ne("client_code", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
                    onChange: (se) => ne("type_of_deposit", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                    onChange: (se) => ne("accrued_account", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                    onChange: (se) => ne("withdraw_account", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0421\u0443\u043C\u043C\u0430",
                    onChange: (se) => ne("sum_of_deposit", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0412\u0430\u043B\u044E\u0442\u0430",
                    onChange: (se) => ne("deposit_currency", se.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041C\u0435\u0441\u044F\u0446\u044B",
                    onChange: (se) => ne("deposit_term_month", se.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "my-applications-sub-header",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043C\u0435\u0441\u044F\u0446\u0430\u043C",
                      jsxRuntimeExports.jsx(Input, {
                        type: "number",
                        onChange: (se) => d("month", se),
                        value: (i == null ? void 0 : i.month) || "",
                        id: "month"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0433\u043E\u0434\u0430\u043C",
                      jsxRuntimeExports.jsx(Input, {
                        type: "number",
                        onChange: (se) => d("year", se),
                        value: (i == null ? void 0 : i.year) || "",
                        id: "year"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
                      jsxRuntimeExports.jsx(Input, {
                        type: "number",
                        onChange: (se) => d("limit", se),
                        value: (i == null ? void 0 : i.limit) || "",
                        id: "limit"
                      }),
                      "\u0437\u0430\u043F\u0438\u0441\u0435\u0439"
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "my-applications-content",
                onScroll: ue,
                style: {
                  position: "relative",
                  maxHeight: "70vh",
                  overflowY: "auto"
                },
                children: g && ge.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    padding: "2rem"
                  },
                  children: jsxRuntimeExports.jsx(Spinner, {})
                }) : ge.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    padding: "2rem",
                    color: "gray"
                  },
                  children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                }) : jsxRuntimeExports.jsxs("table", {
                  className: "sort-table",
                  children: [
                    jsxRuntimeExports.jsx("thead", {
                      children: jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "ID"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u0443\u043C\u043C\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0412\u0430\u043B\u044E\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041C\u0435\u0441\u044F\u0446\u044B"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: ge.slice(0, (i == null ? void 0 : i.limit) || ge.length).map((se) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              className: "custom-checkbox",
                              checked: f.includes(se.ID),
                              onChange: (oe) => {
                                oe.target.checked ? p([
                                  ...f,
                                  se.ID
                                ]) : p(f.filter((pe) => pe !== se.ID));
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.ID
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.client_code || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.type_of_deposit || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.accrued_account || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.withdraw_account || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.sum_of_deposit || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.deposit_currency || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se.deposit_term_month || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: me(se.CreatedAt)
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: me(se.UpdatedAt)
                          }),
                          jsxRuntimeExports.jsxs("td", {
                            className: "active-table",
                            children: [
                              jsxRuntimeExports.jsx(AiFillEdit, {
                                onClick: () => Y(`/agent/dipozit/card/${se.ID}`),
                                style: {
                                  fontSize: 35,
                                  color: "var(--primary-color)",
                                  cursor: "pointer",
                                  marginBottom: "10px"
                                }
                              }),
                              jsxRuntimeExports.jsx(AiFillDelete, {
                                onClick: () => ce(se.ID),
                                style: {
                                  fontSize: 35,
                                  color: "var(--primary-color)",
                                  cursor: "pointer"
                                }
                              })
                            ]
                          })
                        ]
                      }, se.ID))
                    })
                  ]
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(ImagePreviewModal$1, {
          imageUrl: A,
          onClose: () => b(null)
        })
      ]
    });
  };
}
