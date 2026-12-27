// Recovered from the test release. Shared dependencies are bound once.
export default function bindSettingsPage({
  Check,
  Moon,
  PRESET_COLORS,
  Palette,
  RotateCcw,
  Settings2,
  Sun,
  Type,
  jsxRuntimeExports,
  useThemeStore
}) {
  return function SettingsPage() {
    const { theme: i, setTheme: u, primaryColor: d, setPrimaryColor: f, fontSize: p, setFontSize: m } = useThemeStore(), h = () => {
      u("light"), f("#e21a1c"), m(16);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "settings-page content-page",
      children: [
        jsxRuntimeExports.jsxs("header", {
          className: "settings-page__header",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "settings-page__heading-icon",
              children: jsxRuntimeExports.jsx(Settings2, {
                size: 24
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("h1", {
                  children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0432\u0438\u0434 \u043F\u043E\u0440\u0442\u0430\u043B\u0430 \u043F\u043E\u0434 \u0441\u0432\u043E\u0439 \u0440\u0430\u0431\u043E\u0447\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438."
                })
              ]
            }),
            jsxRuntimeExports.jsxs("button", {
              type: "button",
              className: "settings-page__reset",
              onClick: h,
              children: [
                jsxRuntimeExports.jsx(RotateCcw, {
                  size: 16
                }),
                " \u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C"
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "settings-page__grid",
          children: [
            jsxRuntimeExports.jsxs("section", {
              className: "settings-card settings-card--wide",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "settings-card__title",
                  children: [
                    jsxRuntimeExports.jsx(Sun, {
                      size: 19
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u0422\u0435\u043C\u0430 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u041A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u0434\u043B\u044F \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0438\u043B\u0438 \u043D\u043E\u0447\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "settings-theme-options",
                  children: [
                    {
                      value: "light",
                      name: "\u0421\u0432\u0435\u0442\u043B\u0430\u044F",
                      description: "\u0427\u0438\u0441\u0442\u044B\u0439 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441",
                      icon: Sun
                    },
                    {
                      value: "dark",
                      name: "\u0422\u0451\u043C\u043D\u0430\u044F",
                      description: "\u041C\u0435\u043D\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430 \u0433\u043B\u0430\u0437\u0430",
                      icon: Moon
                    }
                  ].map((g) => {
                    const v = g.icon;
                    return jsxRuntimeExports.jsxs("button", {
                      type: "button",
                      className: i === g.value ? "active" : "",
                      onClick: () => u(g.value),
                      children: [
                        jsxRuntimeExports.jsx("span", {
                          className: "settings-theme-options__preview",
                          "data-preview": g.value,
                          children: jsxRuntimeExports.jsx(v, {
                            size: 22
                          })
                        }),
                        jsxRuntimeExports.jsxs("span", {
                          children: [
                            jsxRuntimeExports.jsx("strong", {
                              children: g.name
                            }),
                            jsxRuntimeExports.jsx("small", {
                              children: g.description
                            })
                          ]
                        }),
                        i === g.value && jsxRuntimeExports.jsx(Check, {
                          className: "settings-theme-options__check",
                          size: 18
                        })
                      ]
                    }, g.value);
                  })
                })
              ]
            }),
            jsxRuntimeExports.jsxs("section", {
              className: "settings-card",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "settings-card__title",
                  children: [
                    jsxRuntimeExports.jsx(Palette, {
                      size: 19
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u0410\u043A\u0446\u0435\u043D\u0442\u043D\u044B\u0439 \u0446\u0432\u0435\u0442"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u0426\u0432\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "settings-colors",
                  children: [
                    PRESET_COLORS.map((g) => jsxRuntimeExports.jsx("button", {
                      type: "button",
                      "aria-label": `\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0446\u0432\u0435\u0442 ${g}`,
                      className: d === g ? "active" : "",
                      style: {
                        backgroundColor: g
                      },
                      onClick: () => f(g),
                      children: d === g && jsxRuntimeExports.jsx(Check, {
                        size: 17
                      })
                    }, g)),
                    jsxRuntimeExports.jsxs("label", {
                      className: "settings-colors__custom",
                      title: "\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442",
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "color",
                          value: d,
                          onChange: (g) => f(g.target.value)
                        }),
                        jsxRuntimeExports.jsx(Palette, {
                          size: 18
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs("section", {
              className: "settings-card",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "settings-card__title",
                  children: [
                    jsxRuntimeExports.jsx(Type, {
                      size: 19
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx("h2", {
                          children: "\u0420\u0430\u0437\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430"
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0442\u0435\u043A\u0441\u0442\u0430 \u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "settings-size-value",
                  children: [
                    p,
                    jsxRuntimeExports.jsx("span", {
                      children: " px"
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("input", {
                  className: "settings-size-slider",
                  type: "range",
                  min: "13",
                  max: "20",
                  step: "1",
                  value: p,
                  onChange: (g) => m(Number(g.target.value))
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "settings-size-presets",
                  children: [
                    {
                      value: 14,
                      label: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439"
                    },
                    {
                      value: 16,
                      label: "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442"
                    },
                    {
                      value: 18,
                      label: "\u041A\u0440\u0443\u043F\u043D\u044B\u0439"
                    }
                  ].map((g) => jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: p === g.value ? "active" : "",
                    onClick: () => m(g.value),
                    children: g.label
                  }, g.value))
                })
              ]
            })
          ]
        })
      ]
    });
  };
}
