// Recovered from the production release. Shared dependencies are bound once.
export default function bindCardTable({
  Alert,
  Button$2,
  CardForm,
  CardTypeDict,
  CurrencyTypeDict,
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
  useCardStore
}) {
  return () => {
    const { cards: i, loading: u, error: d, fetchCards: f, createCard: p, updateCard: m, deleteCard: h } = useCardStore(), [g, v] = reactExports.useState(false), [A, b] = reactExports.useState(null), [E, j] = reactExports.useState(false), [w, S] = reactExports.useState([]);
    reactExports.useEffect(() => {
      f();
    }, [
      f
    ]);
    const C = () => {
      b(null), v(true);
    }, _ = (M) => {
      b(M), v(true);
    }, R = async (M) => {
      j(true);
      try {
        A ? (await m(A.id, M), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430")) : (await p(M), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430")), await f(), v(false), b(null);
      } catch (H) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438/\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u043A\u0430\u0440\u0442\u044B:", H), staticMethods.error(H.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443");
      } finally {
        j(false);
      }
    }, D = i.map((M) => ({
      ...M,
      cardTypeLabel: CardTypeDict[M.cardType] || M.cardType,
      currencyLabel: CurrencyTypeDict[M.currency] ?? "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E"
    })), T = {
      selectedRowKeys: w,
      onChange: (M, H) => {
        S(M), H.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(H.map((Y) => h(Y.id))), staticMethods.success("\u041A\u0430\u0440\u0442\u044B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), S([]), f();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => {
            S([]);
          }
        });
      }
    }, O = async (M) => {
      try {
        await h(M), staticMethods.success("\u041A\u0430\u0440\u0442\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430"), f();
      } catch (H) {
        console.error(H), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F");
      }
    };
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        d && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          message: d,
          style: {
            marginBottom: 16
          }
        }),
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
            onClick: C,
            children: "\u041D\u043E\u0432\u0430\u044F \u043A\u0430\u0440\u0442\u0430"
          })
        }),
        jsxRuntimeExports.jsx("div", {
          className: "custom-scroll",
          children: jsxRuntimeExports.jsxs(ForwardTable, {
            loading: u,
            rowSelection: T,
            className: "red-pagination",
            dataSource: D,
            rowKey: (M) => M.id,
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
            onRow: (M) => ({
              onClick: (H) => {
                H.target.closest(".ant-table-selection-column") || _(M);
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
                render: (M) => jsxRuntimeExports.jsx(Tag, {
                  color: "blue",
                  children: M
                })
              }, "cardTypeLabel"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u041F\u043B\u0430\u0442\u0451\u0436\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",
                dataIndex: "paymentSystem",
                render: (M) => jsxRuntimeExports.jsx(Tag, {
                  color: "yellow",
                  children: M
                })
              }, "paymentSystem"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0412\u0430\u043B\u044E\u0442\u0430",
                dataIndex: "currencyLabel",
                render: (M) => jsxRuntimeExports.jsx(Tag, {
                  color: "green",
                  children: M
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
                render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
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
                render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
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
                render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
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
                render: (M) => M ? jsxRuntimeExports.jsx(Tag, {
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
                render: (M) => new Date(M).toLocaleString()
              }, "updateDate"),
              jsxRuntimeExports.jsx(ForwardTable.Column, {
                title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
                render: (M, H) => jsxRuntimeExports.jsxs(Space$1, {
                  children: [
                    jsxRuntimeExports.jsx(Button$2, {
                      type: "primary",
                      icon: jsxRuntimeExports.jsx(RefIcon$g, {}),
                      onClick: (Y) => {
                        Y.stopPropagation(), _(H);
                      }
                    }),
                    jsxRuntimeExports.jsx(Popconfirm, {
                      title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443?",
                      okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                      cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                      okType: "danger",
                      onConfirm: async (Y) => {
                        var _a;
                        (_a = Y == null ? void 0 : Y.stopPropagation) == null ? void 0 : _a.call(Y), await O(H.id);
                      },
                      children: jsxRuntimeExports.jsx(Button$2, {
                        danger: true,
                        icon: jsxRuntimeExports.jsx(RefIcon$h, {}),
                        onClick: (Y) => Y.stopPropagation()
                      })
                    })
                  ]
                })
              }, "actions")
            ]
          })
        }),
        jsxRuntimeExports.jsx(CardForm, {
          open: g,
          onClose: () => {
            v(false), b(null);
          },
          onSubmit: R,
          initialValues: A || void 0,
          loading: E
        })
      ]
    });
  };
}
