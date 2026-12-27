// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardAccountOperations({
  AlertMessage,
  Button$2,
  CustomDateInput,
  Input$1,
  React,
  RefIcon$G,
  Space$1,
  Table,
  jsxRuntimeExports,
  logAuditAction,
  proxyTerminalPath,
  reactExports,
  readProxyStatementQuery,
  requestErrorMessage,
  useExcelExport,
  useLocation,
  useNavigate
}) {
  return function DashboardAccountOperations({ proxyPayMode: i = false }) {
    var _a;
    const [u, d] = reactExports.useState(""), f = useLocation(), p = useNavigate(), m = new URLSearchParams(f.search), g = ((_a = i ? readProxyStatementQuery(f.search) : null) == null ? void 0 : _a.account) || m.get("account"), v = m.get("clientIndex") || "", [A, b] = reactExports.useState(""), [E, j] = reactExports.useState(""), [w, S] = reactExports.useState(""), [C, _] = reactExports.useState(""), [R, D] = reactExports.useState(false), [T, O] = reactExports.useState([]), [M, H] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), { exportToExcel: Y } = useExcelExport(), ee = (be) => {
      const Ee = be.getFullYear(), _e = String(be.getMonth() + 1).padStart(2, "0"), xe = String(be.getDate()).padStart(2, "0");
      return `${Ee}-${_e}-${xe}`;
    }, ne = (be) => {
      if (!be) return "";
      const Ee = parseFloat(be.replace(",", "."));
      return isNaN(Ee) ? "" : Ee.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    };
    reactExports.useEffect(() => {
      if (i) {
        const _e = readProxyStatementQuery(f.search);
        j(_e.fromDate), S(_e.toDate);
        return;
      }
      const be = /* @__PURE__ */ new Date(), Ee = new Date(be);
      Ee.setDate(be.getDate() - 30), j(ee(Ee)), S(ee(be));
    }, [
      i,
      f.search
    ]);
    const ie = (be, Ee = "success") => {
      H({
        show: true,
        message: be,
        type: Ee
      });
    }, se = () => {
      H({
        show: false,
        message: "",
        type: "success"
      });
    }, fe = (be) => {
      const Ee = be.target.value;
      d(Ee), b(Ee.replace(/\s/g, ""));
    }, de = (be) => {
      const { name: Ee, value: _e } = be.target;
      Ee === "fromDate" ? j(_e) : S(_e);
    }, he = (be) => {
      if (!be) return "";
      const [Ee, _e, xe] = be.split("-");
      return `${xe}.${_e}.${Ee}`;
    }, Ae = reactExports.useCallback(async (be) => {
      const Ee = be || A;
      if (Ee.trim()) {
        if (E && w && new Date(E) > new Date(w)) {
          ie('\u0414\u0430\u0442\u0430 "\u0421" \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0430\u0442\u044B "\u041F\u043E"', "error");
          return;
        }
        logAuditAction({
          action: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0441\u0447\u0435\u0442\u0443",
          account_number: Ee,
          details: `\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443 ${Ee} \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 \u0441 ${E} \u043F\u043E ${w}`
        }), D(true);
        try {
          const _e = i ? "http://10.65.10.20:7575" : "http://10.65.10.20:5000", xe = new URLSearchParams(), Se = localStorage.getItem("access_token");
          E && xe.append("startDate", he(E)), w && xe.append("endDate", he(w)), xe.append("accountNumber", Ee), v && xe.append("clientIndex", v);
          const je = i ? `${_e}/proxy-pay/balance-statement?${new URLSearchParams({
            startDate: E,
            endDate: w
          })}` : `${_e}/account/operations?${xe.toString()}`, Te = await fetch(je, {
            headers: {
              Authorization: `Bearer ${Se}`
            }
          });
          if (!Te.ok) throw new Error(await requestErrorMessage(Te, "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445"));
          const Ie = await Te.json();
          if (Ie && Array.isArray(Ie)) {
            const ke = Ie.flatMap(($e) => $e.Transactions.map((ct) => ({
              ...ct,
              doper: $e.DOPER,
              kurs: $e.Kurs,
              sumBalOut: $e.SumBalOut,
              sumMovD: $e.SumMovD,
              sumMovC: $e.SumMovC,
              sumMovDN: $e.SumMovDN,
              sumMovCN: $e.SumMovCN,
              transactionsCount: $e.TransactionsCount
            })));
            O(ke), ie(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${ke.length} \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439`, "success");
          } else O([]), ie("\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B", "warning");
        } catch (_e) {
          ie("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445: " + _e.message, "error"), O([]);
        } finally {
          D(false);
        }
      } else ie("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430", "warning");
    }, [
      A,
      E,
      w,
      v,
      i
    ]);
    reactExports.useEffect(() => {
      g && E && w && C !== g && (b(g), d(g), _(g), Ae(g));
    }, [
      g,
      E,
      w,
      C,
      Ae
    ]);
    const ce = (be) => {
      be.key === "Enter" && Ae();
    }, oe = (be) => be.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim(), pe = () => {
      const be = /* @__PURE__ */ new Date(), Ee = /* @__PURE__ */ new Date();
      Ee.setDate(Ee.getDate() - 30), j(ee(Ee)), S(ee(be));
    }, ue = () => {
      logAuditAction({
        action: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u0432 Excel",
        account_number: A,
        details: `\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443 ${A} \u0432 Excel \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 \u0441 ${E} \u043F\u043E ${w}`
      }), Y(T, [
        {
          key: "DOCDOPER",
          label: "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
        },
        {
          key: "EXECDT",
          label: "\u0412\u0440\u0435\u043C\u044F"
        },
        {
          key: "TXTDSCR",
          label: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"
        },
        {
          key: "MOVD",
          label: "\u0414\u0435\u0431\u0435\u0442"
        },
        {
          key: "MOVC",
          label: "\u041A\u0440\u0435\u0434\u0438\u0442"
        },
        {
          key: "CLIENTCOR",
          label: "\u041A\u043B\u0438\u0435\u043D\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442"
        },
        {
          key: "ACCCOR",
          label: "\u0421\u0447\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442"
        },
        {
          key: "NAMEBCR",
          label: "\u0411\u0430\u043D\u043A \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442"
        },
        {
          key: "MOVDN",
          label: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u0434\u0435\u0431\u0435\u0442\u0443"
        },
        {
          key: "MOVCN",
          label: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0443"
        },
        {
          key: "doper",
          label: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
        }
      ], `\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438_${A}_${E}_${w}`);
    }, le = () => {
      ue();
    }, ve = (be, Ee) => ({
      filterDropdown: ({ setSelectedKeys: _e, selectedKeys: xe, confirm: Se, clearFilters: je }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${Ee}`,
            value: xe[0],
            onChange: (Te) => _e(Te.target.value ? [
              Te.target.value
            ] : []),
            onPressEnter: () => Se(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => Se(),
                icon: jsxRuntimeExports.jsx(RefIcon$G, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => je(),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u0421\u0431\u0440\u043E\u0441"
              })
            ]
          })
        ]
      }),
      filterIcon: (_e) => jsxRuntimeExports.jsx(RefIcon$G, {
        style: {
          color: _e ? "#1890ff" : void 0
        }
      }),
      onFilter: (_e, xe) => xe[be] ? xe[be].toString().toLowerCase().includes(_e.toLowerCase()) : false
    }), ge = React.useMemo(() => [
      {
        title: "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
        key: "docDate",
        width: 180,
        render: (be, Ee) => jsxRuntimeExports.jsxs("span", {
          className: "default-value",
          children: [
            Ee.DOCDOPER || "N/A",
            " ",
            Ee.EXECDT || "N/A"
          ]
        }),
        ...ve("DOCDOPER", "\u0434\u0430\u0442\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430")
      },
      {
        title: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
        dataIndex: "TXTDSCR",
        key: "TXTDSCR",
        width: 250,
        render: (be) => be || "N/A",
        ...ve("TXTDSCR", "\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F")
      },
      {
        title: "\u0414\u0435\u0431\u0435\u0442",
        dataIndex: "MOVD",
        key: "MOVD",
        width: 130,
        render: (be) => ne(be)
      },
      {
        title: "\u041A\u0440\u0435\u0434\u0438\u0442",
        dataIndex: "MOVC",
        key: "MOVC",
        width: 130,
        render: (be) => ne(be)
      },
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "CLIENTCOR",
        key: "CLIENTCOR",
        width: 200,
        render: (be) => be || "N/A",
        ...ve("CLIENTCOR", "\u043A\u043B\u0438\u0435\u043D\u0442\u0430")
      },
      {
        title: "\u0421\u0447\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "ACCCOR",
        key: "ACCCOR",
        width: 180,
        render: (be) => be || "N/A",
        ...ve("ACCCOR", "\u0441\u0447\u0435\u0442\u0430")
      },
      {
        title: "\u0411\u0430\u043D\u043A \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "NAMEBCR",
        key: "NAMEBCR",
        width: 180,
        render: (be) => be || "N/A",
        ...ve("NAMEBCR", "\u0431\u0430\u043D\u043A\u0430")
      },
      {
        title: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u0434\u0435\u0431\u0435\u0442\u0443",
        dataIndex: "MOVDN",
        key: "MOVDN",
        width: 150,
        render: (be) => ne(be)
      },
      {
        title: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0443",
        dataIndex: "MOVCN",
        key: "MOVCN",
        width: 150,
        render: (be) => ne(be)
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "doper",
        key: "doper",
        width: 130,
        render: (be) => be || "N/A"
      }
    ], []);
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        M.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: M.message,
          type: M.type,
          onClose: se,
          duration: 3e3
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "block_info_prems content-page",
          align: "center",
          children: [
            i && jsxRuntimeExports.jsx("div", {
              style: {
                textAlign: "right",
                marginBottom: 12
              },
              children: jsxRuntimeExports.jsx(Button$2, {
                onClick: () => p(proxyTerminalPath()),
                children: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043F\u043E \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0443 \u041F\u0440\u043E\u043A\u0441\u0438 \u041F\u044D\u0439"
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "processing-integration",
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "processing-integration__container",
                  children: jsxRuntimeExports.jsx("div", {
                    className: "processing-integration__search-card",
                    children: jsxRuntimeExports.jsx("div", {
                      className: "search-card",
                      children: jsxRuntimeExports.jsxs("div", {
                        className: "search-card__content",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "search-card__input-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                htmlFor: "accountNumber",
                                className: "search-card__label",
                                children: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                id: "accountNumber",
                                value: u,
                                onChange: fe,
                                onKeyPress: ce,
                                className: "search-card__input",
                                disabled: R || !!g,
                                placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "search-card__date-group",
                            children: [
                              jsxRuntimeExports.jsxs("div", {
                                className: "date-input-group",
                                children: [
                                  jsxRuntimeExports.jsx("label", {
                                    htmlFor: "fromDate",
                                    className: "search-card__label",
                                    children: "\u0421 \u0434\u0430\u0442\u044B"
                                  }),
                                  jsxRuntimeExports.jsx(CustomDateInput, {
                                    id: "fromDate",
                                    type: "date",
                                    value: E,
                                    onChange: (be) => de({
                                      target: {
                                        name: "fromDate",
                                        value: be
                                      }
                                    }),
                                    disabled: R
                                  })
                                ]
                              }),
                              jsxRuntimeExports.jsx("div", {
                                className: "date-separator",
                                children: "\u2014"
                              }),
                              jsxRuntimeExports.jsxs("div", {
                                className: "date-input-group",
                                children: [
                                  jsxRuntimeExports.jsx("label", {
                                    htmlFor: "toDate",
                                    className: "search-card__label",
                                    children: "\u041F\u043E \u0434\u0430\u0442\u0443"
                                  }),
                                  jsxRuntimeExports.jsx(CustomDateInput, {
                                    id: "toDate",
                                    type: "date",
                                    value: w,
                                    onChange: (be) => de({
                                      target: {
                                        name: "toDate",
                                        value: be
                                      }
                                    }),
                                    disabled: R
                                  })
                                ]
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "search-card__buttons",
                            children: [
                              jsxRuntimeExports.jsx("button", {
                                onClick: () => Ae(),
                                disabled: !A.trim() && !g || R || !!g && !i,
                                className: `search-card__button ${R ? "search-card__button--loading" : ""}`,
                                children: R ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438"
                              }),
                              jsxRuntimeExports.jsx("button", {
                                onClick: pe,
                                disabled: R,
                                className: "search-card__button search-card__button--secondary",
                                children: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0434\u0430\u0442\u044B"
                              }),
                              T.length > 0 && jsxRuntimeExports.jsx("button", {
                                onClick: le,
                                disabled: R,
                                className: "search-card__button search-card__button--export",
                                children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                              })
                            ]
                          })
                        ]
                      })
                    })
                  })
                }),
                T.length > 0 && jsxRuntimeExports.jsx("div", {
                  className: "processing-integration__limits-table",
                  children: jsxRuntimeExports.jsxs("div", {
                    className: "limits-table",
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        className: "limits-table__header",
                        children: jsxRuntimeExports.jsxs("h2", {
                          className: "limits-table__title",
                          children: [
                            "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443",
                            " ",
                            oe(u),
                            E && w && jsxRuntimeExports.jsxs("span", {
                              className: "date-range",
                              children: [
                                "(",
                                E,
                                " \u2014 ",
                                w,
                                ")"
                              ]
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsx("div", {
                        className: "limits-table__container",
                        children: jsxRuntimeExports.jsx("div", {
                          className: "limits-table__wrapper",
                          children: jsxRuntimeExports.jsx(Table, {
                            tableId: "account-operations-table",
                            rowKey: (be, Ee) => `${be.PID || be.DOCDOPER}-${Ee}`,
                            columns: ge,
                            dataSource: T,
                            pagination: {
                              pageSize: 15,
                              showSizeChanger: true,
                              position: [
                                "topRight",
                                "bottomRight"
                              ],
                              showTotal: (be) => `\u0412\u0441\u0435\u0433\u043E ${be} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
                            },
                            sticky: true,
                            bordered: true,
                            scroll: {
                              x: "max-content",
                              y: "55vh"
                            }
                          })
                        })
                      })
                    ]
                  })
                }),
                R && jsxRuntimeExports.jsx("div", {
                  className: "processing-integration__loading",
                  children: jsxRuntimeExports.jsx("div", {
                    className: "spinner"
                  })
                }),
                !R && T.length === 0 && A.length > 0 && jsxRuntimeExports.jsx("div", {
                  className: "processing-integration__no-data",
                  children: jsxRuntimeExports.jsxs("div", {
                    className: "no-data",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                      }),
                      jsxRuntimeExports.jsxs("p", {
                        children: [
                          "\u0414\u043B\u044F \u0441\u0447\u0435\u0442\u0430 ",
                          oe(u),
                          " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434."
                        ]
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx("style", {
          jsx: true,
          children: `
        .search-card__button--export {
          background-color: #2196f3;
        }

        .search-card__button--export:hover:not(:disabled) {
          background-color: #0b7dda;
        }
      `
        })
      ]
    });
  };
}
