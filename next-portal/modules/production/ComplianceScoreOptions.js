// Recovered from the production release. Shared dependencies are bound once.
export default function bindComplianceScoreOptions({
  Button$2,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  Plus$1,
  RefreshCw,
  Select$1,
  Space$1,
  Tag,
  TypedInputNumber,
  categoryLabels,
  jsxRuntimeExports,
  reactExports,
  staticMethods
}) {
  return function ComplianceScoreOptions() {
    const i = "http://10.65.10.20:7575", u = localStorage.getItem("access_token"), [d, f] = reactExports.useState([]), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(null), [b] = Form$1.useForm(), E = {
      Authorization: `Bearer ${u}`,
      "Content-Type": "application/json"
    }, j = async () => {
      m(true);
      try {
        const T = await fetch(`${i}/compliance/score-options`, {
          headers: E
        });
        if (!T.ok) throw new Error("Failed to fetch options");
        f(await T.json());
      } catch (T) {
        console.error(T), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A");
      } finally {
        m(false);
      }
    };
    reactExports.useEffect(() => {
      j();
    }, []);
    const w = () => {
      A(null), b.setFieldsValue({
        category: "client_occupation",
        score: 0,
        sort_order: d.length + 1
      }), g(true);
    }, S = (T) => {
      A(T), b.setFieldsValue(T), g(true);
    }, C = async () => {
      try {
        const T = await b.validateFields(), O = await fetch(v ? `${i}/compliance/score-options/${v.id}` : `${i}/compliance/score-options`, {
          method: v ? "PUT" : "POST",
          headers: E,
          body: JSON.stringify(T)
        });
        if (!O.ok) {
          const M = await O.json().catch(() => ({}));
          throw new Error(M.error || "Save failed");
        }
        staticMethods.success(v ? "\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430" : "\u0417\u0430\u043F\u0438\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430"), g(false), j();
      } catch (T) {
        T.errorFields || staticMethods.error(T.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
      }
    }, _ = async (T) => {
      if (window.confirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430?")) try {
        if (!(await fetch(`${i}/compliance/score-options/${T.id}`, {
          method: "DELETE",
          headers: E
        })).ok) throw new Error("Delete failed");
        staticMethods.success("\u0417\u0430\u043F\u0438\u0441\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), j();
      } catch (O) {
        console.error(O), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C");
      }
    }, R = reactExports.useMemo(() => Object.entries(categoryLabels).map(([T, O]) => ({
      value: T,
      label: O
    })), []), D = [
      {
        title: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
        dataIndex: "category",
        filters: R.map(({ value: T, label: O }) => ({
          text: O,
          value: T
        })),
        onFilter: (T, O) => O.category === T,
        render: (T) => categoryLabels[T] || T,
        width: 260
      },
      {
        title: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
        dataIndex: "value"
      },
      {
        title: "Label",
        dataIndex: "label"
      },
      {
        title: "\u0411\u0430\u043B\u043B",
        dataIndex: "score",
        width: 90,
        render: (T) => jsxRuntimeExports.jsx(Tag, {
          color: T >= 5 ? "red" : T >= 3 ? "orange" : "blue",
          children: T
        })
      },
      {
        title: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A",
        dataIndex: "sort_order",
        width: 100
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        width: 170,
        render: (T, O) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              onClick: () => S(O),
              children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              danger: true,
              onClick: () => _(O),
              children: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"
            })
          ]
        })
      }
    ];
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
            alignItems: "center",
            marginBottom: 16
          },
          children: [
            jsxRuntimeExports.jsx("h2", {
              style: {
                margin: 0
              },
              children: "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0431\u0430\u043B\u043B\u043E\u0432 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430"
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefreshCw, {
                    size: 16
                  }),
                  onClick: j,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  icon: jsxRuntimeExports.jsx(Plus$1, {
                    size: 16
                  }),
                  onClick: w,
                  children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(ForwardTable, {
          rowKey: "id",
          loading: p,
          columns: D,
          dataSource: d,
          pagination: {
            pageSize: 20,
            showSizeChanger: true
          }
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: v ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435" : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
          open: h,
          onOk: C,
          onCancel: () => g(false),
          okText: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          destroyOnClose: true,
          children: jsxRuntimeExports.jsxs(Form$1, {
            form: b,
            layout: "vertical",
            preserve: false,
            children: [
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "category",
                label: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Select$1, {
                  options: R,
                  showSearch: true,
                  optionFilterProp: "label"
                })
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "value",
                label: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {})
              }),
              jsxRuntimeExports.jsx(Form$1.Item, {
                name: "label",
                label: "Label \u0432 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0435",
                rules: [
                  {
                    required: true
                  }
                ],
                children: jsxRuntimeExports.jsx(Input$1, {})
              }),
              jsxRuntimeExports.jsxs(Space$1, {
                size: "large",
                children: [
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "score",
                    label: "\u0411\u0430\u043B\u043B",
                    rules: [
                      {
                        required: true
                      }
                    ],
                    children: jsxRuntimeExports.jsx(TypedInputNumber, {
                      min: 0,
                      max: 100
                    })
                  }),
                  jsxRuntimeExports.jsx(Form$1.Item, {
                    name: "sort_order",
                    label: "\u041F\u043E\u0440\u044F\u0434\u043E\u043A",
                    rules: [
                      {
                        required: true
                      }
                    ],
                    children: jsxRuntimeExports.jsx(TypedInputNumber, {
                      min: 0
                    })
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
