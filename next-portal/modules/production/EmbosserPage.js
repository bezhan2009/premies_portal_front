// Recovered from the production release. Shared dependencies are bound once.
export default function bindEmbosserPage({
  Alert,
  Button$2,
  Card$1,
  Descriptions,
  Drawer,
  Empty,
  ForwardTable,
  Input$1,
  Modal$2,
  Select$1,
  Space$1,
  Tag,
  Typography,
  actOnEmbosserJob,
  actionLabels,
  actionsFor,
  embossLabels,
  errorText$3,
  formatDate$1,
  getEmbosserCapabilities,
  getEmbosserJob,
  jsxRuntimeExports,
  kioskLabels,
  listEmbosserJobs,
  reactExports,
  reasonActions,
  staticMethods,
  useAppearanceStore
}) {
  return function EmbosserPage() {
    const i = useAppearanceStore((oe) => oe.style === "neumorphic"), [u, d] = reactExports.useState({
      q: "",
      status: "",
      offset: 0
    }), [f, p] = reactExports.useState(""), [m, h] = reactExports.useState([]), [g, v] = reactExports.useState(0), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(""), [w, S] = reactExports.useState(null), [C, _] = reactExports.useState(null), [R, D] = reactExports.useState([]), [T, O] = reactExports.useState(false), [M, H] = reactExports.useState(""), [Y, ee] = reactExports.useState(""), [ne, ie] = reactExports.useState(false), [se, fe] = staticMethods.useMessage(), de = reactExports.useCallback(async () => {
      b(true);
      try {
        const oe = await listEmbosserJobs({
          ...u,
          limit: 30
        });
        h(oe.items || []), v(oe.total || 0), j("");
      } catch (oe) {
        j(errorText$3(oe));
      } finally {
        b(false);
      }
    }, [
      u
    ]);
    reactExports.useEffect(() => {
      de();
      const oe = window.setInterval(() => {
        document.visibilityState === "visible" && de();
      }, 3e4);
      return () => window.clearInterval(oe);
    }, [
      de
    ]), reactExports.useEffect(() => {
      getEmbosserCapabilities().then(S).catch(() => S(null));
    }, []);
    const he = reactExports.useCallback(async (oe) => {
      O(true);
      try {
        const pe = await getEmbosserJob(oe);
        _(pe.item), D(pe.events || []);
      } catch (pe) {
        se.error(errorText$3(pe));
      } finally {
        O(false);
      }
    }, [
      se
    ]), Ae = async () => {
      if (!(!C || !M || reasonActions.has(M) && Y.trim().length < 10)) {
        ie(true);
        try {
          await actOnEmbosserJob(C.request_id, M, Y.trim()), se.success("\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E"), H(""), ee(""), await Promise.all([
            he(C.request_id),
            de()
          ]);
        } catch (oe) {
          se.error(errorText$3(oe));
        } finally {
          ie(false);
        }
      }
    }, ce = reactExports.useMemo(() => [
      {
        title: "\u0421\u043E\u0437\u0434\u0430\u043D\u0430",
        dataIndex: "created_at",
        width: 165,
        render: formatDate$1
      },
      {
        title: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F",
        dataIndex: "operation_id",
        width: 240,
        render: (oe) => jsxRuntimeExports.jsx(Typography.Text, {
          copyable: true,
          children: oe
        })
      },
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442",
        dataIndex: "client_code",
        width: 135
      },
      {
        title: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442",
        dataIndex: "product",
        width: 110
      },
      {
        title: "\u0414\u0435\u0440\u0436\u0430\u0442\u0435\u043B\u044C",
        dataIndex: "cardholder",
        ellipsis: true,
        render: (oe) => oe || "\u2014"
      },
      {
        title: "\u0417\u0430\u044F\u0432\u043A\u0430",
        dataIndex: "opening_status",
        width: 130,
        render: (oe) => jsxRuntimeExports.jsx(Tag, {
          children: oe
        })
      },
      {
        title: "\u042D\u043C\u0431\u043E\u0441\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
        dataIndex: "emboss_state",
        width: 175,
        render: (oe) => jsxRuntimeExports.jsx(Tag, {
          color: oe === "ready" ? "green" : oe === "defective" ? "red" : "blue",
          children: embossLabels[oe] || oe
        })
      },
      {
        title: "\u041A\u0430\u0440\u0442\u043E\u043C\u0430\u0442",
        dataIndex: "kiosk_state",
        width: 155,
        render: (oe) => oe ? jsxRuntimeExports.jsx(Tag, {
          color: oe === "issued" ? "green" : oe === "needs_review" ? "orange" : "default",
          children: kioskLabels[oe] || oe
        }) : "\u2014"
      },
      {
        title: "",
        key: "open",
        width: 115,
        render: (oe, pe) => jsxRuntimeExports.jsx(Button$2, {
          onClick: () => he(pe.request_id),
          children: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"
        })
      }
    ], [
      he
    ]);
    return jsxRuntimeExports.jsxs("div", {
      className: "embosser-page",
      children: [
        fe,
        jsxRuntimeExports.jsxs("div", {
          className: "embosser-page__heading",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Typography.Title, {
                  level: 2,
                  children: "\u042D\u043C\u0431\u043E\u0441\u0441\u0435\u0440"
                }),
                jsxRuntimeExports.jsx(Typography.Text, {
                  type: "secondary",
                  children: "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u0438\u043C\u0435\u043D\u043D\u044B\u0445 \u043A\u0430\u0440\u0442, \u043F\u0435\u0447\u0430\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043A\u0430\u0440\u0442\u043E\u043C\u0430\u0442 \u0438 \u0436\u0443\u0440\u043D\u0430\u043B \u0440\u0435\u0448\u0435\u043D\u0438\u0439"
                })
              ]
            }),
            jsxRuntimeExports.jsx(Button$2, {
              onClick: de,
              loading: A,
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
            })
          ]
        }),
        w && !w.kiosk_enabled && jsxRuntimeExports.jsx(Alert, {
          type: "warning",
          showIcon: true,
          message: "\u0412\u044B\u0434\u0430\u0447\u0430 \u0447\u0435\u0440\u0435\u0437 \u043A\u0430\u0440\u0442\u043E\u043C\u0430\u0442 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0430",
          description: "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u0438 \u0440\u0443\u0447\u043D\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B. \u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u0442\u043E\u043C\u0430\u0442\u0430 \u0438 Colvir."
        }),
        E && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          message: E
        }),
        jsxRuntimeExports.jsxs(Card$1, {
          className: "embosser-page__card",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "embosser-page__filters",
              children: [
                jsxRuntimeExports.jsx(Input$1.Search, {
                  placeholder: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438\u043B\u0438 \u043D\u043E\u043C\u0435\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                  value: f,
                  onChange: (oe) => p(oe.target.value),
                  onSearch: () => d((oe) => ({
                    ...oe,
                    q: f.trim(),
                    offset: 0
                  })),
                  allowClear: true,
                  enterButton: "\u041D\u0430\u0439\u0442\u0438"
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438",
                  value: u.status,
                  onChange: (oe) => d((pe) => ({
                    ...pe,
                    status: oe,
                    offset: 0
                  })),
                  options: [
                    {
                      value: "",
                      label: "\u0412\u0441\u0435 \u0437\u0430\u044F\u0432\u043A\u0438"
                    },
                    {
                      value: "completed",
                      label: "\u0417\u0430\u044F\u0432\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430"
                    },
                    {
                      value: "failed",
                      label: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F"
                    },
                    {
                      value: "awaiting_account",
                      label: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u0441\u0447\u0451\u0442"
                    }
                  ]
                }),
                jsxRuntimeExports.jsxs(Typography.Text, {
                  type: "secondary",
                  children: [
                    "\u041D\u0430\u0439\u0434\u0435\u043D\u043E: ",
                    g
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              rowKey: "request_id",
              columns: i ? ce.map((oe) => ({
                ...oe,
                width: void 0,
                ellipsis: false
              })) : ce,
              tableLayout: i ? "fixed" : void 0,
              dataSource: m,
              loading: A,
              scroll: i ? void 0 : {
                x: 1200
              },
              locale: {
                emptyText: jsxRuntimeExports.jsx(Empty, {
                  description: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B"
                })
              },
              pagination: {
                current: Math.floor(u.offset / 30) + 1,
                pageSize: 30,
                total: g,
                showSizeChanger: false,
                onChange: (oe) => d((pe) => ({
                  ...pe,
                  offset: (oe - 1) * 30
                }))
              }
            })
          ]
        }),
        jsxRuntimeExports.jsx(Drawer, {
          title: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443",
          open: !!C,
          width: 640,
          onClose: () => {
            _(null), D([]);
          },
          loading: T,
          children: C && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
            children: [
              jsxRuntimeExports.jsx(Descriptions, {
                bordered: true,
                column: 1,
                size: "small",
                items: [
                  {
                    key: "operation",
                    label: "\u041D\u043E\u043C\u0435\u0440 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
                    children: jsxRuntimeExports.jsx(Typography.Text, {
                      copyable: true,
                      children: C.operation_id
                    })
                  },
                  {
                    key: "client",
                    label: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                    children: C.client_code
                  },
                  {
                    key: "holder",
                    label: "\u0418\u043C\u044F \u043D\u0430 \u043A\u0430\u0440\u0442\u0435",
                    children: C.cardholder || "\u2014"
                  },
                  {
                    key: "card",
                    label: "Card ID",
                    children: C.card_id ? jsxRuntimeExports.jsx(Typography.Text, {
                      copyable: true,
                      children: C.card_id
                    }) : "\u2014"
                  },
                  {
                    key: "product",
                    label: "\u041F\u0440\u043E\u0434\u0443\u043A\u0442",
                    children: `${C.product} \xB7 ${C.currency}`
                  },
                  {
                    key: "application",
                    label: "\u0417\u0430\u044F\u0432\u043A\u0430 \u0410\u0411\u0421",
                    children: C.application_code || "\u2014"
                  },
                  {
                    key: "opening",
                    label: "\u041E\u0442\u043A\u0440\u044B\u0442\u0438\u0435",
                    children: C.opening_status
                  },
                  {
                    key: "emboss",
                    label: "\u042D\u043C\u0431\u043E\u0441\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
                    children: embossLabels[C.emboss_state] || C.emboss_state
                  },
                  {
                    key: "kiosk",
                    label: "\u041A\u0430\u0440\u0442\u043E\u043C\u0430\u0442",
                    children: kioskLabels[C.kiosk_state] || C.kiosk_state || "\u041D\u0435 \u043D\u0430\u0447\u0430\u0442\u043E"
                  }
                ]
              }),
              jsxRuntimeExports.jsx(Typography.Paragraph, {
                className: "embosser-page__hint",
                children: "\u041A\u0430\u0440\u0442\u043E\u043C\u0430\u0442 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0437\u0430\u044F\u0432\u043A\u0443 \u043F\u043E \u043D\u043E\u043C\u0435\u0440\u0443 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \u0438 \u0441\u0430\u043C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u0432\u044B\u0434\u0430\u0447\u0443 \u0432 \u0410\u0411\u0421 \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430. \u041F\u0440\u0438 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \xAB\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u0432\u0435\u0440\u043A\u0438\xBB \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0430 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430."
              }),
              jsxRuntimeExports.jsx(Space$1, {
                wrap: true,
                className: "embosser-page__actions",
                children: actionsFor(C).map((oe) => jsxRuntimeExports.jsx(Button$2, {
                  danger: oe === "defect",
                  type: oe === "release" ? "primary" : "default",
                  onClick: () => {
                    H(oe), ee("");
                  },
                  children: actionLabels[oe]
                }, oe))
              }),
              jsxRuntimeExports.jsx(Typography.Title, {
                level: 5,
                className: "embosser-page__history-title",
                children: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439"
              }),
              R.length ? R.map((oe) => jsxRuntimeExports.jsxs("div", {
                className: "embosser-page__event",
                children: [
                  jsxRuntimeExports.jsx("strong", {
                    children: actionLabels[oe.action] || oe.action
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      formatDate$1(oe.created_at),
                      " \xB7 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A #",
                      oe.actor_id
                    ]
                  }),
                  oe.reason && jsxRuntimeExports.jsx("p", {
                    children: oe.reason
                  })
                ]
              }, oe.id)) : jsxRuntimeExports.jsx(Typography.Text, {
                type: "secondary",
                children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
              })
            ]
          })
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: actionLabels[M],
          open: !!M,
          onCancel: () => H(""),
          onOk: Ae,
          okButtonProps: {
            disabled: reasonActions.has(M) && Y.trim().length < 10,
            loading: ne
          },
          okText: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          destroyOnHidden: true,
          children: reasonActions.has(M) ? jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
            children: [
              jsxRuntimeExports.jsx(Typography.Paragraph, {
                children: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 (\u043D\u0435 \u043C\u0435\u043D\u0435\u0435 10 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432). \u041E\u043D\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u0436\u0443\u0440\u043D\u0430\u043B\u0435."
              }),
              jsxRuntimeExports.jsx(Input$1.TextArea, {
                value: Y,
                onChange: (oe) => ee(oe.target.value),
                maxLength: 500,
                rows: 4
              })
            ]
          }) : jsxRuntimeExports.jsx(Typography.Paragraph, {
            children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u0432 \u0436\u0443\u0440\u043D\u0430\u043B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438."
          })
        })
      ]
    });
  };
}
