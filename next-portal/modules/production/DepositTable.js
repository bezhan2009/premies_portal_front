// Recovered from the production release. Shared dependencies are bound once.
export default function bindDepositTable({
  Button$2,
  CapitalizationTypeDict,
  CurrencyTypeDict,
  DepositForm,
  DepositTypeDict,
  ForwardTable,
  Modal$2,
  Popconfirm,
  RefIcon$g,
  RefIcon$h,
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
    const w = (D) => {
      v(D), h(true);
    }, S = async (D) => {
      b(true);
      try {
        g ? (await f(g.id, D), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D")) : (await d(D), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch {
        staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      } finally {
        b(false);
      }
    }, C = i.map((D) => ({
      ...D,
      depositTypeLabel: DepositTypeDict[D.depositType] || D.depositType,
      currencyLabel: CurrencyTypeDict[D.currency] || D.currency,
      capitalizationLabel: CapitalizationTypeDict[D.capitalization] || D.capitalization
    })), _ = {
      selectedRowKeys: E,
      onChange: (D, T) => {
        j(D), T.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(T.map((O) => p(O.id))), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => j([])
        });
      }
    }, R = async (D) => {
      try {
        await p(D), staticMethods.success("\u0414\u0435\u043F\u043E\u0437\u0438\u0442 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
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
          rowKey: (D) => D.id,
          bordered: true,
          scroll: {
            x: "max-content"
          },
          pagination: {
            pageSize: 10
          },
          onRow: (D) => ({
            onClick: (T) => {
              T.target.closest(".ant-table-selection-column") || w(D);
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
              render: (D) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: D
              })
            }, "depositTypeLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (D) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: D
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => jsxRuntimeExports.jsx(Tag, {
                color: "purple",
                children: D
              })
            }, "capitalizationLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435",
              dataIndex: "replenishmentAllowed",
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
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
              render: (D) => new Date(D).toLocaleString()
            }, "updateDate"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
              render: (D, T) => jsxRuntimeExports.jsxs(Space$1, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    icon: jsxRuntimeExports.jsx(RefIcon$g, {}),
                    onClick: (O) => {
                      O.stopPropagation(), w(T);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0434\u0435\u043F\u043E\u0437\u0438\u0442?",
                    okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                    okType: "danger",
                    onConfirm: async (O) => {
                      var _a;
                      (_a = O == null ? void 0 : O.stopPropagation) == null ? void 0 : _a.call(O), await R(T.id);
                    },
                    children: jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      icon: jsxRuntimeExports.jsx(RefIcon$h, {}),
                      onClick: (O) => O.stopPropagation()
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
