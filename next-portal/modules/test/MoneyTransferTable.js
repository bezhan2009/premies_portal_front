// Recovered from the test release. Shared dependencies are bound once.
export default function bindMoneyTransferTable({
  Button$2,
  CurrencyTypeDict,
  DirectionTypeDict,
  ForwardTable,
  Modal$2,
  MoneyTransferForm,
  Popconfirm,
  RefIcon$c,
  RefIcon$d,
  Space$1,
  Tag,
  TransferTypeDict,
  jsxRuntimeExports,
  reactExports,
  staticMethods,
  useMoneyTransferStore
}) {
  return () => {
    const { transfers: i, fetchTransfers: u, createTransfer: d, updateTransfer: f, deleteTransfer: p } = useMoneyTransferStore(), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState([]);
    reactExports.useEffect(() => {
      u();
    }, [
      u
    ]);
    const w = async (M) => {
      b(true);
      try {
        g ? (await f(g.id, M), staticMethods.success("\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D")) : (await d(M), staticMethods.success("\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch {
        staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      } finally {
        b(false);
      }
    }, S = (M) => {
      v(M), h(true);
    }, C = i.map((M) => ({
      ...M,
      transferTypeLabel: TransferTypeDict[M.transferType] || M.transferType,
      directionLabel: DirectionTypeDict[M.direction] || M.direction,
      currencyLabel: CurrencyTypeDict[M.currency] || M.currency,
      currencyToLabel: CurrencyTypeDict[M.currencyTo] || M.currencyTo
    })), _ = {
      selectedRowKeys: E,
      onChange: (M, T) => {
        j(M), T.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(T.map((D) => p(D.id))), staticMethods.success("\u0414\u0435\u043D\u0435\u0436\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u044B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => j([])
        });
      }
    }, R = async (M) => {
      try {
        await p(M), staticMethods.success("\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
      } catch {
        staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F");
      }
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx(Space$1, {
          style: {
            width: "100%",
            justifyContent: "flex-start",
            marginBottom: 20
          },
          children: jsxRuntimeExports.jsx(Button$2, {
            type: "primary",
            style: {
              backgroundColor: "#cf1322",
              borderColor: "#cf1322"
            },
            onClick: () => h(true),
            children: "\u041D\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u043E\u0434"
          })
        }),
        jsxRuntimeExports.jsxs(ForwardTable, {
          dataSource: C,
          rowSelection: _,
          className: "red-pagination",
          rowKey: (M) => M.id,
          bordered: true,
          scroll: {
            x: "max-content"
          },
          style: {
            width: "100%"
          },
          pagination: {
            pageSize: 10
          },
          onRow: (M) => ({
            onClick: (T) => {
              T.target.closest(".ant-table-selection-column") || S(M);
            }
          }),
          children: [
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "ID",
              dataIndex: "id"
            }, "id"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "ID \u0411\u0430\u043D\u043A\u0430",
              dataIndex: "bankId"
            }, "bankId"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430",
              dataIndex: "name"
            }, "name"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0422\u0438\u043F \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430",
              dataIndex: "transferTypeLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: M
              })
            }, "transferTypeLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
              dataIndex: "directionLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "purple",
                children: M
              })
            }, "directionLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: M
              })
            }, "currencyLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430 (\u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C)",
              dataIndex: "currencyToLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: M
              })
            }, "currencyToLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0438\u043D. \u0441\u0443\u043C\u043C\u0430",
              dataIndex: "minAmount"
            }, "minAmount"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0430\u043A\u0441. \u0437\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044E",
              dataIndex: "maxAmountPerTransaction"
            }, "maxAmountPerTransaction"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0430\u043A\u0441. \u0437\u0430 \u0434\u0435\u043D\u044C",
              dataIndex: "maxAmountPerDay"
            }, "maxAmountPerDay"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041A\u043E\u043C\u0438\u0441\u0441\u0438\u044F %",
              dataIndex: "feePercent"
            }, "feePercent"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0424\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F",
              dataIndex: "feeFixed"
            }, "feeFixed"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u044B",
              dataIndex: "freeTransfersCount"
            }, "freeTransfersCount"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F",
              dataIndex: "executionTime"
            }, "executionTime"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041A\u0430\u043D\u0430\u043B\u044B",
              dataIndex: "channels",
              render: (M) => (M == null ? void 0 : M.length) ? M.map((T, D) => jsxRuntimeExports.jsx(Tag, {
                color: "cyan",
                children: T
              }, D)) : null
            }, "channels"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0410\u043A\u0442\u0438\u0432\u0435\u043D",
              dataIndex: "isActive",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "isActive"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
              dataIndex: "updateDate",
              render: (M) => new Date(M).toLocaleString()
            }, "updateDate"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
              render: (M, T) => jsxRuntimeExports.jsxs(Space$1, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    icon: jsxRuntimeExports.jsx(RefIcon$c, {}),
                    onClick: (D) => {
                      D.stopPropagation(), S(T);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0432\u043E\u0434?",
                    okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                    okType: "danger",
                    onConfirm: async (D) => {
                      var _a;
                      (_a = D == null ? void 0 : D.stopPropagation) == null ? void 0 : _a.call(D), await R(T.id);
                    },
                    children: jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      icon: jsxRuntimeExports.jsx(RefIcon$d, {}),
                      onClick: (D) => D.stopPropagation()
                    })
                  })
                ]
              })
            }, "actions")
          ]
        }),
        jsxRuntimeExports.jsx(MoneyTransferForm, {
          open: m,
          onClose: () => {
            h(false), v(null);
          },
          onSubmit: w,
          initialValues: g || void 0,
          loading: A
        })
      ]
    });
  };
}
