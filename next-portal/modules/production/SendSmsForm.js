// Recovered from the production release. Shared dependencies are bound once.
export default function bindSendSmsForm({
  CircleAlert,
  CircleCheck,
  Link$1,
  LoaderCircle,
  Send,
  jsxRuntimeExports,
  reactExports
}) {
  return function SendSmsForm() {
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(false), v = "http://10.65.10.20:7575", A = async (b) => {
      b.preventDefault(), m(null), g(true);
      try {
        const E = await fetch(`${v}/sms/send`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          },
          body: JSON.stringify({
            phoneNumber: i.replace(/\D/g, ""),
            messageContent: d.trim()
          })
        });
        if (!E.ok) {
          const j = await E.json().catch(() => ({}));
          throw new Error(j.error || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435");
        }
        m({
          type: "success",
          message: "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E"
        }), u(""), f("");
      } catch (E) {
        m({
          type: "error",
          message: E.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"
        });
      } finally {
        g(false);
      }
    };
    return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsxs("div", {
        className: "block_info_prems content-page",
        align: "center",
        children: [
          jsxRuntimeExports.jsxs("nav", {
            style: {
              display: "flex",
              gap: 20,
              justifyContent: "center",
              padding: 16
            },
            children: [
              jsxRuntimeExports.jsx("strong", {
                children: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 SMS"
              }),
              jsxRuntimeExports.jsx(Link$1, {
                to: "/agent-sms/push-sender",
                children: "\u041F\u0443\u0448 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
              })
            ]
          }),
          jsxRuntimeExports.jsxs("div", {
            style: {
              maxWidth: 400,
              margin: "50px auto"
            },
            children: [
              jsxRuntimeExports.jsx("h2", {
                children: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 SMS"
              }),
              jsxRuntimeExports.jsxs("form", {
                onSubmit: A,
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px"
                },
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "input",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                      }),
                      jsxRuntimeExports.jsx("input", {
                        type: "text",
                        placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: 992937394747",
                        value: i,
                        onChange: (b) => u(b.target.value),
                        required: true
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "input",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        children: "\u0422\u0435\u043A\u0441\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
                      }),
                      jsxRuntimeExports.jsx("textarea", {
                        placeholder: "\u041F\u0440\u0438\u0432\u0435\u0442, \u043A\u0430\u043A \u0434\u0435\u043B\u0430?",
                        value: d,
                        onChange: (b) => f(b.target.value),
                        required: true,
                        rows: 5
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "submit",
                    disabled: h,
                    style: {
                      height: "40px",
                      backgroundColor: "var(--primary-color)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "0.2s",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px"
                    },
                    children: [
                      h ? jsxRuntimeExports.jsx(LoaderCircle, {
                        size: 17,
                        className: "spin"
                      }) : jsxRuntimeExports.jsx(Send, {
                        size: 17
                      }),
                      h ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430..." : "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"
                    ]
                  })
                ]
              }),
              p && jsxRuntimeExports.jsxs("p", {
                style: {
                  marginTop: "20px",
                  color: p.type === "success" ? "green" : "red",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                },
                children: [
                  p.type === "success" ? jsxRuntimeExports.jsx(CircleCheck, {
                    size: 18
                  }) : jsxRuntimeExports.jsx(CircleAlert, {
                    size: 18
                  }),
                  p.message
                ]
              })
            ]
          })
        ]
      })
    });
  };
}
