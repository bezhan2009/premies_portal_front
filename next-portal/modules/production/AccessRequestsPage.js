// Recovered from the production release. Shared dependencies are bound once.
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
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState("pending"), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(""), [_, R] = reactExports.useState(""), [D, T] = reactExports.useState(""), [O, M] = reactExports.useState(""), [H, Y] = reactExports.useState(""), [ee, ne] = reactExports.useState(""), [ie, se] = reactExports.useState(""), [fe, de] = reactExports.useState([]), [he, Ae] = reactExports.useState([]), [ce, oe] = reactExports.useState([]), [pe, ue] = reactExports.useState(false), [le, ve] = reactExports.useState(""), ge = localStorage.getItem("access_token"), be = async () => {
      f(true);
      try {
        const je = await fetch(`http://10.65.10.20:7575/access-requests/?status=${p}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${ge}`
          }
        });
        if (!je.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438");
        const Te = await je.json();
        u(Array.isArray(Te) ? Te : []);
      } catch (je) {
        console.error(je), ve("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0441\u043F\u0438\u0441\u043A\u0430 \u0437\u0430\u044F\u0432\u043E\u043A");
      } finally {
        f(false);
      }
    };
    reactExports.useEffect(() => {
      be();
    }, [
      p,
      ge
    ]), reactExports.useEffect(() => {
      (async () => {
        try {
          const Te = await fetch("http://10.65.10.20:7575/roles", {
            headers: {
              Authorization: `Bearer ${ge}`
            }
          });
          if (Te.ok) {
            const ke = await Te.json();
            Ae(ke.filter(($e) => $e.ID !== 1));
          }
          const Ie = await fetch("http://10.65.10.20:7575/office", {
            headers: {
              Authorization: `Bearer ${ge}`
            }
          });
          if (Ie.ok) {
            const ke = await Ie.json();
            Array.isArray(ke) && oe(ke.map(($e) => $e.title));
          }
        } catch (Te) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u0432:", Te);
        }
      })();
    }, [
      ge
    ]);
    const Ee = (je) => {
      g(je), A(je.full_name || ""), E(je.phone || ""), w(je.position || ""), C(je.place_work || ""), R(je.salary ? String(je.salary) : ""), T(je.plan ? String(je.plan) : ""), M(je.salary_project ? String(je.salary_project) : ""), Y(je.office_title || ""), ne(je.office_code || ""), se(je.office_desc || ""), de(je.requested_role_ids || []), ve("");
    }, _e = (je, Te) => {
      if (je.target.checked) {
        if (Te === 6 && fe.includes(8) || Te === 8 && fe.includes(6)) {
          ve("\u041D\u0435\u043B\u044C\u0437\u044F \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        de([
          ...fe,
          Te
        ]);
      } else de(fe.filter((Ie) => Ie !== Te));
      ve("");
    }, xe = async (je) => {
      if (je && je.preventDefault(), !h) return;
      if (ve(""), fe.length === 0) {
        ve("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0440\u043E\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F");
        return;
      }
      ue(true);
      const Te = {
        full_name: v,
        phone: b,
        requested_role_ids: fe,
        salary: Number(_),
        position: j,
        plan: Number(D),
        salary_project: Number(O),
        place_work: S,
        office_title: H,
        office_code: ee,
        office_desc: ie
      };
      try {
        const Ie = await fetch(`http://10.65.10.20:7575/access-requests/${h.ID}/approve`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ge}`
          },
          body: JSON.stringify(Te)
        });
        if (!Ie.ok) {
          const ke = await Ie.json();
          throw new Error(ke.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043E\u0431\u0440\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
        }
        g(null), be();
      } catch (Ie) {
        ve(Ie.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438");
      } finally {
        ue(false);
      }
    }, Se = async (je) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u044D\u0442\u0443 \u0437\u0430\u044F\u0432\u043A\u0443?")) {
        ve(""), ue(true);
        try {
          const Te = await fetch(`http://10.65.10.20:7575/access-requests/${je}/reject`, {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${ge}`
            }
          });
          if (!Te.ok) {
            const Ie = await Te.json();
            throw new Error(Ie.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443");
          }
          g(null), be();
        } catch (Te) {
          ve(Te.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0438 \u0437\u0430\u044F\u0432\u043A\u0438");
        } finally {
          ue(false);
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
              children: i.map((je) => {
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
                              userId: je.user_id,
                              displayName: je.full_name,
                              className: "req-name"
                            }),
                            jsxRuntimeExports.jsxs("span", {
                              className: "req-username",
                              children: [
                                "@",
                                ((_a = je.User) == null ? void 0 : _a.email) ? je.User.email.split("@")[0] : "user"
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
                                je.phone
                              ]
                            }),
                            je.position && jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FaBriefcase, {
                                  style: {
                                    color: "#ef4444"
                                  }
                                }),
                                " ",
                                je.position
                              ]
                            }),
                            je.place_work && jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FaRegBuilding, {
                                  style: {
                                    color: "#ef4444"
                                  }
                                }),
                                " ",
                                je.place_work
                              ]
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("div", {
                          className: "req-roles-badge-list",
                          children: (_b = je.requested_role_ids) == null ? void 0 : _b.map((Te) => {
                            var _a2;
                            return jsxRuntimeExports.jsx("span", {
                              className: "role-badge",
                              children: ((_a2 = he.find((Ie) => Ie.ID === Te)) == null ? void 0 : _a2.Name) || `\u0420\u043E\u043B\u044C ${Te}`
                            }, Te);
                          })
                        })
                      ]
                    }),
                    p === "pending" && jsxRuntimeExports.jsxs("div", {
                      className: "action-btn-group",
                      children: [
                        jsxRuntimeExports.jsxs("button", {
                          className: "btn-action btn-edit",
                          onClick: () => Ee(je),
                          children: [
                            jsxRuntimeExports.jsx(FaEdit, {}),
                            jsxRuntimeExports.jsx("span", {
                              children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u043E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsxs("button", {
                          className: "btn-action btn-reject",
                          onClick: () => Se(je.ID),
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
                }, je.ID);
              })
            }),
            h && jsxRuntimeExports.jsx("div", {
              className: "edit-overlay",
              children: jsxRuntimeExports.jsxs("form", {
                className: "edit-modal",
                onSubmit: xe,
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
                  le && jsxRuntimeExports.jsx("div", {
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
                    children: le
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
                            onChange: (je) => A(je.target.value),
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
                            onChange: (je) => E(je.target.value),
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
                    children: he.map((je) => jsxRuntimeExports.jsxs("div", {
                      className: "checkbox-item",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          id: `modal-role-${je.ID}`,
                          checked: fe.includes(je.ID),
                          onChange: (Te) => _e(Te, je.ID)
                        }),
                        jsxRuntimeExports.jsx("label", {
                          htmlFor: `modal-role-${je.ID}`,
                          children: je.Name
                        })
                      ]
                    }, je.ID))
                  }),
                  fe.some((je) => [
                    6,
                    8
                  ].includes(je)) && jsxRuntimeExports.jsxs("div", {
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
                                onChange: (je) => w(je.target.value),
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
                                onChange: (je) => R(je.target.value),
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
                                value: D,
                                onChange: (je) => T(je.target.value),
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
                                value: O,
                                onChange: (je) => M(je.target.value),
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
                                onChange: (je) => C(je),
                                options: [
                                  {
                                    value: "",
                                    label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0444\u0438\u0441"
                                  },
                                  ...ce.map((je) => ({
                                    value: je,
                                    label: je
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
                                value: H,
                                onChange: (je) => Y(je.target.value),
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
                                value: ee,
                                onChange: (je) => ne(je.target.value),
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
                                value: ie,
                                onChange: (je) => se(je.target.value),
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
