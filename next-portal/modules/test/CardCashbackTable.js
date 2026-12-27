// Recovered from the test release. Shared dependencies are bound once.
export default function bindCardCashbackTable({
  Button$2,
  CardCashbackStatistics,
  CashbackStatistics,
  Input$1,
  RangePicker$2,
  RefIcon$C,
  RefIcon$o,
  STATUS_PAID,
  Space$1,
  Spinner,
  Table,
  Tag,
  apiClient,
  fetchCardFios,
  filterCashbackItemsByDate,
  getCurrencyCode$1,
  jsxRuntimeExports,
  reactExports,
  useExcelExport
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState({}), [b, E] = reactExports.useState({
      columnKey: "created_at",
      order: "descend"
    }), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(true), [_, R] = reactExports.useState([
      "",
      ""
    ]), M = "http://10.65.10.19:7575", { exportToExcel: T } = useExcelExport(), D = async (se) => {
      try {
        const oe = [
          ...new Set(se.map((xe) => xe.card_id).filter(Boolean))
        ];
        if (oe.length === 0) return;
        const pe = await fetchCardFios(oe);
        pe && pe.data && A(pe.data);
      } catch (oe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0424\u0418\u041E:", oe);
      }
    }, O = reactExports.useCallback(async () => {
      try {
        f(true);
        const oe = (await apiClient(`${M}/card-cashback`)).data;
        Array.isArray(oe) ? (u(oe), D(oe)) : oe && Array.isArray(oe.data) ? (u(oe.data), D(oe.data)) : u([]);
      } catch (se) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", se), m("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445"), u([]);
      } finally {
        f(false);
      }
    }, [
      M
    ]);
    reactExports.useEffect(() => {
      O(), (async () => {
        try {
          const pe = await (await fetch("http://10.64.1.10/services/bal.php?acc=26202972190810638243")).text(), xe = JSON.parse(pe);
          xe && xe.length > 0 && g(xe[0].bal);
        } catch (oe) {
          console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0431\u0430\u043B\u0430\u043D\u0441\u0430:", oe);
        }
      })();
    }, [
      O
    ]);
    const q = reactExports.useCallback(() => {
      O();
    }, [
      O
    ]), Y = reactExports.useMemo(() => filterCashbackItemsByDate(i, _[0], _[1]), [
      i,
      _
    ]), te = reactExports.useMemo(() => {
      if (!_[0] || !_[1]) return "\u0417\u0430 \u0432\u0435\u0441\u044C \u043F\u0435\u0440\u0438\u043E\u0434";
      const se = (oe) => oe.split("-").reverse().join(".");
      return `${se(_[0])} \u2014 ${se(_[1])}`;
    }, [
      _
    ]), ne = reactExports.useCallback(async (se) => {
      try {
        await apiClient.post(`${M}/card-cashback/pay/${se}`), O();
      } catch (oe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u043F\u043B\u0430\u0442\u0435:", oe), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0435 \u043F\u043B\u0430\u0442\u0435\u0436\u0430");
      }
    }, [
      M,
      O
    ]), le = reactExports.useCallback(async (se) => {
      if (window.confirm("\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u044D\u0448\u0431\u044D\u043A?")) try {
        await apiClient.post(`${M}/card-cashback/return/${se}`), O();
      } catch (oe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435:", oe), alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430");
      }
    }, [
      M,
      O
    ]), ce = reactExports.useCallback(async (se) => {
      if (window.confirm("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432 '\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435'?")) try {
        await apiClient.post(`${M}/card-cashback/reset/${se}`), O();
      } catch (oe) {
        console.error("Reset cashback status error:", oe), alert("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441");
      }
    }, [
      M,
      O
    ]), fe = (se, oe, pe) => {
      E(pe);
    }, ue = (se, oe) => ({
      filterDropdown: ({ setSelectedKeys: pe, selectedKeys: xe, confirm: ie, clearFilters: be }) => jsxRuntimeExports.jsxs("div", {
        style: {
          padding: 8
        },
        children: [
          jsxRuntimeExports.jsx(Input$1, {
            placeholder: `\u041F\u043E\u0438\u0441\u043A ${oe}`,
            value: xe[0],
            onChange: (Ae) => pe(Ae.target.value ? [
              Ae.target.value
            ] : []),
            onPressEnter: () => ie(),
            style: {
              marginBottom: 8,
              display: "block"
            }
          }),
          jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                onClick: () => ie(),
                icon: jsxRuntimeExports.jsx(RefIcon$C, {}),
                size: "small",
                style: {
                  width: 90
                },
                children: "\u041F\u043E\u0438\u0441\u043A"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => be(),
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
      filterIcon: (pe) => jsxRuntimeExports.jsx(RefIcon$C, {
        style: {
          color: pe ? "#1890ff" : void 0
        }
      }),
      onFilter: (pe, xe) => xe[se] ? xe[se].toString().toLowerCase().includes(pe.toLowerCase()) : false
    }), ge = reactExports.useMemo(() => [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        sorter: (se, oe) => se.id - oe.id,
        width: 80,
        sortOrder: b.columnKey === "id" ? b.order : null
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        dataIndex: "created_at",
        key: "created_at",
        sorter: (se, oe) => new Date(se.created_at) - new Date(oe.created_at),
        render: (se) => se ? new Date(se).toLocaleString("ru-RU") : "-",
        sortOrder: b.columnKey === "created_at" ? b.order : null
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
        dataIndex: "updated_at",
        key: "updated_at",
        sorter: (se, oe) => new Date(se.updated_at) - new Date(oe.updated_at),
        render: (se) => se ? new Date(se).toLocaleString("ru-RU") : "-",
        sortOrder: b.columnKey === "updated_at" ? b.order : null
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043A\u044D\u0448\u0431\u044D\u043A\u0430",
        dataIndex: "amount",
        key: "amount",
        sorter: (se, oe) => se.amount - oe.amount,
        render: (se, oe) => `${Number(se || oe.cashback_amount || 0).toFixed(2)} TJS`
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
        dataIndex: "transaction_amount",
        key: "transaction_amount",
        sorter: (se, oe) => se.transaction_amount - oe.transaction_amount,
        render: (se, oe) => `${Number((se || oe.amount || 0) / 100).toFixed(2)} ${getCurrencyCode$1(String(oe.currency || "").padStart(3, "0"))}`
      },
      {
        title: "\u0421\u0443\u043C\u043C\u0430 \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F",
        dataIndex: "conamt",
        key: "conamt",
        sorter: (se, oe) => se.conamt - oe.conamt,
        render: (se, oe) => `${se || 0} ${getCurrencyCode$1(String(oe.concurrency || ""))}`
      },
      {
        title: "UTRNO",
        dataIndex: "utrno",
        key: "utrno",
        ...ue("utrno", "UTRNO")
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430",
        dataIndex: "cashback_name",
        key: "cashback_name",
        ...ue("cashback_name", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u044D\u0448\u0431\u044D\u043A\u0430")
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_number",
        key: "card_number",
        ...ue("card_number", "\u041D\u043E\u043C\u0435\u0440 \u043A\u0430\u0440\u0442\u044B")
      },
      {
        title: "ID \u043A\u0430\u0440\u0442\u044B",
        dataIndex: "card_id",
        key: "card_id",
        ...ue("card_id", "ID \u043A\u0430\u0440\u0442\u044B")
      },
      {
        title: "\u0424\u0418\u041E",
        dataIndex: "client_full_name",
        key: "client_full_name",
        render: (se, oe) => oe.client_full_name || v[oe.card_id] || "-"
      },
      {
        title: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430",
        dataIndex: "account_number",
        key: "account_number",
        ...ue("account_number", "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430")
      },
      {
        title: "ATM ID",
        dataIndex: "atm_id",
        key: "atm_id",
        ...ue("atm_id", "ATM ID")
      },
      {
        title: "\u0410\u0434\u0440\u0435\u0441 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
        dataIndex: "terminal_address",
        key: "terminal_address",
        ...ue("terminal_address", "\u0410\u0434\u0440\u0435\u0441 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430"),
        ellipsis: true
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        filters: [
          {
            text: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E",
            value: "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"
          },
          {
            text: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421",
            value: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421"
          },
          {
            text: "\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435",
            value: ""
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E"
          },
          {
            text: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442",
            value: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442"
          }
        ],
        onFilter: (se, oe) => (oe.status || "") === se,
        render: (se) => {
          let oe = "orange", pe = se || "\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435";
          return se === "\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E" && (oe = "green"), se === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421" && (oe = "red"), (se === "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E" || se === "\u0412\u043E\u0437\u0432\u0440\u0430\u0442") && (oe = "volcano"), jsxRuntimeExports.jsx(Tag, {
            color: oe,
            children: pe
          });
        }
      },
      {
        title: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C",
        dataIndex: "payId",
        key: "payId",
        render: (se) => se == "216" ? "GooglePay" : se || ""
      },
      {
        title: "\u0412\u043E\u0437\u0432\u0440\u0430\u0442",
        dataIndex: "reversal",
        key: "reversal",
        filters: [
          {
            text: "\u0414\u0410",
            value: "\u0414\u0410"
          },
          {
            text: "\u041D\u0415\u0422",
            value: "\u041D\u0415\u0422"
          }
        ],
        onFilter: (se, oe) => (oe.reversal || "\u041D\u0415\u0422") === se,
        render: (se) => jsxRuntimeExports.jsx(Tag, {
          color: se === "\u0414\u0410" ? "red" : "blue",
          children: se === "\u0414\u0410" ? "\u0414\u0410" : "\u041D\u0415\u0422"
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        render: (se, oe) => {
          const pe = oe.status === STATUS_PAID, xe = oe.status === "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E" || oe.status === "\u0412\u043E\u0437\u0432\u0440\u0430\u0442", ie = oe.status === "\u041E\u0448\u0438\u0431\u043A\u0430 \u0410\u0411\u0421";
          return jsxRuntimeExports.jsxs(Space$1, {
            children: [
              ie && jsxRuntimeExports.jsx(Button$2, {
                type: "primary",
                size: "small",
                onClick: () => ne(oe.utrno),
                children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"
              }),
              pe && jsxRuntimeExports.jsx(Button$2, {
                size: "small",
                onClick: () => ce(oe.utrno),
                children: "\u041D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                danger: true,
                size: "small",
                onClick: () => le(oe.utrno),
                children: xe ? "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u043E" : "\u0412\u0435\u0440\u043D\u0443\u0442\u044C"
              })
            ]
          });
        }
      }
    ], [
      ne,
      ce,
      le,
      b,
      v
    ]), me = () => {
      const se = ge.filter((pe) => pe.key !== "actions").map((pe) => ({
        key: pe.dataIndex,
        label: pe.title
      })), oe = Y.map((pe) => ({
        ...pe,
        fio: pe.client_full_name || v[pe.card_id] || "-",
        payId: pe.payId == "216" ? "GooglePay" : pe.payId || "",
        created_at: pe.created_at ? new Date(pe.created_at).toLocaleString("ru-RU") : "-",
        updated_at: pe.updated_at ? new Date(pe.updated_at).toLocaleString("ru-RU") : "-"
      }));
      T(oe, se, "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C");
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap"
              },
              children: [
                jsxRuntimeExports.jsx("h2", {
                  style: {
                    margin: 0
                  },
                  children: "\u041A\u044D\u0448\u0431\u044D\u043A \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C"
                }),
                h !== null && jsxRuntimeExports.jsxs(Tag, {
                  color: "blue",
                  style: {
                    fontSize: "16px",
                    padding: "4px 8px"
                  },
                  children: [
                    "\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u043F\u043E \u0441\u0447\u0435\u0442\u0443: ",
                    h,
                    " TJS"
                  ]
                }),
                jsxRuntimeExports.jsxs(Tag, {
                  color: "geekblue",
                  style: {
                    fontSize: "14px",
                    padding: "4px 8px"
                  },
                  children: [
                    "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E: ",
                    Y.length,
                    " \u0438\u0437 ",
                    i.length
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              wrap: true,
              children: [
                jsxRuntimeExports.jsx(RangePicker$2, {
                  format: "DD.MM.YYYY",
                  placeholder: [
                    "\u0414\u0430\u0442\u0430 \u043E\u0442",
                    "\u0414\u0430\u0442\u0430 \u0434\u043E"
                  ],
                  allowClear: true,
                  onChange: (se) => R(se ? se.map((oe) => oe.format("YYYY-MM-DD")) : [
                    "",
                    ""
                  ])
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  onClick: () => w(!j),
                  children: j ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0433\u0440\u0430\u0444\u0438\u043A"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  "aria-expanded": S,
                  onClick: () => C((se) => !se),
                  children: S ? "\u0421\u043A\u0440\u044B\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0439"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(RefIcon$o, {}),
                  onClick: q,
                  loading: d,
                  children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  className: "export-excel-btn",
                  onClick: me,
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        j && jsxRuntimeExports.jsx(CardCashbackStatistics, {
          data: Y,
          periodLabel: te
        }),
        p ? jsxRuntimeExports.jsx("p", {
          style: {
            color: "red",
            margin: "16px"
          },
          children: p
        }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
          children: [
            jsxRuntimeExports.jsx(CashbackStatistics, {
              items: Y,
              periodLabel: te
            }),
            jsxRuntimeExports.jsx("div", {
              hidden: !S,
              children: jsxRuntimeExports.jsx(Table, {
                tableId: "cashback-card-list",
                columns: ge,
                dataSource: Y,
                rowKey: (se) => se.id || se.utrno,
                loading: {
                  spinning: d,
                  indicator: jsxRuntimeExports.jsx(Spinner, {
                    size: "small"
                  })
                },
                pagination: {
                  pageSize: 10,
                  showSizeChanger: true,
                  showTotal: (se) => `\u0412\u0441\u0435\u0433\u043E ${se} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`
                },
                bordered: true,
                scroll: {
                  x: "max-content"
                },
                locale: {
                  emptyText: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                },
                onChange: fe,
                defaultSortOrder: "descend"
              })
            })
          ]
        })
      ]
    });
  };
}
