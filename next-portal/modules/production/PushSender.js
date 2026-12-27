// Recovered from the production release. Shared dependencies are bound once.
export default function bindPushSender({
  Alert,
  Button$2,
  Card$1,
  Descriptions,
  Form$1,
  Input$1,
  KEY$1,
  Link$1,
  Modal$2,
  PUSH_FIELDS,
  PUSH_LANGUAGES,
  PushContent,
  Radio$1,
  Space$1,
  Tag,
  Typography,
  apiClient,
  createPushRequestID,
  jsxRuntimeExports,
  pushDate,
  pushPayload,
  pushRole,
  pushStatus,
  reactExports
}) {
  return function PushSender() {
    var _a, _b;
    const [i] = Form$1.useForm(), [u, d] = reactExports.useState(null), [f, p] = reactExports.useState(null), [m, h] = reactExports.useState(""), [g, v] = reactExports.useState(false), A = reactExports.useRef(false), b = reactExports.useRef(0), E = Form$1.useWatch("environment", i) || "test";
    async function j(_) {
      try {
        const { data: R } = await apiClient.get(`/sms/push/${encodeURIComponent(_)}`, {
          timeout: 15e3
        });
        p(R.item), h("");
      } catch (R) {
        h(R.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0439\u0442\u0435 \u043F\u0443\u0448 \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.");
      }
    }
    reactExports.useEffect(() => {
      const _ = sessionStorage.getItem(KEY$1);
      return _ && j(_), () => {
        b.current++;
      };
    }, []);
    function w(_) {
      try {
        h(""), d(pushPayload(_, createPushRequestID()));
      } catch (R) {
        h(R.message);
      }
    }
    async function S() {
      var _a2, _b2, _c, _d;
      if (A.current || !u) return;
      const _ = u;
      A.current = true, v(true), h(""), sessionStorage.setItem(KEY$1, _.request_id);
      try {
        const { data: R } = await apiClient.post("/sms/push", _, {
          timeout: 5e4
        });
        p(R.item);
      } catch (R) {
        const D = (_b2 = (_a2 = R.response) == null ? void 0 : _a2.data) == null ? void 0 : _b2.item;
        (D == null ? void 0 : D.id) ? p(D) : R.response ? sessionStorage.removeItem(KEY$1) : p({
          id: _.request_id,
          environment: _.environment,
          phone: _.phone,
          ...Object.fromEntries(PUSH_FIELDS.map((T) => [
            T.key,
            _[T.key]
          ])),
          text: _.text_ru || _.text,
          status: "unknown",
          message: "\u041E\u0442\u0432\u0435\u0442 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0437\u0430\u043F\u0438\u0441\u044C, \u043D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443."
        }), h(((_d = (_c = R.response) == null ? void 0 : _c.data) == null ? void 0 : _d.error) || R.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u0448");
      } finally {
        A.current = false, v(false), d(null);
      }
    }
    function C() {
      sessionStorage.removeItem(KEY$1), p(null), h(""), i.setFieldsValue({
        phone: "",
        text: "",
        ...Object.fromEntries(PUSH_FIELDS.map((_) => [
          _.key,
          ""
        ]))
      });
    }
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      style: {
        padding: 24
      },
      children: [
        jsxRuntimeExports.jsxs(Space$1, {
          wrap: true,
          style: {
            marginBottom: 16
          },
          children: [
            jsxRuntimeExports.jsx(Link$1, {
              to: "/agent-sms/sms-sender",
              children: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 SMS"
            }),
            jsxRuntimeExports.jsx(Typography.Text, {
              strong: true,
              children: "\u041F\u0443\u0448 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
            }),jsxRuntimeExports.jsx("a",{href:"/agent-sms/auto-push",children:"Авто пуши"}),
            pushRole(3) && jsxRuntimeExports.jsx(Link$1, {
              to: "/agent-sms/push-history",
              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0443\u0448"
            })
          ]
        }),
        jsxRuntimeExports.jsxs(Card$1, {
          title: "\u041F\u0443\u0448 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",
          style: {
            maxWidth: 880,
            margin: "0 auto"
          },
          children: [
            jsxRuntimeExports.jsx(Alert, {
              type: E === "prod" ? "warning" : "info",
              showIcon: true,
              message: E === "prod" ? "\u0411\u043E\u0435\u0432\u0430\u044F \u0441\u0440\u0435\u0434\u0430: \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E" : "\u0422\u0435\u0441\u0442\u043E\u0432\u0430\u044F \u0441\u0440\u0435\u0434\u0430 SIC",
              style: {
                marginBottom: 16
              }
            }),
            m && jsxRuntimeExports.jsx(Alert, {
              type: "error",
              showIcon: true,
              message: m,
              style: {
                marginBottom: 16
              }
            }),
            jsxRuntimeExports.jsxs(Form$1, {
              form: i,
              layout: "vertical",
              initialValues: {
                environment: "test"
              },
              onFinish: w,
              disabled: g || !!f,
              children: [
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "environment",
                  label: "\u0421\u0440\u0435\u0434\u0430",
                  rules: [
                    {
                      required: true
                    }
                  ],
                  children: jsxRuntimeExports.jsx(Radio$1.Group, {
                    optionType: "button",
                    buttonStyle: "solid",
                    options: [
                      {
                        label: "\u0422\u0435\u0441\u0442",
                        value: "test"
                      },
                      {
                        label: "\u0411\u043E\u0439",
                        value: "prod"
                      }
                    ]
                  })
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "phone",
                  label: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                  rules: [
                    {
                      required: true,
                      message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D"
                    }
                  ],
                  children: jsxRuntimeExports.jsx(Input$1, {
                    inputMode: "tel",
                    autoComplete: "tel",
                    placeholder: "992900000000",
                    maxLength: 32
                  })
                }),
                PUSH_LANGUAGES.map(({ key: _, label: R }) => jsxRuntimeExports.jsxs(Card$1, {
                  size: "small",
                  title: R,
                  style: {
                    marginBottom: 20
                  },
                  children: [
                    jsxRuntimeExports.jsx(Form$1.Item, {
                      name: `header_${_}`,
                      label: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",
                      rules: [
                        {
                          required: true,
                          whitespace: true,
                          message: `\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A: ${R.toLowerCase()}`
                        }
                      ],
                      children: jsxRuntimeExports.jsx(Input$1, {
                        "aria-label": `\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A: ${R}`,
                        maxLength: 255,
                        showCount: true,
                        placeholder: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A push-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
                      })
                    }),
                    jsxRuntimeExports.jsx(Form$1.Item, {
                      name: `text_${_}`,
                      label: "\u0422\u0435\u043A\u0441\u0442",
                      rules: [
                        {
                          required: true,
                          whitespace: true,
                          message: `\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442: ${R.toLowerCase()}`
                        }
                      ],
                      children: jsxRuntimeExports.jsx(Input$1.TextArea, {
                        "aria-label": `\u0422\u0435\u043A\u0441\u0442: ${R}`,
                        rows: 3,
                        maxLength: 4096,
                        showCount: true,
                        placeholder: "\u0422\u0435\u043A\u0441\u0442 push-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
                      })
                    })
                  ]
                }, _)),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  danger: E === "prod",
                  htmlType: "submit",
                  loading: g,
                  disabled: !!f,
                  children: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u0448"
                })
              ]
            }),
            f && jsxRuntimeExports.jsxs("div", {
              style: {
                marginTop: 24
              },
              children: [
                jsxRuntimeExports.jsx(Tag, {
                  color: (_a = pushStatus[f.status]) == null ? void 0 : _a[1],
                  children: ((_b = pushStatus[f.status]) == null ? void 0 : _b[0]) || f.status
                }),
                jsxRuntimeExports.jsx(Alert, {
                  type: f.status === "accepted" ? "success" : f.status === "rejected" ? "error" : "warning",
                  message: f.message,
                  showIcon: true,
                  style: {
                    margin: "12px 0"
                  }
                }),
                jsxRuntimeExports.jsx(Descriptions, {
                  column: 1,
                  size: "small",
                  items: [
                    {
                      key: "id",
                      label: "\u041D\u043E\u043C\u0435\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
                      children: f.sic_request_id || f.id
                    },
                    {
                      key: "env",
                      label: "\u0421\u0440\u0435\u0434\u0430",
                      children: f.environment === "prod" ? "\u0411\u043E\u0439" : "\u0422\u0435\u0441\u0442"
                    },
                    {
                      key: "phone",
                      label: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                      children: f.phone
                    },
                    {
                      key: "date",
                      label: "\u0414\u0430\u0442\u0430",
                      children: pushDate(f.created_at)
                    }
                  ]
                }),
                jsxRuntimeExports.jsxs(Space$1, {
                  wrap: true,
                  children: [
                    jsxRuntimeExports.jsx(Button$2, {
                      onClick: () => j(f.id),
                      disabled: g,
                      children: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C"
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      onClick: () => {
                        [
                          "sending",
                          "unknown"
                        ].includes(f.status) ? d({
                          reset: true
                        }) : C();
                      },
                      children: "\u041D\u043E\u0432\u044B\u0439 \u043F\u0443\u0448"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          width: 760,
          styles: {
            body: {
              maxHeight: "65vh",
              overflowY: "auto"
            }
          },
          open: !!u,
          title: (u == null ? void 0 : u.reset) ? "\u041D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443?" : (u == null ? void 0 : u.environment) === "prod" ? "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u0448 \u043D\u0430 \u0431\u043E\u044E?" : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u043F\u0443\u0448?",
          okText: (u == null ? void 0 : u.reset) ? "\u041D\u043E\u0432\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430" : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          confirmLoading: g,
          closable: !g,
          maskClosable: !g,
          keyboard: !g,
          onCancel: () => !g && d(null),
          onOk: () => {
            (u == null ? void 0 : u.reset) ? (C(), d(null)) : S();
          },
          children: (u == null ? void 0 : u.reset) ? jsxRuntimeExports.jsx(Alert, {
            type: "warning",
            message: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041D\u043E\u0432\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u044E."
          }) : jsxRuntimeExports.jsxs(Space$1, {
            direction: "vertical",
            style: {
              width: "100%"
            },
            children: [
              jsxRuntimeExports.jsx(Tag, {
                color: (u == null ? void 0 : u.environment) === "prod" ? "red" : "blue",
                children: (u == null ? void 0 : u.environment) === "prod" ? "\u0411\u041E\u0419" : "\u0422\u0415\u0421\u0422"
              }),
              jsxRuntimeExports.jsxs(Typography.Text, {
                children: [
                  "\u0422\u0435\u043B\u0435\u0444\u043E\u043D: ",
                  u == null ? void 0 : u.phone
                ]
              }),
              jsxRuntimeExports.jsx(PushContent, {
                value: u
              })
            ]
          })
        })
      ]
    });
  };
}
