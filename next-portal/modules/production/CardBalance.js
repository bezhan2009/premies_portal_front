// Recovered from the production release. Shared dependencies are bound once.
export default function bindCardBalance({
  cardBalanceApi,
  formatDate$4,
  jsxRuntimeExports,
  reactExports
}) {
  return function CardBalance() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(true), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState({
      cardId: "",
      phoneNumber: "",
      isActive: true
    });
    reactExports.useEffect(() => {
      j();
    }, []);
    const j = async () => {
      try {
        m(true);
        const [T, O] = await Promise.all([
          cardBalanceApi.getAllSettings(),
          cardBalanceApi.getAllBalances()
        ]);
        u(T || []), f(O || []);
      } catch (T) {
        console.error("Error fetching card balance data:", T);
      } finally {
        m(false);
      }
    }, w = (T = null) => {
      T ? (A(T), E({
        cardId: T.cardId,
        phoneNumber: T.phoneNumber,
        isActive: T.isActive
      })) : (A(null), E({
        cardId: "",
        phoneNumber: "",
        isActive: true
      })), g(true);
    }, S = () => {
      g(false), A(null);
    }, C = async (T) => {
      var _a, _b;
      T.preventDefault();
      try {
        v ? await cardBalanceApi.updateSetting(v.id, b) : await cardBalanceApi.createSetting(b), S(), j();
      } catch (O) {
        console.error("Error saving setting:", O), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438: " + (((_b = (_a = O.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || O.message));
      }
    }, _ = async (T) => {
      if (window.confirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443?")) try {
        await cardBalanceApi.deleteSetting(T), j();
      } catch (O) {
        console.error("Error deleting setting:", O);
      }
    }, R = async (T, O) => {
      var _a, _b;
      try {
        O ? await cardBalanceApi.unblockCard(T) : await cardBalanceApi.blockCard(T), j();
      } catch (M) {
        console.error("Error toggling block status:", M), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u0442\u0430\u0442\u0443\u0441\u0430: " + (((_b = (_a = M.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || M.message));
      }
    }, D = (T) => T == null ? "-" : (T / 100).toLocaleString("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + " TJS";
    return p ? jsxRuntimeExports.jsx("div", {
      className: "card-balance-loading",
      children: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445..."
    }) : jsxRuntimeExports.jsxs("div", {
      className: "card-balance-page",
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "page-header",
          children: jsxRuntimeExports.jsx("h1", {
            children: "\u041E\u0441\u0442\u0430\u0442\u043A\u0438 \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
          })
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "card-balance-sections",
          children: [
            jsxRuntimeExports.jsxs("section", {
              className: "settings-section",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "section-header",
                  children: [
                    jsxRuntimeExports.jsx("h2", {
                      children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      className: "primary-btn",
                      onClick: () => w(),
                      children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "table-responsive",
                  children: jsxRuntimeExports.jsxs("table", {
                    className: "modern-table",
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              children: "ID \u041A\u0430\u0440\u0442\u044B"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0411\u0430\u043B\u0430\u043D\u0441 \u043D\u0430 \u043F\u0440\u0435\u0434. \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0412\u0440\u0435\u043C\u044F \u043F\u0440\u0435\u0434. \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0421\u0442\u0430\u0442\u0443\u0441 (\u0432\u043A\u043B/\u0432\u044B\u043A\u043B)"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsx("tbody", {
                        children: i.length === 0 ? jsxRuntimeExports.jsx("tr", {
                          children: jsxRuntimeExports.jsx("td", {
                            colSpan: "6",
                            className: "text-center",
                            children: "\u041D\u0435\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A"
                          })
                        }) : i.map((T) => jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("td", {
                              children: T.cardId
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: T.phoneNumber
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: T.lastBalance !== void 0 && T.lastBalance !== null ? D(T.lastBalance) : "-"
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: T.lastCheckedAt && T.lastCheckedAt !== "0001-01-01T00:00:00Z" ? formatDate$4(T.lastCheckedAt) : "\u0435\u0449\u0435 \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u043B\u0430\u0441\u044C"
                            }),
                            jsxRuntimeExports.jsx("td", {
                              children: jsxRuntimeExports.jsx("span", {
                                className: `status-badge ${T.isActive ? "active" : "inactive"}`,
                                children: T.isActive ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D"
                              })
                            }),
                            jsxRuntimeExports.jsxs("td", {
                              className: "actions-cell",
                              children: [
                                jsxRuntimeExports.jsx("button", {
                                  className: "text-btn edit-btn",
                                  onClick: () => w(T),
                                  children: "\u0420"
                                }),
                                jsxRuntimeExports.jsx("button", {
                                  className: "text-btn delete-btn",
                                  onClick: () => _(T.id),
                                  children: "\u0425"
                                })
                              ]
                            })
                          ]
                        }, `setting-${T.id}`))
                      })
                    ]
                  })
                })
              ]
            }),
            jsxRuntimeExports.jsxs("section", {
              className: "balances-section",
              children: [
                jsxRuntimeExports.jsx("div", {
                  className: "section-header",
                  children: jsxRuntimeExports.jsx("h2", {
                    children: "\u0421\u0442\u0430\u0442\u0443\u0441\u044B \u0431\u0430\u043B\u0430\u043D\u0441\u0430 \u043A\u0430\u0440\u0442"
                  })
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "table-responsive",
                  children: jsxRuntimeExports.jsxs("table", {
                    className: "modern-table",
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              children: "ID \u041A\u0430\u0440\u0442\u044B"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043B\u0438\u043C\u0438\u0442\u0430"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0421\u0442\u0430\u0442\u0443\u0441 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsx("tbody", {
                        children: d.length === 0 ? jsxRuntimeExports.jsx("tr", {
                          children: jsxRuntimeExports.jsx("td", {
                            colSpan: "4",
                            className: "text-center",
                            children: "\u041D\u0435\u0442 \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u0432"
                          })
                        }) : d.map((T) => {
                          const O = T.isCardExceed, M = T.isCardBlocked;
                          let H = "";
                          return M ? H = "row-blocked" : O && (H = "row-exceed"), jsxRuntimeExports.jsxs("tr", {
                            className: H,
                            children: [
                              jsxRuntimeExports.jsx("td", {
                                children: T.cardId
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: O ? jsxRuntimeExports.jsx("span", {
                                  className: "limit-alert exceeded",
                                  children: "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D"
                                }) : jsxRuntimeExports.jsx("span", {
                                  className: "limit-alert normal",
                                  children: "\u0412 \u043D\u043E\u0440\u043C\u0435"
                                })
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: M ? jsxRuntimeExports.jsx("span", {
                                  className: "block-status blocked",
                                  children: "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430"
                                }) : jsxRuntimeExports.jsx("span", {
                                  className: "block-status active",
                                  children: "\u0410\u043A\u0442\u0438\u0432\u043D\u0430"
                                })
                              }),
                              jsxRuntimeExports.jsx("td", {
                                children: jsxRuntimeExports.jsx("button", {
                                  className: `action-btn ${M ? "unblock-btn" : "block-btn"}`,
                                  onClick: () => R(T.id, M),
                                  children: M ? "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C" : "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                                })
                              })
                            ]
                          }, `balance-${T.id}`);
                        })
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        h && jsxRuntimeExports.jsx("div", {
          className: "modal-overlay",
          children: jsxRuntimeExports.jsxs("div", {
            className: "modal-content",
            children: [
              jsxRuntimeExports.jsx("h3", {
                children: v ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443" : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
              }),
              jsxRuntimeExports.jsxs("form", {
                onSubmit: C,
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "form-group",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        children: "ID \u041A\u0430\u0440\u0442\u044B (\u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430):"
                      }),
                      jsxRuntimeExports.jsx("input", {
                        type: "text",
                        value: b.cardId,
                        onChange: (T) => E({
                          ...b,
                          cardId: T.target.value
                        }),
                        required: true
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "form-group",
                    children: [
                      jsxRuntimeExports.jsx("label", {
                        children: "\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 SMS (992...):"
                      }),
                      jsxRuntimeExports.jsx("input", {
                        type: "text",
                        value: b.phoneNumber,
                        onChange: (T) => E({
                          ...b,
                          phoneNumber: T.target.value
                        }),
                        required: true
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "form-group checkbox-group",
                    children: jsxRuntimeExports.jsxs("label", {
                      children: [
                        jsxRuntimeExports.jsx("input", {
                          type: "checkbox",
                          checked: b.isActive,
                          onChange: (T) => E({
                            ...b,
                            isActive: T.target.checked
                          })
                        }),
                        "\u0410\u043A\u0442\u0438\u0432\u043D\u043E (\u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433 \u0432\u043A\u043B\u044E\u0447\u0435\u043D)"
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "modal-actions",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: "secondary-btn",
                        onClick: S,
                        children: "\u041E\u0442\u043C\u0435\u043D\u0430"
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "submit",
                        className: "primary-btn",
                        children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
      ]
    });
  };
}
