// Recovered from the test release. Shared dependencies are bound once.
export default function bindCardMonthlyCashbackTable({
  Button$2,
  Input$1,
  RefIcon$C,
  Space$1,
  Spinner,
  Table,
  apiClient,
  jsxRuntimeExports,
  reactExports
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState({
      columnKey: "Month",
      order: "descend"
    }), j = "http://10.65.10.19:7575", w = reactExports.useCallback(async () => {
      try {
        f(true);
        const D = (await apiClient(`${j}/card-cashback/monthly-limits`)).data;
        Array.isArray(D) ? u(D) : u([]);
      } catch (T) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", T), m("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), u([]);
      } finally {
        f(false);
      }
    }, [
      j
    ]);
    reactExports.useEffect(() => {
      w();
    }, [
      w
    ]);
    const S = (T, D, O) => {
      E(O);
    }, C = (T, D, O) => {
      D(), g(T[0]), A(O);
    }, _ = (T) => {
      T(), g("");
    }, R = (T, D) => ({
      filterDropdown: ({ setSelectedKeys: O, selectedKeys: q, confirm: Y, clearFilters: te }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${D}`,
            value: q[0],
            onChange: (ne) => O(ne.target.value ? [
              ne.target.value
            ] : []),
            onPressEnter: () => C(q, Y, T),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => C(q, Y, T),
                icon: jsxRuntimeExports.jsx(RefIcon$C, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => _(te),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u0421\u0431\u0440\u043E\u0441"
              })
            ]
          })
        ]
      }),
      filterIcon: (O) => jsxRuntimeExports.jsx(RefIcon$C, {
        style: {
          color: O ? "#1890ff" : void 0
        }
      }),
      onFilter: (O, q) => {
        const Y = T.split(".").reduce((te, ne) => te == null ? void 0 : te[ne], q);
        return Y ? Y.toString().toLowerCase().includes(O.toLowerCase()) : false;
      }
    }), M = reactExports.useMemo(() => [
      {
        title: "ID \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_id",
        key: "CardID",
        ...R("CardID", "ID \u043A\u0430\u0440\u0442\u044B"),
        sorter: (T, D) => String(T.card_id).localeCompare(String(D.card_id)),
        sortOrder: b.columnKey === "CardID" ? b.order : null
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430",
        dataIndex: [
          "setting",
          "cashback_name"
        ],
        key: "cashback_name",
        ...R("setting.cashback_name", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430"),
        render: (T, D) => {
          var _a;
          return ((_a = D == null ? void 0 : D.setting) == null ? void 0 : _a.cashback_name) || "-";
        },
        sorter: (T, D) => {
          var _a, _b;
          return String(((_a = T == null ? void 0 : T.setting) == null ? void 0 : _a.cashback_name) || "").localeCompare(String(((_b = D == null ? void 0 : D.setting) == null ? void 0 : _b.cashback_name) || ""));
        },
        sortOrder: b.columnKey === "cashback_name" ? b.order : null
      },
      {
        title: "\u041C\u0435\u0441\u044F\u0446",
        dataIndex: "month",
        key: "Month",
        ...R("Month", "\u041C\u0435\u0441\u044F\u0446"),
        sorter: (T, D) => String(T.month).localeCompare(String(D.month)),
        sortOrder: b.columnKey === "Month" ? b.order : null
      },
      {
        title: "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u043E \u0437\u0430 \u043C\u0435\u0441\u044F\u0446",
        dataIndex: "total_amount",
        key: "total_amount",
        sorter: (T, D) => T.total_amount - D.total_amount,
        render: (T) => `${T || 0} TJS`,
        sortOrder: b.columnKey === "total_amount" ? b.order : null
      },
      {
        title: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442",
        dataIndex: [
          "setting",
          "monthly_limit"
        ],
        key: "monthly_limit",
        render: (T, D) => {
          var _a;
          return ((_a = D == null ? void 0 : D.setting) == null ? void 0 : _a.monthly_limit) ? `${D.setting.monthly_limit} TJS` : "\u0411\u0435\u0437 \u043B\u0438\u043C\u0438\u0442\u0430";
        },
        sorter: (T, D) => {
          var _a, _b;
          return (((_a = T == null ? void 0 : T.setting) == null ? void 0 : _a.monthly_limit) || 0) - (((_b = D == null ? void 0 : D.setting) == null ? void 0 : _b.monthly_limit) || 0);
        },
        sortOrder: b.columnKey === "monthly_limit" ? b.order : null
      }
    ], [
      b
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "table-header-actions",
          style: {
            margin: "16px"
          },
          children: jsxRuntimeExports.jsx("h2", {
            children: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0435 \u043B\u0438\u043C\u0438\u0442\u044B \u0438 \u0434\u043E\u0445\u043E\u0434\u044B \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
          })
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsx(Table, {
          tableId: "card-monthly-cashback-list",
          columns: M,
          dataSource: i,
          rowKey: (T) => `${T.CardID}-${T.SettingID}-${T.Month}`,
          loading: {
            spinning: d,
            indicator: jsxRuntimeExports.jsx(Spinner, {
              size: "small"
            })
          },
          pagination: {
            pageSize: 10
          },
          bordered: true,
          scroll: {
            x: "max-content"
          },
          locale: {
            emptyText: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
          },
          onChange: S
        })
      ]
    });
  };
}
