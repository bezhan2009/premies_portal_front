// Recovered from the test release. Shared dependencies are bound once.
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
    const i = "http://10.65.10.19:5000", u = localStorage.getItem("access_token"), { exportToExcel: d } = useExcelExport(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(true), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(""), { items: E, requestSort: j, sortConfig: w } = useTableSort(f), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState(false), [D, O] = reactExports.useState(null), [q, Y] = reactExports.useState(null), [te, ne] = reactExports.useState(EMPTY_FORM), [le, ce] = reactExports.useState(EMPTY_FORM), [fe, ue] = reactExports.useState(null), ge = (ve, Se = "success") => {
      ue({
        message: ve,
        type: Se
      }), setTimeout(() => ue(null), 3500);
    }, me = reactExports.useCallback(async (ve, Se = {}) => {
      const Re = `${i}${ve}`, $e = await fetch(Re, {
        ...Se,
        headers: {
          "Content-Type": "application/json",
          ...u ? {
            Authorization: `Bearer ${u}`
          } : {},
          ...Se.headers || {}
        }
      }), Pe = await $e.json().catch(() => ({}));
      if (!$e.ok) throw new Error(Pe.error || Pe.message || `HTTP ${$e.status}`);
      return Pe;
    }, [
      i,
      u
    ]), se = reactExports.useCallback(async () => {
      try {
        h(true), v(null);
        const ve = await me("/abs-withdraw"), Se = Array.isArray(ve) ? ve : ve.data ?? [];
        p(Se);
      } catch (ve) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", ve), v("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), p([]);
      } finally {
        h(false);
      }
    }, [
      me
    ]);
    reactExports.useEffect(() => {
      se();
    }, [
      se
    ]);
    const pe = (E.length ? E : f).filter((ve) => {
      if (!A.trim()) return true;
      const Se = A.toLowerCase();
      return [
        ve.payer_iban,
        ve.payer_name,
        ve.payer_idn,
        ve.beneficiary_iban,
        ve.beneficiary_name,
        ve.beneficiary_idn,
        ve.bic,
        ve.payment_details
      ].some((Re) => Re && String(Re).toLowerCase().includes(Se));
    }), xe = async () => {
      try {
        await me("/abs-withdraw", {
          method: "POST",
          body: JSON.stringify(te)
        }), ge("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430"), C(false), ne(EMPTY_FORM), se();
      } catch (ve) {
        console.error(ve), ge(ve.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      }
    }, ie = (ve) => {
      O(ve), ce({
        beneficiary_idn: ve.beneficiary_idn || "",
        beneficiary_name: ve.beneficiary_name || "",
        beneficiary_iban: ve.beneficiary_iban || "",
        payment_details: ve.payment_details || "",
        payer_idn: ve.payer_idn || "",
        payer_name: ve.payer_name || "",
        payer_iban: ve.payer_iban || "",
        bic: ve.bic || "",
        is_active: ve.is_active ?? true
      }), R(true);
    }, be = async () => {
      if (D) try {
        await me(`/abs-withdraw/${D.ID}`, {
          method: "PUT",
          body: JSON.stringify(le)
        }), ge("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430"), R(false), O(null), se();
      } catch (ve) {
        console.error(ve), ge(ve.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438", "error");
      }
    }, Ae = (ve) => {
      Y(ve), T(true);
    }, ye = async () => {
      if (q) try {
        await me(`/abs-withdraw/${q.ID}`, {
          method: "DELETE"
        }), ge("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), T(false), Y(null), se();
      } catch (ve) {
        console.error(ve), ge(ve.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438", "error");
      }
    }, _e = () => {
      d(pe, TABLE_COLUMNS.map(({ key: ve, label: Se }) => ({
        key: ve,
        label: Se
      })), "\u0410\u0411\u0421 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0439");
    }, we = (ve, Se) => Se == null || Se === "" ? "\u2014" : ve === "is_active" ? Se ? "\u2705 \u0414\u0430" : "\u274C \u041D\u0435\u0442" : ve === "CreatedAt" ? fmtDateTime(Se) : ve === "bic" ? bicLabel(Se) : String(Se);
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
                          onChange: (ve) => b(ve.target.value),
                          style: {
                            minWidth: 240
                          }
                        })
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "export-excel-btn",
                        onClick: _e,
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
                          TABLE_COLUMNS.map(({ key: ve, label: Se }) => jsxRuntimeExports.jsxs("th", {
                            onClick: () => j(ve),
                            className: "sortable-header",
                            children: [
                              Se,
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: w,
                                sortKey: ve
                              })
                            ]
                          }, ve)),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: pe.length > 0 ? pe.map((ve) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          TABLE_COLUMNS.map(({ key: Se }) => jsxRuntimeExports.jsx("td", {
                            children: we(Se, ve[Se])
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
                                  onClick: () => ie(ve),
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
                                  onClick: () => Ae(ve),
                                  children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                                })
                              ]
                            })
                          })
                        ]
                      }, ve.ID)) : jsxRuntimeExports.jsx("tr", {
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
          form: te,
          setForm: ne,
          onSave: xe,
          title: "\u041D\u043E\u0432\u0430\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F"
        }),
        jsxRuntimeExports.jsx(WithdrawFormModal, {
          isOpen: _,
          onClose: () => {
            R(false), O(null);
          },
          form: le,
          setForm: ce,
          onSave: be,
          title: `\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 #${(D == null ? void 0 : D.ID) ?? ""}`
        }),
        jsxRuntimeExports.jsx(DeleteConfirmModal, {
          isOpen: M,
          onClose: () => {
            T(false), Y(null);
          },
          onConfirm: ye,
          item: q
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
