// Recovered from the production release. Shared dependencies are bound once.
export default function bindATMCommissionsPage({
  ATMOperations,
  ATMPaymentModal,
  ATMReports,
  ATMSettings,
  Alert,
  Button$2,
  Card$1,
  DatePicker,
  Space$1,
  Tabs,
  Typography,
  atmCommissionAPI,
  createOperationsLoader,
  dayjs,
  errorText$6,
  jsxRuntimeExports,
  reactExports,
  syncAndRefresh
}) {
  return function ATMCommissionsPage() {
    var _a;
    const [i, u] = reactExports.useState(""), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState(true), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState("operations"), [j, w] = reactExports.useState(null), S = reactExports.useMemo(() => createOperationsLoader(atmCommissionAPI.operations, (T) => {
      f(T), A("");
    }, (T) => A(errorText$6(T)), m), []);
    reactExports.useEffect(() => (f((T) => T && {
      ...T,
      items: [],
      day: null
    }), S.load(i), () => S.cancel()), [
      i,
      S
    ]);
    const C = i || (d == null ? void 0 : d.payable_date) || "", _ = () => S.load(i), R = async () => {
      if (C) {
        g(true), A("");
        try {
          await syncAndRefresh(() => atmCommissionAPI.sync(C), () => S.load(i), (T) => A(errorText$6(T)));
        } finally {
          g(false);
        }
      }
    }, D = (_a = d == null ? void 0 : d.items) == null ? void 0 : _a.some((T) => {
      var _a2;
      return [
        "waiting",
        "dispatching",
        "unknown"
      ].includes((_a2 = T.payment) == null ? void 0 : _a2.state);
    });
    return reactExports.useEffect(() => {
      if (!D) return;
      const T = window.setInterval(_, 3e4);
      return () => window.clearInterval(T);
    }, [
      D,
      i,
      S
    ]), jsxRuntimeExports.jsxs("section", {
      style: {
        padding: 24,
        minWidth: 0
      },
      children: [
        jsxRuntimeExports.jsx(Typography.Title, {
          level: 2,
          children: "\u041A\u043E\u043C\u0438\u0441\u0441\u0438\u0438 \u043F\u043E \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u0430\u043C"
        }),
        jsxRuntimeExports.jsx(Typography.Paragraph, {
          type: "secondary",
          children: "\u0421\u043D\u044F\u0442\u0438\u044F \u0432 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u0430\u0445 \u0431\u0430\u043D\u043A\u0430 \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C \u0434\u0440\u0443\u0433\u0438\u0445 \u0431\u0430\u043D\u043A\u043E\u0432 \xB7 \u0432\u0440\u0435\u043C\u044F \u0414\u0443\u0448\u0430\u043D\u0431\u0435 (UTC+5)"
        }),
        v && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          message: v,
          style: {
            marginBottom: 16
          }
        }),
        jsxRuntimeExports.jsx(Card$1, {
          children: jsxRuntimeExports.jsx(Tabs, {
            activeKey: b,
            onChange: E,
            items: [
              {
                key: "operations",
                label: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                children: jsxRuntimeExports.jsxs(Space$1, {
                  direction: "vertical",
                  size: "middle",
                  style: {
                    width: "100%"
                  },
                  children: [
                    jsxRuntimeExports.jsxs(Space$1, {
                      wrap: true,
                      children: [
                        jsxRuntimeExports.jsx(DatePicker, {
                          value: C ? dayjs(C) : null,
                          onChange: (T) => {
                            T && (w(null), u(T.format("YYYY-MM-DD")));
                          },
                          allowClear: false,
                          format: "DD.MM.YYYY",
                          disabled: h
                        }),
                        jsxRuntimeExports.jsx(Button$2, {
                          htmlType: "button",
                          type: "primary",
                          disabled: !C || p,
                          loading: h,
                          onClick: R,
                          children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435"
                        }),
                        jsxRuntimeExports.jsx(Button$2, {
                          htmlType: "button",
                          loading: p,
                          onClick: _,
                          children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx(ATMOperations, {
                      view: d,
                      loading: p || h,
                      onDocument: w,
                      onSettings: () => E("settings")
                    })
                  ]
                })
              },
              {
                key: "settings",
                label: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u043E\u0432 \u0438 \u0441\u0447\u0435\u0442\u043E\u0432",
                children: jsxRuntimeExports.jsx(ATMSettings, {
                  onChanged: _
                })
              },
              {
                key: "reports",
                label: "\u041E\u0442\u0447\u0435\u0442\u044B",
                children: C ? jsxRuntimeExports.jsx(ATMReports, {
                  defaultDate: C
                }) : jsxRuntimeExports.jsx(Typography.Text, {
                  children: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0434\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u0442\u044B."
                })
              }
            ]
          })
        }),
        j !== null && jsxRuntimeExports.jsx(ATMPaymentModal, {
          aggregateID: j,
          onClose: () => w(null),
          onChanged: _
        }, j)
      ]
    });
  };
}
