// Recovered from the production release. Shared dependencies are bound once.
export default function bindTableCashbackSettings({
  AddCashbackModal,
  EditableCell,
  ReadonlyCell,
  Spinner,
  Table,
  buildCashbackPreviewQuery,
  buildCashbackSettingsPayload,
  emptyForm$2,
  fields$1,
  jsxRuntimeExports,
  normalizeItem,
  parseTransactionType,
  reactExports,
  useExcelExport
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState({}), [j, w] = reactExports.useState({
      ...emptyForm$2
    }), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(null), [D, T] = reactExports.useState(false), [O, M] = reactExports.useState({
      columnKey: "created_at",
      order: "descend"
    }), H = "http://10.65.10.20:7575", { exportToExcel: Y } = useExcelExport(), ee = reactExports.useRef(null), ne = reactExports.useCallback(async () => {
      ee.current && ee.current.abort(), ee.current = new AbortController();
      const ue = ee.current.signal;
      try {
        const le = localStorage.getItem("access_token");
        f(true);
        const ge = await (await fetch(`${H}/cashback-settings`, {
          headers: {
            Authorization: `Bearer ${le}`,
            "Content-Type": "application/json"
          },
          signal: ue
        })).json();
        let be = [];
        Array.isArray(ge) ? be = ge : ge && Array.isArray(ge.data) ? be = ge.data : be = [];
        const Ee = be.map(normalizeItem);
        u(Ee), m(null);
      } catch (le) {
        le.name !== "AbortError" && (console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", le), m("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), u([]));
      } finally {
        f(false);
      }
    }, [
      H
    ]), ie = (ue, le, ve) => {
      M(ve);
    };
    reactExports.useEffect(() => (ne(), () => {
      var _a;
      return (_a = ee.current) == null ? void 0 : _a.abort();
    }), [
      ne
    ]);
    const se = reactExports.useCallback((ue) => {
      A(ue.ID), E({
        ...ue,
        transaction_type: Array.isArray(ue.transaction_type) ? [
          ...ue.transaction_type
        ] : parseTransactionType(ue.transaction_type)
      });
    }, []), fe = reactExports.useCallback((ue) => ({
      ...buildCashbackSettingsPayload(ue),
      transaction_type: Array.isArray(ue.transaction_type) ? ue.transaction_type : parseTransactionType(ue.transaction_type)
    }), []), de = reactExports.useCallback(async () => {
      if (v) try {
        g(null);
        const ue = localStorage.getItem("access_token"), le = fe(b), ve = await fetch(`${H}/cashback-settings/${v}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ue}`
          },
          body: JSON.stringify(le)
        });
        if (!ve.ok) {
          const ge = await ve.json().catch(() => ({}));
          throw new Error(ge.error || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438");
        }
        await ne(), A(null), E({});
      } catch (ue) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438:", ue), g(ue.message);
      }
    }, [
      v,
      b,
      H,
      fe,
      ne
    ]), he = reactExports.useCallback(async (ue) => {
      try {
        const le = localStorage.getItem("access_token");
        if (!(await fetch(`${H}/cashback-settings/${ue}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${le}`,
            "Content-Type": "application/json"
          }
        })).ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
        u((ge) => ge.filter((be) => be.ID !== ue));
      } catch (le) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438:", le);
      }
    }, [
      H
    ]), Ae = reactExports.useCallback(async () => {
      try {
        g(null);
        const ue = localStorage.getItem("access_token"), le = await fetch(`${H}/cashback-settings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ue}`
          },
          body: JSON.stringify(fe(j))
        });
        if (!le.ok) {
          const ve = await le.json().catch(() => ({}));
          throw new Error(ve.error || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0438");
        }
        await ne(), w({
          ...emptyForm$2
        }), C(false);
      } catch (ue) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0438:", ue), g(ue.message);
      }
    }, [
      H,
      fe,
      j,
      ne
    ]), ce = reactExports.useCallback(() => {
      const ue = fields$1.map(({ key: le, label: ve }) => ({
        key: le,
        label: ve
      }));
      Y(i, ue, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A\u044D\u0448\u0431\u044D\u043A\u0430");
    }, [
      i,
      Y
    ]), oe = (ue) => {
      const le = `${H}/api/transactions/search-transactions`, ve = buildCashbackPreviewQuery(ue), ge = `${le}?${ve.toString()}`;
      R({
        url: ge,
        params: Object.fromEntries(ve.entries()),
        rawParams: ve.toString()
      }), T(true);
    }, pe = reactExports.useMemo(() => {
      const ue = {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        width: 150,
        render: (ve, ge) => jsxRuntimeExports.jsx("div", {
          style: {
            display: "flex",
            gap: "8px"
          },
          children: v === ge.ID ? jsxRuntimeExports.jsx("button", {
            onClick: de,
            className: "action-buttons__btn",
            children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
          }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
            children: [
              jsxRuntimeExports.jsx("button", {
                onClick: () => oe(ge),
                className: "action-buttons__btn",
                title: "\u041F\u0440\u0435\u0432\u044C\u044E \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
                children: "\u{1F50D}"
              }),
              jsxRuntimeExports.jsx("button", {
                onClick: () => he(ge.ID),
                className: "action-buttons__btn",
                children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
              })
            ]
          })
        })
      };
      return [
        ...fields$1.map((ve) => ({
          title: ve.label,
          dataIndex: ve.key,
          key: ve.key,
          sorter: ve.type === "number" ? (ge, be) => ge[ve.key] - be[ve.key] : (ge, be) => String(ge[ve.key]).localeCompare(String(be[ve.key])),
          sortOrder: O.columnKey === ve.key ? O.order : null,
          render: (ge, be) => v === be.ID ? jsxRuntimeExports.jsx(EditableCell, {
            field: ve,
            value: b[ve.key],
            onChange: (_e) => E((xe) => ({
              ...xe,
              [ve.key]: _e
            })),
            onSave: de
          }) : jsxRuntimeExports.jsx("div", {
            onDoubleClick: () => se(be),
            children: jsxRuntimeExports.jsx(ReadonlyCell, {
              value: be[ve.key],
              fieldType: ve.type
            })
          })
        })),
        ue
      ];
    }, [
      v,
      b,
      de,
      he,
      se,
      O
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px"
          },
          children: [
            jsxRuntimeExports.jsx("h2", {
              children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A\u044D\u0448\u0431\u044D\u043A\u0430"
            }),
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                gap: "10px",
                alignItems: "center"
              },
              children: [
                jsxRuntimeExports.jsx("button", {
                  className: "action-buttons__btn",
                  onClick: () => C(true),
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "export-excel-btn",
                  onClick: ce,
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        h && jsxRuntimeExports.jsx("p", {
          role: "alert",
          style: {
            color: "#b42318",
            margin: "0 16px 12px"
          },
          children: h
        }),
        jsxRuntimeExports.jsx(AddCashbackModal, {
          isOpen: S,
          onClose: () => {
            C(false), w({
              ...emptyForm$2
            });
          },
          newItem: j,
          setNewItem: w,
          onSave: Ae
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsx(Table, {
          tableId: "cashback-settings",
          columns: pe,
          dataSource: i,
          rowKey: (ue) => (ue == null ? void 0 : ue.ID) ?? (ue == null ? void 0 : ue.id),
          loading: {
            spinning: d,
            indicator: jsxRuntimeExports.jsx(Spinner, {
              size: "small"
            })
          },
          pagination: {
            pageSize: 10
          },
          bordered: true,
          scroll: {
            x: "max-content"
          },
          locale: {
            emptyText: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
          },
          onChange: ie
        }),
        D && jsxRuntimeExports.jsx("div", {
          className: "modal-overlay",
          style: {
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1e3
          },
          children: jsxRuntimeExports.jsxs("div", {
            className: "modal-content",
            style: {
              background: "#fff",
              padding: "24px",
              borderRadius: "8px",
              maxWidth: "80%",
              width: "800px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)"
            },
            children: [
              jsxRuntimeExports.jsx("h3", {
                style: {
                  marginTop: 0
                },
                children: "\u041F\u0440\u0435\u0432\u044C\u044E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 (daily_tasks)"
              }),
              jsxRuntimeExports.jsxs("p", {
                children: [
                  "\u042D\u0442\u043E URL, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0434\u0436\u043E\u0431\u0430 ",
                  jsxRuntimeExports.jsx("code", {
                    children: "ReturnCashbackCard"
                  }),
                  " \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439:"
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                style: {
                  background: "#f5f5f5",
                  padding: "12px",
                  borderRadius: "4px",
                  marginBottom: "16px",
                  wordBreak: "break-all",
                  fontFamily: "monospace",
                  fontSize: "13px",
                  border: "1px solid #ddd"
                },
                children: [
                  jsxRuntimeExports.jsx("strong", {
                    children: "GET"
                  }),
                  " ",
                  _ == null ? void 0 : _.url
                ]
              }),
              jsxRuntimeExports.jsx("h4", {
                children: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0437\u0430\u043F\u0440\u043E\u0441\u0430:"
              }),
              jsxRuntimeExports.jsxs("table", {
                style: {
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "16px"
                },
                children: [
                  jsxRuntimeExports.jsx("thead", {
                    children: jsxRuntimeExports.jsxs("tr", {
                      style: {
                        background: "#f0f0f0"
                      },
                      children: [
                        jsxRuntimeExports.jsx("th", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            textAlign: "left"
                          },
                          children: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440"
                        }),
                        jsxRuntimeExports.jsx("th", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            textAlign: "left"
                          },
                          children: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
                        })
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsx("tbody", {
                    children: _ && Object.entries(_.params).map(([ue, le]) => jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsx("td", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            fontWeight: "bold"
                          },
                          children: ue
                        }),
                        jsxRuntimeExports.jsx("td", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            wordBreak: "break-all"
                          },
                          children: le
                        })
                      ]
                    }, ue))
                  })
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                style: {
                  display: "flex",
                  justifyContent: "flex-end"
                },
                children: jsxRuntimeExports.jsx("button", {
                  className: "action-buttons__btn",
                  onClick: () => T(false),
                  children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
                })
              })
            ]
          })
        })
      ]
    });
  };
}
