// Recovered from the production release. Shared dependencies are bound once.
export default function bindCreditTable({
  Button$2,
  CreditForm,
  CurrencyTypeDict,
  ForwardTable,
  LoanTypeDict,
  Modal$2,
  Popconfirm,
  RefIcon$g,
  RefIcon$h,
  Space$1,
  Tag,
  jsxRuntimeExports,
  reactExports,
  staticMethods,
  useCreditStore
}) {
  return () => {
    const { credits: i, fetchCredits: u, createCredit: d, updateCredit: f, deleteCredit: p } = useCreditStore(), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState([]);
    reactExports.useEffect(() => {
      u().catch((T) => {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432:", T), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442\u044B");
      });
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
        g ? (await f(g.id, T), staticMethods.success("\u041A\u0440\u0435\u0434\u0438\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D")) : (await d(T), staticMethods.success("\u041A\u0440\u0435\u0434\u0438\u0442 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch (O) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043A\u0440\u0435\u0434\u0438\u0442\u0430:", O), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442");
      } finally {
        b(false);
      }
    }, _ = i.map((T) => ({
      ...T,
      loanTypeLabel: LoanTypeDict[T.loanType],
      currencyLabel: CurrencyTypeDict[T.currency],
      documentsArray: T.documentsRequired || []
    })), R = {
      selectedRowKeys: E,
      onChange: (T, O) => {
        j(T), O.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u044B?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(O.map((M) => p(M.id))), staticMethods.success("\u041A\u0440\u0435\u0434\u0438\u0442\u044B \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => {
            j([]);
          }
        });
      }
    }, D = async (T) => {
      try {
        await p(T), staticMethods.success("\u041A\u0440\u0435\u0434\u0438\u0442 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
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
            onClick: w,
            style: {
              backgroundColor: "#cf1322",
              borderColor: "#cf1322"
            },
            children: "\u041D\u043E\u0432\u044B\u0439 \u043A\u0440\u0435\u0434\u0438\u0442"
          })
        }),
        jsxRuntimeExports.jsxs(ForwardTable, {
          dataSource: _,
          rowKey: "id",
          rowSelection: R,
          bordered: true,
          scroll: {
            x: "max-content"
          },
          pagination: {
            pageSize: 10
          },
          onRow: (T) => ({
            onClick: (O) => {
              O.target.closest(".ant-table-selection-column") || S(T);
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
              title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u0430",
              dataIndex: "name"
            }, "name"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0422\u0438\u043F \u043A\u0440\u0435\u0434\u0438\u0442\u0430",
              dataIndex: "loanTypeLabel",
              render: (T) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: T
              })
            }, "loanTypeLabel"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (T) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: T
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
              title: "\u041C\u0438\u043D. \u0441\u0440\u043E\u043A",
              dataIndex: "minTermInMonths"
            }, "minTermInMonths"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0430\u043A\u0441. \u0441\u0440\u043E\u043A",
              dataIndex: "maxTermInMonths"
            }, "maxTermInMonths"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u0440\u043E\u0446\u0435\u043D\u0442 \u043E\u0442",
              dataIndex: "interestRateFrom"
            }, "interestRateFrom"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u0440\u043E\u0446\u0435\u043D\u0442 \u0434\u043E",
              dataIndex: "interestRateTo"
            }, "interestRateTo"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u042D\u0444\u0444. \u0441\u0442\u0430\u0432\u043A\u0430 \u043E\u0442",
              dataIndex: "effectiveRateFrom"
            }, "effectiveRateFrom"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u042D\u0444\u0444. \u0441\u0442\u0430\u0432\u043A\u0430 \u0434\u043E",
              dataIndex: "effectiveRateTo"
            }, "effectiveRateTo"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041B\u044C\u0433\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",
              dataIndex: "gracePeriodMonths"
            }, "gracePeriodMonths"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041A\u043E\u043C\u0438\u0441\u0441\u0438\u044F \u0437\u0430 \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E\u0435 \u043F\u043E\u0433\u0430\u0448\u0435\u043D\u0438\u0435",
              dataIndex: "earlyRepaymentFee"
            }, "earlyRepaymentFee"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0421\u0440\u043E\u043A \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0437\u0430\u044F\u0432\u043A\u0438",
              dataIndex: "applicationProcessingTime"
            }, "applicationProcessingTime"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0438\u043D. \u0432\u043E\u0437\u0440\u0430\u0441\u0442",
              dataIndex: "ageMin"
            }, "ageMin"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041C\u0430\u043A\u0441. \u0432\u043E\u0437\u0440\u0430\u0441\u0442",
              dataIndex: "ageMax"
            }, "ageMax"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u043E\u0445\u043E\u0434",
              dataIndex: "incomeRequirement"
            }, "incomeRequirement"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",
              dataIndex: "documentsArray",
              render: (T) => T.length ? T.map((O, M) => jsxRuntimeExports.jsx(Tag, {
                color: "cyan",
                children: O
              }, M)) : null
            }, "documentsArray"),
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
              title: "\u0410\u043A\u0442\u0438\u0432\u0435\u043D",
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
              title: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0437\u0430\u043B\u043E\u0433",
              dataIndex: "collateralRequired",
              render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "collateralRequired"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430",
              dataIndex: "insuranceRequired",
              render: (T) => T ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }, "insuranceRequired"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
              dataIndex: "updateDate",
              render: (T) => T ? new Date(T).toLocaleString() : "-"
            }, "updateDate"),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
              render: (T, O) => jsxRuntimeExports.jsxs(Space$1, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    icon: jsxRuntimeExports.jsx(RefIcon$g, {}),
                    onClick: (M) => {
                      M.stopPropagation(), S(O);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442?",
                    okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                    okType: "danger",
                    onConfirm: async (M) => {
                      var _a;
                      (_a = M == null ? void 0 : M.stopPropagation) == null ? void 0 : _a.call(M), await D(O.id);
                    },
                    children: jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      icon: jsxRuntimeExports.jsx(RefIcon$h, {}),
                      onClick: (M) => M.stopPropagation()
                    })
                  })
                ]
              })
            }, "actions")
          ]
        }),
        jsxRuntimeExports.jsx(CreditForm, {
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
