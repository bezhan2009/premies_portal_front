// Recovered from the production release. Shared dependencies are bound once.
export default function bindAbsWithdrawSettings({
  DeleteConfirmModal,
  EMPTY_FORM,
  SortIcon,
  Spinner,
  TABLE_COLUMNS,
  WithdrawFormModal,
  bicLabel,
  fmtDateTime,
  jsxRuntimeExports,
  reactExports,
  useExcelExport,
  useTableSort
}) {
  return () => {
    const i = "http://10.65.10.20:5000", u = localStorage.getItem("access_token"), { exportToExcel: d } = useExcelExport(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(true), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(""), { items: E, requestSort: j, sortConfig: w } = useTableSort(f), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(false), [D, T] = reactExports.useState(false), [O, M] = reactExports.useState(null), [H, Y] = reactExports.useState(null), [ee, ne] = reactExports.useState(EMPTY_FORM), [ie, se] = reactExports.useState(EMPTY_FORM), [fe, de] = reactExports.useState(null), he = (xe, Se = "success") => {
      de({
        message: xe,
        type: Se
      }), setTimeout(() => de(null), 3500);
    }, Ae = reactExports.useCallback(async (xe, Se = {}) => {
      const je = `${i}${xe}`, Te = await fetch(je, {
        ...Se,
        headers: {
          "Content-Type": "application/json",
          ...u ? {
            Authorization: `Bearer ${u}`
          } : {},
          ...Se.headers || {}
        }
      }), Ie = await Te.json().catch(() => ({}));
      if (!Te.ok) throw new Error(Ie.error || Ie.message || `HTTP ${Te.status}`);
      return Ie;
    }, [
      i,
      u
    ]), ce = reactExports.useCallback(async () => {
      try {
        h(true), v(null);
        const xe = await Ae("/abs-withdraw"), Se = Array.isArray(xe) ? xe : xe.data ?? [];
        p(Se);
      } catch (xe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", xe), v("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), p([]);
      } finally {
        h(false);
      }
    }, [
      Ae
    ]);
    reactExports.useEffect(() => {
      ce();
    }, [
      ce
    ]);
    const pe = (E.length ? E : f).filter((xe) => {
      if (!A.trim()) return true;
      const Se = A.toLowerCase();
      return [
        xe.payer_iban,
        xe.payer_name,
        xe.payer_idn,
        xe.beneficiary_iban,
        xe.beneficiary_name,
        xe.beneficiary_idn,
        xe.bic,
        xe.payment_details
      ].some((je) => je && String(je).toLowerCase().includes(Se));
    }), ue = async () => {
      try {
        await Ae("/abs-withdraw", {
          method: "POST",
          body: JSON.stringify(ee)
        }), he("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430"), C(false), ne(EMPTY_FORM), ce();
      } catch (xe) {
        console.error(xe), he(xe.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      }
    }, le = (xe) => {
      M(xe), se({
        beneficiary_idn: xe.beneficiary_idn || "",
        beneficiary_name: xe.beneficiary_name || "",
        beneficiary_iban: xe.beneficiary_iban || "",
        payment_details: xe.payment_details || "",
        payer_idn: xe.payer_idn || "",
        payer_name: xe.payer_name || "",
        payer_iban: xe.payer_iban || "",
        bic: xe.bic || "",
        is_active: xe.is_active ?? true
      }), R(true);
    }, ve = async () => {
      if (O) try {
        await Ae(`/abs-withdraw/${O.ID}`, {
          method: "PUT",
          body: JSON.stringify(ie)
        }), he("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430"), R(false), M(null), ce();
      } catch (xe) {
        console.error(xe), he(xe.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438", "error");
      }
    }, ge = (xe) => {
      Y(xe), T(true);
    }, be = async () => {
      if (H) try {
        await Ae(`/abs-withdraw/${H.ID}`, {
          method: "DELETE"
        }), he("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), T(false), Y(null), ce();
      } catch (xe) {
        console.error(xe), he(xe.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438", "error");
      }
    }, Ee = () => {
      d(pe, TABLE_COLUMNS.map(({ key: xe, label: Se }) => ({
        key: xe,
        label: Se
      })), "\u0410\u0411\u0421 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439");
    }, _e = (xe, Se) => Se == null || Se === "" ? "\u2014" : xe === "is_active" ? Se ? "\u2705 \u0414\u0430" : "\u274C \u041D\u0435\u0442" : xe === "CreatedAt" ? fmtDateTime(Se) : xe === "bic" ? bicLabel(Se) : String(Se);
    return jsxRuntimeExports.jsxs("div", {
      className: "page-content-wrapper content-page",
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "applications-list",
          style: {
            flexDirection: "column",
            gap: "20px",
            height: "auto"
          },
          children: jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "table-header-actions",
                style: {
                  margin: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 12
                },
                children: [
                  jsxRuntimeExports.jsx("h2", {
                    style: {
                      margin: 0
                    },
                    children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0410\u0411\u0421-\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439"
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      flexWrap: "wrap"
                    },
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "search-bar",
                        style: {
                          marginBottom: 0
                        },
                        children: jsxRuntimeExports.jsx("input", {
                          type: "text",
                          placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E IBAN, \u0438\u043C\u0435\u043D\u0438, \u0418\u041D\u041D\u2026",
                          value: A,
                          onChange: (xe) => b(xe.target.value),
                          style: {
                            minWidth: 240
                          }
                        })
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "export-excel-btn",
                        onClick: Ee,
                        children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "action-buttons__btn",
                        onClick: () => {
                          ne(EMPTY_FORM), C(true);
                        },
                        children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
                      })
                    ]
                  })
                ]
              }),
              m ? jsxRuntimeExports.jsx("div", {
                style: {
                  padding: 16
                },
                children: jsxRuntimeExports.jsx(Spinner, {
                  center: true,
                  label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439"
                })
              }) : g ? jsxRuntimeExports.jsx("p", {
                style: {
                  color: "red",
                  margin: 16
                },
                children: g
              }) : jsxRuntimeExports.jsx("div", {
                className: "my-applications-content",
                style: {
                  overflowX: "auto",
                  width: "100%"
                },
                children: jsxRuntimeExports.jsxs("table", {
                  className: "table-reports",
                  style: {
                    minWidth: "max-content"
                  },
                  children: [
                    jsxRuntimeExports.jsx("thead", {
                      children: jsxRuntimeExports.jsxs("tr", {
                        children: [
                          TABLE_COLUMNS.map(({ key: xe, label: Se }) => jsxRuntimeExports.jsxs("th", {
                            onClick: () => j(xe),
                            className: "sortable-header",
                            children: [
                              Se,
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: w,
                                sortKey: xe
                              })
                            ]
                          }, xe)),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: pe.length > 0 ? pe.map((xe) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          TABLE_COLUMNS.map(({ key: Se }) => jsxRuntimeExports.jsx("td", {
                            children: _e(Se, xe[Se])
                          }, Se)),
                          jsxRuntimeExports.jsx("td", {
                            children: jsxRuntimeExports.jsxs("div", {
                              style: {
                                display: "flex",
                                gap: 8
                              },
                              children: [
                                jsxRuntimeExports.jsx("button", {
                                  className: "action-buttons__btn",
                                  style: {
                                    padding: "4px 12px",
                                    fontSize: 13
                                  },
                                  onClick: () => le(xe),
                                  children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  className: "action-buttons__btn",
                                  style: {
                                    padding: "4px 12px",
                                    fontSize: 13,
                                    backgroundColor: "#dc3545",
                                    color: "#fff"
                                  },
                                  onClick: () => ge(xe),
                                  children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                                })
                              ]
                            })
                          })
                        ]
                      }, xe.ID)) : jsxRuntimeExports.jsx("tr", {
                        children: jsxRuntimeExports.jsx("td", {
                          colSpan: TABLE_COLUMNS.length + 1,
                          style: {
                            textAlign: "center"
                          },
                          children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                        })
                      })
                    })
                  ]
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(WithdrawFormModal, {
          isOpen: S,
          onClose: () => C(false),
          form: ee,
          setForm: ne,
          onSave: ue,
          title: "\u041D\u043E\u0432\u0430\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F"
        }),
        jsxRuntimeExports.jsx(WithdrawFormModal, {
          isOpen: _,
          onClose: () => {
            R(false), M(null);
          },
          form: ie,
          setForm: se,
          onSave: ve,
          title: `\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 #${(O == null ? void 0 : O.ID) ?? ""}`
        }),
        jsxRuntimeExports.jsx(DeleteConfirmModal, {
          isOpen: D,
          onClose: () => {
            T(false), Y(null);
          },
          onConfirm: be,
          item: H
        }),
        fe && jsxRuntimeExports.jsx("div", {
          style: {
            position: "fixed",
            bottom: 24,
            right: 24,
            padding: "12px 20px",
            borderRadius: 10,
            backgroundColor: fe.type === "success" ? "#d4edda" : "#f8d7da",
            color: fe.type === "success" ? "#155724" : "#721c24",
            border: `1px solid ${fe.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
            fontWeight: 500,
            zIndex: 9999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          },
          children: fe.message
        })
      ]
    });
  };
}
