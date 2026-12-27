// Recovered from the production release. Shared dependencies are bound once.
export default function bindCurrentAccountTable({
  AccountTypeDict,
  Button$2,
  CurrencyTypeDict,
  CurrentAccountForm,
  ForwardTable,
  Modal$2,
  Popconfirm,
  RefIcon$8,
  RefIcon$9,
  RefIcon$g,
  RefIcon$h,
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
    const w = (O) => {
      staticMethods.open({
        content: O,
        type: "success",
        icon: jsxRuntimeExports.jsx(RefIcon$9, {}),
        duration: 3
      });
    }, S = (O) => {
      staticMethods.open({
        content: O,
        type: "error",
        icon: jsxRuntimeExports.jsx(RefIcon$8, {}),
        duration: 3
      });
    }, C = async (O) => {
      b(true);
      try {
        g ? (await f(g.id, O), w("\u0421\u0447\u0435\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D")) : (await d(O), w("\u0421\u0447\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u043D")), await u(), h(false), v(null);
      } catch {
        S("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F");
      } finally {
        b(false);
      }
    }, _ = (O) => {
      v(O), h(true);
    }, R = i.map((O) => ({
      ...O,
      accountTypeLabel: AccountTypeDict[O.accountType],
      currencyLabel: CurrencyTypeDict[O.currency]
    })), D = {
      selectedRowKeys: E,
      onChange: (O, M) => {
        j(O), M.length > 0 && Modal$2.confirm({
          title: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F",
          content: "\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0447\u0451\u0442?",
          okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
          okType: "danger",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: async () => {
            try {
              await Promise.all(M.map((H) => p(H.id))), staticMethods.success("\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0447\u0451\u0442 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0443\u0434\u0430\u043B\u0435\u043D\u044B"), j([]), u();
            } catch {
              staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0438");
            }
          },
          onCancel: () => {
            j([]);
          }
        });
      }
    }, T = async (O) => {
      try {
        await p(O), staticMethods.success("\u0421\u0447\u0451\u0442 \u0443\u0434\u0430\u043B\u0451\u043D"), u();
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
          rowSelection: D,
          className: "red-pagination",
          rowKey: (O) => O.id,
          bordered: true,
          style: {
            width: "100%"
          },
          scroll: {
            x: "max-content"
          },
          onRow: (O) => ({
            onClick: (M) => {
              M.target.closest(".ant-table-selection-column") || _(O);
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
              render: (O) => jsxRuntimeExports.jsx(Tag, {
                color: "blue",
                children: O
              })
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0412\u0430\u043B\u044E\u0442\u0430",
              dataIndex: "currencyLabel",
              render: (O) => jsxRuntimeExports.jsx(Tag, {
                color: "green",
                children: O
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
              render: (O) => O ? jsxRuntimeExports.jsx(Tag, {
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
              render: (O) => O ? jsxRuntimeExports.jsx(Tag, {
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
              render: (O) => O ? jsxRuntimeExports.jsx(Tag, {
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
              render: (O) => O ? new Date(O).toLocaleString() : "-"
            }),
            jsxRuntimeExports.jsx(ForwardTable.Column, {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
              render: (O, M) => jsxRuntimeExports.jsxs(Space$1, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    icon: jsxRuntimeExports.jsx(RefIcon$g, {}),
                    onClick: (H) => {
                      H.stopPropagation(), _(M);
                    }
                  }),
                  jsxRuntimeExports.jsx(Popconfirm, {
                    title: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0447\u0451\u0442?",
                    okText: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
                    cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
                    okType: "danger",
                    onConfirm: async (H) => {
                      var _a;
                      (_a = H == null ? void 0 : H.stopPropagation) == null ? void 0 : _a.call(H), await T(M.id);
                    },
                    children: jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      icon: jsxRuntimeExports.jsx(RefIcon$h, {}),
                      onClick: (H) => H.stopPropagation()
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
