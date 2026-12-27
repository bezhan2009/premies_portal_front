// Recovered from the production release. Shared dependencies are bound once.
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
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState([]), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, D] = reactExports.useState(null), [T, O] = reactExports.useState(true), [M, H] = reactExports.useState({
      client_code: "",
      type_of_deposit: "",
      accrued_account: "",
      withdraw_account: "",
      sum_of_deposit: "",
      deposit_currency: "",
      deposit_term_month: ""
    }), Y = useNavigate(), ee = reactExports.useCallback(async (ce = null, oe = false) => {
      var _a;
      try {
        v(true);
        const pe = "http://10.65.10.20:7878";
        let ue = new URLSearchParams();
        ce && ue.append("after", ce), (i == null ? void 0 : i.month) && ue.append("month", i == null ? void 0 : i.month), (i == null ? void 0 : i.year) && ue.append("year", i == null ? void 0 : i.year), (i == null ? void 0 : i.status) && ue.append("status_id", i == null ? void 0 : i.status);
        const le = `${pe}/deposits${w ? "/archive" : ""}${ue.toString() ? `?${ue.toString()}` : ""}`, ge = await (await fetch(le, { headers: { Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` } })).json();
        h(oe ? ge : (be) => [
          ...be,
          ...ge
        ]), D((_a = ge == null ? void 0 : ge[(ge == null ? void 0 : ge.length) - 1]) == null ? void 0 : _a.ID), O(false);
      } catch (pe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", pe);
      } finally {
        v(false), O(false);
      }
    }, [
      w,
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status
    ]), ne = (ce, oe) => {
      H((pe) => ({
        ...pe,
        [ce]: oe
      }));
    }, ie = (ce) => Array.isArray(ce) ? ce.filter((oe) => Object.entries(M).every(([pe, ue]) => {
      if (!ue) return true;
      const le = oe[pe];
      return le == null ? false : String(le).toLowerCase().includes(String(ue).toLowerCase());
    })) : [], se = async (ce) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C?")) try {
        await apiClientApplicationDipozit.delete(`/deposits/${ce}`), ee(null, true);
      } catch (pe) {
        console.error(pe);
      }
    }, fe = async () => {
      try {
        const ce = "http://10.65.10.20:7575", oe = localStorage.getItem("access_token"), pe = await fetch(`${ce}/automation/deposits`, {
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
        const ue = await pe.blob(), le = window.URL.createObjectURL(ue), ve = document.createElement("a");
        ve.href = le, ve.download = "\u041E\u0442\u0447\u0435\u0442_\u0434\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0432.xlsx", document.body.appendChild(ve), ve.click(), ve.remove(), window.URL.revokeObjectURL(le);
      } catch (ce) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", ce);
      }
    }, de = (ce) => {
      const oe = ce.target;
      !T && !g && R !== void 0 && oe.scrollHeight - (oe.scrollTop + oe.clientHeight) < 1 && O(true);
    }, he = ie(m);
    reactExports.useEffect(() => {
      ee(null, true);
    }, [
      w,
      ee
    ]), reactExports.useEffect(() => {
      ee(null, true);
    }, [
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status,
      ee
    ]), reactExports.useEffect(() => {
      T && R !== void 0 && !g && ee(R);
    }, [
      T,
      R,
      ee,
      g
    ]), reactExports.useEffect(() => {
      (i.month || i.month === "") && localStorage.setItem("month", i.month), (i.year || i.year === "") && localStorage.setItem("year", i.year);
    }, [
      i
    ]), reactExports.useEffect(() => {
      const ce = localStorage.getItem("month"), oe = localStorage.getItem("year");
      ce && d("month", ce), oe && d("year", oe);
    }, [
      d
    ]);
    const Ae = (ce) => ce ? new Date(ce).toLocaleString() : "";
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "applications-list content-page daily-deposit-applications",
          children: jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "my-applications-header",
                children: [
                  jsxRuntimeExports.jsx(Select, {
                    id: "status",
                    value: i == null ? void 0 : i.status,
                    onChange: (ce) => d("status", ce),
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
                      const ce = !C;
                      _(ce), p(ce ? he.map((oe) => oe.ID) : []);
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
                    onChange: (ce) => ne("client_code", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
                    onChange: (ce) => ne("type_of_deposit", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                    onChange: (ce) => ne("accrued_account", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                    onChange: (ce) => ne("withdraw_account", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0421\u0443\u043C\u043C\u0430",
                    onChange: (ce) => ne("sum_of_deposit", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0412\u0430\u043B\u044E\u0442\u0430",
                    onChange: (ce) => ne("deposit_currency", ce.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041C\u0435\u0441\u044F\u0446\u044B",
                    onChange: (ce) => ne("deposit_term_month", ce.target.value)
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
                        onChange: (ce) => d("month", ce),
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
                        onChange: (ce) => d("year", ce),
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
                        onChange: (ce) => d("limit", ce),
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
                onScroll: de,
                style: {
                  position: "relative",
                  maxHeight: "70vh",
                  overflowY: "auto"
                },
                children: g && he.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    padding: "2rem"
                  },
                  children: jsxRuntimeExports.jsx(Spinner, {})
                }) : he.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                      children: he.slice(0, (i == null ? void 0 : i.limit) || he.length).map((ce) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              className: "custom-checkbox",
                              checked: f.includes(ce.ID),
                              onChange: (oe) => {
                                oe.target.checked ? p([
                                  ...f,
                                  ce.ID
                                ]) : p(f.filter((pe) => pe !== ce.ID));
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.ID
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.client_code || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.type_of_deposit || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.accrued_account || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.withdraw_account || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.sum_of_deposit || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.deposit_currency || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce.deposit_term_month || "\u2014"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: Ae(ce.CreatedAt)
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: Ae(ce.UpdatedAt)
                          }),
                          jsxRuntimeExports.jsxs("td", {
                            className: "active-table",
                            children: [
                              jsxRuntimeExports.jsx(AiFillEdit, {
                                onClick: () => Y(`/agent/dipozit/card/${ce.ID}`),
                                style: {
                                  fontSize: 35,
                                  color: "var(--primary-color)",
                                  cursor: "pointer",
                                  marginBottom: "10px"
                                }
                              }),
                              jsxRuntimeExports.jsx(AiFillDelete, {
                                onClick: () => se(ce.ID),
                                style: {
                                  fontSize: 35,
                                  color: "var(--primary-color)",
                                  cursor: "pointer"
                                }
                              })
                            ]
                          })
                        ]
                      }, ce.ID))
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
