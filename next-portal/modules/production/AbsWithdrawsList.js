// Recovered from the production release. Shared dependencies are bound once.
export default function bindAbsWithdrawsList({
  AlertMessage,
  FcOk,
  FcProcess,
  Input,
  PayIcon,
  PayedIcon,
  STATEMENT_ACCOUNT_NUMBER,
  Spinner,
  Table,
  formatDateForQuery,
  jsxRuntimeExports,
  reactExports,
  today
}) {
  return function AbsWithdrawsList() {
    const i = "http://10.65.10.20:5000", u = localStorage.getItem("access_token"), [d, f] = reactExports.useState(today()), [p, m] = reactExports.useState(today()), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState("all"), [_, R] = reactExports.useState(false), [D, T] = reactExports.useState([]), [O, M] = reactExports.useState(false), [H, Y] = reactExports.useState(/* @__PURE__ */ new Set()), [ee, ne] = reactExports.useState(false), [ie, se] = reactExports.useState(false), [fe, de] = reactExports.useState(null), [he, Ae] = reactExports.useState(null), ce = (ke, $e = "success") => {
      Ae({
        message: ke,
        type: $e
      }), setTimeout(() => Ae(null), 3500);
    }, oe = reactExports.useMemo(() => h.flatMap((ke) => (ke.Transactions || []).map(($e) => ({
      ...$e,
      doper: ke.DOPER,
      kurs: ke.Kurs,
      sumBalOut: ke.SumBalOut,
      sumMovD: ke.SumMovD,
      sumMovC: ke.SumMovC,
      account: ke.Account,
      _key: `${ke.DOPER}__${$e.NUMDOC}__${$e.REFER}`
    }))), [
      h
    ]), pe = reactExports.useCallback(async ({ showSuccess: ke = false } = {}) => {
      A(true), E(false), T([]), M(false);
      try {
        const $e = formatDateForQuery(d), ct = formatDateForQuery(p), jt = `${i}/abs-withdraw/operations?start_date=${$e}&end_date=${ct}&accountNumber=${STATEMENT_ACCOUNT_NUMBER}`, St = await fetch(jt, {
          headers: u ? {
            Authorization: `Bearer ${u}`
          } : void 0
        });
        if (!St.ok) throw new Error(`HTTP ${St.status}`);
        const it = await St.json();
        g(it || []), E(true), ke && ce(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${(it || []).reduce((Ft, kt) => {
          var _a;
          return Ft + (((_a = kt.Transactions) == null ? void 0 : _a.length) || 0);
        }, 0)} \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439`, "success");
      } catch ($e) {
        console.error($e), ce("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error");
      } finally {
        A(false);
      }
    }, [
      i,
      u,
      d,
      p
    ]), ue = async () => {
      try {
        const ke = formatDateForQuery(d), $e = formatDateForQuery(p), ct = `${i}/abs-withdraw/operations?start_date=${ke}&end_date=${$e}&accountNumber=${STATEMENT_ACCOUNT_NUMBER}`, jt = await fetch(ct, {
          headers: u ? {
            Authorization: `Bearer ${u}`
          } : void 0
        });
        if (!jt.ok) return;
        const St = await jt.json();
        g(St || []);
      } catch {
      }
    };
    reactExports.useEffect(() => {
      pe();
    }, [
      pe
    ]);
    const le = reactExports.useMemo(() => {
      let ke = oe;
      if (S === "paid" && (ke = ke.filter(($e) => $e.IsPayed)), S === "unpaid" && (ke = ke.filter(($e) => !$e.IsPayed)), j.trim()) {
        const $e = j.toLowerCase();
        ke = ke.filter((ct) => [
          ct.NUMDOC,
          ct.CLIENTCOR,
          ct.TXTDSCR,
          ct.REFER,
          ct.ACCCOR,
          ct.NAMEBCR,
          ct.doper
        ].some((jt) => jt && String(jt).toLowerCase().includes($e)));
      }
      return ke;
    }, [
      oe,
      S,
      j
    ]), ve = () => {
      if (O) {
        T([]), M(false);
        return;
      }
      T(le.map((ke) => ke._key)), M(true);
    }, ge = () => {
      T(le.filter((ke) => !ke.IsPayed).map((ke) => ke._key)), M(false);
    }, be = reactExports.useMemo(() => oe.filter((ke) => ke.IsPayed).length, [
      oe
    ]), Ee = reactExports.useMemo(() => oe.filter((ke) => !ke.IsPayed).length, [
      oe
    ]), _e = async (ke) => {
      if (!ke.account) throw new Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 (account) \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438");
      const $e = new URLSearchParams({
        date: ke.doper || "",
        execdt: ke.EXECDT || "",
        txtdscr: ke.TXTDSCR || "",
        txnumdoc: ke.NUMDOC || ""
      }), ct = `${i}/abs-withdraw/transactions/pay?${$e.toString()}`, jt = await fetch(ct, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...u ? {
            Authorization: `Bearer ${u}`
          } : {}
        },
        body: JSON.stringify({
          payer_iban: ke.account
        })
      }), St = await jt.json().catch(() => ({}));
      if (!jt.ok) throw new Error(St.error || `\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${jt.status}`);
      if (St.error) throw new Error(St.error);
      return St;
    }, xe = (ke) => {
      if (ke.IsPayed) {
        ce("\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430", "warning");
        return;
      }
      de(ke), se(true);
    }, Se = async () => {
      if (!fe) return;
      se(false);
      const ke = fe;
      de(null), Y(($e) => /* @__PURE__ */ new Set([
        ...$e,
        ke._key
      ]));
      try {
        await _e(ke), ce("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430!", "success"), setTimeout(ue, 800);
      } catch ($e) {
        console.error($e), ce(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B: ${$e.message}`, "error");
      } finally {
        Y(($e) => {
          const ct = new Set($e);
          return ct.delete(ke._key), ct;
        });
      }
    }, je = () => {
      if (le.filter(($e) => D.includes($e._key) && !$e.IsPayed).length === 0) {
        ce("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439", "warning");
        return;
      }
      ne(true);
    }, Te = async () => {
      ne(false);
      const ke = le.filter((it) => D.includes(it._key) && !it.IsPayed);
      Y((it) => /* @__PURE__ */ new Set([
        ...it,
        ...ke.map((Ft) => Ft._key)
      ]));
      let $e = 0;
      const ct = [], jt = 50, St = 3e3;
      for (let it = 0; it < ke.length; it += jt) {
        const Ft = ke.slice(it, it + jt);
        await Promise.all(Ft.map(async (kt) => {
          try {
            await _e(kt), $e += 1;
          } catch (pr) {
            ct.push({
              numdoc: kt.NUMDOC,
              error: pr.message
            });
          }
        })), it + jt < ke.length && await new Promise((kt) => setTimeout(kt, St));
      }
      ce(`\u0423\u0441\u043F\u0435\u0448\u043D\u043E: ${$e}. \u041E\u0448\u0438\u0431\u043E\u043A: ${ct.length}.`, ct.length === 0 ? "success" : "warning"), ct.length && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", ct), Y((it) => {
        const Ft = new Set(it);
        return ke.forEach((kt) => Ft.delete(kt._key)), Ft;
      }), setTimeout(ue, 800);
    }, Ie = {
      selectedRowKeys: D,
      onChange: (ke) => {
        T(ke), M(ke.length === le.length && le.length > 0);
      }
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs("div", {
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
                    className: "my-applications-header",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        className: _ ? "Unloading" : "filter-toggle",
                        onClick: () => R((ke) => !ke),
                        disabled: !b,
                        children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                      }),
                      jsxRuntimeExports.jsx("pre", {
                        children: " "
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "save",
                        onClick: je,
                        disabled: D.length === 0 || H.size > 0,
                        children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: ve,
                        className: O ? "selectAll-toggle" : "",
                        disabled: !b,
                        children: O ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "edit",
                        onClick: ge,
                        disabled: !b,
                        children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435"
                      }),
                      b && jsxRuntimeExports.jsxs("div", {
                        className: "selection-stats-card",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "stat",
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                className: "label",
                                children: "\u0412\u044B\u0431\u0440\u0430\u043D\u043E"
                              }),
                              jsxRuntimeExports.jsx("strong", {
                                className: "value",
                                children: D.length
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("div", {
                            className: "divider"
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "stat",
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                className: "label",
                                children: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                              }),
                              jsxRuntimeExports.jsx("strong", {
                                className: "value paid",
                                children: be
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("div", {
                            className: "divider"
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "stat",
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                className: "label",
                                children: "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                              }),
                              jsxRuntimeExports.jsx("strong", {
                                className: "value",
                                children: Ee
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsx("div", {
                            className: "divider"
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "stat highlight",
                            children: [
                              jsxRuntimeExports.jsx("span", {
                                className: "label",
                                children: "\u0412\u0441\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439"
                              }),
                              jsxRuntimeExports.jsx("strong", {
                                className: "value amount",
                                children: oe.length
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  _ && b && jsxRuntimeExports.jsxs("div", {
                    className: "filters animate-slideIn",
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        placeholder: "\u041F\u043E\u0438\u0441\u043A (\u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442, \u043A\u043B\u0438\u0435\u043D\u0442, \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435, \u0440\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u2026)",
                        style: {
                          minWidth: 280
                        },
                        value: j,
                        onChange: (ke) => w(ke.target.value)
                      }),
                      jsxRuntimeExports.jsxs("select", {
                        value: S,
                        onChange: (ke) => C(ke.target.value),
                        style: {
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "1px solid #ccc"
                        },
                        children: [
                          jsxRuntimeExports.jsx("option", {
                            value: "all",
                            children: "\u0412\u0441\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044B"
                          }),
                          jsxRuntimeExports.jsx("option", {
                            value: "paid",
                            children: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                          }),
                          jsxRuntimeExports.jsx("option", {
                            value: "unpaid",
                            children: "\u041D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "my-applications-sub-header",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          "\u041D\u0430\u0447\u0430\u043B\u043E\xA0",
                          jsxRuntimeExports.jsx(Input, {
                            type: "date",
                            value: d,
                            onChange: (ke) => f(ke),
                            style: {
                              width: 150
                            }
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          "\u041A\u043E\u043D\u0435\u0446\xA0",
                          jsxRuntimeExports.jsx(Input, {
                            type: "date",
                            value: p,
                            onChange: (ke) => m(ke),
                            style: {
                              width: 150
                            }
                          })
                        ]
                      }),
                      v && jsxRuntimeExports.jsx(Spinner, {
                        size: "small"
                      }),
                      v && jsxRuntimeExports.jsx("span", {
                        style: {
                          color: "#666"
                        },
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "my-applications-content",
                    style: {
                      position: "relative"
                    },
                    children: [
                      !b && !v && jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "3rem",
                          color: "gray"
                        },
                        children: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0435\u0440\u0438\u043E\u0434 \u0434\u043B\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438"
                      }),
                      v && jsxRuntimeExports.jsxs("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem"
                        },
                        children: [
                          jsxRuntimeExports.jsx(Spinner, {
                            center: true,
                            label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0432\u044B\u043F\u0438\u0441\u043A\u0443"
                          }),
                          "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026"
                        ]
                      }),
                      b && !v && le.length === 0 && jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem",
                          color: "gray"
                        },
                        children: "\u041D\u0435\u0442 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439 \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434"
                      }),
                      b && !v && le.length > 0 && jsxRuntimeExports.jsxs(Table, {
                        dataSource: le,
                        rowKey: "_key",
                        rowSelection: Ie,
                        bordered: true,
                        scroll: {
                          x: 2500
                        },
                        pagination: {
                          pageSize: 15
                        },
                        onRow: (ke) => ({
                          style: {
                            backgroundColor: ke.IsPayed ? "#e6ffe6" : "transparent"
                          }
                        }),
                        children: [
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                            dataIndex: "doper",
                            sortable: true
                          }, "doper"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0430\u0442\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                            dataIndex: "DOCDOPER",
                            sortable: true
                          }, "DOCDOPER"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0412\u0440\u0435\u043C\u044F",
                            dataIndex: "EXECDT",
                            sortable: true
                          }, "EXECDT"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430",
                            dataIndex: "NUMDOC",
                            sortable: true
                          }, "NUMDOC"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
                            dataIndex: "TXTDSCR",
                            width: 300
                          }, "TXTDSCR"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041A\u043B\u0438\u0435\u043D\u0442-\u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
                            dataIndex: "CLIENTCOR",
                            width: 250
                          }, "CLIENTCOR"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0447\u0451\u0442-\u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
                            dataIndex: "ACCCOR"
                          }, "ACCCOR"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0411\u0430\u043D\u043A-\u043A\u043E\u0440\u0440\u0435\u0441\u043F\u043E\u043D\u0434\u0435\u043D\u0442",
                            dataIndex: "NAMEBCR",
                            width: 250
                          }, "NAMEBCR"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0435\u0431\u0435\u0442",
                            dataIndex: "MOVD",
                            sortable: true,
                            align: "right"
                          }, "MOVD"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041A\u0440\u0435\u0434\u0438\u0442",
                            dataIndex: "MOVC",
                            sortable: true,
                            align: "right"
                          }, "MOVC"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0411\u0430\u043B\u0430\u043D\u0441 (\u043A\u043E\u043D\u0435\u0446)",
                            dataIndex: "sumBalOut",
                            sortable: true,
                            align: "right"
                          }, "sumBalOut"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0420\u0435\u0444\u0435\u0440\u0435\u043D\u0441",
                            dataIndex: "REFER",
                            sortable: true
                          }, "REFER"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0412\u0430\u043B\u044E\u0442\u043D\u0430\u044F \u0434\u0430\u0442\u0430",
                            dataIndex: "DVAL"
                          }, "DVAL"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u041A\u0443\u0440\u0441",
                            dataIndex: "kurs"
                          }, "kurs"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043E\u043F\u043B\u0430\u0442\u044B",
                            render: (ke, $e) => jsxRuntimeExports.jsx("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8
                              },
                              children: $e.IsPayed ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                children: [
                                  jsxRuntimeExports.jsx(FcOk, {
                                    style: {
                                      fontSize: 20
                                    }
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    style: {
                                      color: "green",
                                      fontWeight: 500
                                    },
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                  })
                                ]
                              }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                children: [
                                  jsxRuntimeExports.jsx(FcProcess, {
                                    style: {
                                      fontSize: 20
                                    }
                                  }),
                                  jsxRuntimeExports.jsx("span", {
                                    style: {
                                      color: "#999"
                                    },
                                    children: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442"
                                  })
                                ]
                              })
                            })
                          }, "status"),
                          jsxRuntimeExports.jsx(Table.Column, {
                            title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
                            fixed: "right",
                            render: (ke, $e) => {
                              const ct = H.has($e._key), jt = !!$e.IsPayed;
                              return jsxRuntimeExports.jsx("div", {
                                className: "active-table",
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `pay-button ${jt ? "paid" : ""}`,
                                  onClick: () => xe($e),
                                  disabled: ct || jt,
                                  children: ct ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F\u2026"
                                  }) : jt ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                    children: [
                                      jsxRuntimeExports.jsx("img", {
                                        src: PayedIcon,
                                        width: 24,
                                        height: 24,
                                        alt: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                      }),
                                      "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
                                    ]
                                  }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                                    children: [
                                      jsxRuntimeExports.jsx("img", {
                                        src: PayIcon,
                                        width: 24,
                                        height: 24,
                                        alt: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                                      }),
                                      "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                                    ]
                                  })
                                })
                              });
                            }
                          }, "actions")
                        ]
                      })
                    ]
                  })
                ]
              })
            }),
            he && jsxRuntimeExports.jsx(AlertMessage, {
              message: he.message,
              type: he.type,
              onClose: () => Ae(null)
            }),
            ee && jsxRuntimeExports.jsx("div", {
              className: "logout-confirmation",
              children: jsxRuntimeExports.jsxs("div", {
                className: "confirmation-box",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("h1", {
                        children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u043F\u043B\u0430\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsxs("p", {
                        children: [
                          "\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u0441\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438?",
                          jsxRuntimeExports.jsx("br", {}),
                          "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E:",
                          " ",
                          jsxRuntimeExports.jsx("strong", {
                            children: le.filter((ke) => D.includes(ke._key) && !ke.IsPayed).length
                          }),
                          jsxRuntimeExports.jsx("br", {}),
                          jsxRuntimeExports.jsx("br", {}),
                          "\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E."
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "confirmation-buttons",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        className: "confirm-btn",
                        onClick: Te,
                        children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "cancel-btn",
                        onClick: () => ne(false),
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      })
                    ]
                  })
                ]
              })
            }),
            ie && fe && jsxRuntimeExports.jsx("div", {
              className: "logout-confirmation",
              children: jsxRuntimeExports.jsxs("div", {
                className: "confirmation-box",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("h1", {
                        children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u043F\u043B\u0430\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsxs("p", {
                        children: [
                          "\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044E?",
                          jsxRuntimeExports.jsx("br", {}),
                          jsxRuntimeExports.jsx("strong", {
                            children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442:"
                          }),
                          " ",
                          fe.NUMDOC || "\u2014",
                          jsxRuntimeExports.jsx("br", {}),
                          jsxRuntimeExports.jsx("strong", {
                            children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435:"
                          }),
                          " ",
                          fe.TXTDSCR || "\u2014",
                          jsxRuntimeExports.jsx("br", {}),
                          jsxRuntimeExports.jsx("strong", {
                            children: "\u0414\u0430\u0442\u0430:"
                          }),
                          " ",
                          fe.doper || "\u2014",
                          jsxRuntimeExports.jsx("br", {}),
                          jsxRuntimeExports.jsx("br", {}),
                          "\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E."
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "confirmation-buttons",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        className: "confirm-btn",
                        onClick: Se,
                        children: "\u0414\u0430, \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "cancel-btn",
                        onClick: () => {
                          se(false), de(null);
                        },
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      })
                    ]
                  })
                ]
              })
            })
          ]
        }),
        jsxRuntimeExports.jsx("style", {
          children: `
        .pay-button {
          padding: 8px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
          min-width: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background-color: #f0f0f0;
          color: var(--text-color);
        }
/* .pay-button:hover \u0443\u0434\u0430\u043B\u0435\u043D */
        .pay-button.paid {
          background-color: #e6ffe6;
          color: #2c6e2c;
          cursor: default;
          opacity: 0.8;
        }
        .pay-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `
        })
      ]
    });
  };
}
