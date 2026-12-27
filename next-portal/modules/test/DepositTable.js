// Recovered from the test release. Shared dependencies are bound once.
export default function bindDepositTable({
  Button$2,
  CapitalizationTypeDict,
  CurrencyTypeDict,
  DepositForm,
  DepositTypeDict,
  ForwardTable,
  Modal$2,
  Popconfirm,
  RefIcon$c,
  RefIcon$d,
  Space$1,
  Tag,
  jsxRuntimeExports,
  reactExports,
  staticMethods,
  useDepositStore
}) {
  return () => {
    const { deposits: i, fetchDeposits: u, createDeposit: d, updateDeposit: f, deleteDeposit: p } = useDepositStore(), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState([]);
    reactExports.useEffect(() => {
      u();
    }, [
      u
    ]);
    const w = (M) => {
      v(M), h(true);
    }, S = async (M) => {
      b(true);
      try {
        g ? (await f(g.id, M), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D")) : (await d(M), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch {
        staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      } finally {
        b(false);
      }
    }, C = i.map((M) => ({
      ...M,
      depositTypeLabel: DepositTypeDict[M.depositType] || M.depositType,
      currencyLabel: CurrencyTypeDict[M.currency] || M.currency,
      capitalizationLabel: CapitalizationTypeDict[M.capitalization] || M.capitalization
    })), _ = {
      selectedRowKeys: E,
      onChange: (M, T) => {
        j(M), T.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(T.map((D) => p(D.id))), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => j([])
        });
      }
    }, R = async (M) => {
      try {
        await p(M), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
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
            onClick: () => h(true),
            style: {
              backgroundColor: "#cf1322",
              borderColor: "#cf1322"
            },
            children: "\u041D\u043E\u0432\u044B\u0439 \u0434\u0435\u043F\u043E\u0437\u0438\u0442"
          })
        }),
        jsxRuntimeExports.jsxs(ForwardTable, {
          dataSource: C,
          rowSelection: _,
          rowKey: (M) => M.id,
          bordered: true,
          scroll: {
            x: "max-content"
          },
          pagination: {
            pageSize: 10
          },
          onRow: (M) => ({
            onClick: (T) => {
              T.target.closest(".ant-table-selection-column") || w(M);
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
              title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
              dataIndex: "name"
            }, "name"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
              dataIndex: "depositTypeLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: M
              })
            }, "depositTypeLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: M
              })
            }, "currencyLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0438\u043D. \u0441\u0443\u043C\u043C\u0430",
              dataIndex: "minAmount"
            }, "minAmount"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0430\u043A\u0441. \u0441\u0443\u043C\u043C\u0430",
              dataIndex: "maxAmount"
            }, "maxAmount"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0421\u0440\u043E\u043A (\u043C\u0435\u0441)",
              dataIndex: "termInMonths"
            }, "termInMonths"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0421\u0442\u0430\u0432\u043A\u0430 %",
              dataIndex: "interestRate"
            }, "interestRate"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u043B\u0430\u0432\u0430\u044E\u0449\u0430\u044F \u0441\u0442\u0430\u0432\u043A\u0430",
              dataIndex: "interestRateVariable",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "interestRateVariable"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041A\u0430\u043F\u0438\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F",
              dataIndex: "capitalizationLabel",
              render: (M) => jsxRuntimeExports.jsx(Tag, {
                color: "purple",
                children: M
              })
            }, "capitalizationLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435",
              dataIndex: "replenishmentAllowed",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "replenishmentAllowed"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0427\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435",
              dataIndex: "partialWithdrawalAllowed",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "partialWithdrawalAllowed"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0410\u0432\u0442\u043E\u043F\u0440\u043E\u043B\u043E\u043D\u0433\u0430\u0446\u0438\u044F",
              dataIndex: "autoProlongation",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "autoProlongation"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0428\u0442\u0440\u0430\u0444 \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u043D\u044F\u0442\u0438\u044F",
              dataIndex: "earlyWithdrawalPenalty"
            }, "earlyWithdrawalPenalty"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0421\u0442\u0440\u0430\u0445\u043E\u0432\u0430\u043D\u0438\u0435",
              dataIndex: "insurance",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "insurance"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041E\u043D\u043B\u0430\u0439\u043D \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435",
              dataIndex: "onlineOpening",
              render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "onlineOpening"),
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
                      D.stopPropagation(), w(T);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0434\u0435\u043F\u043E\u0437\u0438\u0442?",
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
        jsxRuntimeExports.jsx(DepositForm, {
          open: m,
          onClose: () => {
            h(false), v(null);
          },
          onSubmit: S,
          initialValues: g || void 0,
          loading: A
        })
      ]
    });
  };
}
