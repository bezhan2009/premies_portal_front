// Recovered from the test release. Shared dependencies are bound once.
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
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState(""), [p, m] = reactExports.useState(""), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(""), [M, T] = reactExports.useState(""), [D, O] = reactExports.useState(""), [q, Y] = reactExports.useState(""), [te, ne] = reactExports.useState(""), [le, ce] = reactExports.useState([]), [fe, ue] = reactExports.useState(""), [ge, me] = reactExports.useState(""), [se, oe] = reactExports.useState(""), [pe, xe] = reactExports.useState([]), [ie, be] = reactExports.useState([]), [Ae, ye] = reactExports.useState(true), _e = localStorage.getItem("access_token"), we = useNavigate(), ve = () => {
      we(-1);
    };
    reactExports.useEffect(() => {
      (async () => {
        try {
          const Te = await fetch("http://10.65.10.19:7575/roles", {
            method: "GET",
            headers: {
              Authorization: `Bearer ${_e}`
            }
          });
          if (!Te.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 ${Te.status}: ${Te.statusText}`);
          const Ie = await Te.json();
          xe(Ie);
        } catch (Te) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0440\u043E\u043B\u0435\u0439:", Te), E("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0440\u043E\u043B\u0435\u0439");
        } finally {
          ye(false);
        }
      })();
    }, [
      _e
    ]);
    const Se = (Pe, Te) => {
      if (Pe.target.checked) {
        if (Te === 6 && ie.includes(8) || Te === 8 && ie.includes(6)) {
          E("\u041D\u0435\u043B\u044C\u0437\u044F \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0431\u0435 \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
          return;
        }
        be([
          ...ie,
          Te
        ]);
      } else be(ie.filter((Ie) => Ie !== Te));
      E("");
    }, Re = async (Pe) => {
      if (Pe.preventDefault(), E(""), ie.length === 0) {
        E("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0440\u043E\u043B\u044C");
        return;
      }
      if (ie.includes(6) && ie.includes(8)) {
        E("\u041D\u0435\u043B\u044C\u0437\u044F \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0431\u0435 \u0440\u043E\u043B\u0438: \u041A\u0430\u0440\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u041A\u0440\u0435\u0434\u0438\u0442\u043D\u0438\u043A");
        return;
      }
      w(true);
      const Te = {
        Username: i,
        Email: d,
        Phone: p,
        full_name: h,
        Password: v,
        role_ids: ie
      };
      ie.some((jt) => [
        6,
        8
      ].includes(jt)) && (Te.Salary = Number(_), Te.position = M, Te.plan = Number(D), Te.salary_project = Number(q), Te.place_work = te), ie.includes(5) && (Te.office_title = fe, Te.office_desc = se, Te.office_code = ge);
      try {
        await registerUser(Te), we("/operator/reports", {
          replace: true
        });
      } catch (jt) {
        jt.message === "Failed to fetch" ? E("\u0421\u0435\u0440\u0432\u0438\u0441 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D") : E(jt.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438");
      } finally {
        w(false);
      }
    }, $e = () => {
      C(!S);
    };
    return reactExports.useEffect(() => {
      ie.some((Te) => [
        6,
        8
      ].includes(Te)) && le.length === 0 && fetch("http://10.65.10.19:7575/office", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${_e}`
        }
      }).then((Te) => {
        if (!Te.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 ${Te.status}: ${Te.statusText}`);
        return Te.json();
      }).then((Te) => {
        if (Array.isArray(Te)) {
          const Ie = Te.map((jt) => jt.title);
          ce(Ie);
        } else console.error("\u0421\u0435\u0440\u0432\u0435\u0440 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435 \u043C\u0430\u0441\u0441\u0438\u0432:", Te);
      }).catch((Te) => console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u0444\u0438\u0441\u043E\u0432:", Te));
    }, [
      ie,
      _e,
      le.length
    ]), jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F"
          })
        }),
        jsxRuntimeExports.jsx("button", {
          className: "back-button",
          onClick: ve,
          "aria-label": "\u041D\u0430\u0437\u0430\u0434",
          title: "\u041D\u0430\u0437\u0430\u0434",
          children: jsxRuntimeExports.jsx(FaArrowLeft, {})
        }),
        jsxRuntimeExports.jsx("div", {
          className: "login-container",
          children: jsxRuntimeExports.jsxs("form", {
            className: "login-form",
            onSubmit: Re,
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
                  onChange: (Pe) => u(Pe.target.value),
                  placeholder: "\u041B\u043E\u0433\u0438\u043D",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "email",
                  value: d,
                  onChange: (Pe) => f(Pe.target.value),
                  placeholder: "Email",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "tel",
                  value: p,
                  onChange: (Pe) => m(Pe.target.value),
                  placeholder: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
                  required: true
                })
              }),
              jsxRuntimeExports.jsx("label", {
                children: jsxRuntimeExports.jsx("input", {
                  type: "text",
                  value: h,
                  onChange: (Pe) => g(Pe.target.value),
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
                    onChange: (Pe) => A(Pe.target.value),
                    placeholder: "\u041F\u0430\u0440\u043E\u043B\u044C",
                    required: true
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "toggle-password-visibility",
                    onClick: $e,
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
                  Ae ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                    children: [
                      jsxRuntimeExports.jsx(Spinner, {
                        size: "small",
                        label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0440\u043E\u043B\u0438"
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u043E\u043B\u0435\u0439..."
                      })
                    ]
                  }) : pe.map((Pe) => jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsx("input", {
                        className: "custom-checkbox",
                        type: "checkbox",
                        id: `role-${Pe.ID}`,
                        checked: ie.includes(Pe.ID),
                        onChange: (Te) => Se(Te, Pe.ID),
                        disabled: Ae
                      }),
                      jsxRuntimeExports.jsx("label", {
                        htmlFor: `role-${Pe.ID}`,
                        children: Pe.Name
                      })
                    ]
                  }, Pe.ID))
                ]
              }),
              ie.some((Pe) => [
                6,
                8
              ].includes(Pe)) && jsxRuntimeExports.jsxs("div", {
                className: "extra-form visible",
                children: [
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: _,
                      onChange: (Pe) => R(Pe.target.value),
                      placeholder: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043A\u043B\u0430\u0434\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: M,
                      onChange: (Pe) => T(Pe.target.value),
                      placeholder: "\u041F\u043E\u0437\u0438\u0446\u0438\u044F",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: D,
                      onChange: (Pe) => O(Pe.target.value),
                      placeholder: "\u041F\u043B\u0430\u043D",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "number",
                      value: q,
                      onChange: (Pe) => Y(Pe.target.value),
                      placeholder: "\u0417\u041F \u043F\u0440\u043E\u0435\u043A\u0442",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx(Select, {
                      value: te,
                      onChange: (Pe) => ne(Pe),
                      dropdownPosition: "top",
                      options: [
                        {
                          value: "",
                          label: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0435\u0441\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u044B"
                        },
                        ...le.map((Pe) => ({
                          value: Pe,
                          label: Pe
                        }))
                      ]
                    })
                  })
                ]
              }),
              ie.includes(5) && jsxRuntimeExports.jsxs("div", {
                className: "extra-form visible",
                children: [
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: fe,
                      onChange: (Pe) => ue(Pe.target.value),
                      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043E\u0444\u0438\u0441\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("input", {
                      type: "text",
                      value: ge,
                      onChange: (Pe) => me(Pe.target.value),
                      placeholder: "\u041A\u043E\u0434 \u043E\u0444\u0438\u0441\u0430",
                      required: true
                    })
                  }),
                  jsxRuntimeExports.jsx("label", {
                    children: jsxRuntimeExports.jsx("textarea", {
                      value: se,
                      onChange: (Pe) => oe(Pe.target.value),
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
                disabled: j || Ae,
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
