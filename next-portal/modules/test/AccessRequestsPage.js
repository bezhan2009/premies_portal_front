// Recovered from the test release. Shared dependencies are bound once.
export default function bindAccessRequestsPage({
  FaBriefcase,
  FaEdit,
  FaFolderOpen,
  FaPhoneAlt,
  FaRegBuilding,
  FaSpinner,
  FaTimes,
  FaUserCheck,
  FaUserShield,
  HelmetExport,
  Select,
  Spinner,
  UserProfileLink,
  jsxRuntimeExports,
  reactExports
}) {
  return function AccessRequestsPage() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState("pending"), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(""), [M, T] = reactExports.useState(""), [D, O] = reactExports.useState(""), [q, Y] = reactExports.useState(""), [te, ne] = reactExports.useState(""), [le, ce] = reactExports.useState(""), [fe, ue] = reactExports.useState([]), [ge, me] = reactExports.useState([]), [se, oe] = reactExports.useState([]), [pe, xe] = reactExports.useState(false), [ie, be] = reactExports.useState(""), Ae = localStorage.getItem("access_token"), ye = async () => {
      f(true);
      try {
        const Re = await fetch(`http://10.65.10.19:7575/access-requests/?status=${p}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${Ae}`
          }
        });
        if (!Re.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438");
        const $e = await Re.json();
        u(Array.isArray($e) ? $e : []);
      } catch (Re) {
        console.error(Re), be("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0441\u043F\u0438\u0441\u043A\u0430 \u0437\u0430\u044F\u0432\u043E\u043A");
      } finally {
        f(false);
      }
    };
    reactExports.useEffect(() => {
      ye();
    }, [
      p,
      Ae
    ]), reactExports.useEffect(() => {
      (async () => {
        try {
          const $e = await fetch("http://10.65.10.19:7575/roles", {
            headers: {
              Authorization: `Bearer ${Ae}`
            }
          });
          if ($e.ok) {
            const Te = await $e.json();
            me(Te.filter((Ie) => Ie.ID !== 1));
          }
          const Pe = await fetch("http://10.65.10.19:7575/office", {
            headers: {
              Authorization: `Bearer ${Ae}`
            }
          });
          if (Pe.ok) {
            const Te = await Pe.json();
            Array.isArray(Te) && oe(Te.map((Ie) => Ie.title));
          }
        } catch ($e) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u0432:", $e);
        }
      })();
    }, [
      Ae
    ]);
    const _e = (Re) => {
      g(Re), A(Re.full_name || ""), E(Re.phone || ""), w(Re.position || ""), C(Re.place_work || ""), R(Re.salary ? String(Re.salary) : ""), T(Re.plan ? String(Re.plan) : ""), O(Re.salary_project ? String(Re.salary_project) : ""), Y(Re.office_title || ""), ne(Re.office_code || ""), ce(Re.office_desc || ""), ue(Re.requested_role_ids || []), be("");
    }, we = (Re, $e) => {
      if (Re.target.checked) {
        if ($e === 6 && fe.includes(8) || $e === 8 && fe.includes(6)) {
          be("\u041D\u0435\u043B\u044C\u0437\u044F \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        ue([
          ...fe,
          $e
        ]);
      } else ue(fe.filter((Pe) => Pe !== $e));
      be("");
    }, ve = async (Re) => {
      if (Re && Re.preventDefault(), !h) return;
      if (be(""), fe.length === 0) {
        be("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0440\u043E\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F");
        return;
      }
      xe(true);
      const $e = {
        full_name: v,
        phone: b,
        requested_role_ids: fe,
        salary: Number(_),
        position: j,
        plan: Number(M),
        salary_project: Number(D),
        place_work: S,
        office_title: q,
        office_code: te,
        office_desc: le
      };
      try {
        const Pe = await fetch(`http://10.65.10.19:7575/access-requests/${h.ID}/approve`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Ae}`
          },
          body: JSON.stringify($e)
        });
        if (!Pe.ok) {
          const Te = await Pe.json();
          throw new Error(Te.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043E\u0431\u0440\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
        }
        g(null), ye();
      } catch (Pe) {
        be(Pe.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        xe(false);
      }
    }, Se = async (Re) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u044D\u0442\u0443 \u0437\u0430\u044F\u0432\u043A\u0443?")) {
        be(""), xe(true);
        try {
          const $e = await fetch(`http://10.65.10.19:7575/access-requests/${Re}/reject`, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${Ae}`
            }
          });
          if (!$e.ok) {
            const Pe = await $e.json();
            throw new Error(Pe.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
          }
          g(null), ye();
        } catch ($e) {
          be($e.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438");
        } finally {
          xe(false);
        }
      }
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0437\u0430\u044F\u0432\u043A\u0430\u043C\u0438 \u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u044B"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "admin-requests-container",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "admin-header",
              children: jsxRuntimeExports.jsxs("h1", {
                children: [
                  jsxRuntimeExports.jsx(FaUserShield, {}),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u044B (\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430)"
                  })
                ]
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "tabs-wrapper",
              children: [
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${p === "pending" ? "active" : ""}`,
                  onClick: () => m("pending"),
                  children: "\u041E\u0436\u0438\u0434\u0430\u044E\u0449\u0438\u0435"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${p === "approved" ? "active" : ""}`,
                  onClick: () => m("approved"),
                  children: "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043D\u044B\u0435"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: `tab-btn ${p === "rejected" ? "active" : ""}`,
                  onClick: () => m("rejected"),
                  children: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043D\u044B\u0435"
                })
              ]
            }),
            d ? jsxRuntimeExports.jsx("div", {
              style: {
                display: "flex",
                justifyContent: "center",
                padding: 80
              },
              children: jsxRuntimeExports.jsx(Spinner, {
                size: "large",
                label: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0441\u043F\u0438\u0441\u043A\u0430..."
              })
            }) : i.length === 0 ? jsxRuntimeExports.jsxs("div", {
              className: "empty-state",
              children: [
                jsxRuntimeExports.jsx(FaFolderOpen, {}),
                jsxRuntimeExports.jsx("h3", {
                  children: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u0412 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u0432 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0435\u0442 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u044F\u0432\u043E\u043A."
                })
              ]
            }) : jsxRuntimeExports.jsx("div", {
              className: "requests-grid",
              children: i.map((Re) => {
                var _a, _b;
                return jsxRuntimeExports.jsxs("div", {
                  className: "request-list-card",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "req-info-block",
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "req-user-row",
                          children: [
                            jsxRuntimeExports.jsx(UserProfileLink, {
                              userId: Re.user_id,
                              displayName: Re.full_name,
                              className: "req-name"
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              className: "req-username",
                              children: [
                                "@",
                                ((_a = Re.User) == null ? void 0 : _a.email) ? Re.User.email.split("@")[0] : "user"
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("div", {
                          className: "req-details-row",
                          children: [
                            jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FaPhoneAlt, {
                                  style: {
                                    color: "#ef4444"
                                  }
                                }),
                                " ",
                                Re.phone
                              ]
                            }),
                            Re.position && jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FaBriefcase, {
                                  style: {
                                    color: "#ef4444"
                                  }
                                }),
                                " ",
                                Re.position
                              ]
                            }),
                            Re.place_work && jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FaRegBuilding, {
                                  style: {
                                    color: "#ef4444"
                                  }
                                }),
                                " ",
                                Re.place_work
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          className: "req-roles-badge-list",
                          children: (_b = Re.requested_role_ids) == null ? void 0 : _b.map(($e) => {
                            var _a2;
                            return jsxRuntimeExports.jsx("span", {
                              className: "role-badge",
                              children: ((_a2 = ge.find((Pe) => Pe.ID === $e)) == null ? void 0 : _a2.Name) || `\u0420\u043E\u043B\u044C ${$e}`
                            }, $e);
                          })
                        })
                      ]
                    }),
                    p === "pending" && jsxRuntimeExports.jsxs("div", {
                      className: "action-btn-group",
                      children: [
                        jsxRuntimeExports.jsxs("button", {
                          className: "btn-action btn-edit",
                          onClick: () => _e(Re),
                          children: [
                            jsxRuntimeExports.jsx(FaEdit, {}),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u043E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          className: "btn-action btn-reject",
                          onClick: () => Se(Re.ID),
                          children: [
                            jsxRuntimeExports.jsx(FaTimes, {}),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C"
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }, Re.ID);
              })
            }),
            h && jsxRuntimeExports.jsx("div", {
              className: "edit-overlay",
              children: jsxRuntimeExports.jsxs("form", {
                className: "edit-modal",
                onSubmit: ve,
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "modal-header",
                    children: [
                      jsxRuntimeExports.jsx("h2", {
                        children: "\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u0435 \u0438 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435 \u043F\u0440\u0430\u0432"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "close-btn",
                        onClick: () => g(null),
                        children: jsxRuntimeExports.jsx(FaTimes, {})
                      })
                    ]
                  }),
                  ie && jsxRuntimeExports.jsx("div", {
                    style: {
                      background: "rgba(239, 68, 68, 0.15)",
                      border: "1px solid #ef4444",
                      borderRadius: 14,
                      padding: 16,
                      color: "#fca5a5",
                      marginBottom: 24,
                      textAlign: "center",
                      fontSize: 14,
                      fontWeight: 600
                    },
                    children: ie
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      color: "#ef4444",
                      fontWeight: 800,
                      fontSize: 16,
                      marginBottom: 16,
                      borderLeft: "3px solid #ef4444",
                      paddingLeft: 10
                    },
                    children: "1. \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445"
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "form-grid",
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u0424\u0418\u041E \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: v,
                            onChange: (Re) => A(Re.target.value),
                            required: true
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-group",
                        children: [
                          jsxRuntimeExports.jsx("label", {
                            children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                          }),
                          jsxRuntimeExports.jsx("input", {
                            type: "text",
                            value: b,
                            onChange: (Re) => E(Re.target.value),
                            required: true
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    style: {
                      color: "#ef4444",
                      fontWeight: 800,
                      fontSize: 16,
                      marginBottom: 16,
                      marginTop: 28,
                      borderLeft: "3px solid #ef4444",
                      paddingLeft: 10
                    },
                    children: "2. \u041D\u0430\u0437\u043D\u0430\u0447\u0430\u0435\u043C\u044B\u0435 \u0440\u043E\u043B\u0438 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435"
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "roles-checklist",
                    children: ge.map((Re) => jsxRuntimeExports.jsxs("div", {
                      className: "checkbox-item",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          id: `modal-role-${Re.ID}`,
                          checked: fe.includes(Re.ID),
                          onChange: ($e) => we($e, Re.ID)
                        }),
                        jsxRuntimeExports.jsx("label", {
                          htmlFor: `modal-role-${Re.ID}`,
                          children: Re.Name
                        })
                      ]
                    }, Re.ID))
                  }),
                  fe.some((Re) => [
                    6,
                    8
                  ].includes(Re)) && jsxRuntimeExports.jsxs("div", {
                    style: {
                      border: "1px solid rgba(239, 68, 68, 0.25)",
                      background: "rgba(239, 68, 68, 0.03)",
                      padding: 28,
                      borderRadius: 20,
                      marginBottom: 28
                    },
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        style: {
                          color: "#ef4444",
                          fontWeight: 800,
                          fontSize: 15,
                          marginBottom: 18,
                          display: "flex",
                          alignParagraph: "center",
                          gap: 8
                        },
                        children: jsxRuntimeExports.jsx("span", {
                          children: "\u{1F4BC} \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043D\u043E\u0433\u043E/\u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u0435\u043B\u0430"
                        })
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-grid",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: j,
                                onChange: (Re) => w(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043A\u043B\u0430\u0434\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: _,
                                onChange: (Re) => R(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041F\u043B\u0430\u043D *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: M,
                                onChange: (Re) => T(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "number",
                                value: D,
                                onChange: (Re) => O(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            style: {
                              gridColumn: "span 2"
                            },
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u0439 \u043E\u0444\u0438\u0441 *"
                              }),
                              jsxRuntimeExports.jsx(Select, {
                                value: S,
                                onChange: (Re) => C(Re),
                                options: [
                                  {
                                    value: "",
                                    label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441"
                                  },
                                  ...se.map((Re) => ({
                                    value: Re,
                                    label: Re
                                  }))
                                ]
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  fe.includes(5) && jsxRuntimeExports.jsxs("div", {
                    style: {
                      border: "1px solid rgba(239, 68, 68, 0.25)",
                      background: "rgba(239, 68, 68, 0.03)",
                      padding: 28,
                      borderRadius: 20,
                      marginBottom: 28
                    },
                    children: [
                      jsxRuntimeExports.jsx("div", {
                        style: {
                          color: "#ef4444",
                          fontWeight: 800,
                          fontSize: 15,
                          marginBottom: 18,
                          display: "flex",
                          alignParagraph: "center",
                          gap: 8
                        },
                        children: jsxRuntimeExports.jsx("span", {
                          children: "\u{1F3E2} \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u043D\u043E\u0432\u043E\u043C \u0444\u0438\u043B\u0438\u0430\u043B\u0435"
                        })
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        className: "form-grid",
                        children: [
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: q,
                                onChange: (Re) => Y(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041A\u043E\u0434 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("input", {
                                type: "text",
                                value: te,
                                onChange: (Re) => ne(Re.target.value),
                                required: true
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("div", {
                            className: "form-group",
                            style: {
                              gridColumn: "span 2"
                            },
                            children: [
                              jsxRuntimeExports.jsx("label", {
                                children: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0430\u0434\u0440\u0435\u0441 \u0444\u0438\u043B\u0438\u0430\u043B\u0430 *"
                              }),
                              jsxRuntimeExports.jsx("textarea", {
                                value: le,
                                onChange: (Re) => ce(Re.target.value),
                                rows: 3,
                                required: true
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    style: {
                      display: "flex",
                      gap: 14,
                      justifyContent: "flex-end",
                      marginTop: 36
                    },
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "btn-action btn-reject",
                        onClick: () => g(null),
                        disabled: pe,
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "submit",
                        className: "btn-action btn-approve",
                        disabled: pe,
                        children: pe ? jsxRuntimeExports.jsx(FaSpinner, {
                          className: "pulse-animation"
                        }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                          children: [
                            jsxRuntimeExports.jsx(FaUserCheck, {}),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0438 \u0432\u044B\u0434\u0430\u0442\u044C \u0440\u043E\u043B\u0438"
                            })
                          ]
                        })
                      })
                    ]
                  })
                ]
              })
            })
          ]
        })
      ]
    });
  };
}
