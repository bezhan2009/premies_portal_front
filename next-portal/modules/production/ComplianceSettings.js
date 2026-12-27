// Recovered from the production release. Shared dependencies are bound once.
export default function bindComplianceSettings({
  HelmetExport,
  RefreshCw,
  Save,
  Shield,
  Spinner,
  jsxRuntimeExports,
  reactExports
}) {
  return () => {
    const i = "http://10.65.10.20:7575", u = localStorage.getItem("access_token"), [d, f] = reactExports.useState("0.4"), [p, m] = reactExports.useState("0.85"), [h, g] = reactExports.useState(true), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState(null), S = (R, D = "success") => {
      E({
        message: R,
        type: D
      }), setTimeout(() => E(null), 3500);
    }, C = reactExports.useCallback(async () => {
      try {
        g(true), w(null);
        const R = await fetch(`${i}/compliance/settings`, {
          headers: {
            Authorization: `Bearer ${u}`,
            "Content-Type": "application/json"
          }
        });
        if (!R.ok) throw new Error(`HTTP error! status: ${R.status}`);
        const D = await R.json();
        m(String(D.blacklist_value ?? "0.85")), D && D.value && f(D.value);
      } catch (R) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430:", R), w("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438");
      } finally {
        g(false);
      }
    }, [
      i,
      u
    ]);
    reactExports.useEffect(() => {
      C();
    }, [
      C
    ]);
    const _ = async (R) => {
      R.preventDefault();
      const D = parseFloat(d);
      if (isNaN(D) || D < 0 || D > 1) {
        S("\u041F\u043E\u0440\u043E\u0433 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C \u043E\u0442 0.0 \u0434\u043E 1.0", "error");
        return;
      }
      try {
        A(true);
        const T = await fetch(`${i}/compliance/settings`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${u}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            value: String(d),
            blacklist_value: String(p)
          })
        }), O = await T.json().catch(() => ({}));
        if (!T.ok) throw new Error(O.error || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438");
        S("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!");
      } catch (T) {
        console.error(T), S(T.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A", "error");
      } finally {
        A(false);
      }
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "page-content-wrapper content-page",
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441 \u2014 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0445\u043E\u0434\u0441\u0442\u0432\u0430"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "compliance-settings-container",
          style: {
            maxWidth: "600px",
            margin: "40px auto",
            padding: "32px",
            background: "linear-gradient(145deg, #1e2a3a, #243347)",
            borderRadius: "16px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            color: "#e0e6ed"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px"
              },
              children: [
                jsxRuntimeExports.jsx(Shield, {
                  size: 32,
                  color: "#f59e0b"
                }),
                jsxRuntimeExports.jsx("h2", {
                  style: {
                    margin: 0,
                    fontSize: "24px",
                    fontWeight: 700
                  },
                  children: "\u041F\u0430\u043D\u0435\u043B\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u041A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441"
                })
              ]
            }),
            jsxRuntimeExports.jsx("p", {
              style: {
                color: "#8b95a5",
                fontSize: "14px",
                lineHeight: "1.6",
                marginBottom: "32px"
              },
              children: "\u0417\u0434\u0435\u0441\u044C \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u043E\u0440\u043E\u0433 \u0441\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0432 \u0431\u0430\u0437\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0442\u0435\u0440\u0440\u043E\u0440\u0438\u0441\u0442\u043E\u0432. \u0417\u0430\u043F\u0440\u043E\u0441\u044B \u043A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u043F\u043E\u0438\u0441\u043A\u043E\u0432\u043E\u043C\u0443 \u0441\u0435\u0440\u0432\u0438\u0441\u0443 \u0431\u0443\u0434\u0443\u0442 \u043A\u044D\u0448\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F, \u043D\u043E \u0441\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0440\u043E\u0433\u043E\u0432\u044B\u0445 \u0432\u0435\u043B\u0438\u0447\u0438\u043D \u0441\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438 \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435."
            }),
            h ? jsxRuntimeExports.jsx("div", {
              style: {
                display: "flex",
                justifyContent: "center",
                padding: "40px 0"
              },
              children: jsxRuntimeExports.jsx(Spinner, {
                center: true,
                label: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432..."
              })
            }) : j ? jsxRuntimeExports.jsxs("div", {
              style: {
                textAlign: "center",
                color: "#f97066",
                padding: "20px"
              },
              children: [
                jsxRuntimeExports.jsx("p", {
                  children: j
                }),
                jsxRuntimeExports.jsxs("button", {
                  onClick: C,
                  className: "action-buttons__btn",
                  style: {
                    background: "#4a6cf7",
                    color: "#fff",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px"
                  },
                  children: [
                    jsxRuntimeExports.jsx(RefreshCw, {
                      size: 16
                    }),
                    " \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"
                  ]
                })
              ]
            }) : jsxRuntimeExports.jsxs("form", {
              onSubmit: _,
              children: [
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    marginBottom: 28
                  },
                  children: [
                    jsxRuntimeExports.jsxs("label", {
                      htmlFor: "blacklist-threshold",
                      style: {
                        fontWeight: 600
                      },
                      children: [
                        "\u0421\u0445\u043E\u0434\u0441\u0442\u0432\u043E \u0441 \u0447\u0451\u0440\u043D\u044B\u043C \u0441\u043F\u0438\u0441\u043A\u043E\u043C: ",
                        Math.round(Number(p) * 100),
                        "%"
                      ]
                    }),
                    jsxRuntimeExports.jsx("input", {
                      id: "blacklist-threshold",
                      type: "range",
                      min: "0.1",
                      max: "1",
                      step: "0.01",
                      value: p,
                      onChange: (R) => m(R.target.value),
                      style: {
                        width: "100%",
                        marginTop: 12
                      }
                    }),
                    jsxRuntimeExports.jsx("p", {
                      style: {
                        fontSize: 13
                      },
                      children: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u0444\u0430\u043C\u0438\u043B\u0438\u044F \u0438 \u0438\u043C\u044F, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u043D\u0430\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0435\u0439. \u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0443\u0442\u043E\u0447\u043D\u044F\u0435\u0442 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435, \u043A\u043E\u0433\u0434\u0430 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430 \u0443 \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D. \u041D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0435 \u0441\u0445\u043E\u0434\u0441\u0442\u0432\u043E \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441."
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    marginBottom: "28px"
                  },
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px"
                      },
                      children: [
                        jsxRuntimeExports.jsx("label", {
                          style: {
                            fontSize: "15px",
                            fontWeight: 600
                          },
                          children: "\u041F\u043E\u0440\u043E\u0433 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F (Similarity):"
                        }),
                        jsxRuntimeExports.jsx("span", {
                          style: {
                            fontSize: "18px",
                            fontWeight: 700,
                            color: "#f59e0b",
                            background: "rgba(245, 158, 11, 0.1)",
                            padding: "4px 10px",
                            borderRadius: "6px"
                          },
                          children: d
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("input", {
                      type: "range",
                      min: "0.1",
                      max: "1.0",
                      step: "0.01",
                      value: d,
                      onChange: (R) => f(R.target.value),
                      style: {
                        width: "100%",
                        height: "6px",
                        background: "#4b5563",
                        borderRadius: "3px",
                        outline: "none",
                        cursor: "pointer"
                      }
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        color: "#8b95a5",
                        fontSize: "12px",
                        marginTop: "8px"
                      },
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          children: "0.1 (\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439)"
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "1.0 (\u0422\u043E\u0447\u043D\u043E\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435)"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    background: "rgba(0, 0, 0, 0.15)",
                    padding: "16px",
                    borderRadius: "10px",
                    borderLeft: "4px solid #f59e0b",
                    marginBottom: "32px",
                    fontSize: "13px",
                    lineHeight: "1.5",
                    color: "#cbd5e1"
                  },
                  children: [
                    jsxRuntimeExports.jsx("strong", {
                      children: "\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435:"
                    }),
                    " \u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E ",
                    jsxRuntimeExports.jsx("strong", {
                      children: "0.4"
                    }),
                    ". \u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u0446\u0435\u043D\u0442 \u0441\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u0432\u043E \u0432\u043D\u0435\u0448\u043D\u0435\u043C \u0441\u0435\u0440\u0432\u0438\u0441\u0435 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0432\u0430\u043C\u0438 \u043B\u0438\u043C\u0438\u0442, \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u0438\u0441\u0442 \u0443\u0432\u0438\u0434\u0438\u0442 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F."
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  style: {
                    display: "flex",
                    justifyContent: "flex-end"
                  },
                  children: jsxRuntimeExports.jsx("button", {
                    type: "submit",
                    disabled: v,
                    className: "action-buttons__btn",
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 24px",
                      fontSize: "15px",
                      fontWeight: 600,
                      background: "linear-gradient(135deg, #4a6cf7, #6366f1)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "10px",
                      cursor: "pointer",
                      boxShadow: "0 4px 14px rgba(74, 108, 247, 0.35)",
                      transition: "all 0.25s ease"
                    },
                    children: v ? jsxRuntimeExports.jsx(Spinner, {
                      size: "small"
                    }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                      children: [
                        jsxRuntimeExports.jsx(Save, {
                          size: 18
                        }),
                        "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"
                      ]
                    })
                  })
                })
              ]
            })
          ]
        }),
        b && jsxRuntimeExports.jsx("div", {
          style: {
            position: "fixed",
            bottom: 24,
            right: 24,
            padding: "14px 24px",
            borderRadius: "10px",
            backgroundColor: b.type === "success" ? "#d4edda" : "#f8d7da",
            color: b.type === "success" ? "#155724" : "#721c24",
            border: `1px solid ${b.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
            fontWeight: 600,
            zIndex: 9999,
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
            animation: "fadeIn 0.3s ease-out"
          },
          children: b.message
        })
      ]
    });
  };
}
