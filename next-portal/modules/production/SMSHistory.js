// Recovered from the production release. Shared dependencies are bound once.
export default function bindSMSHistory({
  CircleAlert,
  Link$1,
  RefreshCw,
  Search$1,
  Spinner,
  UserProfileLink,
  formatDateTime$6,
  jsxRuntimeExports,
  reactExports
}) {
  return function SMSHistory() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(false), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), v = "http://10.65.10.20:7575", A = reactExports.useCallback(async () => {
      f(true), m("");
      try {
        const E = await fetch(`${v}/sms/history`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`
          }
        });
        if (!E.ok) {
          const w = await E.json().catch(() => ({}));
          throw new Error(w.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E SMS");
        }
        const j = await E.json();
        u(Array.isArray(j) ? j : []);
      } catch (E) {
        m(E.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E SMS"), u([]);
      } finally {
        f(false);
      }
    }, [
      v
    ]);
    reactExports.useEffect(() => {
      A();
    }, [
      A
    ]);
    const b = reactExports.useMemo(() => {
      const E = h.trim().toLowerCase();
      return E ? i.filter((j) => [
        j.phone_number,
        j.message_content,
        j.sender_username,
        formatDateTime$6(j.sent_at)
      ].some((w) => String(w || "").toLowerCase().includes(E))) : i;
    }, [
      i,
      h
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page sms-history-page",
      children: [
        jsxRuntimeExports.jsxs("nav", {
          style: {
            display: "flex",
            gap: 20,
            marginBottom: 16
          },
          children: [
            jsxRuntimeExports.jsx("strong", {
              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F SMS"
            }),
            jsxRuntimeExports.jsx(Link$1, {
              to: "/agent-sms/push-history",
              children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0443\u0448"
            })
          ]
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "sms-history-header",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("h2", {
                  children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F SMS"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432"
                })
              ]
            }),
            jsxRuntimeExports.jsxs("button", {
              type: "button",
              className: "button",
              onClick: A,
              disabled: d,
              children: [
                jsxRuntimeExports.jsx(RefreshCw, {
                  size: 16
                }),
                "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "sms-history-toolbar",
          children: [
            jsxRuntimeExports.jsx(Search$1, {
              size: 16
            }),
            jsxRuntimeExports.jsx("input", {
              type: "text",
              value: h,
              onChange: (E) => g(E.target.value),
              placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u043E\u043C\u0435\u0440\u0443, \u0442\u0435\u043A\u0441\u0442\u0443, \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044E \u0438\u043B\u0438 \u0434\u0430\u0442\u0435"
            })
          ]
        }),
        p && jsxRuntimeExports.jsxs("div", {
          className: "sms-history-error",
          children: [
            jsxRuntimeExports.jsx(CircleAlert, {
              size: 18
            }),
            p
          ]
        }),
        d ? jsxRuntimeExports.jsx("div", {
          style: {
            padding: "24px"
          },
          children: jsxRuntimeExports.jsx(Spinner, {
            center: true,
            label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0438\u0441\u0442\u043E\u0440\u0438\u044E SMS"
          })
        }) : jsxRuntimeExports.jsx("div", {
          className: "table-reports-div sms-history-table-wrap",
          children: jsxRuntimeExports.jsxs("table", {
            className: "table-reports sms-history-table",
            children: [
              jsxRuntimeExports.jsx("thead", {
                children: jsxRuntimeExports.jsxs("tr", {
                  children: [
                    jsxRuntimeExports.jsx("th", {
                      children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                    }),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u0422\u0435\u043A\u0441\u0442 SMS"
                    }),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u0414\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438"
                    }),
                    jsxRuntimeExports.jsx("th", {
                      children: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"
                    })
                  ]
                })
              }),
              jsxRuntimeExports.jsx("tbody", {
                children: b.length > 0 ? b.map((E) => jsxRuntimeExports.jsxs("tr", {
                  children: [
                    jsxRuntimeExports.jsx("td", {
                      children: E.phone_number || "-"
                    }),
                    jsxRuntimeExports.jsx("td", {
                      className: "sms-history-message-cell",
                      children: E.message_content || "-"
                    }),
                    jsxRuntimeExports.jsx("td", {
                      children: formatDateTime$6(E.sent_at || E.created_at)
                    }),
                    jsxRuntimeExports.jsx("td", {
                      children: jsxRuntimeExports.jsx(UserProfileLink, {
                        userId: E.sender_user_id,
                        username: E.sender_username,
                        displayName: E.sender_username || "-"
                      })
                    })
                  ]
                }, E.id)) : jsxRuntimeExports.jsx("tr", {
                  children: jsxRuntimeExports.jsx("td", {
                    colSpan: 4,
                    children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F SMS \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442"
                  })
                })
              })
            ]
          })
        })
      ]
    });
  };
}
