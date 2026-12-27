// Recovered from the production release. Shared dependencies are bound once.
export default function bindMobileMainAccountsPage({
  Alert,
  Button$2,
  Card$1,
  ForwardTable,
  Input$1,
  RefIcon,
  RefIcon$2,
  RefIcon$3,
  RefIcon$a,
  RefIcon$s,
  Space$1,
  Tag,
  TypedInputNumber,
  Typography,
  apiClient,
  jsxRuntimeExports,
  labels$1,
  reactExports,
  root$1,
  staticMethods
}) {
  return function MobileMainAccountsPage() {
    const [i, u] = reactExports.useState({
      items: [],
      total: 0,
      pending: 0,
      failed: 0,
      missing: 0,
      settings: {
        interval_seconds: 2,
        paused: true
      }
    }), [d, f] = reactExports.useState(1), [p, m] = reactExports.useState(50), [h, g] = reactExports.useState(""), [v, A] = reactExports.useState(""), [b, E] = reactExports.useState(""), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(null), D = reactExports.useRef(null), T = reactExports.useRef(0), O = reactExports.useRef(false), M = reactExports.useCallback(async (fe = false) => {
      const de = ++T.current;
      fe || C(true);
      try {
        const { data: he } = await apiClient.get(root$1, {
          params: {
            page: d,
            limit: p,
            search: v
          }
        });
        de === T.current && (u(he), E(""));
      } catch (he) {
        de === T.current && E(he.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438");
      } finally {
        de === T.current && C(false);
      }
    }, [
      d,
      p,
      v
    ]);
    reactExports.useEffect(() => {
      M();
      const fe = window.setInterval(() => {
        document.hidden || M(true);
      }, 5e3);
      return () => {
        T.current++, window.clearInterval(fe);
      };
    }, [
      M
    ]);
    async function H(fe) {
      if (!O.current) {
        O.current = true, w(true), E("");
        try {
          await fe(), await M(true);
        } catch (de) {
          E(de.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435");
        } finally {
          O.current = false, w(false);
        }
      }
    }
    async function Y(fe) {
      var _a;
      const de = (_a = fe.target.files) == null ? void 0 : _a[0];
      if (fe.target.value = "", !!de) {
        if (!/\.xlsx$/i.test(de.name) || de.size > 10 * 1024 * 1024) {
          E("\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 .xlsx \u0440\u0430\u0437\u043C\u0435\u0440\u043E\u043C \u0434\u043E 10 \u041C\u0411");
          return;
        }
        await H(async () => {
          const he = new FormData();
          he.append("file", de);
          const { data: Ae } = await apiClient.post(root$1 + "/import", he);
          staticMethods.success(`\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E: ${Ae.new}. \u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E: ${Ae.existing}. \u041F\u043E\u0432\u0442\u043E\u0440\u043E\u0432 \u0432 \u0444\u0430\u0439\u043B\u0435: ${Ae.duplicates}.`), f(1);
        });
      }
    }
    async function ee(fe = false) {
      await H(async () => {
        const de = await apiClient.get(root$1 + "/export.xlsx", {
          params: fe ? {
            template: 1
          } : {},
          responseType: "blob"
        }), he = URL.createObjectURL(de.data), Ae = document.createElement("a");
        Ae.href = he, Ae.download = fe ? "\u0428\u0430\u0431\u043B\u043E\u043D \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0447\u0435\u0442 \u041C\u041F.xlsx" : "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0447\u0435\u0442 \u041C\u041F.xlsx", Ae.click(), window.setTimeout(() => URL.revokeObjectURL(he), 1e3);
      });
    }
    async function ne(fe) {
      await H(async () => {
        const { data: de } = await apiClient.post(`${root$1}/${fe.id}/recheck`);
        staticMethods.success(de.queued ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u044C" : "\u0417\u0430\u043F\u0438\u0441\u044C \u0443\u0436\u0435 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0441\u044F");
      });
    }
    async function ie() {
      await H(async () => {
        const { data: fe } = await apiClient.post(root$1 + "/recheck-missing");
        staticMethods.success(fe.queued ? `\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0431\u0435\u0437 \u0441\u0447\u0451\u0442\u0430: ${fe.queued}` : "\u0412\u0441\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u0431\u0435\u0437 \u0441\u0447\u0451\u0442\u0430 \u0443\u0436\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u0438\u043B\u0438 \u0441\u0442\u043E\u044F\u0442 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u0438");
      });
    }
    const se = [
      {
        title: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D",
        dataIndex: "phone",
        width: 170
      },
      {
        title: "\u0424\u0418\u041E",
        dataIndex: "full_name",
        width: 280
      },
      {
        title: "\u0418\u041D\u041D",
        dataIndex: "inn",
        width: 150
      },
      {
        title: "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E",
        dataIndex: "device",
        width: 210
      },
      {
        title: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0447\u0435\u0442",
        dataIndex: "main_account",
        width: 240,
        render: (fe) => fe || "\u2014"
      },
      {
        title: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430",
        dataIndex: "status",
        width: 180,
        render: (fe) => jsxRuntimeExports.jsx(Tag, {
          color: fe === "done" ? "green" : fe === "error" ? "red" : fe === "processing" ? "blue" : "default",
          children: labels$1[fe] || fe
        })
      },
      {
        title: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430",
        dataIndex: "checked_at",
        width: 190,
        render: (fe) => fe ? new Date(fe).toLocaleString("ru-RU") : "\u2014"
      },
      {
        title: "\u041E\u0448\u0438\u0431\u043A\u0430",
        dataIndex: "error",
        width: 300
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        fixed: "right",
        width: 185,
        render: (fe, de) => jsxRuntimeExports.jsx(Button$2, {
          size: "small",
          icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
          disabled: j || de.queued,
          onClick: () => ne(de),
          children: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"
        })
      }
    ];
    return jsxRuntimeExports.jsxs("section", {
      style: {
        padding: 24,
        maxWidth: 1900,
        margin: "0 auto"
      },
      children: [
        jsxRuntimeExports.jsx(Typography.Title, {
          level: 2,
          children: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0447\u0435\u0442 \u041C\u041F"
        }),
        jsxRuntimeExports.jsx(Typography.Paragraph, {
          type: "secondary",
          children: "\u0421\u0447\u0435\u0442\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u044E\u0442\u0441\u044F \u043F\u043E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443. \u0417\u0430\u043F\u0438\u0441\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435. \u041F\u0440\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u043D\u043E\u0432\u044B\u0435 \u043F\u0430\u0440\u044B \xAB\u0442\u0435\u043B\u0435\u0444\u043E\u043D + \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\xBB, \u0437\u0430\u0442\u0435\u043C \u0432\u0441\u0435 \u0440\u0430\u043D\u0435\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438."
        }),
        jsxRuntimeExports.jsx(Card$1, {
          style: {
            marginBottom: 20
          },
          children: jsxRuntimeExports.jsxs(Space$1, {
            wrap: true,
            size: "middle",
            children: [
              jsxRuntimeExports.jsxs("label", {
                children: [
                  "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u0441\u0435\u043A. ",
                  jsxRuntimeExports.jsx(TypedInputNumber, {
                    "aria-label": "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u0441\u0435\u043A.",
                    min: 1,
                    max: 3600,
                    value: _ ?? i.settings.interval_seconds,
                    onChange: R
                  })
                ]
              }),
              jsxRuntimeExports.jsx(Button$2, {
                disabled: j || _ === null,
                onClick: () => H(async () => {
                  await apiClient.put(root$1 + "/settings", {
                    interval_seconds: _,
                    paused: i.settings.paused
                  }), R(null);
                }),
                children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B"
              }),
              jsxRuntimeExports.jsx(Button$2, {
                disabled: j,
                icon: i.settings.paused ? jsxRuntimeExports.jsx(RefIcon$2, {}) : jsxRuntimeExports.jsx(RefIcon$3, {}),
                onClick: () => H(() => apiClient.put(root$1 + "/settings", {
                  interval_seconds: i.settings.interval_seconds,
                  paused: !i.settings.paused
                })),
                children: i.settings.paused ? "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C" : "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C"
              }),
              jsxRuntimeExports.jsx(Tag, {
                color: i.settings.paused ? "default" : "blue",
                children: i.settings.paused ? "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430" : "\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430"
              }),
              jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438: ",
                  jsxRuntimeExports.jsx("strong", {
                    children: i.pending
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u041E\u0448\u0438\u0431\u043E\u043A: ",
                  jsxRuntimeExports.jsx("strong", {
                    children: i.failed
                  })
                ]
              })
            ]
          })
        }),
        b && jsxRuntimeExports.jsx(Alert, {
          type: "error",
          showIcon: true,
          message: b,
          style: {
            marginBottom: 16
          }
        }),
        jsxRuntimeExports.jsxs(Space$1, {
          wrap: true,
          style: {
            marginBottom: 18
          },
          children: [
            jsxRuntimeExports.jsx("input", {
              ref: D,
              type: "file",
              accept: ".xlsx",
              hidden: true,
              onChange: Y
            }),
            jsxRuntimeExports.jsx(Button$2, {
              type: "primary",
              loading: j,
              icon: jsxRuntimeExports.jsx(RefIcon, {}),
              onClick: () => {
                var _a;
                return (_a = D.current) == null ? void 0 : _a.click();
              },
              children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C Excel"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              disabled: j,
              onClick: () => ee(true),
              children: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              disabled: j,
              icon: jsxRuntimeExports.jsx(RefIcon$a, {}),
              onClick: () => ee(),
              children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              disabled: j,
              icon: jsxRuntimeExports.jsx(RefIcon$s, {}),
              onClick: () => M(),
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0442\u0430\u0431\u043B\u0438\u0446\u0443"
            }),
            jsxRuntimeExports.jsx(Button$2, {
              disabled: j || !i.total,
              onClick: () => H(() => apiClient.post(root$1 + "/recheck")),
              children: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u043D\u043E\u0432\u043E"
            }),
            jsxRuntimeExports.jsxs(Button$2, {
              disabled: j || !i.missing,
              onClick: ie,
              children: [
                "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0432\u0441\u0435\u0445 \u0431\u0435\u0437 \u0441\u0447\u0451\u0442\u0430 (",
                i.missing,
                ")"
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Input$1.Search, {
          allowClear: true,
          value: h,
          onChange: (fe) => {
            g(fe.target.value), fe.target.value || (A(""), f(1));
          },
          onSearch: (fe) => {
            A(fe), f(1);
          },
          placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0443, \u0424\u0418\u041E, \u0418\u041D\u041D, \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0443 \u0438\u043B\u0438 \u0441\u0447\u0451\u0442\u0443",
          enterButton: "\u041D\u0430\u0439\u0442\u0438",
          style: {
            maxWidth: 760,
            display: "block",
            marginBottom: 18
          }
        }),
        jsxRuntimeExports.jsx(ForwardTable, {
          rowKey: "id",
          loading: S,
          dataSource: i.items,
          columns: se,
          scroll: {
            x: 2100
          },
          pagination: {
            current: d,
            pageSize: p,
            total: i.total,
            showSizeChanger: true,
            pageSizeOptions: [
              20,
              50,
              100,
              200
            ],
            showTotal: (fe) => `\u0412\u0441\u0435\u0433\u043E: ${fe}`,
            onChange: (fe, de) => {
              f(fe), m(de);
            }
          }
        })
      ]
    });
  };
}
