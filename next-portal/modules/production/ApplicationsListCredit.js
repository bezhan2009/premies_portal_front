// Recovered from the production release. Shared dependencies are bound once.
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
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState([]), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, D] = reactExports.useState(null), [T, O] = reactExports.useState(true), [M, H] = reactExports.useState({
      fullName: "",
      phone: "",
      resident: "",
      card: ""
    }), Y = useNavigate(), ee = reactExports.useCallback(async (oe = null, pe = false) => {
      var _a2;
      try {
        v(true);
        const ue = "http://10.65.10.20:7777";
        let le = new URLSearchParams();
        oe && le.append("after", oe), (i == null ? void 0 : i.month) && le.append("month", i == null ? void 0 : i.month), (i == null ? void 0 : i.year) && le.append("year", i == null ? void 0 : i.year), (i == null ? void 0 : i.status) && le.append("status_id", i == null ? void 0 : i.status);
        const ge = await (await fetch(`${ue}/credits${w ? "/archive" : `?${le.toString()}`}`, { headers: { Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` } })).json();
        h(pe ? ge : (be) => [
          ...be,
          ...ge
        ]), D((_a2 = ge == null ? void 0 : ge[(ge == null ? void 0 : ge.length) - 1]) == null ? void 0 : _a2.ID), O(false);
      } catch (ue) {
        console.log("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", ue);
      } finally {
        v(false), O(false);
      }
    }, [
      w,
      i == null ? void 0 : i.month,
      i == null ? void 0 : i.year,
      i == null ? void 0 : i.status
    ]), ne = async () => {
      try {
        const oe = "http://10.65.10.20:7575", pe = localStorage.getItem("access_token"), ue = await fetch(`${oe}/automation/credit`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${pe}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            credit_ids: f
          })
        });
        if (!ue.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0444\u0430\u0439\u043B\u0430");
        const le = await ue.blob(), ve = window.URL.createObjectURL(le), ge = document.createElement("a");
        ge.href = ve, ge.download = "\u041E\u0442\u0447\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A.xlsx", document.body.appendChild(ge), ge.click(), ge.remove(), window.URL.revokeObjectURL(ve);
      } catch (oe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", oe);
      }
    }, ie = (oe) => {
      const pe = oe.target;
      console.table({
        name: "target",
        scrollHeight: pe.scrollHeight,
        scrollTop: pe.scrollTop,
        clientHeight: pe.clientHeight
      }), T || pe.scrollHeight - (pe.scrollTop + pe.clientHeight) < 1 && O(true);
    }, se = (oe, pe) => {
      H((ue) => ({
        ...ue,
        [oe]: pe
      }));
    }, fe = (oe) => Array.isArray(oe) && (oe == null ? void 0 : oe.filter((pe) => {
      var _a2, _b, _c, _d, _e, _f, _g;
      return ((_c = (_a2 = `${pe == null ? void 0 : pe.surname} ${pe == null ? void 0 : pe.name} ${pe == null ? void 0 : pe.patronymic}`) == null ? void 0 : _a2.toLowerCase()) == null ? void 0 : _c.includes((_b = M == null ? void 0 : M.fullName) == null ? void 0 : _b.toLowerCase())) && ((_d = pe == null ? void 0 : pe.phone) == null ? void 0 : _d.includes(M == null ? void 0 : M.phone)) && (!(M == null ? void 0 : M.card) || ((_g = (_e = pe == null ? void 0 : pe.card_name) == null ? void 0 : _e.toLowerCase()) == null ? void 0 : _g.includes((_f = M == null ? void 0 : M.card) == null ? void 0 : _f.toLowerCase())));
    }).filter((pe) => {
      var _a2;
      return !((i == null ? void 0 : i.name_filter) && !`${pe == null ? void 0 : pe.surname} ${pe == null ? void 0 : pe.name} ${pe == null ? void 0 : pe.patronymic}`.toLowerCase().includes(i.name_filter.toLowerCase()) || (i == null ? void 0 : i.phone_filter) && !((_a2 = pe == null ? void 0 : pe.phone) == null ? void 0 : _a2.includes(i.phone_filter)));
    })), de = async (oe) => {
      try {
        await deleteCreditById(oe), setTimeout(() => ee(null, true), 200);
      } catch (pe) {
        console.error(pe);
      }
    }, he = fe(m), Ae = async (oe) => {
      try {
        await f.map(async (pe) => {
          await apiClientCredit.patch(`/credits/${pe}`, {
            credit_status_id: +oe
          });
        }), d("status", ""), ee(null, true), p([]), _(false);
      } catch (pe) {
        console.error(pe);
      }
    };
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
      T && R !== void 0 && ee(R);
    }, [
      T,
      R,
      ee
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
    const ce = (oe) => oe ? new Date(oe).toLocaleString() : "";
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "applications-list content-page daily-credit-applications",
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
                      f.length ? Ae(oe) : d("status", oe);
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
                      _(oe), p(oe ? he.map((pe) => pe.ID) : []);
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
                    value: M.fullName,
                    onChange: (oe) => se("fullName", oe.target.value)
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                    value: M.phone,
                    onChange: (oe) => se("phone", oe.target.value)
                  }),
                  jsxRuntimeExports.jsx(Select, {
                    value: M.resident,
                    onChange: (oe) => se("resident", oe),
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
                    value: M.card,
                    onChange: (oe) => se("card", oe.target.value)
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
                onScroll: ie,
                style: {
                  position: "relative"
                },
                children: he.length === 0 ? jsxRuntimeExports.jsx("div", {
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
                      children: he && ((_a = he == null ? void 0 : he.slice(0, (i == null ? void 0 : i.limit) || (he == null ? void 0 : he.length))) == null ? void 0 : _a.map((oe, pe) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              className: "custom-checkbox",
                              checked: f.includes(oe.ID),
                              onChange: (ue) => {
                                p(ue.target.checked ? [
                                  ...f,
                                  oe.ID
                                ] : f.filter((le) => le !== oe.ID));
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
                            children: ce(oe.CreatedAt)
                          }),
                          jsxRuntimeExports.jsx("td", {
                            children: ce(oe.UpdatedAt)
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
                                onClick: () => de(oe.ID),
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
