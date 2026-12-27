// Recovered from the production release. Shared dependencies are bound once.
export default function bindClientDepartmentAccessPage({
  decideClientAccessRequest,
  departmentRequestState,
  formatDate$3,
  jsxRuntimeExports,
  listClientAccessRequests,
  reactExports,
  statuses,
  useSearchParams
}) {
  return function ClientDepartmentAccessPage() {
    const [i] = useSearchParams(), u = i.get("requestId"), [d, f] = reactExports.useState("pending"), [p, m] = reactExports.useState(1), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(0), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState({}), [_, R] = reactExports.useState(""), D = reactExports.useCallback(async () => {
      E(true), R("");
      try {
        const O = await listClientAccessRequests(d, p);
        g((O == null ? void 0 : O.items) || []), A(Number((O == null ? void 0 : O.total) || 0));
      } catch (O) {
        R(O.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        E(false);
      }
    }, [
      d,
      p
    ]);
    reactExports.useEffect(() => {
      D();
      const O = d === "pending" ? setInterval(D, 15e3) : null;
      return () => {
        O && clearInterval(O);
      };
    }, [
      D,
      d
    ]);
    const T = async (O, M) => {
      if (!j) {
        w(O.request_id), R("");
        try {
          await decideClientAccessRequest(O.request_id, M, S[O.request_id] || ""), await D();
        } catch (H) {
          R(H.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
        } finally {
          w("");
        }
      }
    };
    return jsxRuntimeExports.jsxs("main", {
      className: "client-department-requests",
      children: [
        jsxRuntimeExports.jsxs("header", {
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("h1", {
                  children: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043B\u0438\u0435\u043D\u0442\u0443"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0442\u043E\u043B\u044C\u043A\u043E \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u2014 20 \u043C\u0438\u043D\u0443\u0442 \u043F\u043E\u0441\u043B\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F."
                })
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              type: "button",
              onClick: D,
              disabled: b,
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
            })
          ]
        }),
        jsxRuntimeExports.jsx("nav", {
          "aria-label": "\u0421\u0442\u0430\u0442\u0443\u0441\u044B \u0437\u0430\u044F\u0432\u043E\u043A",
          children: statuses.map(([O, M]) => jsxRuntimeExports.jsx("button", {
            type: "button",
            "aria-current": d === O ? "page" : void 0,
            onClick: () => {
              f(O), m(1);
            },
            children: M
          }, O))
        }),
        _ && jsxRuntimeExports.jsx("div", {
          className: "client-department-requests__error",
          role: "alert",
          children: _
        }),
        b && jsxRuntimeExports.jsx("p", {
          children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0430\u044F\u0432\u043E\u043A\u2026"
        }),
        !b && !h.length && jsxRuntimeExports.jsx("p", {
          children: "\u0417\u0430\u044F\u0432\u043E\u043A \u043D\u0435\u0442."
        }),
        jsxRuntimeExports.jsx("div", {
          className: "client-department-requests__list",
          children: h.map((O) => jsxRuntimeExports.jsxs("article", {
            id: `request-${O.request_id}`,
            className: u === O.request_id ? "highlighted" : "",
            children: [
              jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsx("strong", {
                    children: O.client_name || O.client_code
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430: ",
                      O.client_code
                    ]
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0422\u0438\u043F \u0434\u043E\u0441\u0442\u0443\u043F\u0430: ",
                      O.kind === "pin" ? "\u0411\u0435\u0437 PIN \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : "\u0414\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435"
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u043B: ",
                      O.actor_name || `ID ${O.actor_id}`
                    ]
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0421\u043E\u0437\u0434\u0430\u043D\u0430: ",
                      formatDate$3(O.created_at)
                    ]
                  })
                ]
              }),
              O.status !== "pending" && jsxRuntimeExports.jsxs("div", {
                children: [
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      O.status === "approved" ? "\u041E\u0434\u043E\u0431\u0440\u0438\u043B" : "\u041E\u0442\u043A\u0430\u0437\u0430\u043B",
                      ": ",
                      O.checker_name || "\u2014"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0420\u0435\u0448\u0435\u043D\u0438\u0435: ",
                      formatDate$3(O.decided_at)
                    ]
                  }),
                  O.status === "approved" && jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043E: ",
                      formatDate$3(O.expires_at),
                      departmentRequestState(O) === "expired" ? " (\u0441\u0440\u043E\u043A \u0438\u0441\u0442\u0451\u043A)" : ""
                    ]
                  }),
                  O.reason && jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ",
                      O.reason
                    ]
                  })
                ]
              }),
              O.status === "pending" && jsxRuntimeExports.jsxs("div", {
                className: "client-department-requests__actions",
                children: [
                  jsxRuntimeExports.jsx("input", {
                    "aria-label": `\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u043A \u0437\u0430\u044F\u0432\u043A\u0435 ${O.client_code}`,
                    placeholder: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
                    value: S[O.request_id] || "",
                    onChange: (M) => C((H) => ({
                      ...H,
                      [O.request_id]: M.target.value
                    })),
                    maxLength: 2e3
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    disabled: !!j,
                    onClick: () => T(O, "approved"),
                    children: "\u0414\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    disabled: !!j,
                    onClick: () => T(O, "rejected"),
                    children: "\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C"
                  })
                ]
              })
            ]
          }, O.request_id))
        }),
        jsxRuntimeExports.jsxs("footer", {
          children: [
            jsxRuntimeExports.jsx("button", {
              type: "button",
              disabled: p <= 1 || b,
              onClick: () => m(p - 1),
              children: "\u041D\u0430\u0437\u0430\u0434"
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ",
                p,
                " \xB7 \u0412\u0441\u0435\u0433\u043E ",
                v
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              type: "button",
              disabled: p * 30 >= v || b,
              onClick: () => m(p + 1),
              children: "\u0414\u0430\u043B\u0435\u0435"
            })
          ]
        })
      ]
    });
  };
}
