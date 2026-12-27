// Recovered from the test release. Shared dependencies are bound once.
export default function bindCurrentAccountTable({
  AccountTypeDict,
  Button$2,
  CurrencyTypeDict,
  CurrentAccountForm,
  ForwardTable,
  Modal$2,
  Popconfirm,
  RefIcon$4,
  RefIcon$5,
  RefIcon$c,
  RefIcon$d,
  Space$1,
  Tag,
  jsxRuntimeExports,
  reactExports,
  staticMethods,
  useAccountStore
}) {
  return () => {
    const { accounts: i, fetchAccounts: u, createAccount: d, updateAccount: f, deleteAccount: p } = useAccountStore(), [m, h] = reactExports.useState(false), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState([]);
    reactExports.useEffect(() => {
      u();
    }, [
      u
    ]);
    const w = (D) => {
      staticMethods.open({
        content: D,
        type: "success",
        icon: jsxRuntimeExports.jsx(RefIcon$5, {}),
        duration: 3
      });
    }, S = (D) => {
      staticMethods.open({
        content: D,
        type: "error",
        icon: jsxRuntimeExports.jsx(RefIcon$4, {}),
        duration: 3
      });
    }, C = async (D) => {
      b(true);
      try {
        g ? (await f(g.id, D), w("\u0421\u0447\u0435\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D")) : (await d(D), w("\u0421\u0447\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch {
        S("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      } finally {
        b(false);
      }
    }, _ = (D) => {
      v(D), h(true);
    }, R = i.map((D) => ({
      ...D,
      accountTypeLabel: AccountTypeDict[D.accountType],
      currencyLabel: CurrencyTypeDict[D.currency]
    })), M = {
      selectedRowKeys: E,
      onChange: (D, O) => {
        j(D), O.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0447\u0451\u0442?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(O.map((q) => p(q.id))), staticMethods.success("\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0447\u0451\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => {
            j([]);
          }
        });
      }
    }, T = async (D) => {
      try {
        await p(D), staticMethods.success("\u0421\u0447\u0451\u0442 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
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
            children: "\u041D\u043E\u0432\u044B\u0439 \u0441\u0447\u0435\u0442"
          })
        }),
        jsxRuntimeExports.jsxs(ForwardTable, {
          dataSource: R,
          rowSelection: M,
          className: "red-pagination",
          rowKey: (D) => D.id,
          bordered: true,
          style: {
            width: "100%"
          },
          scroll: {
            x: "max-content"
          },
          onRow: (D) => ({
            onClick: (O) => {
              O.target.closest(".ant-table-selection-column") || _(D);
            }
          }),
          children: [
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "ID",
              dataIndex: "id"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "ID \u0411\u0430\u043D\u043A\u0430",
              dataIndex: "bankId"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0447\u0435\u0442\u0430",
              dataIndex: "name"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0422\u0438\u043F \u0441\u0447\u0435\u0442\u0430",
              dataIndex: "accountTypeLabel",
              render: (D) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: D
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (D) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: D
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041E\u0442\u043A\u0440\u044B\u0442\u0438\u0435",
              dataIndex: "openingFee"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0415\u0436\u0435\u043C\u0435\u0441\u044F\u0447\u043D\u0430\u044F",
              dataIndex: "monthlyFee"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041F\u0440\u043E\u0446\u0435\u043D\u0442",
              dataIndex: "interestOnBalance"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u041E\u0432\u0435\u0440\u0434\u0440\u0430\u0444\u0442",
              dataIndex: "overdraftAllowed",
              render: (D) => D ? jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: "\u0414\u0430"
              }) : jsxRuntimeExports.jsx(Tag, {
                color: "red",
                children: "\u041D\u0435\u0442"
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0421\u0442\u0430\u0432\u043A\u0430 \u043E\u0432\u0435\u0440\u0434\u0440\u0430\u0444\u0442\u0430",
              dataIndex: "overdraftRate"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u044B",
              dataIndex: "freeTransfersCount"
            }),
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
            }),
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
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0430\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
              dataIndex: "updateDate",
              render: (D) => D ? new Date(D).toLocaleString() : "-"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
              render: (D, O) => jsxRuntimeExports.jsxs(Space$1, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    icon: jsxRuntimeExports.jsx(RefIcon$c, {}),
                    onClick: (q) => {
                      q.stopPropagation(), _(O);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0447\u0451\u0442?",
                    okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                    okType: "danger",
                    onConfirm: async (q) => {
                      var _a;
                      (_a = q == null ? void 0 : q.stopPropagation) == null ? void 0 : _a.call(q), await T(O.id);
                    },
                    children: jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      icon: jsxRuntimeExports.jsx(RefIcon$d, {}),
                      onClick: (q) => q.stopPropagation()
                    })
                  })
                ]
              })
            }, "actions")
          ]
        }),
        jsxRuntimeExports.jsx(CurrentAccountForm, {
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
