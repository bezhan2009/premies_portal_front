// Recovered from the test release. Shared dependencies are bound once.
export default function bindTableCashbackSettings({
  AddCashbackModal,
  EditableCell,
  ReadonlyCell,
  Spinner,
  Table,
  emptyForm$3,
  fields$2,
  jsxRuntimeExports,
  normalizeItem,
  parseTransactionType,
  reactExports,
  useExcelExport
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState({}), [b, E] = reactExports.useState({
      ...emptyForm$3
    }), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState({
      columnKey: "created_at",
      order: "descend"
    }), D = "http://10.65.10.19:7575", { exportToExcel: O } = useExcelExport(), q = reactExports.useRef(null), Y = reactExports.useCallback(async () => {
      q.current && q.current.abort(), q.current = new AbortController();
      const pe = q.current.signal;
      try {
        const xe = localStorage.getItem("access_token");
        f(true);
        const be = await (await fetch(`${D}/cashback-settings`, {
          headers: {
            Authorization: `Bearer ${xe}`,
            "Content-Type": "application/json"
          },
          signal: pe
        })).json();
        let Ae = [];
        Array.isArray(be) ? Ae = be : be && Array.isArray(be.data) ? Ae = be.data : Ae = [];
        const ye = Ae.map(normalizeItem);
        u(ye), m(null);
      } catch (xe) {
        xe.name !== "AbortError" && (console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", xe), m("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), u([]));
      } finally {
        f(false);
      }
    }, [
      D
    ]), te = (pe, xe, ie) => {
      T(ie);
    };
    reactExports.useEffect(() => (Y(), () => {
      var _a;
      return (_a = q.current) == null ? void 0 : _a.abort();
    }), [
      Y
    ]);
    const ne = reactExports.useCallback((pe) => {
      g(pe.ID), A({
        ...pe,
        transaction_type: Array.isArray(pe.transaction_type) ? [
          ...pe.transaction_type
        ] : parseTransactionType(pe.transaction_type)
      });
    }, []), le = (pe) => pe ? String(pe).includes("T") ? String(pe).slice(0, 10) : pe : "", ce = reactExports.useCallback((pe) => ({
      ...pe,
      reqamt: parseFloat(pe.reqamt) || 0,
      amount: parseFloat(pe.amount) || 0,
      conamt: parseFloat(pe.conamt) || 0,
      acctbal: parseFloat(pe.acctbal) || 0,
      netbal: parseFloat(pe.netbal) || 0,
      utrnno: parseInt(pe.utrnno, 10) || 0,
      currency: parseInt(pe.currency, 10) || 0,
      conCurrency: parseInt(pe.conCurrency, 10) || 0,
      reversal: parseInt(pe.reversal, 10) || 0,
      mcc: parseInt(pe.mcc, 10) || 0,
      cashback_percentage: parseFloat(pe.cashback_percentage) || 0,
      cashback_priority: parseInt(pe.cashback_priority, 10) || 0,
      monthly_limit: parseFloat(pe.monthly_limit) || 0,
      from_date: le(pe.from_date),
      to_date: le(pe.to_date),
      transaction_type: Array.isArray(pe.transaction_type) ? pe.transaction_type : parseTransactionType(pe.transaction_type)
    }), []), fe = reactExports.useCallback(async () => {
      if (h) try {
        const pe = localStorage.getItem("access_token"), xe = ce(v);
        if (!(await fetch(`${D}/cashback-settings/${h}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${pe}`
          },
          body: JSON.stringify(xe)
        })).ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438");
        u((be) => be.map((Ae) => Ae.ID === h ? normalizeItem({
          ...xe,
          ID: h
        }) : Ae)), g(null), A({});
      } catch (pe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438:", pe);
      }
    }, [
      h,
      v,
      D,
      ce
    ]), ue = reactExports.useCallback(async (pe) => {
      try {
        const xe = localStorage.getItem("access_token");
        if (!(await fetch(`${D}/cashback-settings/${pe}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${xe}`,
            "Content-Type": "application/json"
          }
        })).ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
        u((be) => be.filter((Ae) => Ae.ID !== pe));
      } catch (xe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438:", xe);
      }
    }, [
      D
    ]), ge = reactExports.useCallback(async () => {
      try {
        const pe = localStorage.getItem("access_token");
        if (!(await fetch(`${D}/cashback-settings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${pe}`
          },
          body: JSON.stringify(ce(b))
        })).ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0438");
        await Y(), E({
          ...emptyForm$3
        }), w(false);
      } catch (pe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0438:", pe);
      }
    }, [
      D,
      ce,
      b,
      Y
    ]), me = reactExports.useCallback(() => {
      const pe = fields$2.map(({ key: xe, label: ie }) => ({
        key: xe,
        label: ie
      }));
      O(i, pe, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A\u044D\u0448\u0431\u044D\u043A\u0430");
    }, [
      i,
      O
    ]), se = (pe) => {
      const xe = `${D}/api/transactions/search-transactions`, ie = new URLSearchParams();
      pe.card_number && pe.card_number !== "********" && ie.append("cardNumber", pe.card_number), pe.card_id && pe.card_id !== "********" && ie.append("cardId", pe.card_id), pe.response_code && ie.append("responseCode", pe.response_code), pe.utrnno && ie.append("utrnno", pe.utrnno), pe.currency && ie.append("currency", pe.currency), pe.conCurrency && ie.append("conCurrency", pe.conCurrency), ie.append("reversal", pe.reversal || 0), Array.isArray(pe.transaction_type) && pe.transaction_type.forEach((jt) => ie.append("transactionTypes", jt)), pe.atm_id && ie.append("atmId", pe.atm_id), pe.mcc && ie.append("mcc", pe.mcc), pe.account && ie.append("account", pe.account), pe.exclude_transaction_types && ie.append("excludeTransactionTypes", pe.exclude_transaction_types), pe.exclude_atm_ids && ie.append("excludeAtmIds", pe.exclude_atm_ids), pe.exclude_mcc && ie.append("excludeMcc", pe.exclude_mcc), pe.exclude_accounts && ie.append("excludeAccounts", pe.exclude_accounts);
      const be = /* @__PURE__ */ new Date(), Ae = new Date(be.getTime() - 600 * 1e3), ye = new Date(be.getTime() + 600 * 1e3), _e = Ae.toLocaleDateString("sv-SE"), we = ye.toLocaleDateString("sv-SE"), ve = Ae.toTimeString().slice(0, 8), Se = ye.toTimeString().slice(0, 8), Re = pe.from_date || _e, $e = pe.to_date || we, Pe = pe.from_time || ve, Te = pe.to_time || Se;
      ie.append("fromDate", Re), ie.append("toDate", $e), ie.append("fromTime", Pe), ie.append("toTime", Te);
      const Ie = `${xe}?${ie.toString()}`;
      C({
        url: Ie,
        params: Object.fromEntries(ie.entries()),
        rawParams: ie.toString()
      }), R(true);
    }, oe = reactExports.useMemo(() => {
      const pe = {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        width: 150,
        render: (ie, be) => jsxRuntimeExports.jsx("div", {
          style: {
            display: "flex",
            gap: "8px"
          },
          children: h === be.ID ? jsxRuntimeExports.jsx("button", {
            onClick: fe,
            className: "action-buttons__btn",
            children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
          }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
            children: [
              jsxRuntimeExports.jsx("button", {
                onClick: () => se(be),
                className: "action-buttons__btn",
                title: "\u041F\u0440\u0435\u0432\u044C\u044E \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
                children: "\u{1F50D}"
              }),
              jsxRuntimeExports.jsx("button", {
                onClick: () => ue(be.ID),
                className: "action-buttons__btn",
                children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
              })
            ]
          })
        })
      };
      return [
        ...fields$2.map((ie) => ({
          title: ie.label,
          dataIndex: ie.key,
          key: ie.key,
          sorter: ie.type === "number" ? (be, Ae) => be[ie.key] - Ae[ie.key] : (be, Ae) => String(be[ie.key]).localeCompare(String(Ae[ie.key])),
          sortOrder: M.columnKey === ie.key ? M.order : null,
          render: (be, Ae) => h === Ae.ID ? jsxRuntimeExports.jsx(EditableCell, {
            field: ie,
            value: v[ie.key],
            onChange: (_e) => A((we) => ({
              ...we,
              [ie.key]: _e
            })),
            onSave: fe
          }) : jsxRuntimeExports.jsx("div", {
            onDoubleClick: () => ne(Ae),
            children: jsxRuntimeExports.jsx(ReadonlyCell, {
              value: Ae[ie.key],
              fieldType: ie.type
            })
          })
        })),
        pe
      ];
    }, [
      h,
      v,
      fe,
      ue,
      ne,
      M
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
                  onClick: () => w(true),
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "export-excel-btn",
                  onClick: me,
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(AddCashbackModal, {
          isOpen: j,
          onClose: () => {
            w(false), E({
              ...emptyForm$3
            });
          },
          newItem: b,
          setNewItem: E,
          onSave: ge
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsx(Table, {
          tableId: "cashback-settings",
          columns: oe,
          dataSource: i,
          rowKey: (pe) => (pe == null ? void 0 : pe.ID) ?? (pe == null ? void 0 : pe.id),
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
          onChange: te
        }),
        _ && jsxRuntimeExports.jsx("div", {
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
                  S == null ? void 0 : S.url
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
                    children: S && Object.entries(S.params).map(([pe, xe]) => jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsx("td", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            fontWeight: "bold"
                          },
                          children: pe
                        }),
                        jsxRuntimeExports.jsx("td", {
                          style: {
                            border: "1px solid #ddd",
                            padding: "8px",
                            wordBreak: "break-all"
                          },
                          children: xe
                        })
                      ]
                    }, pe))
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
                  onClick: () => R(false),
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
