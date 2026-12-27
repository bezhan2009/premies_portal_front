// Recovered from the test release. Shared dependencies are bound once.
export default function bindAgentClientPinManagement({
  DeleteConfirmModal$1,
  EMPTY_FORM$1,
  PinFormModal,
  SortIcon,
  Spinner,
  TABLE_COLUMNS$1,
  fmtDateTime$1,
  jsxRuntimeExports,
  reactExports,
  useExcelExport,
  useTableSort
}) {
  return () => {
    const i = "http://10.65.10.19:7575", u = localStorage.getItem("access_token"), { exportToExcel: d } = useExcelExport(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(true), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(""), { items: E, requestSort: j, sortConfig: w } = useTableSort(f), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState(null), [D, O] = reactExports.useState(EMPTY_FORM$1), [q, Y] = reactExports.useState(null), te = (xe, ie = "success") => {
      Y({
        message: xe,
        type: ie
      }), setTimeout(() => Y(null), 3500);
    }, ne = reactExports.useCallback(async (xe, ie = {}) => {
      const be = `${i}${xe}`, Ae = await fetch(be, {
        ...ie,
        headers: {
          "Content-Type": "application/json",
          ...u ? {
            Authorization: `Bearer ${u}`
          } : {},
          ...ie.headers || {}
        }
      }), ye = await Ae.json().catch(() => ({}));
      if (!Ae.ok) throw new Error(ye.error || ye.message || `HTTP ${Ae.status}`);
      return ye;
    }, [
      i,
      u
    ]), le = reactExports.useCallback(async () => {
      try {
        h(true), v(null);
        const xe = await ne("/agent-client-pin"), ie = Array.isArray(xe) ? xe : xe.data ?? [];
        p(ie);
      } catch (xe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 PIN-\u043A\u043E\u0434\u043E\u0432:", xe), v("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), p([]);
      } finally {
        h(false);
      }
    }, [
      ne
    ]);
    reactExports.useEffect(() => {
      le();
    }, [
      le
    ]);
    const fe = (E.length ? E : f).filter((xe) => {
      if (!A.trim()) return true;
      const ie = A.toLowerCase();
      return [
        xe.client_code,
        xe.pin
      ].some((be) => be && String(be).toLowerCase().includes(ie));
    }), ue = async () => {
      if (!D.client_code) {
        te("\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u0435\u043D", "error");
        return;
      }
      if (!D.pin || D.pin.length !== 5) {
        te("PIN-\u043A\u043E\u0434 \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0441\u0442\u043E\u044F\u0442\u044C \u0440\u043E\u0432\u043D\u043E \u0438\u0437 5 \u0446\u0438\u0444\u0440", "error");
        return;
      }
      const xe = !!D.id;
      try {
        xe ? (await ne(`/agent-client-pin/${D.id}`, {
          method: "PUT",
          body: JSON.stringify({
            client_code: D.client_code,
            pin: D.pin
          })
        }), te("PIN-\u043A\u043E\u0434 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D")) : (await ne("/agent-client-pin", {
          method: "POST",
          body: JSON.stringify(D)
        }), te("PIN-\u043A\u043E\u0434 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D")), C(false), O(EMPTY_FORM$1), le();
      } catch (ie) {
        console.error(ie), te(ie.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 PIN-\u043A\u043E\u0434\u0430", "error");
      }
    }, ge = (xe) => {
      O({
        id: xe.id || xe.ID,
        client_code: xe.client_code,
        pin: xe.pin
      }), C(true);
    }, me = (xe) => {
      T(xe), R(true);
    }, se = async () => {
      if (M) try {
        await ne(`/agent-client-pin/${M.id || M.ID}`, {
          method: "DELETE"
        }), te("PIN-\u043A\u043E\u0434 \u0443\u0434\u0430\u043B\u0435\u043D"), R(false), T(null), le();
      } catch (xe) {
        console.error(xe), te(xe.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438", "error");
      }
    }, oe = () => {
      d(fe, TABLE_COLUMNS$1.map(({ key: xe, label: ie }) => ({
        key: xe,
        label: ie
      })), "PIN-\u043A\u043E\u0434\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432");
    }, pe = (xe, ie) => ie == null || ie === "" ? "\u2014" : xe === "CreatedAt" ? fmtDateTime$1(ie) : String(ie);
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
                    children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 PIN-\u043A\u043E\u0434\u0430\u043C\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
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
                          placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043A\u043E\u0434\u0443 \u043A\u043B\u0438\u0435\u043D\u0442\u0430...",
                          value: A,
                          onChange: (xe) => b(xe.target.value),
                          style: {
                            minWidth: 240
                          }
                        })
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "export-excel-btn",
                        onClick: oe,
                        children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "action-buttons__btn",
                        onClick: () => {
                          O(EMPTY_FORM$1), C(true);
                        },
                        children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C PIN"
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
                  label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C PIN-\u043A\u043E\u0434\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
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
                          TABLE_COLUMNS$1.map(({ key: xe, label: ie }) => jsxRuntimeExports.jsxs("th", {
                            onClick: () => j(xe),
                            className: "sortable-header",
                            children: [
                              ie,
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
                      children: fe.length > 0 ? fe.map((xe) => jsxRuntimeExports.jsxs("tr", {
                        children: [
                          TABLE_COLUMNS$1.map(({ key: ie }) => jsxRuntimeExports.jsx("td", {
                            children: pe(ie, xe[ie])
                          }, ie)),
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
                                    fontSize: 13,
                                    backgroundColor: "#007bff",
                                    color: "#fff"
                                  },
                                  onClick: () => ge(xe),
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
                                  onClick: () => me(xe),
                                  children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
                                })
                              ]
                            })
                          })
                        ]
                      }, xe.ID)) : jsxRuntimeExports.jsx("tr", {
                        children: jsxRuntimeExports.jsx("td", {
                          colSpan: TABLE_COLUMNS$1.length + 1,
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
        jsxRuntimeExports.jsx(PinFormModal, {
          isOpen: S,
          onClose: () => C(false),
          form: D,
          setForm: O,
          onSave: ue,
          title: D.id ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 PIN-\u043A\u043E\u0434\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : "\u041D\u043E\u0432\u044B\u0439 PIN-\u043A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
        }),
        jsxRuntimeExports.jsx(DeleteConfirmModal$1, {
          isOpen: _,
          onClose: () => {
            R(false), T(null);
          },
          onConfirm: se,
          item: M
        }),
        q && jsxRuntimeExports.jsx("div", {
          style: {
            position: "fixed",
            bottom: 24,
            right: 24,
            padding: "12px 20px",
            borderRadius: 10,
            backgroundColor: q.type === "success" ? "#d4edda" : "#f8d7da",
            color: q.type === "success" ? "#155724" : "#721c24",
            border: `1px solid ${q.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
            fontWeight: 500,
            zIndex: 9999,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          },
          children: q.message
        })
      ]
    });
  };
}
