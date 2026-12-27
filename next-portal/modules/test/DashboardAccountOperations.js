// Recovered from the test release. Shared dependencies are bound once.
export default function bindDashboardAccountOperations({
  AlertMessage,
  Button$2,
  CustomDateInput,
  Input$1,
  React,
  RefIcon$C,
  Space$1,
  Table,
  jsxRuntimeExports,
  logAuditAction,
  reactExports,
  useExcelExport,
  useLocation
}) {
  return function DashboardAccountOperations() {
    const [i, u] = reactExports.useState(""), d = useLocation(), p = new URLSearchParams(d.search).get("account"), [m, h] = reactExports.useState(""), [g, v] = reactExports.useState(""), [A, b] = reactExports.useState(""), [E, j] = reactExports.useState(""), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState([]), [R, M] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), { exportToExcel: T } = useExcelExport(), D = (xe) => {
      const ie = xe.getFullYear(), be = String(xe.getMonth() + 1).padStart(2, "0"), Ae = String(xe.getDate()).padStart(2, "0");
      return `${ie}-${be}-${Ae}`;
    }, O = (xe) => {
      if (!xe) return "";
      const ie = parseFloat(xe.replace(",", "."));
      return isNaN(ie) ? "" : ie.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    };
    reactExports.useEffect(() => {
      const xe = /* @__PURE__ */ new Date(), ie = new Date(xe);
      ie.setDate(xe.getDate() - 30), v(D(ie)), b(D(xe));
    }, []);
    const q = (xe, ie = "success") => {
      M({
        show: true,
        message: xe,
        type: ie
      });
    }, Y = () => {
      M({
        show: false,
        message: "",
        type: "success"
      });
    }, te = (xe) => {
      const ie = xe.target.value;
      u(ie), h(ie.replace(/\s/g, ""));
    }, ne = (xe) => {
      const { name: ie, value: be } = xe.target;
      ie === "fromDate" ? v(be) : b(be);
    }, le = (xe) => {
      if (!xe) return "";
      const [ie, be, Ae] = xe.split("-");
      return `${Ae}.${be}.${ie}`;
    }, ce = reactExports.useCallback(async (xe) => {
      const ie = xe || m;
      if (ie.trim()) {
        if (g && A && new Date(g) > new Date(A)) {
          q('\u0414\u0430\u0442\u0430 "\u0421" \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0430\u0442\u044B "\u041F\u043E"', "error");
          return;
        }
        logAuditAction({
          action: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0441\u0447\u0435\u0442\u0443",
          account_number: ie,
          details: `\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443 ${ie} \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 \u0441 ${g} \u043F\u043E ${A}`
        }), S(true);
        try {
          const be = "http://10.65.10.19:5000", Ae = new URLSearchParams(), ye = localStorage.getItem("access_token");
          g && Ae.append("startDate", le(g)), A && Ae.append("endDate", le(A)), Ae.append("accountNumber", ie);
          const _e = `${be}/account/operations?${Ae.toString()}`, we = await fetch(_e, {
            headers: {
              Authorization: `Bearer ${ye}`
            }
          });
          if (!we.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445");
          const ve = await we.json();
          if (ve && Array.isArray(ve)) {
            const Se = ve.flatMap((Re) => Re.Transactions.map(($e) => ({
              ...$e,
              doper: Re.DOPER,
              kurs: Re.Kurs,
              sumBalOut: Re.SumBalOut,
              sumMovD: Re.SumMovD,
              sumMovC: Re.SumMovC,
              sumMovDN: Re.SumMovDN,
              sumMovCN: Re.SumMovCN,
              transactionsCount: Re.TransactionsCount
            })));
            _(Se), q(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${Se.length} \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439`, "success");
          } else _([]), q("\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B", "warning");
        } catch (be) {
          q("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445: " + be.message, "error"), _([]);
        } finally {
          S(false);
        }
      } else q("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430", "warning");
    }, [
      m,
      g,
      A
    ]);
    reactExports.useEffect(() => {
      p && g && A && E !== p && (h(p), u(p), j(p), ce(p));
    }, [
      p,
      g,
      A,
      E,
      ce
    ]);
    const fe = (xe) => {
      xe.key === "Enter" && ce();
    }, ue = (xe) => xe.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim(), ge = () => {
      const xe = /* @__PURE__ */ new Date(), ie = /* @__PURE__ */ new Date();
      ie.setDate(ie.getDate() - 30), v(D(ie)), b(D(xe));
    }, me = () => {
      logAuditAction({
        action: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u0432 Excel",
        account_number: m,
        details: `\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u044B\u043F\u0438\u0441\u043A\u0438 \u043F\u043E \u0441\u0447\u0435\u0442\u0443 ${m} \u0432 Excel \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 \u0441 ${g} \u043F\u043E ${A}`
      }), T(C, [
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
      ], `\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438_${m}_${g}_${A}`);
    }, se = () => {
      me();
    }, oe = (xe, ie) => ({
      filterDropdown: ({ setSelectedKeys: be, selectedKeys: Ae, confirm: ye, clearFilters: _e }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${ie}`,
            value: Ae[0],
            onChange: (we) => be(we.target.value ? [
              we.target.value
            ] : []),
            onPressEnter: () => ye(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => ye(),
                icon: jsxRuntimeExports.jsx(RefIcon$C, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => _e(),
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
      filterIcon: (be) => jsxRuntimeExports.jsx(RefIcon$C, {
        style: {
          color: be ? "#1890ff" : void 0
        }
      }),
      onFilter: (be, Ae) => Ae[xe] ? Ae[xe].toString().toLowerCase().includes(be.toLowerCase()) : false
    }), pe = React.useMemo(() => [
      {
        title: "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
        key: "docDate",
        width: 180,
        render: (xe, ie) => jsxRuntimeExports.jsxs("span", {
          className: "default-value",
          children: [
            ie.DOCDOPER || "N/A",
            " ",
            ie.EXECDT || "N/A"
          ]
        }),
        ...oe("DOCDOPER", "\u0434\u0430\u0442\u044B \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430")
      },
      {
        title: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
        dataIndex: "TXTDSCR",
        key: "TXTDSCR",
        width: 250,
        render: (xe) => xe || "N/A",
        ...oe("TXTDSCR", "\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F")
      },
      {
        title: "\u0414\u0435\u0431\u0435\u0442",
        dataIndex: "MOVD",
        key: "MOVD",
        width: 130,
        render: (xe) => O(xe)
      },
      {
        title: "\u041A\u0440\u0435\u0434\u0438\u0442",
        dataIndex: "MOVC",
        key: "MOVC",
        width: 130,
        render: (xe) => O(xe)
      },
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "CLIENTCOR",
        key: "CLIENTCOR",
        width: 200,
        render: (xe) => xe || "N/A",
        ...oe("CLIENTCOR", "\u043A\u043B\u0438\u0435\u043D\u0442\u0430")
      },
      {
        title: "\u0421\u0447\u0435\u0442 \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "ACCCOR",
        key: "ACCCOR",
        width: 180,
        render: (xe) => xe || "N/A",
        ...oe("ACCCOR", "\u0441\u0447\u0435\u0442\u0430")
      },
      {
        title: "\u0411\u0430\u043D\u043A \u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
        dataIndex: "NAMEBCR",
        key: "NAMEBCR",
        width: 180,
        render: (xe) => xe || "N/A",
        ...oe("NAMEBCR", "\u0431\u0430\u043D\u043A\u0430")
      },
      {
        title: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u0434\u0435\u0431\u0435\u0442\u0443",
        dataIndex: "MOVDN",
        key: "MOVDN",
        width: 150,
        render: (xe) => O(xe)
      },
      {
        title: "\u041E\u0431\u043E\u0440\u043E\u0442 \u043F\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u0443",
        dataIndex: "MOVCN",
        key: "MOVCN",
        width: 150,
        render: (xe) => O(xe)
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "doper",
        key: "doper",
        width: 130,
        render: (xe) => xe || "N/A"
      }
    ], []);
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        R.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: R.message,
          type: R.type,
          onClose: Y,
          duration: 3e3
        }),
        jsxRuntimeExports.jsx("div", {
          className: "block_info_prems content-page",
          align: "center",
          children: jsxRuntimeExports.jsxs("div", {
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
                              value: i,
                              onChange: te,
                              onKeyPress: fe,
                              className: "search-card__input",
                              disabled: w || !!p,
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
                                  value: g,
                                  onChange: (xe) => ne({
                                    target: {
                                      name: "fromDate",
                                      value: xe
                                    }
                                  }),
                                  disabled: w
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
                                  value: A,
                                  onChange: (xe) => ne({
                                    target: {
                                      name: "toDate",
                                      value: xe
                                    }
                                  }),
                                  disabled: w
                                })
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "search-card__buttons",
                          children: [
                            jsxRuntimeExports.jsx("button", {
                              onClick: () => ce(),
                              disabled: !m.trim() && !p || w || !!p,
                              className: `search-card__button ${w ? "search-card__button--loading" : ""}`,
                              children: w ? "\u041F\u043E\u0438\u0441\u043A..." : "\u041D\u0430\u0439\u0442\u0438"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              onClick: ge,
                              disabled: w,
                              className: "search-card__button search-card__button--secondary",
                              children: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0434\u0430\u0442\u044B"
                            }),
                            C.length > 0 && jsxRuntimeExports.jsx("button", {
                              onClick: se,
                              disabled: w,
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
              C.length > 0 && jsxRuntimeExports.jsx("div", {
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
                          ue(i),
                          g && A && jsxRuntimeExports.jsxs("span", {
                            className: "date-range",
                            children: [
                              "(",
                              g,
                              " \u2014 ",
                              A,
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
                          rowKey: (xe, ie) => `${xe.PID || xe.DOCDOPER}-${ie}`,
                          columns: pe,
                          dataSource: C,
                          pagination: {
                            pageSize: 15,
                            showSizeChanger: true,
                            showTotal: (xe) => `\u0412\u0441\u0435\u0433\u043E ${xe} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
                          },
                          sticky: true,
                          bordered: true,
                          scroll: {
                            x: "max-content"
                          }
                        })
                      })
                    })
                  ]
                })
              }),
              w && jsxRuntimeExports.jsx("div", {
                className: "processing-integration__loading",
                children: jsxRuntimeExports.jsx("div", {
                  className: "spinner"
                })
              }),
              !w && C.length === 0 && m.length > 0 && jsxRuntimeExports.jsx("div", {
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
                        ue(i),
                        " \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439 \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434."
                      ]
                    })
                  ]
                })
              })
            ]
          })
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
