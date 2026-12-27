// Recovered from the test release. Shared dependencies are bound once.
export default function bindRohatABSPage({
  Alert,
  ArchiveImportNotice,
  Button$2,
  Card,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  RohatFinance,
  Space$1,
  Tag,
  TypedInputNumber,
  Typography,
  changePayload,
  confirmationGate,
  createPayload,
  dateText,
  errorText$3,
  financeKind,
  jsxRuntimeExports,
  money,
  newRequestID,
  prettyXML,
  reactExports,
  rohatABS,
  settle,
  states,
  today$1
}) {
  return function RohatABSPage() {
    var _a;
    const [i] = Form$1.useForm(), [u] = Form$1.useForm(), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState(null), [M, T] = reactExports.useState(null), [D, O] = reactExports.useState(""), [q, Y] = reactExports.useState(null), te = reactExports.useRef(false), ne = reactExports.useRef(true), le = reactExports.useRef(null);
    le.current || (le.current = confirmationGate(localStorage));
    const ce = `rohat-abs:${localStorage.getItem("username") || "session"}:`, fe = reactExports.useCallback(async () => {
      const ie = await rohatABS.list();
      ne.current && (f(ie.items || []), m(ie.actions || []), g(ie.discovery_notice || ""));
    }, []), ue = reactExports.useCallback(async () => {
      A(true);
      try {
        await fe(), await rohatABS.refresh(), await fe();
      } catch (ie) {
        if (ne.current) {
          w(errorText$3(ie));
          try {
            await fe();
          } catch {
          }
        }
      } finally {
        ne.current && A(false);
      }
    }, [
      fe
    ]);
    reactExports.useEffect(() => {
      ne.current = true;
      try {
        const ie = localStorage.getItem(ce + "create");
        ie && i.setFieldsValue(JSON.parse(JSON.parse(ie).fingerprint));
      } catch {
        w("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u0443\u044E \u043F\u043E\u043F\u044B\u0442\u043A\u0443; \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0436\u0443\u0440\u043D\u0430\u043B \u043F\u0435\u0440\u0435\u0434 \u043D\u043E\u0432\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439");
      }
      return ue(), () => {
        ne.current = false;
      };
    }, [
      ue,
      i,
      ce
    ]);
    async function ge(ie, be, Ae, ye) {
      var _a2, _b, _c;
      if (te.current) return;
      te.current = true, E(true), w(""), C(null);
      const _e = ce + (ie === "create" ? "create" : `change:${Ae.id}`);
      try {
        ie === "create" ? createPayload(be, "validation") : changePayload(Ae, be.amount, "validation");
        const we = ie === "create" ? await rohatABS.create(createPayload(be, ye)) : await rohatABS.change(Ae.id, changePayload(Ae, be.amount, ye).body);
        settle(localStorage, _e, we.action), C(we.action), we.error && w(we.error), ((_a2 = we.action) == null ? void 0 : _a2.state) === "confirmed" ? (ie === "create" ? i.resetFields() : R(null), await ue()) : await fe();
      } catch (we) {
        const ve = (_c = (_b = we == null ? void 0 : we.response) == null ? void 0 : _b.data) == null ? void 0 : _c.action;
        ve && (settle(localStorage, _e, ve), C(ve)), w(errorText$3(we));
        try {
          await fe();
        } catch {
        }
      } finally {
        te.current = false, ne.current && E(false);
      }
    }
    function me(ie, be, Ae) {
      try {
        ie === "create" ? createPayload(be, "validation") : changePayload(Ae, be.amount, "validation");
      } catch (_e) {
        w(_e.message);
        return;
      }
      let ye;
      try {
        ye = le.current.begin(ce + (ie === "create" ? "create" : `change:${Ae.id}`), be, newRequestID);
      } catch (_e) {
        w(_e.message);
        return;
      }
      ye && Y({
        kind: ie,
        row: Ae,
        ticket: ye
      });
    }
    function se() {
      b || te.current || !q || (le.current.cancel(q.ticket), Y(null));
    }
    async function oe() {
      if (b || te.current || !q) return;
      const ie = q;
      await le.current.run(ie.ticket, (be) => ge(ie.kind, ie.ticket.payload, ie.row, be)), Y((be) => be === ie ? null : be);
    }
    async function pe(ie) {
      T({
        request_id: ie
      }), O("");
      try {
        T(await rohatABS.exchange(ie));
      } catch (be) {
        O(errorText$3(be));
      }
    }
    const xe = [
      {
        title: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        dataIndex: "client_code"
      },
      {
        title: "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        dataIndex: "name",
        render: (ie) => ie || "\u2014"
      },
      {
        title: "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 / ID \u0410\u0411\u0421",
        render: (ie, be) => jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
          children: [
            jsxRuntimeExports.jsx("div", {
              children: be.agreement_code || "\u2014"
            }),
            jsxRuntimeExports.jsx(Typography.Text, {
              type: "secondary",
              children: be.reference_id
            })
          ]
        })
      },
      {
        title: "\u041B\u0438\u043C\u0438\u0442, TJS",
        dataIndex: "limit_minor",
        render: money
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430",
        dataIndex: "date_from",
        render: dateText
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F",
        dataIndex: "date_to",
        render: dateText
      },
      {
        title: "\u0417\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C, TJS",
        dataIndex: "debt_minor",
        render: money
      },
      {
        title: "\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u043B\u0438\u043C\u0438\u0442\u0430, TJS",
        dataIndex: "remaining_minor",
        render: money
      },
      {
        title: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
        render: (ie, be) => jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
          children: [
            jsxRuntimeExports.jsx("div", {
              children: be.refreshed_at ? new Date(be.refreshed_at).toLocaleString("ru-RU", {
                timeZone: "Asia/Dushanbe"
              }) : "\u0415\u0449\u0451 \u043D\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E"
            }),
            be.refresh_error && jsxRuntimeExports.jsx(Typography.Text, {
              type: "danger",
              children: be.refresh_error
            })
          ]
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        render: (ie, be) => jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              disabled: b || !be.can_change,
              onClick: () => {
                R(be);
                let Ae = String(be.limit_minor / 100);
                try {
                  const ye = localStorage.getItem(ce + `change:${be.id}`);
                  ye && (Ae = JSON.parse(JSON.parse(ye).fingerprint).amount);
                } catch {
                }
                u.setFieldsValue({
                  amount: Ae
                });
              },
              children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442"
            }),
            jsxRuntimeExports.jsx(RohatFinance, {
              row: be,
              disabled: b,
              onChanged: () => fe().catch((Ae) => w(errorText$3(Ae))),
              onLog: pe
            })
          ]
        })
      }
    ];
    return jsxRuntimeExports.jsxs("div", {
      className: "rohat-abs-page",
      children: [
        jsxRuntimeExports.jsx(Typography.Title, {
          level: 2,
          children: "\u0420\u043E\u0445\u0430\u0442"
        }),
        jsxRuntimeExports.jsx(Typography.Paragraph, {
          type: "secondary",
          children: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0433\u043E \u043B\u0438\u043C\u0438\u0442\u0430 \xB7 \u0442\u0435\u0441\u0442\u043E\u0432\u0430\u044F \u0410\u0411\u0421 \xB7 TJS"
        }),
        j && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          message: j,
          closable: true,
          onClose: () => w("")
        }),
        S && jsxRuntimeExports.jsx(Alert, {
          showIcon: true,
          type: S.state === "confirmed" ? "success" : "warning",
          message: S.message,
          description: jsxRuntimeExports.jsxs("span", {
            children: [
              "\u041D\u043E\u043C\u0435\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0430: ",
              S.request_id,
              " ",
              jsxRuntimeExports.jsx(Button$2, {
                type: "link",
                onClick: () => pe(S.request_id),
                children: "\u0417\u0430\u043F\u0440\u043E\u0441 \u0438 \u043E\u0442\u0432\u0435\u0442 \u0410\u0411\u0421"
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Card, {
          title: "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0433\u043E \u043B\u0438\u043C\u0438\u0442\u0430 (\u0440\u043E\u0445\u0430\u0442)",
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: i,
            layout: "vertical",
            initialValues: {
              date_from: today$1(),
              months: 48
            },
            onFinish: (ie) => me("create", ie),
            disabled: b,
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "rohat-abs-fields",
                children: [
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "client_code",
                    label: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                    rules: [
                      {
                        required: true,
                        message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                      }
                    ],
                    children: jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "5100.052003",
                      maxLength: 11
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "amount",
                    label: "\u0421\u0443\u043C\u043C\u0430, TJS",
                    rules: [
                      {
                        required: true,
                        message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443"
                      }
                    ],
                    children: jsxRuntimeExports.jsx(TypedInputNumber, {
                      stringMode: true,
                      precision: 2,
                      min: "0.01",
                      max: "999999999999.99"
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "date_from",
                    label: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430",
                    rules: [
                      {
                        required: true
                      }
                    ],
                    children: jsxRuntimeExports.jsx(Input$1, {
                      type: "date"
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "date_to",
                    label: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F",
                    rules: [
                      {
                        required: true,
                        message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F"
                      }
                    ],
                    children: jsxRuntimeExports.jsx(Input$1, {
                      type: "date"
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "department",
                    label: "\u0412\u044B\u0434\u0430\u043D\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435\u043C",
                    rules: [
                      {
                        required: true,
                        message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F"
                      }
                    ],
                    children: jsxRuntimeExports.jsx(Input$1, {
                      placeholder: "5100",
                      maxLength: 4
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "months",
                    label: "\u041F\u0435\u0440\u0438\u043E\u0434 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u0430, \u043C\u0435\u0441\u044F\u0446\u0435\u0432",
                    rules: [
                      {
                        required: true
                      }
                    ],
                    children: jsxRuntimeExports.jsx(TypedInputNumber, {
                      min: 1,
                      max: 9999,
                      precision: 0
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                htmlType: "submit",
                loading: b,
                children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
              })
            ]
          })
        }),
        jsxRuntimeExports.jsxs(Card, {
          title: "\u0412\u044B\u0434\u0430\u043D\u043D\u044B\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u044B\u0435 \u043B\u0438\u043C\u0438\u0442\u044B",
          extra: jsxRuntimeExports.jsx(Button$2, {
            loading: v,
            disabled: b,
            onClick: () => {
              w(""), ue();
            },
            children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0410\u0411\u0421"
          }),
          children: [
            jsxRuntimeExports.jsx(ArchiveImportNotice, {
              notice: h
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "id",
              columns: xe,
              dataSource: d,
              loading: v,
              scroll: {
                x: 1500
              },
              pagination: {
                pageSize: 20
              },
              locale: {
                emptyText: "\u0412 \u044D\u0442\u043E\u043C \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \u0435\u0449\u0451 \u043D\u0435\u0442 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u0432"
              }
            })
          ]
        }),
        jsxRuntimeExports.jsx(Card, {
          title: "\u0416\u0443\u0440\u043D\u0430\u043B \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439",
          children: jsxRuntimeExports.jsx(ForwardTable, {
            rowKey: "request_id",
            dataSource: p,
            pagination: {
              pageSize: 10
            },
            scroll: {
              x: 900
            },
            columns: [
              {
                title: "\u0412\u0440\u0435\u043C\u044F",
                dataIndex: "created_at",
                render: (ie) => new Date(ie).toLocaleString("ru-RU", {
                  timeZone: "Asia/Dushanbe"
                })
              },
              {
                title: "\u041A\u043B\u0438\u0435\u043D\u0442",
                dataIndex: "client_code"
              },
              {
                title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
                dataIndex: "kind",
                render: (ie) => financeKind[ie] || (ie === "create" ? "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435" : "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043B\u0438\u043C\u0438\u0442\u0430")
              },
              {
                title: "\u0421\u0442\u0430\u0442\u0443\u0441",
                dataIndex: "state",
                render: (ie) => {
                  var _a2, _b;
                  return jsxRuntimeExports.jsx(Tag, {
                    color: (_a2 = states[ie]) == null ? void 0 : _a2[1],
                    children: ((_b = states[ie]) == null ? void 0 : _b[0]) || ie
                  });
                }
              },
              {
                title: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",
                dataIndex: "message"
              },
              {
                title: "\u041B\u043E\u0433\u0438 \u0410\u0411\u0421",
                render: (ie, be) => jsxRuntimeExports.jsx(Button$2, {
                  onClick: () => pe(be.request_id),
                  children: "\u0417\u0430\u043F\u0440\u043E\u0441 / \u043E\u0442\u0432\u0435\u0442"
                })
              }
            ]
          })
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          open: !!q,
          title: (q == null ? void 0 : q.kind) === "create" ? "\u041D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442?" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442?",
          onOk: oe,
          onCancel: se,
          okText: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          confirmLoading: b,
          closable: !b,
          maskClosable: !b,
          keyboard: !b,
          children: q && jsxRuntimeExports.jsxs(Space$1, {
            direction: "vertical",
            children: [
              jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u041A\u043B\u0438\u0435\u043D\u0442: ",
                  ((_a = q.row) == null ? void 0 : _a.client_code) || q.ticket.payload.client_code
                ]
              }),
              q.row && jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u0414\u043E\u0433\u043E\u0432\u043E\u0440: ",
                  q.row.agreement_code,
                  " (",
                  q.row.reference_id,
                  ")"
                ]
              }),
              jsxRuntimeExports.jsxs("strong", {
                children: [
                  "\u0421\u0443\u043C\u043C\u0430: ",
                  q.ticket.payload.amount,
                  " TJS"
                ]
              }),
              q.kind === "create" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041F\u0435\u0440\u0438\u043E\u0434: ",
                      dateText(q.ticket.payload.date_from),
                      " \u2014 ",
                      dateText(q.ticket.payload.date_to),
                      " (",
                      q.ticket.payload.months,
                      " \u043C\u0435\u0441\u044F\u0446\u0435\u0432)"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0412\u044B\u0434\u0430\u043D\u043E \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u0435\u043C: ",
                      q.ticket.payload.department
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsx("span", {
                children: "\u0411\u0443\u0434\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0432 \u0442\u0435\u0441\u0442\u043E\u0432\u0443\u044E \u0410\u0411\u0421."
              })
            ]
          })
        }),
        jsxRuntimeExports.jsxs(Modal$2, {
          open: !!_,
          title: `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442 \xB7 ${(_ == null ? void 0 : _.client_code) || ""}`,
          onCancel: () => !b && R(null),
          footer: null,
          closable: !b,
          maskClosable: !b,
          children: [
            jsxRuntimeExports.jsxs(Typography.Paragraph, {
              children: [
                "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 ",
                _ == null ? void 0 : _.agreement_code,
                " \xB7 ",
                _ == null ? void 0 : _.reference_id
              ]
            }),
            jsxRuntimeExports.jsxs(Form$1, {
              form: u,
              layout: "vertical",
              onFinish: (ie) => me("change", ie, _),
              disabled: b,
              children: [
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "amount",
                  label: "\u041D\u043E\u0432\u044B\u0439 \u043B\u0438\u043C\u0438\u0442, TJS",
                  rules: [
                    {
                      required: true
                    }
                  ],
                  children: jsxRuntimeExports.jsx(TypedInputNumber, {
                    stringMode: true,
                    precision: 2,
                    min: "0.01",
                    max: "999999999999.99"
                  })
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  htmlType: "submit",
                  loading: b,
                  children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs(Modal$2, {
          open: !!M,
          title: "\u0417\u0430\u043F\u0440\u043E\u0441 \u0438 \u043E\u0442\u0432\u0435\u0442 \u0410\u0411\u0421 \xB7 \u0420\u043E\u0445\u0430\u0442",
          width: 1e3,
          onCancel: () => T(null),
          footer: jsxRuntimeExports.jsx(Button$2, {
            onClick: () => T(null),
            children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
          }),
          children: [
            D && jsxRuntimeExports.jsx(Alert, {
              type: "error",
              message: D
            }),
            jsxRuntimeExports.jsxs(Typography.Paragraph, {
              children: [
                "\u041D\u043E\u043C\u0435\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0430: ",
                M == null ? void 0 : M.request_id
              ]
            }),
            (M == null ? void 0 : M.error) && jsxRuntimeExports.jsx(Alert, {
              type: "warning",
              message: M.error
            }),
            jsxRuntimeExports.jsx(Typography.Title, {
              level: 5,
              children: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441"
            }),
            jsxRuntimeExports.jsx("pre", {
              className: "rohat-abs-xml",
              children: prettyXML(M == null ? void 0 : M.request_xml)
            }),
            jsxRuntimeExports.jsxs(Typography.Title, {
              level: 5,
              children: [
                "\u041E\u0442\u0432\u0435\u0442 \u0410\u0411\u0421 ",
                (M == null ? void 0 : M.http_status) ? `\xB7 HTTP ${M.http_status}` : ""
              ]
            }),
            jsxRuntimeExports.jsx("pre", {
              className: "rohat-abs-xml",
              children: prettyXML(M == null ? void 0 : M.response_xml)
            })
          ]
        })
      ]
    });
  };
}
