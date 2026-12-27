// Recovered from the test release. Shared dependencies are bound once.
export default function bindMailAgentPage({
  AlertMessage,
  Button$2,
  Card,
  Dragger,
  Form$1,
  Input$1,
  RefIcon$1,
  RefIcon$2,
  Select$1,
  Switch,
  TextArea$1,
  jsxRuntimeExports,
  reactExports
}) {
  return function MailAgentPage() {
    const [i] = Form$1.useForm(), [u, d] = reactExports.useState(false), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), [A, b] = reactExports.useState([]);
    reactExports.useEffect(() => {
      (async () => {
        try {
          const R = localStorage.getItem("access_token"), T = await fetch("http://10.65.10.19:7575/users/emails", {
            headers: {
              Authorization: `Bearer ${R}`
            }
          });
          if (T.ok) {
            const D = await T.json();
            if (D && Array.isArray(D.users)) {
              const O = D.users.map((q) => {
                const Y = q.full_name || q.username || "", te = Y ? `${Y} (${q.email})` : q.email;
                return {
                  value: q.email,
                  label: te,
                  searchLabel: `${Y} ${q.email}`.toLowerCase()
                };
              });
              b(O);
            }
          }
        } catch (R) {
          console.error("Failed to fetch users for autocomplete", R);
        }
      })();
    }, []);
    const E = (_, R) => R ? (R.searchLabel || (R.label ?? "").toLowerCase()).includes(_.toLowerCase()) : false, j = (_, R = "success") => {
      v({
        show: true,
        message: _,
        type: R
      });
    }, w = () => {
      v({
        show: false,
        message: "",
        type: "success"
      });
    }, S = async (_) => {
      h(true);
      try {
        const R = localStorage.getItem("access_token"), M = "http://10.65.10.19:7575", T = new FormData();
        T.append("from", _.from || ""), T.append("subject", _.subject || ""), T.append("body", _.body || ""), T.append("is_html", u ? "true" : "false"), _.to && _.to.length && _.to.forEach((O) => T.append("to", O)), _.cc && _.cc.length && _.cc.forEach((O) => T.append("cc", O)), _.bcc && _.bcc.length && _.bcc.forEach((O) => T.append("bcc", O)), f.forEach((O) => {
          T.append("attachments", O.originFileObj);
        });
        const D = await fetch(`${M}/mail/send`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${R}`
          },
          body: T
        });
        if (!D.ok) {
          const O = await D.json().catch(() => ({}));
          throw new Error(O.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E");
        }
        j("\u041F\u0438\u0441\u044C\u043C\u043E \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E!", "success"), i.resetFields(), p([]), d(false);
      } catch (R) {
        j(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435: ${R.message}`, "error");
      } finally {
        h(false);
      }
    }, C = {
      multiple: true,
      fileList: f,
      onRemove: (_) => {
        const R = f.indexOf(_), M = f.slice();
        M.splice(R, 1), p(M);
      },
      beforeUpload: (_) => (p((R) => [
        ...R,
        _
      ]), false)
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      align: "center",
      children: [
        g.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: g.message,
          type: g.type,
          onClose: w,
          duration: 5e3
        }),
        jsxRuntimeExports.jsx("div", {
          style: {
            maxWidth: "800px",
            width: "100%",
            textAlign: "left",
            padding: "20px 0"
          },
          children: jsxRuntimeExports.jsx(Card, {
            title: jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "20px",
                fontWeight: 600
              },
              children: [
                jsxRuntimeExports.jsx(RefIcon$1, {
                  style: {
                    color: "#eb2525"
                  }
                }),
                jsxRuntimeExports.jsx("span", {
                  children: "\u041F\u043E\u0447\u0442\u043E\u0432\u044B\u0439 \u0430\u0433\u0435\u043D\u0442: \u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0447\u0442\u044B"
                })
              ]
            }),
            bordered: false,
            style: {
              borderRadius: "12px",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
              background: "var(--bg-surface)"
            },
            children: jsxRuntimeExports.jsxs(Form$1, {
              form: i,
              layout: "vertical",
              onFinish: S,
              initialValues: {
                from: "",
                to: [],
                cc: [],
                bcc: [],
                subject: "",
                body: ""
              },
              children: [
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "from",
                  label: "\u041E\u0442 \u043A\u043E\u0433\u043E (\u043B\u043E\u0433\u0438\u043D \u0438\u043B\u0438 email)",
                  extra: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: info \u0438\u043B\u0438 info@activbank.tj. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0430\u0434\u0440\u0435\u0441 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F.",
                  children: jsxRuntimeExports.jsx(Input$1, {
                    placeholder: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044C",
                    size: "large"
                  })
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "to",
                  label: "\u041A\u043E\u043C\u0443 (\u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0438)",
                  rules: [
                    {
                      required: true,
                      message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F"
                    }
                  ],
                  children: jsxRuntimeExports.jsx(Select$1, {
                    mode: "tags",
                    style: {
                      width: "100%"
                    },
                    placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 email \u0438\u043B\u0438 \u043B\u043E\u0433\u0438\u043D \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 Enter",
                    size: "large",
                    tokenSeparators: [
                      ",",
                      " "
                    ],
                    options: A,
                    filterOption: E
                  })
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px"
                  },
                  children: [
                    jsxRuntimeExports.jsx(Form$1.Item, {
                      name: "cc",
                      label: "\u041A\u043E\u043F\u0438\u044F (Cc)",
                      children: jsxRuntimeExports.jsx(Select$1, {
                        mode: "tags",
                        style: {
                          width: "100%"
                        },
                        placeholder: "\u041A\u043E\u043F\u0438\u044F",
                        size: "large",
                        tokenSeparators: [
                          ",",
                          " "
                        ],
                        options: A,
                        filterOption: E
                      })
                    }),
                    jsxRuntimeExports.jsx(Form$1.Item, {
                      name: "bcc",
                      label: "\u0421\u043A\u0440\u044B\u0442\u0430\u044F \u043A\u043E\u043F\u0438\u044F (Bcc)",
                      children: jsxRuntimeExports.jsx(Select$1, {
                        mode: "tags",
                        style: {
                          width: "100%"
                        },
                        placeholder: "\u0421\u043A\u0440\u044B\u0442\u0430\u044F \u043A\u043E\u043F\u0438\u044F",
                        size: "large",
                        tokenSeparators: [
                          ",",
                          " "
                        ],
                        options: A,
                        filterOption: E
                      })
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "subject",
                  label: "\u0422\u0435\u043C\u0430 \u043F\u0438\u0441\u044C\u043C\u0430",
                  rules: [
                    {
                      required: true,
                      message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u0435\u043C\u0443 \u043F\u0438\u0441\u044C\u043C\u0430"
                    }
                  ],
                  children: jsxRuntimeExports.jsx(Input$1, {
                    placeholder: "\u0422\u0435\u043C\u0430",
                    size: "large"
                  })
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px"
                  },
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      style: {
                        fontWeight: 500,
                        color: "var(--text-color)"
                      },
                      children: "\u0420\u0435\u0436\u0438\u043C HTML"
                    }),
                    jsxRuntimeExports.jsx(Switch, {
                      checked: u,
                      onChange: (_) => d(_),
                      checkedChildren: "\u0412\u041A\u041B",
                      unCheckedChildren: "\u0412\u042B\u041A\u041B"
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "body",
                  label: "\u0422\u0435\u043A\u0441\u0442 \u043F\u0438\u0441\u044C\u043C\u0430",
                  rules: [
                    {
                      required: true,
                      message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u043F\u0438\u0441\u044C\u043C\u0430"
                    }
                  ],
                  children: jsxRuntimeExports.jsx(TextArea$1, {
                    rows: 10,
                    placeholder: u ? "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 HTML \u043A\u043E\u0434 \u043F\u0438\u0441\u044C\u043C\u0430..." : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u043F\u0438\u0441\u044C\u043C\u0430...",
                    size: "large",
                    style: {
                      fontFamily: u ? "monospace" : "inherit"
                    }
                  })
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  label: "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
                  children: jsxRuntimeExports.jsxs(Dragger, {
                    ...C,
                    style: {
                      background: "var(--bg-secondary)",
                      borderRadius: "8px"
                    },
                    children: [
                      jsxRuntimeExports.jsx("p", {
                        className: "ant-upload-drag-icon",
                        children: jsxRuntimeExports.jsx(RefIcon$2, {
                          style: {
                            color: "#eb2525"
                          }
                        })
                      }),
                      jsxRuntimeExports.jsx("p", {
                        className: "ant-upload-text",
                        style: {
                          color: "var(--text-color)"
                        },
                        children: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0444\u0430\u0439\u043B\u044B \u0434\u043B\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        className: "ant-upload-hint",
                        style: {
                          color: "var(--text-secondary)"
                        },
                        children: "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0444\u0430\u0439\u043B\u043E\u0432."
                      })
                    ]
                  })
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  style: {
                    marginBottom: 0,
                    marginTop: "24px"
                  },
                  children: jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    htmlType: "submit",
                    loading: m,
                    icon: jsxRuntimeExports.jsx(RefIcon$1, {}),
                    size: "large",
                    style: {
                      width: "100%",
                      height: "48px",
                      borderRadius: "8px",
                      fontSize: "16px",
                      fontWeight: 600,
                      backgroundColor: "#eb2525",
                      borderColor: "#eb2525"
                    },
                    children: m ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430..." : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E"
                  })
                })
              ]
            })
          })
        })
      ]
    });
  };
}
