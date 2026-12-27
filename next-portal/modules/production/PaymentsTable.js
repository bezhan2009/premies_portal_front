// Recovered from the production release. Shared dependencies are bound once.
export default function bindPaymentsTable({
  AddPaymentModal,
  Modal$1,
  PaymentConfirmation,
  React,
  accountCurrency,
  apiClient,
  buildPaymentPayload,
  copyPayment,
  display,
  emptyPayment,
  formatCreationXML,
  jsxRuntimeExports,
  list,
  paymentFeedback,
  paymentFields,
  paymentValidation,
  reactExports,
  requestKey,
  revenuePayment,
  statusLabel,
  useExcelExport
}) {
  return function PaymentsTable() {
    var _a;
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(emptyPayment), [j, w] = reactExports.useState("internal"), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(""), [D, T] = reactExports.useState(false), [O, M] = reactExports.useState(false), [H, Y] = reactExports.useState(null), [ee, ne] = reactExports.useState(""), [ie, se] = reactExports.useState(false), [fe, de] = reactExports.useState(1), [he, Ae] = reactExports.useState(false), [ce, oe] = reactExports.useState({
      key: "created_at",
      direction: -1
    }), [pe, ue] = reactExports.useState(null), [le, ve] = reactExports.useState(null), ge = reactExports.useRef(""), be = reactExports.useRef(""), Ee = reactExports.useRef(false), _e = reactExports.useRef(null), xe = reactExports.useRef([]), Se = reactExports.useRef(false), je = reactExports.useRef(false), Te = reactExports.useRef(0), Ie = reactExports.useRef(null), { exportToExcel: ke } = useExcelExport(), $e = reactExports.useCallback(async (zt = false) => {
      var _a2;
      if (zt && Se.current) return;
      const or = ++Te.current;
      (_a2 = Ie.current) == null ? void 0 : _a2.abort(), Ie.current = new AbortController();
      const _r = Ie.current.signal;
      Se.current = true, zt || f(true);
      try {
        const [$t, ir] = await Promise.all([
          fe === 1 && !zt ? apiClient.get("/payments", {
            signal: _r
          }) : Promise.resolve({
            data: fe === 1 ? xe.current : []
          }),
          apiClient.get("/payments/operations", {
            params: {
              page: fe
            },
            signal: _r
          })
        ]);
        if (or !== Te.current) return;
        xe.current = fe === 1 ? list($t.data).map((rr) => ({
          ...rr,
          _legacy: true,
          status: "legacy"
        })) : [];
        const Pr = list(ir.data);
        Ae(Pr.length === 100), u([
          ...Pr,
          ...xe.current
        ]), g("");
      } catch ($t) {
        or === Te.current && !_r.aborted && g($t.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043B\u0430\u0442\u0435\u0436\u0438");
      } finally {
        or === Te.current && (Se.current = false, f(false));
      }
    }, [
      fe
    ]);
    reactExports.useEffect(() => ($e(), () => {
      var _a2;
      Te.current++, (_a2 = Ie.current) == null ? void 0 : _a2.abort(), Se.current = false;
    }), [
      $e
    ]), reactExports.useEffect(() => {
      if (!i.some((or) => !or._legacy && (or.status === "sending" || or.next_status_check_at))) return;
      const zt = setInterval(() => {
        document.hidden || $e(true);
      }, 15e3);
      return () => clearInterval(zt);
    }, [
      i,
      $e
    ]);
    const ct = (zt, or = false) => {
      const _r = zt ? copyPayment(zt) : or ? revenuePayment() : emptyPayment(), $t = _r.revenue ? "internal" : zt ? zt.payment_type || (zt.bic ? "domestic" : "internal") : "internal";
      ge.current = requestKey(), _e.current = null, je.current = !!zt, be.current = JSON.stringify({
        form: _r,
        type: $t
      }), E(_r), w($t), R(""), T(false), ve(null), M(!!zt), A(true);
    }, jt = () => {
      ue(null), A(false), E(emptyPayment()), R(""), T(false);
    }, St = () => {
      if (!(Ee.current || pe || H)) {
        if (je.current || JSON.stringify({
          form: b,
          type: j
        }) !== be.current) {
          ue({
            title: "\u0412\u0432\u0435\u0434\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0431\u0440\u043E\u0441\u044F\u0442\u0441\u044F \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442\u0435?",
            confirmLabel: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",
            proceed: jt
          });
          return;
        }
        jt();
      }
    }, it = async () => {
      if (!Ee.current) {
        ue(null), Ee.current = true, C(true), R("");
        try {
          const zt = await apiClient.post("/payments", _e.current, {
            headers: {
              "Idempotency-Key": ge.current
            },
            timeout: 145e3
          }), or = paymentFeedback(zt.data), _r = or.row;
          ve(_r), m(`${statusLabel(_r)}: ${or.message}`), or.keepOpen ? (R(or.message), T(true)) : (A(false), T(false)), await $e();
        } catch (zt) {
          R(zt.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442"), T(!zt.response || zt.response.status >= 500 || zt.response.status === 409);
        } finally {
          Ee.current = false, C(false);
        }
      }
    }, Ft = () => {
      if (Ee.current || pe) return;
      if (D) {
        it();
        return;
      }
      const zt = paymentValidation(b, j);
      if (zt) {
        R(zt);
        return;
      }
      _e.current = buildPaymentPayload({
        ...b,
        currency: accountCurrency(b.payer_iban)
      }, j), ue({
        title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
        text: `\u0421\u0443\u043C\u043C\u0430: ${b.cashback_amount} ${accountCurrency(b.payer_iban)}
\u0421\u043F\u0438\u0441\u0430\u0442\u044C: ${b.payer_iban}
\u0417\u0430\u0447\u0438\u0441\u043B\u0438\u0442\u044C: ${b.beneficiary_iban}${O ? `
\u042D\u0442\u043E \u043D\u043E\u0432\u0430\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F, \u0430 \u043D\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0439.` : ""}`,
        confirmLabel: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0432 \u0410\u0411\u0421",
        proceed: it
      });
    }, kt = async (zt) => {
      if (ne(""), se(true), Y({
        operation: zt,
        checks: []
      }), zt._legacy) {
        se(false);
        return;
      }
      try {
        const or = await apiClient.get(`/payments/operations/${zt.id}`);
        Y(or.data);
      } catch (or) {
        ne(or.message);
      } finally {
        se(false);
      }
    }, pr = async (zt) => {
      se(true), ne("");
      try {
        await apiClient.post(`/payments/operations/${zt.id}/status`, {}, {
          timeout: 14e4
        }), await kt(zt), await $e();
      } catch (or) {
        ne(or.message);
      } finally {
        se(false);
      }
    }, Ir = (zt) => {
      if ([
        "sending",
        "waiting",
        "unknown"
      ].includes(zt.status)) {
        ue({
          title: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043F\u043B\u0430\u0442\u0451\u0436",
          text: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430 \u043D\u0435 \u043E\u043A\u043E\u043D\u0447\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439. \u041D\u043E\u0432\u0430\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u0432\u0435\u0441\u0442\u0438 \u043A \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u043C\u0443 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E. \u0412\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043B\u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432 \u0410\u0411\u0421 \u0438 \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043F\u0438\u044E?",
          confirmLabel: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043F\u0438\u044E",
          proceed: () => {
            ue(null), Y(null), ct(zt);
          }
        });
        return;
      }
      Y(null), ct(zt);
    }, vr = [
      ...i
    ].sort((zt, or) => {
      const _r = zt[ce.key], $t = or[ce.key];
      return (typeof _r == "number" && typeof $t == "number" ? _r - $t : String(_r || "").localeCompare(String($t || ""), "ru", {
        numeric: true
      })) * ce.direction;
    });
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page agent-payments-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          children: [
            jsxRuntimeExports.jsx("h2", {
              children: "\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439"
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "agent-payment-toolbar",
              children: [
                jsxRuntimeExports.jsx("button", {
                  className: "action-buttons__btn",
                  onClick: () => ct(),
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043B\u0430\u0442\u0435\u0436"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "action-buttons__btn",
                  onClick: () => ct(null, true),
                  children: "\u0421\u043F\u0438\u0441\u0430\u0442\u044C \u0432 \u0441\u0447\u0435\u0442 \u0434\u043E\u0445\u043E\u0434\u043E\u0432 \u0431\u0430\u043D\u043A\u0430"
                }),
                jsxRuntimeExports.jsx("button", {
                  onClick: () => $e(),
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx("button", {
                  onClick: () => ke(vr, [
                    ...paymentFields,
                    {
                      key: "document_number",
                      label: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
                    },
                    {
                      key: "reference",
                      label: "ID \u0410\u0411\u0421"
                    },
                    {
                      key: (zt) => statusLabel(zt),
                      label: "\u0421\u0442\u0430\u0442\u0443\u0441"
                    },
                    {
                      key: "message",
                      label: "\u041E\u0442\u0432\u0435\u0442 \u0410\u0411\u0421"
                    }
                  ], "\u041F\u043B\u0430\u0442\u0435\u0436\u0438"),
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        h && jsxRuntimeExports.jsx("p", {
          role: "alert",
          className: "agent-payment-error",
          children: h
        }),
        p && jsxRuntimeExports.jsx("p", {
          role: "status",
          children: p
        }),
        jsxRuntimeExports.jsx(AddPaymentModal, {
          isOpen: v,
          onClose: St,
          newItem: b,
          setNewItem: E,
          onSave: Ft,
          fields: paymentFields,
          paymentType: j,
          setPaymentType: w,
          busy: S,
          error: _,
          uncertain: D,
          repeating: O,
          attempt: le,
          onLogs: () => kt(le),
          onRepeat: () => Ir(le),
          onTouched: () => {
            je.current = true;
          }
        }, v ? ge.current : "closed"),
        d && jsxRuntimeExports.jsx("p", {
          role: "status",
          children: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u043B\u0430\u0442\u0435\u0436\u0438\u2026"
        }),
        jsxRuntimeExports.jsx("div", {
          className: "agent-payment-table",
          children: jsxRuntimeExports.jsxs("table", {
            className: "table-reports",
            children: [
              jsxRuntimeExports.jsx("thead", {
                children: jsxRuntimeExports.jsxs("tr", {
                  children: [
                    paymentFields.map((zt) => jsxRuntimeExports.jsx("th", {
                      onClick: () => oe((or) => ({
                        key: zt.key,
                        direction: or.key === zt.key ? -or.direction : 1
                      })),
                      children: zt.label
                    }, zt.key)),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 / ID \u0410\u0411\u0421"
                    }),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u0421\u0442\u0430\u0442\u0443\u0441"
                    }),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsxs("tbody", {
                children: [
                  vr.map((zt) => jsxRuntimeExports.jsxs("tr", {
                    children: [
                      paymentFields.map((or) => jsxRuntimeExports.jsx("td", {
                        children: display(zt, or.key)
                      }, or.key)),
                      jsxRuntimeExports.jsxs("td", {
                        children: [
                          zt.document_number || "\u2014",
                          jsxRuntimeExports.jsx("br", {}),
                          zt.reference || "\u2014"
                        ]
                      }),
                      jsxRuntimeExports.jsxs("td", {
                        children: [
                          statusLabel(zt),
                          zt.abs_status && ` (${zt.abs_status})`,
                          jsxRuntimeExports.jsx("small", {
                            children: zt.message
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("td", {
                        children: jsxRuntimeExports.jsxs("div", {
                          className: "agent-payment-row-actions",
                          children: [
                            jsxRuntimeExports.jsx("button", {
                              onClick: () => kt(zt),
                              children: "\u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u043B\u043E\u0433\u0438"
                            }),
                            jsxRuntimeExports.jsx("button", {
                              onClick: () => Ir(zt),
                              children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"
                            })
                          ]
                        })
                      })
                    ]
                  }, `${zt._legacy ? "old" : "new"}-${zt.id}`)),
                  !vr.length && !d && jsxRuntimeExports.jsx("tr", {
                    children: jsxRuntimeExports.jsx("td", {
                      colSpan: paymentFields.length + 3,
                      children: "\u041D\u0435\u0442 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439"
                    })
                  })
                ]
              })
            ]
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "agent-payment-toolbar",
          children: [
            jsxRuntimeExports.jsx("button", {
              disabled: fe === 1 || d,
              onClick: () => de((zt) => zt - 1),
              children: "\u041D\u0430\u0437\u0430\u0434"
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ",
                fe,
                fe === 1 ? " \xB7 \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u043F\u0440\u0435\u0436\u043D\u044E\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E" : ""
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              disabled: !he || d,
              onClick: () => de((zt) => zt + 1),
              children: "\u0414\u0430\u043B\u0435\u0435"
            })
          ]
        }),
        jsxRuntimeExports.jsx(Modal$1, {
          isOpen: !!H,
          title: "\u0414\u0435\u0442\u0430\u043B\u0438 \u0438 \u043B\u043E\u0433\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
          onClose: () => {
            !ie && !pe && Y(null);
          },
          children: H && jsxRuntimeExports.jsxs("div", {
            className: "agent-payment-logs",
            children: [
              jsxRuntimeExports.jsxs("p", {
                children: [
                  statusLabel(H.operation),
                  " \xB7 ",
                  H.operation.message
                ]
              }),
              jsxRuntimeExports.jsxs("p", {
                children: [
                  "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442: ",
                  H.operation.document_number || "\u2014",
                  " \xB7 \u0410\u0411\u0421: ",
                  H.operation.reference || "\u2014"
                ]
              }),
              jsxRuntimeExports.jsx("dl", {
                children: paymentFields.map((zt) => jsxRuntimeExports.jsxs(React.Fragment, {
                  children: [
                    jsxRuntimeExports.jsx("dt", {
                      children: zt.label
                    }),
                    jsxRuntimeExports.jsx("dd", {
                      children: display(H.operation, zt.key)
                    })
                  ]
                }, zt.key))
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "agent-payment-toolbar",
                children: [
                  !H.operation._legacy && jsxRuntimeExports.jsx("button", {
                    disabled: ie || !H.operation.reference || H.operation.status === "executed",
                    onClick: () => pr(H.operation),
                    children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 \u0410\u0411\u0421"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    disabled: ie,
                    onClick: () => Ir(H.operation),
                    children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0441 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u043C"
                  })
                ]
              }),
              ee && jsxRuntimeExports.jsx("p", {
                role: "alert",
                className: "agent-payment-error",
                children: ee
              }),
              ie && jsxRuntimeExports.jsx("p", {
                children: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C\u2026"
              }),
              H.operation._legacy ? jsxRuntimeExports.jsx("p", {
                children: "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u0432\u0435\u0442\u044B \u0440\u0430\u043D\u0435\u0435 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u043B\u0438\u0441\u044C. \u0421\u0442\u0430\u0440\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u043B\u0438\u0441\u044C."
              }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("h3", {
                    children: [
                      "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430 \xB7 HTTP ",
                      H.operation.http_status || "\u2014"
                    ]
                  }),
                  jsxRuntimeExports.jsx("h4", {
                    children: "\u0417\u0430\u043F\u0440\u043E\u0441"
                  }),
                  jsxRuntimeExports.jsx("pre", {
                    children: formatCreationXML(H.request_xml || "\u0417\u0430\u043F\u0440\u043E\u0441 \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D")
                  }),
                  jsxRuntimeExports.jsx("h4", {
                    children: "\u041E\u0442\u0432\u0435\u0442"
                  }),
                  jsxRuntimeExports.jsx("pre", {
                    children: formatCreationXML(H.response_xml || "\u041E\u0442\u0432\u0435\u0442 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D")
                  }),
                  (_a = H.checks) == null ? void 0 : _a.map((zt) => jsxRuntimeExports.jsxs("section", {
                    children: [
                      jsxRuntimeExports.jsxs("h3", {
                        children: [
                          "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u0430 \xB7 ",
                          new Date(zt.created_at).toLocaleString("ru-RU"),
                          " \xB7 HTTP ",
                          zt.http_status || "\u2014"
                        ]
                      }),
                      zt.error && jsxRuntimeExports.jsx("p", {
                        className: "agent-payment-error",
                        children: zt.error
                      }),
                      jsxRuntimeExports.jsx("h4", {
                        children: "\u0417\u0430\u043F\u0440\u043E\u0441"
                      }),
                      jsxRuntimeExports.jsx("pre", {
                        children: formatCreationXML(zt.request_xml)
                      }),
                      jsxRuntimeExports.jsx("h4", {
                        children: "\u041E\u0442\u0432\u0435\u0442"
                      }),
                      jsxRuntimeExports.jsx("pre", {
                        children: formatCreationXML(zt.response_xml || "\u041E\u0442\u0432\u0435\u0442 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D")
                      })
                    ]
                  }, zt.id))
                ]
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(PaymentConfirmation, {
          value: pe,
          onCancel: () => ue(null)
        })
      ]
    });
  };
}
