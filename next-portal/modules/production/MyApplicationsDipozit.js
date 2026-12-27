// Recovered from the production release. Shared dependencies are bound once.
export default function bindMyApplicationsDipozit({
  Input,
  Modal,
  file,
  jsxRuntimeExports,
  reactExports,
  tableDataDef,
  useFormStore,
  useModal
}) {
  return function MyApplicationsDipozit() {
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m] = reactExports.useState(tableDataDef), { setModal: h } = useModal();
    return console.log("selectedRows", f), jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "my-applications content-page",
          children: jsxRuntimeExports.jsxs("main", {
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "my-applications-header",
                children: [
                  jsxRuntimeExports.jsx("button", {
                    children: "\u0424\u0438\u043B\u044C\u0442\u0440"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    children: "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "my-applications-sub-header",
                children: [
                  "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C",
                  " ",
                  jsxRuntimeExports.jsx(Input, {
                    type: "number",
                    placeholder: "",
                    onChange: (g) => d("limit", g),
                    value: i == null ? void 0 : i.limit,
                    error: u,
                    id: "limit"
                  }),
                  "\u0437\u0430\u043F\u0438\u0441\u0435\u0439"
                ]
              }),
              jsxRuntimeExports.jsx("div", {
                className: "my-applications-content",
                children: jsxRuntimeExports.jsxs("table", {
                  children: [
                    jsxRuntimeExports.jsx("thead", {
                      children: jsxRuntimeExports.jsxs("tr", {
                        children: [
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "ID"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0424\u0418\u041E \u041A\u043B\u0438\u0435\u043D\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041A\u043E\u0434\u043E\u0432\u043E\u0435 \u0441\u043B\u043E\u0432\u043E"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0418\u043C\u044F \u043D\u0430 \u043A\u0430\u0440\u0442\u0435"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041F\u043E\u043B"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0418\u041D\u041D"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0410\u0434\u0440\u0435\u0441"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u041A\u0430\u0440\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u043A\u0430\u043D\u044B \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u043A\u0430\u043D\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u0445 \u0434\u043E\u0447."
                          }),
                          jsxRuntimeExports.jsx("th", {
                            children: "\u0421\u043A\u0430\u043D\u044B \u043F\u043E \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0430\u043C"
                          })
                        ]
                      })
                    }),
                    jsxRuntimeExports.jsx("tbody", {
                      children: m.map((g, v) => jsxRuntimeExports.jsxs("tr", {
                        style: {
                          backgroundColor: v % 2 === 0 ? "#fff" : "#f9f9f9"
                        },
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              onChange: (A) => {
                                p(A.target.checked ? [
                                  ...f,
                                  g.id
                                ] : f.filter((b) => b !== g.id));
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.applicationId
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.status
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.comment
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.fullName
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.phone
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.codeWord
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.cardName
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.gender
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.resident
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.document
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.inn
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.address
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.card
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px",
                              textAlign: "center",
                              cursor: "pointer"
                            },
                            children: jsxRuntimeExports.jsx("img", {
                              src: file,
                              onClick: () => h({
                                open: true,
                                url: g.passportScans
                              }),
                              alt: "file",
                              width: 50
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.signedDocsScans
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: g.revisionScans
                          })
                        ]
                      }, v))
                    })
                  ]
                })
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Modal, {})
      ]
    });
  };
}
