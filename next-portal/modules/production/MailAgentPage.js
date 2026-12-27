// Recovered from the production release. Shared dependencies are bound once.
export default function bindMailAgentPage({
  AlertMessage,
  Button$2,
  Card$1,
  Dragger,
  Form$1,
  Input$1,
  RefIcon$1,
  RefIcon$4,
  Select$1,
  Switch,
  TextArea$1,
  buildMailFormData,
  jsxRuntimeExports,
  reactExports,
  useAppearanceStore
}) {
  return function MailAgentPage() {
    const i = useAppearanceStore((R) => R.style === "neumorphic"), [u] = Form$1.useForm(), [d, f] = reactExports.useState(false), [p, m] = reactExports.useState([]), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), [b, E] = reactExports.useState([]);
    reactExports.useEffect(() => {
      (async () => {
        try {
          const D = localStorage.getItem("access_token"), O = await fetch("http://10.65.10.20:7575/users/emails", {
            headers: {
              Authorization: `Bearer ${D}`
            }
          });
          if (O.ok) {
            const M = await O.json();
            if (M && Array.isArray(M.users)) {
              const H = M.users.map((Y) => {
                const ee = Y.full_name || Y.username || "", ne = ee ? `${ee} (${Y.email})` : Y.email;
                return {
                  value: Y.email,
                  label: ne,
                  searchLabel: `${ee} ${Y.email}`.toLowerCase()
                };
              });
              E(H);
            }
          }
        } catch (D) {
          console.error("Failed to fetch users for autocomplete", D);
        }
      })();
    }, []);
    const j = (R, D) => D ? (D.searchLabel || (D.label ?? "").toLowerCase()).includes(R.toLowerCase()) : false, w = (R, D = "success") => {
      A({
        show: true,
        message: R,
        type: D
      });
    }, S = () => {
      A({
        show: false,
        message: "",
        type: "success"
      });
    }, C = async (R) => {
      g(true);
      try {
        const D = localStorage.getItem("access_token"), T = "http://10.65.10.20:7575", O = i ? buildMailFormData(R, d, p) : new FormData();
        i || (O.append("from", R.from || ""), O.append("subject", R.subject || ""), O.append("body", R.body || ""), O.append("is_html", d ? "true" : "false"), R.to && R.to.length && R.to.forEach((H) => O.append("to", H)), R.cc && R.cc.length && R.cc.forEach((H) => O.append("cc", H)), R.bcc && R.bcc.length && R.bcc.forEach((H) => O.append("bcc", H)), p.forEach((H) => {
          O.append("attachments", H.originFileObj);
        }));
        const M = await fetch(`${T}/mail/send`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${D}`
          },
          body: O
        });
        if (!M.ok) {
          const H = await M.json().catch(() => ({}));
          throw new Error(H.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E");
        }
        w("\u041F\u0438\u0441\u044C\u043C\u043E \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E!", "success"), u.resetFields(), m([]), f(false);
      } catch (D) {
        w(`\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435: ${D.message}`, "error");
      } finally {
        g(false);
      }
    }, _ = {
      multiple: true,
      fileList: p,
      onRemove: (R) => {
        const D = p.indexOf(R), T = p.slice();
        T.splice(D, 1), m(T);
      },
      beforeUpload: (R) => (m((D) => [
        ...D,
        R
      ]), false)
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      align: "center",
      children: [
        v.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: v.message,
          type: v.type,
          onClose: S,
          duration: 5e3
        }),
        jsxRuntimeExports.jsx("div", {
          style: {
            maxWidth: "800px",
            width: "100%",
            textAlign: "left",
            padding: "20px 0"
          },
          children: jsxRuntimeExports.jsx(Card$1, {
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
              form: u,
              layout: "vertical",
              onFinish: C,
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
                    options: b,
                    filterOption: j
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
                        options: b,
                        filterOption: j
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
                        options: b,
                        filterOption: j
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
                      checked: d,
                      onChange: (R) => f(R),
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
                    placeholder: d ? "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 HTML \u043A\u043E\u0434 \u043F\u0438\u0441\u044C\u043C\u0430..." : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u043F\u0438\u0441\u044C\u043C\u0430...",
                    size: "large",
                    style: {
                      fontFamily: d ? "monospace" : "inherit"
                    }
                  })
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  label: "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
                  children: jsxRuntimeExports.jsxs(Dragger, {
                    ..._,
                    style: {
                      background: "var(--bg-secondary)",
                      borderRadius: "8px"
                    },
                    children: [
                      jsxRuntimeExports.jsx("p", {
                        className: "ant-upload-drag-icon",
                        children: jsxRuntimeExports.jsx(RefIcon$4, {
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
                    loading: h,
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
                    children: h ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430..." : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E"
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
