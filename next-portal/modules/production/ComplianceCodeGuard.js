// Recovered from the production release. Shared dependencies are bound once.
export default function bindComplianceCodeGuard({
  FaKey,
  FaShieldAlt,
  FaSpinner,
  Spinner,
  jsxRuntimeExports,
  reactExports
}) {
  return function ComplianceCodeGuard({ children: i }) {
    const [u, d] = reactExports.useState(true), [f, p] = reactExports.useState(false), [m, h] = reactExports.useState(""), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(""), E = localStorage.getItem("access_token");
    reactExports.useEffect(() => {
      j();
    }, [
      E
    ]);
    const j = async () => {
      try {
        const S = await fetch("http://10.65.10.20:7575/user", {
          headers: {
            Authorization: `Bearer ${E}`
          }
        });
        if (!S.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F");
        const C = await S.json();
        C.compliance_code && C.compliance_code.trim() !== "" ? p(true) : p(false);
      } catch (S) {
        console.error(S), b("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u043A\u043E\u0434\u0430");
      } finally {
        d(false);
      }
    }, w = async (S) => {
      if (S.preventDefault(), !m.trim()) {
        b("\u041A\u043E\u0434 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C");
        return;
      }
      b(""), v(true);
      try {
        const C = await fetch("http://10.65.10.20:7575/user", {
          headers: {
            Authorization: `Bearer ${E}`
          }
        });
        if (!C.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F");
        const _ = await C.json(), R = await fetch("http://10.65.10.20:7575/user", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${E}`
          },
          body: JSON.stringify({
            full_name: _.full_name,
            email: _.email,
            phone: _.phone,
            compliance_code: m.trim()
          })
        });
        if (!R.ok) {
          const D = await R.json();
          throw new Error(D.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u0434 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430");
        }
        p(true);
      } catch (C) {
        b(C.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u043A\u043E\u0434\u0430");
      } finally {
        v(false);
      }
    };
    return u ? jsxRuntimeExports.jsx("div", {
      style: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#0b0505"
      },
      children: jsxRuntimeExports.jsx(Spinner, {
        size: "large",
        label: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441-\u043F\u0440\u0430\u0432..."
      })
    }) : f ? i : jsxRuntimeExports.jsxs("div", {
      className: "lock-screen-overlay",
      children: [
        jsxRuntimeExports.jsx("style", {
          children: `
        .lock-screen-overlay {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: radial-gradient(circle at center, #1b0a0a 0%, #0b0505 100%);
          padding: 24px;
        }
        .lock-card {
          background: #140b0b;
          border: 1px solid rgba(239, 68, 68, 0.25);
          border-radius: 24px;
          padding: 40px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), 0 0 40px rgba(239, 68, 68, 0.1);
          text-align: center;
          animation: lockCardIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .lock-icon-wrapper {
          width: 80px;
          height: 80px;
          border-radius: 50px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
        }
        .lock-icon-wrapper svg {
          font-size: 36px;
          color: #ef4444;
          filter: drop-shadow(0 0 8px rgba(239, 68, 68, 0.5));
        }
        .lock-card h2 {
          color: #ffffff;
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -0.5px;
        }
        .lock-card p {
          color: #fca5a5;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 28px;
        }
        .lock-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: left;
        }
        .lock-form label {
          font-size: 12px;
          color: #fca5a5;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .lock-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        .lock-input-wrapper svg {
          position: absolute;
          left: 14px;
          color: #ef4444;
        }
        .lock-input-wrapper input {
          width: 100%;
          background: rgba(15, 10, 10, 0.6);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 12px;
          padding: 12px 16px 12px 42px;
          color: #ffffff;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        .lock-input-wrapper input:focus {
          border-color: #ef4444;
          outline: none;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.2);
        }
        .lock-btn {
          background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .lock-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 10px 22px rgba(239, 68, 68, 0.4);
          filter: brightness(1.1);
        }
        .lock-error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid #ef4444;
          border-radius: 12px;
          padding: 12px;
          color: #fca5a5;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
        }
        @keyframes lockCardIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "lock-card",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "lock-icon-wrapper",
              children: jsxRuntimeExports.jsx(FaShieldAlt, {})
            }),
            jsxRuntimeExports.jsx("h2", {
              children: "\u0414\u043E\u0441\u0442\u0443\u043F \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D"
            }),
            jsxRuntimeExports.jsx("p", {
              children: "\u0414\u043B\u044F \u0440\u0430\u0431\u043E\u0442\u044B \u0441 \u0440\u0430\u0437\u0434\u0435\u043B\u043E\u043C \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0432\u0430\u0448 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u0434 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441-\u043E\u0444\u0438\u0446\u0435\u0440\u0430."
            }),
            jsxRuntimeExports.jsxs("form", {
              className: "lock-form",
              onSubmit: w,
              children: [
                A && jsxRuntimeExports.jsx("div", {
                  className: "lock-error",
                  children: A
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 6
                  },
                  children: [
                    jsxRuntimeExports.jsx("label", {
                      htmlFor: "comp-code",
                      children: "\u0412\u0430\u0448 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u043A\u043E\u0434"
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "lock-input-wrapper",
                      children: [
                        jsxRuntimeExports.jsx(FaKey, {}),
                        jsxRuntimeExports.jsx("input", {
                          type: "text",
                          id: "comp-code",
                          value: m,
                          onChange: (S) => h(S.target.value),
                          placeholder: "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: COMP-99",
                          required: true,
                          disabled: g
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("button", {
                  type: "submit",
                  className: "lock-btn",
                  disabled: g,
                  children: g ? jsxRuntimeExports.jsx(FaSpinner, {
                    className: "pulse-animation"
                  }) : jsxRuntimeExports.jsx("span", {
                    children: "\u0410\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F"
                  })
                })
              ]
            })
          ]
        })
      ]
    });
  };
}
