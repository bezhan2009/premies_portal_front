// Recovered from the test release. Shared dependencies are bound once.
export default function bindQRCashbackTable({
  Button$2,
  Input$1,
  RefIcon$C,
  Space$1,
  Spinner,
  Table,
  Tag,
  apiClient,
  jsxRuntimeExports,
  reactExports,
  useExcelExport
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState({
      columnKey: "created_at",
      order: "descend"
    }), v = "http://10.65.10.19:7575", { exportToExcel: A } = useExcelExport(), b = reactExports.useCallback(async () => {
      try {
        f(true);
        const _ = (await apiClient(`${v}/qr-cashback`)).data;
        Array.isArray(_) ? u(_) : _ && Array.isArray(_.data) ? u(_.data) : u([]);
      } catch (C) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", C), m("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), u([]);
      } finally {
        f(false);
      }
    }, [
      v
    ]);
    reactExports.useEffect(() => {
      b();
    }, [
      b
    ]);
    const E = (C, _, R) => {
      g(R);
    }, j = (C, _) => ({
      filterDropdown: ({ setSelectedKeys: R, selectedKeys: M, confirm: T, clearFilters: D }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${_}`,
            value: M[0],
            onChange: (O) => R(O.target.value ? [
              O.target.value
            ] : []),
            onPressEnter: () => T(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => T(),
                icon: jsxRuntimeExports.jsx(RefIcon$C, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => D(),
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
      filterIcon: (R) => jsxRuntimeExports.jsx(RefIcon$C, {
        style: {
          color: R ? "#1890ff" : void 0
        }
      }),
      onFilter: (R, M) => M[C] ? M[C].toString().toLowerCase().includes(R.toLowerCase()) : false
    }), w = reactExports.useMemo(() => [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        sorter: (C, _) => C.id - _.id,
        width: 80,
        sortOrder: h.columnKey === "id" ? h.order : null
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        dataIndex: "created_at",
        key: "created_at",
        sorter: (C, _) => new Date(C.created_at) - new Date(_.created_at),
        render: (C) => C ? new Date(C).toLocaleString("ru-RU") : "-",
        sortOrder: h.columnKey === "created_at" ? h.order : null
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430",
        dataIndex: "amount",
        key: "amount",
        sorter: (C, _) => C.amount - _.amount,
        render: (C) => `${C} TJS`,
        sortOrder: h.columnKey === "amount" ? h.order : null
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u0432 ARM",
        dataIndex: "number_in_arm",
        key: "number_in_arm",
        ...j("number_in_arm", "\u041D\u043E\u043C\u0435\u0440 \u0432 ARM")
      },
      {
        title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F",
        dataIndex: "sender_phone",
        key: "sender_phone",
        ...j("sender_phone", "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F")
      },
      {
        title: "ID \u043F\u043B\u0430\u0442\u0435\u0436\u0430",
        dataIndex: "payment_id",
        key: "payment_id",
        ...j("payment_id", "ID \u043F\u043B\u0430\u0442\u0435\u0436\u0430")
      },
      {
        title: "\u041A\u043B\u044E\u0447 \u0438\u0434\u0435\u043C\u043F\u043E\u0442\u0435\u043D\u0442\u043D\u043E\u0441\u0442\u0438",
        dataIndex: "idempotency_key",
        key: "idempotency_key",
        ...j("idempotency_key", "\u041A\u043B\u044E\u0447 \u0438\u0434\u0435\u043C\u043F\u043E\u0442\u0435\u043D\u0442\u043D\u043E\u0441\u0442\u0438")
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        filters: [
          {
            text: "pending",
            value: "pending"
          },
          {
            text: "success",
            value: "success"
          },
          {
            text: "failed",
            value: "failed"
          }
        ],
        onFilter: (C, _) => _.status === C,
        render: (C) => {
          let _ = "orange";
          return C === "success" && (_ = "green"), C === "failed" && (_ = "red"), jsxRuntimeExports.jsx(Tag, {
            color: _,
            children: C
          });
        }
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438",
        dataIndex: "processed_at",
        key: "processed_at",
        sorter: (C, _) => new Date(C.processed_at) - new Date(_.processed_at),
        render: (C) => C ? new Date(C).toLocaleString("ru-RU") : "-",
        sortOrder: h.columnKey === "processed_at" ? h.order : null
      }
    ], [
      h
    ]), S = () => {
      const C = w.map((_) => ({
        key: _.dataIndex,
        label: _.title
      }));
      A(i, C, "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E QR");
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px"
          },
          children: [
            jsxRuntimeExports.jsx("h2", {
              children: "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E QR"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              className: "export-excel-btn",
              onClick: S,
              children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
            })
          ]
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsx(Table, {
          tableId: "cashback-qr-list",
          columns: w,
          dataSource: i,
          rowKey: (C) => C.id || C.payment_id,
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
          onChange: E
        })
      ]
    });
  };
}
