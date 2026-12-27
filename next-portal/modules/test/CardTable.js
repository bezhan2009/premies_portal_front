// Recovered from the test release. Shared dependencies are bound once.
export default function bindCardTable({
  Button$2,
  CardForm,
  CardTypeDict,
  CurrencyTypeDict,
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
  useCardStore
}) {
  return () => {
    const { cards: i, fetchCards: u, createCard: d, updateCard: f, deleteCard: p } = useCardStore(), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState([]);
    reactExports.useEffect(() => {
      u();
    }, [
      u
    ]);
    const w = () => {
      v(null), h(true);
    }, S = (T) => {
      v(T), h(true);
    }, C = async (T) => {
      b(true);
      try {
        g ? (await f(g.id, T), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430")) : (await d(T), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430")), await u(), h(false), v(null);
      } catch (D) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438/\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u043A\u0430\u0440\u0442\u044B:", D), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443");
      } finally {
        b(false);
      }
    }, _ = i.map((T) => ({
      ...T,
      cardTypeLabel: CardTypeDict[T.cardType] || T.cardType,
      currencyLabel: CurrencyTypeDict[T.currency] ?? "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E"
    })), R = {
      selectedRowKeys: E,
      onChange: (T, D) => {
        j(T), D.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(D.map((O) => p(O.id))), staticMethods.success("\u041A\u0430\u0440\u0442\u044B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => {
            j([]);
          }
        });
      }
    }, M = async (T) => {
      try {
        await p(T), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), u();
      } catch (D) {
        console.error(D), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F");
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
            onClick: w,
            children: "\u041D\u043E\u0432\u0430\u044F \u043A\u0430\u0440\u0442\u0430"
          })
        }),
        jsxRuntimeExports.jsx("div", {
          className: "custom-scroll",
          children: jsxRuntimeExports.jsxs(ForwardTable, {
            rowSelection: R,
            className: "red-pagination",
            dataSource: _,
            rowKey: (T) => T.id,
            bordered: true,
            style: {
              width: "100%"
            },
            pagination: {
              pageSize: 10
            },
            scroll: {
              x: "max-content"
            },
            onRow: (T) => ({
              onClick: (D) => {
                D.target.closest(".ant-table-selection-column") || S(T);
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
                title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u044B",
                dataIndex: "name"
              }, "name"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0422\u0438\u043F \u043A\u0430\u0440\u0442\u044B",
                dataIndex: "cardTypeLabel",
                render: (T) => jsxRuntimeExports.jsx(Tag, {
                  color: "blue",
                  children: T
                })
              }, "cardTypeLabel"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041F\u043B\u0430\u0442\u0451\u0436\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
                dataIndex: "paymentSystem",
                render: (T) => jsxRuntimeExports.jsx(Tag, {
                  color: "yellow",
                  children: T
                })
              }, "paymentSystem"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0412\u0430\u043B\u044E\u0442\u0430",
                dataIndex: "currencyLabel",
                render: (T) => jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: T
                })
              }, "currencyLabel"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0432\u044B\u043F\u0443\u0441\u043A\u0430",
                dataIndex: "issuanceFee"
              }, "issuanceFee"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0413\u043E\u0434\u043E\u0432\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F",
                dataIndex: "annualFee"
              }, "annualFee"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u043D\u044F\u0442\u0438\u0435 (\u0441\u0432\u043E\u0439 ATM)",
                dataIndex: "withdrawalFeeOwnAtm"
              }, "withdrawalFeeOwnAtm"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u043D\u044F\u0442\u0438\u0435 (\u0434\u0440\u0443\u0433\u043E\u0439 \u0431\u0430\u043D\u043A)",
                dataIndex: "withdrawalFeeOtherAtm"
              }, "withdrawalFeeOtherAtm"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u043D\u044F\u0442\u0438\u0435 (\u0437\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u0435\u0439)",
                dataIndex: "withdrawalFeeInterAtm"
              }, "withdrawalFeeInterAtm"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041F\u0435\u0440\u0435\u0432\u043E\u0434",
                dataIndex: "transferFee"
              }, "transferFee"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "SMS \u0438\u043D\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
                dataIndex: "smsInformingFee"
              }, "smsInformingFee"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0438\u043D. \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442",
                dataIndex: "creditLimitMin"
              }, "creditLimitMin"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0430\u043A\u0441. \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442",
                dataIndex: "creditLimitMax"
              }, "creditLimitMax"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041F\u0440\u043E\u0446\u0435\u043D\u0442 \u043D\u0430 \u043E\u0441\u0442\u0430\u0442\u043E\u043A",
                dataIndex: "interestOnBalance"
              }, "interestOnBalance"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041B\u044C\u0433\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434 (\u0434\u043D\u0438)",
                dataIndex: "gracePeriodDays"
              }, "gracePeriodDays"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 \u043A\u0435\u0448\u0431\u044D\u043A\u0430",
                dataIndex: "cashbackCategories"
              }, "cashbackCategories"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041E\u043D\u043B\u0430\u0439\u043D \u0437\u0430\u044F\u0432\u043A\u0430",
                dataIndex: "onlineApplication",
                render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: "\u0414\u0430"
                }) : jsxRuntimeExports.jsx(Tag, {
                  color: "red",
                  children: "\u041D\u0435\u0442"
                })
              }, "onlineApplication"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430",
                dataIndex: "deliveryAvailable",
                render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: "\u0414\u0430"
                }) : jsxRuntimeExports.jsx(Tag, {
                  color: "red",
                  children: "\u041D\u0435\u0442"
                })
              }, "deliveryAvailable"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041D\u0430\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u043B\u0438\u043C\u0438\u0442\u044B",
                dataIndex: "customizableLimits",
                render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: "\u0414\u0430"
                }) : jsxRuntimeExports.jsx(Tag, {
                  color: "red",
                  children: "\u041D\u0435\u0442"
                })
              }, "customizableLimits"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0410\u043A\u0442\u0438\u0432\u043D\u0430",
                dataIndex: "isActive",
                render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: "\u0414\u0430"
                }) : jsxRuntimeExports.jsx(Tag, {
                  color: "red",
                  children: "\u041D\u0435\u0442"
                })
              }, "isActive"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0441\u0432\u043E\u0439 ATM",
                dataIndex: "dailyCashWithdrawalOwnAtmLimit"
              }, "dailyCashWithdrawalOwnAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u0431\u0430\u043D\u043A",
                dataIndex: "dailyCashWithdrawalDomesticOtherAtmLimit"
              }, "dailyCashWithdrawalDomesticOtherAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0437\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u0435\u0439",
                dataIndex: "dailyCashWithdrawalAbroadAtmLimit"
              }, "dailyCashWithdrawalAbroadAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0441\u0432\u043E\u0439 ATM",
                dataIndex: "monthlyCashWithdrawalOwnAtmLimit"
              }, "monthlyCashWithdrawalOwnAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u0431\u0430\u043D\u043A",
                dataIndex: "monthlyCashWithdrawalDomesticOtherAtmLimit"
              }, "monthlyCashWithdrawalDomesticOtherAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u043E\u0435 \u0441\u043D\u044F\u0442\u0438\u0435 \u0437\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u0435\u0439",
                dataIndex: "monthlyCashWithdrawalAbroadAtmLimit"
              }, "monthlyCashWithdrawalAbroadAtmLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 (\u0434\u043E\u043C.)",
                dataIndex: "dailyPosPurchaseDomesticLimit"
              }, "dailyPosPurchaseDomesticLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 (\u0437\u0430\u0440.)",
                dataIndex: "dailyPosPurchaseAbroadLimit"
              }, "dailyPosPurchaseAbroadLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 (\u0434\u043E\u043C.)",
                dataIndex: "monthlyPosPurchaseDomesticLimit"
              }, "monthlyPosPurchaseDomesticLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 (\u0437\u0430\u0440.)",
                dataIndex: "monthlyPosPurchaseAbroadLimit"
              }, "monthlyPosPurchaseAbroadLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043E\u043D\u043B\u0430\u0439\u043D",
                dataIndex: "dailyOnlinePurchaseLimit"
              }, "dailyOnlinePurchaseLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043E\u043D\u043B\u0430\u0439\u043D",
                dataIndex: "monthlyOnlinePurchaseLimit"
              }, "monthlyOnlinePurchaseLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0421\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u0442\u0440\u0430\u0442\u044B",
                dataIndex: "dailyTotalSpendingLimit"
              }, "dailyTotalSpendingLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041C\u0435\u0441\u044F\u0447\u043D\u044B\u0435 \u0442\u0440\u0430\u0442\u044B",
                dataIndex: "monthlyTotalSpendingLimit"
              }, "monthlyTotalSpendingLimit"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
                dataIndex: "updateDate",
                render: (T) => new Date(T).toLocaleString()
              }, "updateDate"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
                render: (T, D) => jsxRuntimeExports.jsxs(Space$1, {
                  children: [
                    jsxRuntimeExports.jsx(Button$2, {
                      type: "primary",
                      icon: jsxRuntimeExports.jsx(RefIcon$c, {}),
                      onClick: (O) => {
                        O.stopPropagation(), S(D);
                      }
                    }),
                    jsxRuntimeExports.jsx(Popconfirm, {
                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443?",
                      okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                      cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                      okType: "danger",
                      onConfirm: async (O) => {
                        var _a;
                        (_a = O == null ? void 0 : O.stopPropagation) == null ? void 0 : _a.call(O), await M(D.id);
                      },
                      children: jsxRuntimeExports.jsx(Button$2, {
                        danger: true,
                        icon: jsxRuntimeExports.jsx(RefIcon$d, {}),
                        onClick: (O) => O.stopPropagation()
                      })
                    })
                  ]
                })
              }, "actions")
            ]
          })
        }),
        jsxRuntimeExports.jsx(CardForm, {
          open: m,
          onClose: () => {
            h(false), v(null);
          },
          onSubmit: C,
          initialValues: g || void 0,
          loading: A
        })
      ]
    });
  };
}
