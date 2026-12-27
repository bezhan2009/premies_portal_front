// Recovered from the production release. Shared dependencies are bound once.
export default function bindMyApplications({
  HeaderAgent,
  Input,
  Modal,
  SortIcon,
  file,
  jsxRuntimeExports,
  reactExports,
  tableDataDef,
  useFormStore,
  useModal,
  useTableSort
}) {
  return function MyApplications() {
    const { data: i, errors: u, setData: d } = useFormStore(), [f, p] = reactExports.useState([]), [m] = reactExports.useState(tableDataDef), { setModal: h } = useModal(), { items: g, requestSort: v, sortConfig: A } = useTableSort(m);
    return console.log("selectedRows", f), jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(HeaderAgent, {
          activeLink: "applications"
        }),
        jsxRuntimeExports.jsx("div", {
          className: "my-applications",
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
                    onChange: (b) => d("limit", b),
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
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("applicationId"),
                            className: "sortable-header",
                            children: [
                              "ID",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "applicationId"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("status"),
                            className: "sortable-header",
                            children: [
                              "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "status"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("comment"),
                            className: "sortable-header",
                            children: [
                              "\u041A\u043E\u043C\u043C\u0435\u043D\u0442",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "comment"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("fullName"),
                            className: "sortable-header",
                            children: [
                              "\u0424\u0418\u041E \u041A\u043B\u0438\u0435\u043D\u0442\u0430",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "fullName"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("phone"),
                            className: "sortable-header",
                            children: [
                              "\u0422\u0435\u043B\u0435\u0444\u043E\u043D ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "phone"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("codeWord"),
                            className: "sortable-header",
                            children: [
                              "\u041A\u043E\u0434\u043E\u0432\u043E\u0435 \u0441\u043B\u043E\u0432\u043E",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "codeWord"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("cardName"),
                            className: "sortable-header",
                            children: [
                              "\u0418\u043C\u044F \u043D\u0430 \u043A\u0430\u0440\u0442\u0435",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "cardName"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("gender"),
                            className: "sortable-header",
                            children: [
                              "\u041F\u043E\u043B ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "gender"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("resident"),
                            className: "sortable-header",
                            children: [
                              "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "resident"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("document"),
                            className: "sortable-header",
                            children: [
                              "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442",
                              " ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "document"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("inn"),
                            className: "sortable-header",
                            children: [
                              "\u0418\u041D\u041D ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "inn"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("address"),
                            className: "sortable-header",
                            children: [
                              "\u0410\u0434\u0440\u0435\u0441 ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "address"
                              })
                            ]
                          }),
                          jsxRuntimeExports.jsxs("th", {
                            onClick: () => v("card"),
                            className: "sortable-header",
                            children: [
                              "\u041A\u0430\u0440\u0442\u0430 ",
                              jsxRuntimeExports.jsx(SortIcon, {
                                sortConfig: A,
                                sortKey: "card"
                              })
                            ]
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
                      children: g.map((b, E) => jsxRuntimeExports.jsxs("tr", {
                        style: {
                          backgroundColor: E % 2 === 0 ? "#fff" : "#f9f9f9"
                        },
                        children: [
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: jsxRuntimeExports.jsx("input", {
                              type: "checkbox",
                              onChange: (j) => {
                                p(j.target.checked ? [
                                  ...f,
                                  b.id
                                ] : f.filter((w) => w !== b.id));
                              }
                            })
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.applicationId
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.status
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.comment
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.fullName
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.phone
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.codeWord
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.cardName
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.gender
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.resident
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.document
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.inn
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.address
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.card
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
                                url: b.passportScans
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
                            children: b.signedDocsScans
                          }),
                          jsxRuntimeExports.jsx("td", {
                            style: {
                              border: "1px solid #ddd",
                              padding: "8px"
                            },
                            children: b.revisionScans
                          })
                        ]
                      }, E))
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
