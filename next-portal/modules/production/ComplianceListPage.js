// Recovered from the production release. Shared dependencies are bound once.
export default function bindComplianceListPage({
  BlacklistImport,
  Button$2,
  CompactClientSearch,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  PenLine,
  Plus$1,
  RefreshCw,
  Space$1,
  Tag,
  Trash2,
  getAuthHeaders,
  jsxRuntimeExports,
  listConfig,
  reactExports,
  staticMethods
}) {
  return function ComplianceListPage({ listType: i }) {
    const u = listConfig[i], d = "http://10.65.10.20:7575", [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(""), [w] = Form$1.useForm(), S = reactExports.useCallback(async () => {
      h(true);
      try {
        const H = await fetch(`${d}/compliance/lists/${i}`, {
          headers: getAuthHeaders()
        });
        if (!H.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A");
        p(await H.json());
      } catch (H) {
        console.error(H), staticMethods.error(H.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A");
      } finally {
        h(false);
      }
    }, [
      d,
      i
    ]);
    reactExports.useEffect(() => {
      S();
    }, [
      S
    ]);
    const C = () => {
      b(null), w.resetFields(), v(true);
    }, _ = (H) => {
      b(H), w.setFieldsValue({
        inn: H.inn,
        full_name: H.full_name,
        birth_date: H.birth_date
      }), v(true);
    }, R = async () => {
      try {
        const H = await w.validateFields(), Y = await fetch(A ? `${d}/compliance/lists/${i}/${A.id}` : `${d}/compliance/lists/${i}`, {
          method: A ? "PUT" : "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            ...H,
            inn: (H.inn || "").replace(/\s+/g, "")
          })
        });
        if (!Y.ok) {
          const ee = await Y.json().catch(() => ({}));
          throw new Error(ee.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
        }
        staticMethods.success(A ? "\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430" : "\u041A\u043B\u0438\u0435\u043D\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0441\u043F\u0438\u0441\u043E\u043A"), v(false), w.resetFields(), await S();
      } catch (H) {
        H.errorFields || staticMethods.error(H.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
      }
    }, D = async (H) => {
      if (window.confirm(`\u0423\u0434\u0430\u043B\u0438\u0442\u044C ${H.full_name} \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430?`)) try {
        if (!(await fetch(`${d}/compliance/lists/${i}/${H.id}`, {
          method: "DELETE",
          headers: getAuthHeaders()
        })).ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
        staticMethods.success("\u0417\u0430\u043F\u0438\u0441\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), await S();
      } catch (Y) {
        console.error(Y), staticMethods.error(Y.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
      }
    }, T = reactExports.useMemo(() => {
      const H = E.trim().toLowerCase();
      return H ? f.filter((Y) => `${Y.inn} ${Y.full_name} ${Y.birth_date}`.toLowerCase().includes(H)) : f;
    }, [
      f,
      E
    ]), O = [
      {
        title: "\u0418\u041D\u041D",
        dataIndex: "inn",
        width: 160,
        render: (H) => jsxRuntimeExports.jsx("span", {
          style: {
            fontFamily: "monospace"
          },
          children: H
        })
      },
      {
        title: "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
        dataIndex: "full_name"
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
        dataIndex: "birth_date",
        width: 160,
        render: (H) => H ? (/* @__PURE__ */ new Date(`${H}T00:00:00`)).toLocaleDateString("ru-RU") : "-"
      },
      {
        title: "\u0421\u043F\u0438\u0441\u043E\u043A",
        dataIndex: "list_type",
        width: 130,
        render: () => jsxRuntimeExports.jsx(Tag, {
          color: u.tagColor,
          children: u.title
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        width: 150,
        render: (H, Y) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              type: "text",
              icon: jsxRuntimeExports.jsx(PenLine, {
                size: 16
              }),
              title: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
              "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
              onClick: () => _(Y)
            }),
            jsxRuntimeExports.jsx(Button$2, {
              type: "text",
              danger: true,
              icon: jsxRuntimeExports.jsx(Trash2, {
                size: 16
              }),
              title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
              "aria-label": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
              onClick: () => D(Y)
            })
          ]
        })
      }
    ], M = u.Icon;
    return jsxRuntimeExports.jsxs("div", {
      className: "page-content-wrapper content-page",
      style: {
        padding: 24
      },
      children: [
        jsxRuntimeExports.jsxs("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            alignItems: "flex-start",
            marginBottom: 20,
            flexWrap: "wrap"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10
                  },
                  children: [
                    jsxRuntimeExports.jsx(M, {
                      size: 25,
                      color: i === "white" ? "#16a34a" : "#dc2626"
                    }),
                    jsxRuntimeExports.jsx("h2", {
                      style: {
                        margin: 0
                      },
                      children: u.title
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("p", {
                  style: {
                    margin: "8px 0 0",
                    color: "var(--text-secondary)",
                    maxWidth: 760
                  },
                  children: u.description
                })
              ]
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              wrap: true,
              children: [
                jsxRuntimeExports.jsx(Input$1.Search, {
                  allowClear: true,
                  placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0418\u041D\u041D \u0438\u043B\u0438 \u0424\u0418\u041E",
                  value: E,
                  onChange: (H) => j(H.target.value),
                  style: {
                    width: 260
                  }
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefreshCw, {
                    size: 16
                  }),
                  onClick: S,
                  loading: m,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  icon: jsxRuntimeExports.jsx(Plus$1, {
                    size: 16
                  }),
                  onClick: C,
                  children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                })
              ]
            })
          ]
        }),
        i === "black" && jsxRuntimeExports.jsx(BlacklistImport, {
          onImported: S
        }),
        jsxRuntimeExports.jsx(ForwardTable, {
          rowKey: "id",
          loading: m,
          columns: O,
          dataSource: T,
          scroll: {
            x: 760
          },
          pagination: {
            pageSize: 20,
            showSizeChanger: true,
            showTotal: (H) => `\u0412\u0441\u0435\u0433\u043E: ${H}`
          }
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: A ? "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : `\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430: ${u.title.toLowerCase()}`,
          open: g,
          onOk: R,
          onCancel: () => v(false),
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          destroyOnClose: true,
          width: 650,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: w,
            layout: "vertical",
            preserve: false,
            style: {
              marginTop: 20
            },
            children: [
              !A && g && jsxRuntimeExports.jsx(CompactClientSearch, {
                onSelect: (H) => {
                  w.setFieldsValue(H), staticMethods.success("\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u0445 \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u043C.");
                }
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "inn",
                label: "\u0418\u041D\u041D \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                rules: [
                  {
                    required: i !== "black",
                    message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0418\u041D\u041D"
                  },
                  {
                    pattern: /^\d{9,14}$/,
                    message: "\u0418\u041D\u041D \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043E\u0442 9 \u0434\u043E 14 \u0446\u0438\u0444\u0440"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  inputMode: "numeric",
                  maxLength: 14,
                  placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0418\u041D\u041D"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "full_name",
                label: "\u0424\u0418\u041E \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                rules: [
                  {
                    required: true,
                    message: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0424\u0418\u041E"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  maxLength: 500,
                  placeholder: "\u0424\u0430\u043C\u0438\u043B\u0438\u044F \u0418\u043C\u044F \u041E\u0442\u0447\u0435\u0441\u0442\u0432\u043E"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "birth_date",
                label: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
                rules: [
                  {
                    required: i !== "black",
                    message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F"
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {
                  type: "date",
                  max: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
                })
              })
            ]
          })
        })
      ]
    });
  };
}
