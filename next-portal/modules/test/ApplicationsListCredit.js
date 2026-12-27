// Recovered from the test release. Shared dependencies are bound once.
export default function bindApplicationsListCredit({
  AiFillDelete,
  AiFillEdit,
  ImagePreviewModal,
  Input,
  Select,
  Spinner,
  apiClientCredit,
  deleteCreditById,
  jsxRuntimeExports,
  reactExports,
  statusCredit,
  useFormStore,
  useNavigate
}) {
  return function ApplicationsListCredit() {
    var _a;
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState([]), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, M] = reactExports.useState(null), [T, D] = reactExports.useState(true), [O, q] = reactExports.useState({
      fullName: "",
      phone: "",
      resident: "",
      card: ""
    }), Y = useNavigate(), te = reactExports.useCallback(async (oe = null, pe = false) => {
      var _a2;
      try {
        v(true);
        const xe = "http://10.65.10.19:7777";
        let ie = new URLSearchParams();
        oe && ie.append("after", oe), (i == null ? void 0 : i.month) && ie.append("month", i == null ? void 0 : i.month), (i == null ? void 0 : i.year) && ie.append("year", i == null ? void 0 : i.year), (i == null ? void 0 : i.status) && ie.append("status_id", i == null ? void 0 : i.status);
        const Ae = await (await fetch(`${xe}/credits${w ? "/archive" : `?${ie.toString()}`}`)).json();
        h(pe ? Ae : (ye) => [
          ...ye,
          ...Ae
        ]), M((_a2 = Ae == null ? void 0 : Ae[(Ae == null ? void 0 : Ae.length) - 1]) == null ? void 0 : _a2.ID), D(false);
      } catch (xe) {
        console.log("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", xe);
      } finally {
        v(false), D(false);
      }
    }, [
      w,
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status
    ]), ne = async () => {
      try {
        const oe = "http://10.65.10.19:7575", pe = localStorage.getItem("access_token"), xe = await fetch(`${oe}/automation/credit`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${pe}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            credit_ids: f
          })
        });
        if (!xe.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0444\u0430\u0439\u043B\u0430");
        const ie = await xe.blob(), be = window.URL.createObjectURL(ie), Ae = document.createElement("a");
        Ae.href = be, Ae.download = "\u041E\u0442\u0447\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A.xlsx", document.body.appendChild(Ae), Ae.click(), Ae.remove(), window.URL.revokeObjectURL(be);
      } catch (oe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", oe);
      }
    }, le = (oe) => {
      const pe = oe.target;
      console.table({
        name: "target",
        scrollHeight: pe.scrollHeight,
        scrollTop: pe.scrollTop,
        clientHeight: pe.clientHeight
      }), T || pe.scrollHeight - (pe.scrollTop + pe.clientHeight) < 1 && D(true);
    }, ce = (oe, pe) => {
      q((xe) => ({
        ...xe,
        [oe]: pe
      }));
    }, fe = (oe) => Array.isArray(oe) && (oe == null ? void 0 : oe.filter((pe) => {
      var _a2, _b, _c, _d, _e, _f, _g;
      return ((_c = (_a2 = `${pe == null ? void 0 : pe.surname} ${pe == null ? void 0 : pe.name} ${pe == null ? void 0 : pe.patronymic}`) == null ? void 0 : _a2.toLowerCase()) == null ? void 0 : _c.includes((_b = O == null ? void 0 : O.fullName) == null ? void 0 : _b.toLowerCase())) && ((_d = pe == null ? void 0 : pe.phone) == null ? void 0 : _d.includes(O == null ? void 0 : O.phone)) && (!(O == null ? void 0 : O.card) || ((_g = (_e = pe == null ? void 0 : pe.card_name) == null ? void 0 : _e.toLowerCase()) == null ? void 0 : _g.includes((_f = O == null ? void 0 : O.card) == null ? void 0 : _f.toLowerCase())));
    }).filter((pe) => {
      var _a2;
      return !((i == null ? void 0 : i.name_filter) && !`${pe == null ? void 0 : pe.surname} ${pe == null ? void 0 : pe.name} ${pe == null ? void 0 : pe.patronymic}`.toLowerCase().includes(i.name_filter.toLowerCase()) || (i == null ? void 0 : i.phone_filter) && !((_a2 = pe == null ? void 0 : pe.phone) == null ? void 0 : _a2.includes(i.phone_filter)));
    })), ue = async (oe) => {
      try {
        await deleteCreditById(oe), setTimeout(() => te(null, true), 200);
      } catch (pe) {
        console.error(pe);
      }
    }, ge = fe(m), me = async (oe) => {
      try {
        await f.map(async (pe) => {
          await apiClientCredit.patch(`/credits/${pe}`, {
            credit_status_id: +oe
          });
        }), d("status", ""), te(null, true), p([]), _(false);
      } catch (pe) {
        console.error(pe);
      }
    };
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
      T && R !== void 0 && te(R);
    }, [
      T,
      R,
      te
    ]), console.log("nextId", R), reactExports.useEffect(() => {
      (i.month || i.month === "") && localStorage.setItem("month", i.month), (i.year || i.year === "") && localStorage.setItem("year", i.year);
    }, [
      i
    ]), reactExports.useEffect(() => {
      const oe = localStorage.getItem("month"), pe = localStorage.getItem("year");
      oe && d("month", oe), pe && d("year", pe);
    }, [
      d
    ]);
    const se = (oe) => oe ? new Date(oe).toLocaleString() : "";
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
                    style: {
                      border: f.length && "4px solid var(--primary-color)"
                    },
                    id: "status",
                    value: i == null ? void 0 : i.status,
                    onChange: (oe) => {
                      f.length ? me(oe) : d("status", oe);
                    },
                    options: statusCredit,
                    error: u
                  }),
                  jsxRuntimeExports.jsx("button", {
                    className: "Unloading",
                    onClick: ne,
                    children: "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043B\u044F \u043A\u0430\u0440\u0442"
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
                      const oe = !C;
                      _(oe), p(oe ? ge.map((pe) => pe.ID) : []);
                    },
                    children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                  })
                ]
              }),
              E && jsxRuntimeExports.jsxs("div", {
                className: "filters animate-slideIn",
                children: [
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0424\u0418\u041E",
                    value: O.fullName,
                    onChange: (oe) => ce("fullName", oe.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                    value: O.phone,
                    onChange: (oe) => ce("phone", oe.target.value)
                  }),
                  jsxRuntimeExports.jsx(Select, {
                    value: O.resident,
                    onChange: (oe) => ce("resident", oe),
                    options: [
                      {
                        value: "",
                        label: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                      },
                      {
                        value: "\u0414\u0430",
                        label: "\u0414\u0430"
                      },
                      {
                        value: "\u041D\u0435\u0442",
                        label: "\u041D\u0435\u0442"
                      }
                    ]
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041A\u0430\u0440\u0442\u0430",
                    value: O.card,
                    onChange: (oe) => ce("card", oe.target.value)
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
                        placeholder: "",
                        onChange: (oe) => d("month", oe),
                        value: i == null ? void 0 : i.month,
                        id: "month"
                      }),
                      " "
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0433\u043E\u0434\u0430\u043C",
                      jsxRuntimeExports.jsx(Input, {
                        type: "number",
                        placeholder: "",
                        onChange: (oe) => d("year", oe),
                        value: i == null ? void 0 : i.year,
                        id: "year"
                      }),
                      " "
                    ]
                  }),
                  g ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                    children: jsxRuntimeExports.jsxs("div", {
                      children: [
                        "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
                        " ",
                        jsxRuntimeExports.jsx(Input, {
                          type: "number",
                          placeholder: "",
                          onChange: (oe) => d("limit", oe),
                          value: i == null ? void 0 : i.limit,
                          id: "limit"
                        }),
                        " ",
                        "\u0437\u0430\u043F\u0438\u0441\u0435\u0439"
                      ]
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "my-applications-content",
                onScroll: le,
                style: {
                  position: "relative"
                },
                children: ge.length === 0 ? jsxRuntimeExports.jsx("div", {
                  style: {
                    textAlign: "center",
                    padding: "2rem",
                    color: "gray"
                  },
                  children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                }) : jsxRuntimeExports.jsxs("table", {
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
                            children: "\u0424\u0418\u041E"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0422\u0438\u043F \u041A\u0430\u0440\u0442\u044B"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0410\u0434\u0440\u0435\u0441"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0418\u041D\u041D"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041F\u043E\u043B"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u043E\u0437\u0434\u0430\u043D\u043E \u0432"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0432"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: ge && ((_a = ge == null ? void 0 : ge.slice(0, (i == null ? void 0 : i.limit) || (ge == null ? void 0 : ge.length))) == null ? void 0 : _a.map((oe, pe) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              className: "custom-checkbox",
                              checked: f.includes(oe.ID),
                              onChange: (xe) => {
                                p(xe.target.checked ? [
                                  ...f,
                                  oe.ID
                                ] : f.filter((ie) => ie !== oe.ID));
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.ID
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: `${oe.surname} ${oe.name} ${oe.patronymic}`
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.phone_number
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.card_type
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.delivery_address
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.inn
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.date_of_birth
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.gender
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.is_resident ? "\u0414\u0430" : "\u041D\u0435\u0442"
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: oe.type_of_certificate
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se(oe.CreatedAt)
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: se(oe.UpdatedAt)
                          }),
                          jsxRuntimeExports.jsxs("td", {
                            className: "active-table",
                            children: [
                              jsxRuntimeExports.jsx(AiFillEdit, {
                                onClick: () => Y(`/agent/credit/${oe.ID}`),
                                style: {
                                  fontSize: 35,
                                  color: "green",
                                  cursor: "pointer",
                                  marginBottom: "10px"
                                }
                              }),
                              jsxRuntimeExports.jsx(AiFillDelete, {
                                onClick: () => ue(oe.ID),
                                style: {
                                  fontSize: 35,
                                  color: "var(--primary-color)",
                                  border: "none",
                                  cursor: "pointer"
                                }
                              })
                            ]
                          })
                        ]
                      }, pe)))
                    })
                  ]
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(ImagePreviewModal, {
          imageUrl: A,
          onClose: () => b(null)
        })
      ]
    });
  };
}
