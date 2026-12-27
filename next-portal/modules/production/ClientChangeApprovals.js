// Recovered from the production release. Shared dependencies are bound once.
export default function bindClientChangeApprovals({
  Alert,
  Button$2,
  Card$1,
  Descriptions,
  ForwardTable,
  Input$1,
  Modal$2,
  Space$1,
  Tag,
  TypedInputNumber,
  Typography,
  WorkflowABSLogs,
  approvalValues,
  changeLabels,
  decideChangeApproval,
  downloadWorkflowAttachment,
  frontovikActorID,
  getChangeApprovalExchanges,
  getChangePermissions,
  jsxRuntimeExports,
  listChangeApprovals,
  reactExports,
  staticMethods,
  statusLabels,
  useSearchParams,
  workflowError
}) {
  return function ClientChangeApprovals() {
    var _a;
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(null), [p, m] = reactExports.useState({}), [h, g] = reactExports.useState(true), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(""), [S, C] = reactExports.useState(10), [_] = useSearchParams(), R = frontovikActorID(), D = _.get("requestId"), T = reactExports.useCallback(async () => {
      try {
        const H = await listChangeApprovals();
        u(H), f((Y) => H.find((ee) => ee.request_id === ((Y == null ? void 0 : Y.request_id) || D)) || null), E("");
      } catch (H) {
        u([]), f(null), E(workflowError(H));
      } finally {
        g(false);
      }
    }, [
      D
    ]);
    reactExports.useEffect(() => {
      getChangePermissions().then(m).catch(() => {
      }), T();
      const H = setInterval(T, 1e4);
      return () => clearInterval(H);
    }, [
      T
    ]);
    const O = async (H) => {
      A(true);
      try {
        await decideChangeApproval(d.request_id, H, j, S), w(""), await T(), staticMethods.success(H === "approved" ? "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E" : "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430");
      } catch (Y) {
        staticMethods.error(workflowError(Y));
      } finally {
        A(false);
      }
    }, M = p.approve && (d == null ? void 0 : d.status) === "awaiting_approval" && d.actor_id !== R;
    return jsxRuntimeExports.jsxs(Card$1, {
      className: "frontovik-change-approvals",
      title: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0441\u0430\u043D\u043A\u0446\u0438\u0438",
      extra: jsxRuntimeExports.jsx(Button$2, {
        onClick: T,
        children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
      }),
      children: [
        jsxRuntimeExports.jsx(Typography.Paragraph, {
          type: "secondary",
          children: "\u0414\u0440\u0443\u0433\u043E\u0439 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \u0441\u0430\u043D\u043A\u0446\u0438\u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043D\u0430 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u044B\u0439 \u0441\u0440\u043E\u043A \u0438\u043B\u0438 \u043E\u0434\u043D\u043E\u043A\u0440\u0430\u0442\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0441 \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u043C \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435\u043C."
        }),
        b && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          message: b,
          showIcon: true
        }),
        jsxRuntimeExports.jsx(ForwardTable, {
          rowKey: "request_id",
          dataSource: i,
          loading: h,
          scroll: {
            x: 850,
            y: "55vh"
          },
          pagination: {
            defaultPageSize: 10,
            showSizeChanger: true,
            position: [
              "topRight",
              "bottomRight"
            ]
          },
          columns: [
            {
              title: "\u041A\u043B\u0438\u0435\u043D\u0442",
              render: (H, Y) => jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  Y.client_name,
                  jsxRuntimeExports.jsx("br", {}),
                  jsxRuntimeExports.jsx(Typography.Text, {
                    type: "secondary",
                    children: Y.client_code
                  })
                ]
              })
            },
            {
              title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
              dataIndex: "kind",
              render: (H) => changeLabels[H]
            },
            {
              title: "\u041F\u043E\u0434\u0430\u043B",
              dataIndex: "actor_name"
            },
            {
              title: "\u0421\u0442\u0430\u0442\u0443\u0441",
              render: (H, Y) => {
                var _a2, _b;
                return jsxRuntimeExports.jsx(Tag, {
                  color: ((_a2 = Y.execution) == null ? void 0 : _a2.status) === "completed" ? "green" : Y.status === "rejected" ? "red" : "gold",
                  children: statusLabels[((_b = Y.execution) == null ? void 0 : _b.status) || Y.status] || Y.status
                });
              }
            },
            {
              title: "\u0414\u0430\u0442\u0430",
              dataIndex: "created_at",
              render: (H) => new Date(H).toLocaleString("ru-RU")
            },
            {
              title: "",
              render: (H, Y) => jsxRuntimeExports.jsx(Button$2, {
                onClick: () => {
                  f(Y), w(""), C(10);
                },
                children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
              })
            }
          ]
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          open: !!d,
          title: (d == null ? void 0 : d.kind) === "read" ? "\u0421\u0430\u043D\u043A\u0446\u0438\u044F \u043D\u0430 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
          width: 780,
          onCancel: () => f(null),
          footer: jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(Button$2, {
                onClick: () => f(null),
                children: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
              }),
              M && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsx(Button$2, {
                    danger: true,
                    disabled: !j.trim(),
                    loading: v,
                    onClick: () => O("rejected"),
                    children: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C"
                  }),
                  jsxRuntimeExports.jsx(Button$2, {
                    type: "primary",
                    loading: v,
                    disabled: (d == null ? void 0 : d.kind) === "read" && (!Number.isInteger(S) || S < 1 || S > 1440),
                    onClick: () => O("approved"),
                    children: (d == null ? void 0 : d.kind) === "read" ? "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440" : "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435"
                  })
                ]
              })
            ]
          }),
          children: d && jsxRuntimeExports.jsxs(Space$1, {
            direction: "vertical",
            style: {
              width: "100%"
            },
            size: "middle",
            children: [
              jsxRuntimeExports.jsxs(Typography.Text, {
                strong: true,
                children: [
                  d.client_name,
                  " \xB7 ",
                  d.client_code,
                  " \xB7 \u0418\u041D\u041D ",
                  d.inn
                ]
              }),
              d.kind !== "read" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsx(Typography.Text, {
                    strong: true,
                    children: "\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"
                  }),
                  jsxRuntimeExports.jsx(Descriptions, {
                    bordered: true,
                    size: "small",
                    column: 1,
                    items: approvalValues(d.before)
                  }),
                  jsxRuntimeExports.jsx(Typography.Text, {
                    strong: true,
                    children: "\u041F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u043C\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"
                  }),
                  jsxRuntimeExports.jsx(Descriptions, {
                    bordered: true,
                    size: "small",
                    column: 1,
                    items: approvalValues(d.data, d.before).map((H) => ({
                      ...H,
                      children: H.changed ? jsxRuntimeExports.jsx("span", {
                        style: {
                          backgroundColor: "#fff1a8",
                          borderRadius: 3,
                          padding: "2px 4px"
                        },
                        children: H.children
                      }) : H.children
                    }))
                  })
                ]
              }),
              d.document_id && jsxRuntimeExports.jsx(Button$2, {
                onClick: () => downloadWorkflowAttachment(d.document_id).catch((H) => staticMethods.error(workflowError(H))),
                children: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0435 \u0437\u0430\u044F\u0432\u043B\u0435\u043D\u0438\u0435"
              }),
              d.kind !== "read" && jsxRuntimeExports.jsx(WorkflowABSLogs, {
                requestID: d.request_id,
                loadPage: getChangeApprovalExchanges,
                title: "\u041B\u043E\u0433\u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0432 \u0410\u0411\u0421",
                emptyMessage: d.status === "awaiting_approval" ? "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E; \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0432 \u0410\u0411\u0421 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u043B\u0438\u0441\u044C." : d.kind === "phone" ? "\u0414\u043B\u044F \u0441\u0442\u0430\u0440\u044B\u0445 \u0437\u0430\u044F\u0432\u043E\u043A \u043D\u0430 \u0441\u043C\u0435\u043D\u0443 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u0432\u0435\u0442\u044B \u0410\u0411\u0421 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u043B\u0438\u0441\u044C." : "\u0417\u0430\u043F\u0440\u043E\u0441\u044B \u0432 \u0410\u0411\u0421 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u043B\u0438\u0441\u044C."
              }),
              d.kind === "read" && jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
                children: [
                  jsxRuntimeExports.jsxs(Typography.Text, {
                    children: [
                      "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430: ",
                      d.requested_reason || d.reason
                    ]
                  }),
                  M && jsxRuntimeExports.jsxs("label", {
                    children: [
                      "\u0421\u0440\u043E\u043A \u0434\u043E\u0441\u0442\u0443\u043F\u0430, \u043C\u0438\u043D\u0443\u0442\u044B (1\u20131440): ",
                      jsxRuntimeExports.jsx(TypedInputNumber, {
                        "aria-label": "\u0421\u0440\u043E\u043A \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445",
                        min: 1,
                        max: 1440,
                        value: S,
                        onChange: C
                      })
                    ]
                  }),
                  d.expires_at && jsxRuntimeExports.jsxs(Typography.Text, {
                    children: [
                      "\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043E: ",
                      new Date(d.expires_at).toLocaleString("ru-RU")
                    ]
                  }),
                  d.actor_id === R && d.status === "approved" && new Date(d.expires_at).getTime() > Date.now() && jsxRuntimeExports.jsx(Button$2, {
                    href: `/frontovik/abs-search?clientIndex=${encodeURIComponent(d.client_code)}`,
                    children: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
                  })
                ]
              }),
              jsxRuntimeExports.jsxs(Typography.Text, {
                children: [
                  "\u041F\u043E\u0434\u0430\u043B: ",
                  d.actor_name,
                  ". \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B: ",
                  d.checker_name || "\u2014"
                ]
              }),
              jsxRuntimeExports.jsx(Alert, {
                type: d.status === "rejected" ? "error" : "info",
                showIcon: true,
                message: ((_a = d.execution) == null ? void 0 : _a.message) || d.message,
                description: d.reason
              }),
              M && jsxRuntimeExports.jsx(Input$1.TextArea, {
                "aria-label": "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u0430\u0437\u0430",
                placeholder: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u0430\u0437\u0430 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430 \u043F\u0440\u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0438",
                maxLength: 2e3,
                value: j,
                onChange: (H) => w(H.target.value)
              }),
              d.actor_id === R && d.status === "awaiting_approval" && jsxRuntimeExports.jsx(Typography.Text, {
                type: "secondary",
                children: "\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0443\u044E \u0437\u0430\u044F\u0432\u043A\u0443 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F."
              })
            ]
          })
        })
      ]
    });
  };
}
