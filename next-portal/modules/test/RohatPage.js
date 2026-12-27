// Recovered from the test release. Shared dependencies are bound once.
export default function bindRohatPage({
  Alert,
  Archive,
  Button$2,
  Card,
  CreateRohatModal,
  CreditCard,
  Empty,
  Eye,
  Form$1,
  ForwardTable,
  Input$1,
  Modal$2,
  Pencil,
  Plus$1,
  Popconfirm,
  RefreshCw,
  RequiredField,
  RohatDetailsModal,
  STATUS_META,
  Search$1,
  Space$1,
  Tag,
  Text$5,
  Title$4,
  apiError,
  getRowId,
  jsxRuntimeExports,
  maskIdentifier,
  moneyColumn,
  parseDirhamAmount,
  reactExports,
  rohatApi,
  splitValues,
  staticMethods
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState(null), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(null), [M, T] = reactExports.useState([]), [D, O] = reactExports.useState(false), [q] = Form$1.useForm(), [Y] = Form$1.useForm(), te = reactExports.useCallback(async () => {
      f(true);
      try {
        u(await rohatApi.getProducts({
          archived: p
        }));
      } catch (se) {
        console.error("Failed to load Rohat products:", se), staticMethods.error(apiError(se, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B \u0420\u043E\u0445\u0430\u0442"));
      } finally {
        f(false);
      }
    }, [
      p
    ]);
    reactExports.useEffect(() => {
      te();
    }, [
      te
    ]);
    const ne = reactExports.useMemo(() => {
      const se = h.trim().toLocaleLowerCase("ru-RU");
      return se ? i.filter((oe) => [
        oe.absClientId,
        oe.clientFullName,
        oe.cardId,
        oe.cardNumberMask
      ].some((pe) => String(pe || "").toLocaleLowerCase("ru-RU").includes(se))) : i;
    }, [
      i,
      h
    ]), le = async () => {
      let se;
      try {
        se = await q.validateFields();
      } catch {
        return;
      }
      const oe = parseDirhamAmount(se.limit);
      if (oe === null || oe <= 0) {
        q.setFields([
          {
            name: "limit",
            errors: [
              "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u0432 \u0434\u0438\u0440\u0445\u0430\u043C\u0430\u0445"
            ]
          }
        ]);
        return;
      }
      E(true);
      try {
        await rohatApi.createProduct({
          absClientId: se.absClientId.trim(),
          clientFullName: se.clientFullName.trim(),
          cardId: se.cardId.trim(),
          currency: se.currency.trim(),
          expDate: se.expDate.trim(),
          limitAccountNumber: se.limitAccountNumber.trim(),
          limitMinor: oe,
          linkedCards: splitValues(se.linkedCards),
          linkedAccounts: splitValues(se.linkedAccounts),
          commissionDebitAccount: se.commissionDebitAccount.trim(),
          commissionDebitInn: se.commissionDebitInn.trim(),
          commissionDebitName: se.commissionDebitName.trim(),
          commissionCreditAccount: se.commissionCreditAccount.trim(),
          commissionCreditInn: se.commissionCreditInn.trim(),
          commissionCreditName: se.commissionCreditName.trim()
        }), staticMethods.success("\u0420\u043E\u0445\u0430\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D, \u043B\u0438\u043C\u0438\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u0447\u0435\u0440\u0435\u0437 ChangeExceedLimit"), A(false), q.resetFields(), await te();
      } catch (pe) {
        console.error("Failed to create Rohat product:", pe), staticMethods.error(apiError(pe, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0420\u043E\u0445\u0430\u0442"));
      } finally {
        E(false);
      }
    }, ce = (se) => {
      w(se), Y.setFieldsValue({
        limit: String(se.limitMinor || ""),
        limitAccountNumber: se.limitAccountNumber || ""
      });
    }, fe = async () => {
      let se;
      try {
        se = await Y.validateFields();
      } catch {
        return;
      }
      const oe = parseDirhamAmount(se.limit);
      if (oe === null || oe <= 0) {
        Y.setFields([
          {
            name: "limit",
            errors: [
              "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u0432 \u0434\u0438\u0440\u0445\u0430\u043C\u0430\u0445"
            ]
          }
        ]);
        return;
      }
      C(true);
      try {
        await rohatApi.changeLimit(getRowId(j), oe, se.limitAccountNumber.trim()), staticMethods.success("\u041B\u0438\u043C\u0438\u0442 \u0420\u043E\u0445\u0430\u0442 \u0438\u0437\u043C\u0435\u043D\u0451\u043D"), w(null), Y.resetFields(), await te();
      } catch (pe) {
        console.error("Failed to change Rohat limit:", pe), staticMethods.error(apiError(pe, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442"));
      } finally {
        C(false);
      }
    }, ue = async (se) => {
      try {
        await rohatApi.closeProduct(getRowId(se)), staticMethods.success("\u0420\u043E\u0445\u0430\u0442 \u0437\u0430\u043A\u0440\u044B\u0442 \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0451\u043D \u0432 \u0430\u0440\u0445\u0438\u0432"), await te();
      } catch (oe) {
        console.error("Failed to close Rohat product:", oe), staticMethods.error(apiError(oe, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0420\u043E\u0445\u0430\u0442"));
      }
    }, ge = async (se) => {
      R(se), T([]), O(true);
      try {
        T(await rohatApi.getHistory(getRowId(se)));
      } catch (oe) {
        console.error("Failed to load Rohat history:", oe), staticMethods.error(apiError(oe, "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E"));
      } finally {
        O(false);
      }
    }, me = [
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442",
        key: "client",
        fixed: "left",
        width: 230,
        render: (se, oe) => jsxRuntimeExports.jsxs("div", {
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "rohat-page__client-name",
              children: oe.clientFullName
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "rohat-page__secondary",
              children: [
                "\u0410\u0411\u0421: ",
                oe.absClientId
              ]
            })
          ]
        })
      },
      {
        title: "\u041A\u0430\u0440\u0442\u0430 \u0420\u043E\u0445\u0430\u0442",
        key: "card",
        width: 180,
        render: (se, oe) => oe.cardNumberMask || maskIdentifier(oe.cardId)
      },
      moneyColumn("\u0421\u0443\u043C\u043C\u0430 \u0420\u043E\u0445\u0430\u0442\u0430 (exceedLimit)", "limitMinor"),
      moneyColumn("\u0417\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C", "debtMinor", (se) => se > 0 && "danger"),
      moneyColumn("\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F", "calculatedCommissionMinor"),
      moneyColumn("\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F", "accruedCommissionMinor", (se) => se > 0 && "warning"),
      {
        title: "\u041B\u044C\u0433\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",
        dataIndex: "graceDaysRemaining",
        key: "graceDaysRemaining",
        align: "center",
        width: 145,
        render: (se, oe) => Number(oe.debtMinor) > 0 ? `${se || 0} \u0434\u043D.` : "\u2014"
      },
      moneyColumn("\u0411\u0430\u043B\u0430\u043D\u0441 \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "clientBalanceMinor", (se) => se > 0 && "success"),
      {
        title: "\u041F\u0435\u0440\u0438\u043E\u0434 \u0437\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u0438",
        dataIndex: "debtDays",
        key: "debtDays",
        align: "center",
        width: 170,
        render: (se, oe) => Number(oe.debtMinor) > 0 ? `${se || 0} / 30` : "\u2014"
      },
      moneyColumn("\u041F\u0440\u043E\u0441\u0440\u043E\u0447\u0435\u043D\u043D\u0430\u044F \u0437\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C", "overduePenaltyMinor", (se) => se > 0 && "danger"),
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        align: "center",
        width: 130,
        render: (se) => {
          const oe = STATUS_META[se] || {
            label: se || "\u2014",
            color: "default"
          };
          return jsxRuntimeExports.jsx(Tag, {
            color: oe.color,
            children: oe.label
          });
        }
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        fixed: "right",
        width: 290,
        render: (se, oe) => jsxRuntimeExports.jsxs(Space$1, {
          size: 4,
          wrap: true,
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              type: "text",
              icon: jsxRuntimeExports.jsx(Eye, {
                size: 16
              }),
              onClick: () => ge(oe),
              children: "\u0414\u0435\u0442\u0430\u043B\u0438"
            }),
            !p && jsxRuntimeExports.jsx(Button$2, {
              type: "text",
              icon: jsxRuntimeExports.jsx(Pencil, {
                size: 16
              }),
              onClick: () => ce(oe),
              children: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442"
            }),
            !p && Number(oe.debtMinor) === 0 && jsxRuntimeExports.jsx(Popconfirm, {
              title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0420\u043E\u0445\u0430\u0442?",
              description: "\u0417\u0430\u043F\u0438\u0441\u044C \u0431\u0443\u0434\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u0432 \u0430\u0440\u0445\u0438\u0432\u0435.",
              okText: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
              cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
              onConfirm: () => ue(oe),
              children: jsxRuntimeExports.jsx(Button$2, {
                type: "text",
                danger: true,
                children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0420\u043E\u0445\u0430\u0442"
              })
            })
          ]
        })
      }
    ];
    return jsxRuntimeExports.jsxs("div", {
      className: "rohat-page",
      children: [
        jsxRuntimeExports.jsxs("div", {
          className: "rohat-page__header",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Title$4, {
                  level: 3,
                  className: "rohat-page__title",
                  children: jsxRuntimeExports.jsxs(Space$1, {
                    children: [
                      jsxRuntimeExports.jsx(CreditCard, {
                        size: 24
                      }),
                      "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0420\u043E\u0445\u0430\u0442"
                    ]
                  })
                }),
                jsxRuntimeExports.jsx(Text$5, {
                  type: "secondary",
                  className: "rohat-page__subtitle",
                  children: "\u041B\u0438\u043C\u0438\u0442\u044B, \u0437\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u044C, \u043B\u044C\u0433\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434 \u0438 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0435 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0438"
                })
              ]
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              wrap: true,
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  icon: jsxRuntimeExports.jsx(Archive, {
                    size: 16
                  }),
                  onClick: () => m((se) => !se),
                  children: p ? "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0420\u043E\u0445\u0430\u0442\u044B" : "\u0410\u0440\u0445\u0438\u0432"
                }),
                !p && jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  icon: jsxRuntimeExports.jsx(Plus$1, {
                    size: 16
                  }),
                  onClick: () => A(true),
                  children: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0420\u043E\u0445\u0430\u0442"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Card, {
          children: jsxRuntimeExports.jsxs("div", {
            className: "rohat-page__toolbar",
            children: [
              jsxRuntimeExports.jsx(Input$1, {
                className: "rohat-page__search",
                allowClear: true,
                prefix: jsxRuntimeExports.jsx(Search$1, {
                  size: 16
                }),
                placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u0443, ID \u043A\u0430\u0440\u0442\u044B \u0438\u043B\u0438 \u043C\u0430\u0441\u043A\u0435",
                value: h,
                onChange: (se) => g(se.target.value)
              }),
              jsxRuntimeExports.jsx(Button$2, {
                icon: jsxRuntimeExports.jsx(RefreshCw, {
                  size: 16
                }),
                loading: d,
                onClick: te,
                children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Card, {
          styles: {
            body: {
              padding: 0
            }
          },
          children: jsxRuntimeExports.jsx(ForwardTable, {
            rowKey: getRowId,
            columns: me,
            dataSource: ne,
            loading: d,
            scroll: {
              x: 2380
            },
            sticky: true,
            pagination: {
              pageSize: 20,
              showSizeChanger: true,
              showTotal: (se) => `\u0412\u0441\u0435\u0433\u043E: ${se}`
            },
            locale: {
              emptyText: jsxRuntimeExports.jsx(Empty, {
                description: p ? "\u0410\u0440\u0445\u0438\u0432 \u043F\u0443\u0441\u0442" : "\u0420\u043E\u0445\u0430\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
              })
            }
          })
        }),
        jsxRuntimeExports.jsx(CreateRohatModal, {
          open: v,
          form: q,
          loading: b,
          onCancel: () => {
            A(false), q.resetFields();
          },
          onSubmit: le
        }),
        jsxRuntimeExports.jsxs(Modal$2, {
          title: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442 \u0420\u043E\u0445\u0430\u0442",
          open: !!j,
          onCancel: () => {
            w(null), Y.resetFields();
          },
          onOk: fe,
          confirmLoading: S,
          okText: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          destroyOnHidden: true,
          children: [
            jsxRuntimeExports.jsx(Alert, {
              type: "info",
              showIcon: true,
              message: "\u041B\u0438\u043C\u0438\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u043C\u0435\u0442\u043E\u0434\u0430 ChangeExceedLimit.",
              style: {
                marginBottom: 16
              }
            }),
            jsxRuntimeExports.jsxs(Form$1, {
              form: Y,
              layout: "vertical",
              children: [
                jsxRuntimeExports.jsx(RequiredField, {
                  name: "limitAccountNumber",
                  label: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 ChangeExceedLimit",
                  inputMode: "numeric"
                }),
                jsxRuntimeExports.jsx(Form$1.Item, {
                  name: "limit",
                  label: "\u0421\u0443\u043C\u043C\u0430 ChangeExceedLimit, \u0434\u0438\u0440\u0445\u0430\u043C",
                  rules: [
                    {
                      required: true,
                      message: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0441\u0443\u043C\u043C\u0443"
                    }
                  ],
                  children: jsxRuntimeExports.jsx(Input$1, {
                    inputMode: "numeric",
                    placeholder: "100"
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(RohatDetailsModal, {
          product: _,
          historyRows: M,
          loading: D,
          onClose: () => R(null)
        })
      ]
    });
  };
}
