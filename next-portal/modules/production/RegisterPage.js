// Recovered from the production release. Shared dependencies are bound once.
export default function bindRegisterPage({
  FaArrowLeft,
  FaEye,
  FaEyeSlash,
  HelmetExport,
  LogoImageComponent,
  Select,
  Spinner,
  jsxRuntimeExports,
  reactExports,
  registerUser,
  useNavigate
}) {
  return function RegisterPage() {
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(""), [D, T] = reactExports.useState(""), [O, M] = reactExports.useState(""), [H, Y] = reactExports.useState(""), [ee, ne] = reactExports.useState(""), [ie, se] = reactExports.useState([]), [fe, de] = reactExports.useState(""), [he, Ae] = reactExports.useState(""), [ce, oe] = reactExports.useState(""), [pe, ue] = reactExports.useState([]), [le, ve] = reactExports.useState([]), [ge, be] = reactExports.useState(true), Ee = localStorage.getItem("access_token"), _e = useNavigate(), xe = () => {
      _e(-1);
    };
    reactExports.useEffect(() => {
      (async () => {
        try {
          const ke = await fetch("http://10.65.10.20:7575/roles", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${Ee}`
            }
          });
          if (!ke.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 ${ke.status}: ${ke.statusText}`);
          const $e = await ke.json();
          ue($e);
        } catch (ke) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0440\u043E\u043B\u0435\u0439:", ke), E("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0440\u043E\u043B\u0435\u0439");
        } finally {
          be(false);
        }
      })();
    }, [
      Ee
    ]);
    const Se = (Ie, ke) => {
      if (Ie.target.checked) {
        if (ke === 6 && le.includes(8) || ke === 8 && le.includes(6)) {
          E("\u041D\u0435\u043B\u044C\u0437\u044F \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0431\u0435 \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        ve([
          ...le,
          ke
        ]);
      } else ve(le.filter(($e) => $e !== ke));
      E("");
    }, je = async (Ie) => {
      if (Ie.preventDefault(), E(""), le.length === 0) {
        E("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0440\u043E\u043B\u044C");
        return;
      }
      if (le.includes(6) && le.includes(8)) {
        E("\u041D\u0435\u043B\u044C\u0437\u044F \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0431\u0435 \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
        return;
      }
      w(true);
      const ke = {
        Username: i,
        Email: d,
        Phone: p,
        full_name: h,
        Password: v,
        role_ids: le
      };
      le.some((ct) => [
        6,
        8
      ].includes(ct)) && (ke.Salary = Number(_), ke.position = D, ke.plan = Number(O), ke.salary_project = Number(H), ke.place_work = ee), le.includes(5) && (ke.office_title = fe, ke.office_desc = ce, ke.office_code = he);
      try {
        await registerUser(ke), _e("/operator/reports", {
          replace: true
        });
      } catch (ct) {
        ct.message === "Failed to fetch" ? E("\u0421\u0435\u0440\u0432\u0438\u0441 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D") : E(ct.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438");
      } finally {
        w(false);
      }
    }, Te = () => {
      C(!S);
    };
    return reactExports.useEffect(() => {
      le.some((ke) => [
        6,
        8
      ].includes(ke)) && ie.length === 0 && fetch("http://10.65.10.20:7575/office", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${Ee}`
        }
      }).then((ke) => {
        if (!ke.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 ${ke.status}: ${ke.statusText}`);
        return ke.json();
      }).then((ke) => {
        if (Array.isArray(ke)) {
          const $e = ke.map((ct) => ct.title);
          se($e);
        } else console.error("\u0421\u0435\u0440\u0432\u0435\u0440 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435 \u043C\u0430\u0441\u0441\u0438\u0432:", ke);
      }).catch((ke) => console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0444\u0438\u0441\u043E\u0432:", ke));
    }, [
      le,
      Ee,
      ie.length
    ]), jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F"
          })
        }),
        jsxRuntimeExports.jsx("button", {
          className: "back-button",
          onClick: xe,
          "aria-label": "\u041D\u0430\u0437\u0430\u0434",
          title: "\u041D\u0430\u0437\u0430\u0434",
          children: jsxRuntimeExports.jsx(FaArrowLeft, {})
        }),
        jsxRuntimeExports.jsx("div", {
          className: "login-container",
          children: jsxRuntimeExports.jsxs("form", {
            className: "login-form",
            onSubmit: je,
            children: [
              jsxRuntimeExports.jsx("div", {
                align: "center",
                className: "image-logo-login",
                children: jsxRuntimeExports.jsx(LogoImageComponent, {
                  width: 125,
                  height: 105
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "text",
                  value: i,
                  onChange: (Ie) => u(Ie.target.value),
                  placeholder: "\u041B\u043E\u0433\u0438\u043D",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "email",
                  value: d,
                  onChange: (Ie) => f(Ie.target.value),
                  placeholder: "Email",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "tel",
                  value: p,
                  onChange: (Ie) => m(Ie.target.value),
                  placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "text",
                  value: h,
                  onChange: (Ie) => g(Ie.target.value),
                  placeholder: "\u0424\u0418\u041E",
                  required: true
                })
              }),
              jsxRuntimeExports.jsxs("label", {
                style: {
                  position: "relative"
                },
                children: [
                  jsxRuntimeExports.jsx("input", {
                    type: S ? "text" : "password",
                    value: v,
                    onChange: (Ie) => A(Ie.target.value),
                    placeholder: "\u041F\u0430\u0440\u043E\u043B\u044C",
                    required: true
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "toggle-password-visibility",
                    onClick: Te,
                    children: S ? jsxRuntimeExports.jsx(FaEyeSlash, {}) : jsxRuntimeExports.jsx(FaEye, {})
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "roles-selection",
                children: [
                  jsxRuntimeExports.jsx("p", {
                    children: "\u0420\u043E\u043B\u0438:"
                  }),
                  ge ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx(Spinner, {
                        size: "small",
                        label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0440\u043E\u043B\u0438"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u043E\u043B\u0435\u0439..."
                      })
                    ]
                  }) : pe.map((Ie) => jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        className: "custom-checkbox",
                        type: "checkbox",
                        id: `role-${Ie.ID}`,
                        checked: le.includes(Ie.ID),
                        onChange: (ke) => Se(ke, Ie.ID),
                        disabled: ge
                      }),
                      jsxRuntimeExports.jsx("label", {
                        htmlFor: `role-${Ie.ID}`,
                        children: Ie.Name
                      })
                    ]
                  }, Ie.ID))
                ]
              }),
              le.some((Ie) => [
                6,
                8
              ].includes(Ie)) && jsxRuntimeExports.jsxs("div", {
                className: "extra-form visible",
                children: [
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: _,
                      onChange: (Ie) => R(Ie.target.value),
                      placeholder: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043A\u043B\u0430\u0434\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: D,
                      onChange: (Ie) => T(Ie.target.value),
                      placeholder: "\u041F\u043E\u0437\u0438\u0446\u0438\u044F",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: O,
                      onChange: (Ie) => M(Ie.target.value),
                      placeholder: "\u041F\u043B\u0430\u043D",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: H,
                      onChange: (Ie) => Y(Ie.target.value),
                      placeholder: "\u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx(Select, {
                      value: ee,
                      onChange: (Ie) => ne(Ie),
                      dropdownPosition: "top",
                      options: [
                        {
                          value: "",
                          label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0441\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u044B"
                        },
                        ...ie.map((Ie) => ({
                          value: Ie,
                          label: Ie
                        }))
                      ]
                    })
                  })
                ]
              }),
              le.includes(5) && jsxRuntimeExports.jsxs("div", {
                className: "extra-form visible",
                children: [
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: fe,
                      onChange: (Ie) => de(Ie.target.value),
                      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u0444\u0438\u0441\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: he,
                      onChange: (Ie) => Ae(Ie.target.value),
                      placeholder: "\u041A\u043E\u0434 \u043E\u0444\u0438\u0441\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("textarea", {
                      value: ce,
                      onChange: (Ie) => oe(Ie.target.value),
                      placeholder: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043E\u0444\u0438\u0441\u0430",
                      required: true,
                      rows: 3
                    })
                  })
                ]
              }),
              b && jsxRuntimeExports.jsx("div", {
                align: "center",
                className: "error",
                children: b
              }),
              jsxRuntimeExports.jsx("button", {
                type: "submit",
                disabled: j || ge,
                children: j ? jsxRuntimeExports.jsx("div", {
                  align: "center",
                  children: jsxRuntimeExports.jsx(Spinner, {})
                }) : "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
              })
            ]
          })
        })
      ]
    });
  };
}
