// Recovered from the test release. Shared dependencies are bound once.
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
    const i = "http://10.65.10.19:5000", u = localStorage.getItem("access_token"), [d, f] = reactExports.useState(today()), [p, m] = reactExports.useState(today()), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState("all"), [_, R] = reactExports.useState(false), [M, T] = reactExports.useState([]), [D, O] = reactExports.useState(false), [q, Y] = reactExports.useState(/* @__PURE__ */ new Set()), [te, ne] = reactExports.useState(false), [le, ce] = reactExports.useState(false), [fe, ue] = reactExports.useState(null), [ge, me] = reactExports.useState(null), se = (Te, Ie = "success") => {
      me({
        message: Te,
        type: Ie
      }), setTimeout(() => me(null), 3500);
    }, oe = reactExports.useMemo(() => h.flatMap((Te) => (Te.Transactions || []).map((Ie) => ({
      ...Ie,
      doper: Te.DOPER,
      kurs: Te.Kurs,
      sumBalOut: Te.SumBalOut,
      sumMovD: Te.SumMovD,
      sumMovC: Te.SumMovC,
      account: Te.Account,
      _key: `${Te.DOPER}__${Ie.NUMDOC}__${Ie.REFER}`
    }))), [
      h
    ]), pe = reactExports.useCallback(async ({ showSuccess: Te = false } = {}) => {
      A(true), E(false), T([]), O(false);
      try {
        const Ie = formatDateForQuery(d), jt = formatDateForQuery(p), ut = `${i}/abs-withdraw/operations?start_date=${Ie}&end_date=${jt}&accountNumber=${STATEMENT_ACCOUNT_NUMBER}`, it = await fetch(ut, {
          headers: u ? {
            Authorization: `Bearer ${u}`
          } : void 0
        });
        if (!it.ok) throw new Error(`HTTP ${it.status}`);
        const Je = await it.json();
        g(Je || []), E(true), Te && se(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${(Je || []).reduce(($t, kt) => {
          var _a;
          return $t + (((_a = kt.Transactions) == null ? void 0 : _a.length) || 0);
        }, 0)} \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439`, "success");
      } catch (Ie) {
        console.error(Ie), se("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u044B\u043F\u0438\u0441\u043A\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0440\u0432\u0435\u0440.", "error");
      } finally {
        A(false);
      }
    }, [
      i,
      u,
      d,
      p
    ]), xe = async () => {
      try {
        const Te = formatDateForQuery(d), Ie = formatDateForQuery(p), jt = `${i}/abs-withdraw/operations?start_date=${Te}&end_date=${Ie}&accountNumber=${STATEMENT_ACCOUNT_NUMBER}`, ut = await fetch(jt, {
          headers: u ? {
            Authorization: `Bearer ${u}`
          } : void 0
        });
        if (!ut.ok) return;
        const it = await ut.json();
        g(it || []);
      } catch {
      }
    };
    reactExports.useEffect(() => {
      pe();
    }, [
      pe
    ]);
    const ie = reactExports.useMemo(() => {
      let Te = oe;
      if (S === "paid" && (Te = Te.filter((Ie) => Ie.IsPayed)), S === "unpaid" && (Te = Te.filter((Ie) => !Ie.IsPayed)), j.trim()) {
        const Ie = j.toLowerCase();
        Te = Te.filter((jt) => [
          jt.NUMDOC,
          jt.CLIENTCOR,
          jt.TXTDSCR,
          jt.REFER,
          jt.ACCCOR,
          jt.NAMEBCR,
          jt.doper
        ].some((ut) => ut && String(ut).toLowerCase().includes(Ie)));
      }
      return Te;
    }, [
      oe,
      S,
      j
    ]), be = () => {
      if (D) {
        T([]), O(false);
        return;
      }
      T(ie.map((Te) => Te._key)), O(true);
    }, Ae = () => {
      T(ie.filter((Te) => !Te.IsPayed).map((Te) => Te._key)), O(false);
    }, ye = reactExports.useMemo(() => oe.filter((Te) => Te.IsPayed).length, [
      oe
    ]), _e = reactExports.useMemo(() => oe.filter((Te) => !Te.IsPayed).length, [
      oe
    ]), we = async (Te) => {
      if (!Te.account) throw new Error("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u043E\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 (account) \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438");
      const Ie = new URLSearchParams({
        date: Te.doper || "",
        execdt: Te.EXECDT || "",
        txtdscr: Te.TXTDSCR || "",
        txnumdoc: Te.NUMDOC || ""
      }), jt = `${i}/abs-withdraw/transactions/pay?${Ie.toString()}`, ut = await fetch(jt, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...u ? {
            Authorization: `Bearer ${u}`
          } : {}
        },
        body: JSON.stringify({
          payer_iban: Te.account
        })
      }), it = await ut.json().catch(() => ({}));
      if (!ut.ok) throw new Error(it.error || `\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${ut.status}`);
      if (it.error) throw new Error(it.error);
      return it;
    }, ve = (Te) => {
      if (Te.IsPayed) {
        se("\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430", "warning");
        return;
      }
      ue(Te), ce(true);
    }, Se = async () => {
      if (!fe) return;
      ce(false);
      const Te = fe;
      ue(null), Y((Ie) => /* @__PURE__ */ new Set([
        ...Ie,
        Te._key
      ]));
      try {
        await we(Te), se("\u041E\u043F\u043B\u0430\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430!", "success"), setTimeout(xe, 800);
      } catch (Ie) {
        console.error(Ie), se(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B: ${Ie.message}`, "error");
      } finally {
        Y((Ie) => {
          const jt = new Set(Ie);
          return jt.delete(Te._key), jt;
        });
      }
    }, Re = () => {
      if (ie.filter((Ie) => M.includes(Ie._key) && !Ie.IsPayed).length === 0) {
        se("\u041D\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439", "warning");
        return;
      }
      ne(true);
    }, $e = async () => {
      ne(false);
      const Te = ie.filter((Je) => M.includes(Je._key) && !Je.IsPayed);
      Y((Je) => /* @__PURE__ */ new Set([
        ...Je,
        ...Te.map(($t) => $t._key)
      ]));
      let Ie = 0;
      const jt = [], ut = 50, it = 3e3;
      for (let Je = 0; Je < Te.length; Je += ut) {
        const $t = Te.slice(Je, Je + ut);
        await Promise.all($t.map(async (kt) => {
          try {
            await we(kt), Ie += 1;
          } catch (sr) {
            jt.push({
              numdoc: kt.NUMDOC,
              error: sr.message
            });
          }
        })), Je + ut < Te.length && await new Promise((kt) => setTimeout(kt, it));
      }
      se(`\u0423\u0441\u043F\u0435\u0448\u043D\u043E: ${Ie}. \u041E\u0448\u0438\u0431\u043E\u043A: ${jt.length}.`, jt.length === 0 ? "success" : "warning"), jt.length && console.error("\u041E\u0448\u0438\u0431\u043A\u0438 \u043E\u043F\u043B\u0430\u0442\u044B:", jt), Y((Je) => {
        const $t = new Set(Je);
        return Te.forEach((kt) => $t.delete(kt._key)), $t;
      }), setTimeout(xe, 800);
    }, Pe = {
      selectedRowKeys: M,
      onChange: (Te) => {
        T(Te), O(Te.length === ie.length && ie.length > 0);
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
                        onClick: () => R((Te) => !Te),
                        disabled: !b,
                        children: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                      }),
                      jsxRuntimeExports.jsx("pre", {
                        children: " "
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "save",
                        onClick: Re,
                        disabled: M.length === 0 || q.size > 0,
                        children: "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        onClick: be,
                        className: D ? "selectAll-toggle" : "",
                        disabled: !b,
                        children: D ? "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        className: "edit",
                        onClick: Ae,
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
                                children: M.length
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
                                children: ye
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
                                children: _e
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
                        onChange: (Te) => w(Te.target.value)
                      }),
                      jsxRuntimeExports.jsxs("select", {
                        value: S,
                        onChange: (Te) => C(Te.target.value),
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
                            onChange: (Te) => f(Te),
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
                            onChange: (Te) => m(Te),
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
                      b && !v && ie.length === 0 && jsxRuntimeExports.jsx("div", {
                        style: {
                          textAlign: "center",
                          padding: "2rem",
                          color: "gray"
                        },
                        children: "\u041D\u0435\u0442 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439 \u0437\u0430 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434"
                      }),
                      b && !v && ie.length > 0 && jsxRuntimeExports.jsxs(Table, {
                        dataSource: ie,
                        rowKey: "_key",
                        rowSelection: Pe,
                        bordered: true,
                        scroll: {
                          x: 2500
                        },
                        pagination: {
                          pageSize: 15
                        },
                        onRow: (Te) => ({
                          style: {
                            backgroundColor: Te.IsPayed ? "#e6ffe6" : "transparent"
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
                            render: (Te, Ie) => jsxRuntimeExports.jsx("div", {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8
                              },
                              children: Ie.IsPayed ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
                            render: (Te, Ie) => {
                              const jt = q.has(Ie._key), ut = !!Ie.IsPayed;
                              return jsxRuntimeExports.jsx("div", {
                                className: "active-table",
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `pay-button ${ut ? "paid" : ""}`,
                                  onClick: () => ve(Ie),
                                  disabled: jt || ut,
                                  children: jt ? jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
                                    children: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F\u2026"
                                  }) : ut ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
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
            ge && jsxRuntimeExports.jsx(AlertMessage, {
              message: ge.message,
              type: ge.type,
              onClose: () => me(null)
            }),
            te && jsxRuntimeExports.jsx("div", {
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
                            children: ie.filter((Te) => M.includes(Te._key) && !Te.IsPayed).length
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
                        onClick: $e,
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
            le && fe && jsxRuntimeExports.jsx("div", {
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
                          ce(false), ue(null);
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
