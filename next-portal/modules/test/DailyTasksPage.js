// Recovered from the test release. Shared dependencies are bound once.
export default function bindDailyTasksPage({
  Alert,
  BACKFILL_JOB_LABELS,
  Button$2,
  Card,
  Checkbox,
  Clock3,
  DatePicker,
  ForwardTable,
  Play,
  Progress,
  RefreshCw,
  RotateCcw,
  Space$1,
  Switch,
  Tag,
  Text$7,
  Title$7,
  TypedInputNumber,
  apiClient,
  dayjs,
  formatDateTime$4,
  formatLocalInputDateTime,
  jsxRuntimeExports,
  reactExports,
  staticMethods
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(false), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(formatLocalInputDateTime()), [b, E] = reactExports.useState(48), [j, w] = reactExports.useState(5), [S, C] = reactExports.useState([
      "all"
    ]), _ = async () => {
      f(true);
      try {
        const ne = await apiClient.get("/daily-tasks/jobs");
        u(ne.data);
      } catch (ne) {
        console.error("Failed to fetch jobs:", ne), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447");
      } finally {
        f(false);
      }
    }, R = async () => {
      try {
        const ne = await apiClient.get("/daily-tasks/jobs/backfill/status");
        g(ne.data);
      } catch (ne) {
        console.error("Failed to fetch backfill status:", ne);
      }
    };
    reactExports.useEffect(() => {
      _(), R();
    }, []), reactExports.useEffect(() => {
      if (!(h == null ? void 0 : h.running)) return;
      const ne = window.setInterval(() => {
        R(), _();
      }, 5e3);
      return () => window.clearInterval(ne);
    }, [
      h == null ? void 0 : h.running
    ]);
    const M = async (ne, le, ce) => {
      try {
        await apiClient.put(`/daily-tasks/jobs/${ne}`, {
          interval_seconds: le,
          enabled: ce
        }), staticMethods.success("\u0417\u0430\u0434\u0430\u0447\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430"), _();
      } catch (fe) {
        console.error("Failed to update job:", fe), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0437\u0430\u0434\u0430\u0447\u0438");
      }
    }, T = (ne) => {
      if (ne.includes("all")) {
        C([
          "all"
        ]);
        return;
      }
      C(ne);
    }, D = async () => {
      var _a, _b, _c, _d;
      const ne = new Date(v.replace(" ", "T"));
      if (Number.isNaN(ne.getTime())) {
        staticMethods.error("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u0441\u0442\u0430\u0440\u0442\u0430");
        return;
      }
      const le = new Date(ne.getTime() - b * 60 * 60 * 1e3);
      m(true);
      try {
        const ce = await apiClient.post("/daily-tasks/jobs/backfill", {
          start_at: v,
          end_at: formatLocalInputDateTime(le),
          step_minutes: j,
          job_ids: S
        });
        g(ce.data), staticMethods.success("Backfill \u0437\u0430\u043F\u0443\u0449\u0435\u043D");
      } catch (ce) {
        console.error("Failed to start backfill:", ce), staticMethods.error(((_b = (_a = ce == null ? void 0 : ce.response) == null ? void 0 : _a.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C backfill"), ((_d = (_c = ce == null ? void 0 : ce.response) == null ? void 0 : _c.data) == null ? void 0 : _d.status) && g(ce.response.data.status);
      } finally {
        m(false);
      }
    }, O = async () => {
      g((ne) => ne && {
        ...ne,
        running: false,
        status: "canceled",
        active_jobs: [],
        current_job: "",
        job_progress: Object.fromEntries(Object.entries(ne.job_progress || {}).map(([le, ce]) => [
          le,
          {
            ...ce,
            running: false,
            status: ce.status === "completed" ? "completed" : "canceled"
          }
        ]))
      }), m(true);
      try {
        const ne = await apiClient.delete("/daily-tasks/jobs/backfill");
        g(ne.data), _(), staticMethods.success("Backfill \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D");
      } catch (ne) {
        console.error("Failed to cancel backfill:", ne), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C backfill");
      } finally {
        m(false);
      }
    }, q = reactExports.useMemo(() => {
      const ne = (h == null ? void 0 : h.total_steps) || (h == null ? void 0 : h.total_windows) || 0, le = (h == null ? void 0 : h.processed_steps) || (h == null ? void 0 : h.processed_windows) || 0;
      return ne ? Math.min(100, Math.round(le / ne * 100)) : 0;
    }, [
      h
    ]), Y = reactExports.useMemo(() => [
      {
        label: "\u0412\u0441\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0435 \u0434\u0436\u043E\u0431\u044B",
        value: "all"
      },
      ...i.filter((ne) => Object.prototype.hasOwnProperty.call(ne, "backfill_supported") ? ne.backfill_supported : !!BACKFILL_JOB_LABELS[ne.id]).map((ne) => ({
        label: BACKFILL_JOB_LABELS[ne.id] || ne.name || ne.id,
        value: ne.id
      }))
    ], [
      i
    ]), te = [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        width: 220
      },
      {
        title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
        dataIndex: "name",
        key: "name",
        render: (ne) => jsxRuntimeExports.jsx("strong", {
          children: ne
        })
      },
      {
        title: "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B, \u0441\u0435\u043A",
        dataIndex: "interval",
        key: "interval",
        width: 150,
        render: (ne, le) => jsxRuntimeExports.jsx(TypedInputNumber, {
          min: 1,
          value: Math.round(ne / 1e9),
          onChange: (ce) => M(le.id, ce, le.enabled),
          style: {
            width: 110
          }
        })
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "enabled",
        key: "enabled",
        width: 170,
        render: (ne, le) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Switch, {
              checked: ne,
              onChange: (ce) => M(le.id, le.interval / 1e9, ce)
            }),
            jsxRuntimeExports.jsx(Tag, {
              color: ne ? "green" : "red",
              children: ne ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D"
            })
          ]
        })
      },
      {
        title: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0437\u0430\u043F\u0443\u0441\u043A",
        dataIndex: "last_run",
        key: "last_run",
        width: 220,
        render: formatDateTime$4
      },
      {
        title: "Backfill time",
        key: "backfill_time",
        width: 280,
        render: (ne, le) => {
          if (le.backfill_time) {
            const ce = le.backfill_progress_percentage || 0, fe = le.backfill_running;
            return jsxRuntimeExports.jsxs(Space$1, {
              direction: "vertical",
              size: 4,
              style: {
                width: "100%"
              },
              children: [
                jsxRuntimeExports.jsxs(Space$1, {
                  children: [
                    jsxRuntimeExports.jsx(Tag, {
                      color: fe ? "processing" : le.backfill_status === "completed" ? "green" : "default",
                      children: le.backfill_status || "backfill"
                    }),
                    jsxRuntimeExports.jsx(Text$7, {
                      children: formatDateTime$4(le.backfill_time)
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Progress, {
                  size: "small",
                  percent: ce,
                  status: le.backfill_status === "canceled" ? "exception" : fe ? "active" : "normal"
                }),
                jsxRuntimeExports.jsxs(Text$7, {
                  type: "secondary",
                  children: [
                    le.backfill_processed_steps || 0,
                    " / ",
                    le.backfill_total_steps || 0
                  ]
                })
              ]
            });
          }
          return jsxRuntimeExports.jsx(Text$7, {
            type: "secondary",
            children: formatDateTime$4(le.last_run)
          });
        }
      }
    ];
    return jsxRuntimeExports.jsxs("div", {
      style: {
        padding: 24,
        background: "#f6f7fb",
        minHeight: "100%"
      },
      children: [
        jsxRuntimeExports.jsxs("div", {
          style: {
            marginBottom: 24,
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            alignItems: "center"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx(Title$7, {
                  level: 2,
                  style: {
                    marginBottom: 4
                  },
                  children: "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0444\u043E\u043D\u043E\u0432\u044B\u043C\u0438 \u0437\u0430\u0434\u0430\u0447\u0430\u043C\u0438"
                }),
                jsxRuntimeExports.jsx(Text$7, {
                  type: "secondary",
                  children: "\u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 DailyTasks, \u0440\u0443\u0447\u043D\u043E\u0439 backfill \u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438."
                })
              ]
            }),
            jsxRuntimeExports.jsx(Button$2, {
              icon: jsxRuntimeExports.jsx(RefreshCw, {
                size: 16
              }),
              onClick: () => {
                _(), R();
              },
              loading: d,
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
            })
          ]
        }),
        jsxRuntimeExports.jsxs(Card, {
          title: jsxRuntimeExports.jsxs(Space$1, {
            children: [
              jsxRuntimeExports.jsx(RotateCcw, {
                size: 18
              }),
              " \u0417\u0430\u043F\u0443\u0441\u043A \u0437\u0430\u0434\u043D\u0438\u043C \u0447\u0438\u0441\u043B\u043E\u043C"
            ]
          }),
          style: {
            marginBottom: 24,
            borderRadius: 16
          },
          children: [
            jsxRuntimeExports.jsx(Alert, {
              type: "warning",
              showIcon: true,
              style: {
                marginBottom: 16
              },
              message: "Backfill \u0438\u0434\u0451\u0442 \u043E\u0442 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043D\u0430\u0437\u0430\u0434 \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 cursor \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430.",
              description: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0433\u043B\u0443\u0431\u0438\u043D\u0430 48 \u0447\u0430\u0441\u043E\u0432. \u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0434\u0436\u043E\u0431\u043E\u0432 \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043A\u0430\u043A \u0440\u0430\u043D\u044C\u0448\u0435."
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              direction: "vertical",
              size: 16,
              style: {
                width: "100%"
              },
              children: [
                jsxRuntimeExports.jsxs(Space$1, {
                  wrap: true,
                  size: 16,
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx(Text$7, {
                          strong: true,
                          children: "\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u043E\u0435 \u0432\u0440\u0435\u043C\u044F"
                        }),
                        jsxRuntimeExports.jsx(DatePicker, {
                          showTime: true,
                          allowClear: false,
                          value: dayjs(v, "YYYY-MM-DD HH:mm:ss"),
                          format: "YYYY-MM-DD HH:mm:ss",
                          onChange: (ne, le) => A(le),
                          placeholder: "2026-07-23 02:05:05",
                          style: {
                            display: "block",
                            marginTop: 6,
                            width: 220
                          }
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx(Text$7, {
                          strong: true,
                          children: "\u0413\u043B\u0443\u0431\u0438\u043D\u0430, \u0447\u0430\u0441\u043E\u0432"
                        }),
                        jsxRuntimeExports.jsx(TypedInputNumber, {
                          min: 1,
                          max: 168,
                          value: b,
                          onChange: (ne) => E(ne || 48),
                          style: {
                            display: "block",
                            marginTop: 6,
                            width: 140
                          }
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsx(Text$7, {
                          strong: true,
                          children: "\u0428\u0430\u0433 \u043E\u043A\u043D\u0430, \u043C\u0438\u043D\u0443\u0442"
                        }),
                        jsxRuntimeExports.jsx(TypedInputNumber, {
                          min: 1,
                          max: 60,
                          value: j,
                          onChange: (ne) => w(ne || 5),
                          style: {
                            display: "block",
                            marginTop: 6,
                            width: 140
                          }
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx(Button$2, {
                      type: "primary",
                      size: "large",
                      icon: jsxRuntimeExports.jsx(Play, {
                        size: 16
                      }),
                      loading: p || (h == null ? void 0 : h.running),
                      disabled: h == null ? void 0 : h.running,
                      onClick: D,
                      style: {
                        marginTop: 22
                      },
                      children: "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C backfill"
                    }),
                    (h == null ? void 0 : h.running) && jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      size: "large",
                      loading: p,
                      onClick: O,
                      style: {
                        marginTop: 22
                      },
                      children: "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C backfill"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx(Text$7, {
                      strong: true,
                      children: "\u041A\u0430\u043A\u0438\u0435 \u0434\u0436\u043E\u0431\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx(Checkbox.Group, {
                      options: Y,
                      value: S,
                      onChange: T,
                      style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                        gap: 8,
                        marginTop: 8
                      }
                    })
                  ]
                }),
                h && jsxRuntimeExports.jsx(Card, {
                  size: "small",
                  style: {
                    background: "#fbfcff",
                    borderRadius: 12
                  },
                  children: jsxRuntimeExports.jsxs(Space$1, {
                    direction: "vertical",
                    style: {
                      width: "100%"
                    },
                    size: 8,
                    children: [
                      jsxRuntimeExports.jsxs(Space$1, {
                        wrap: true,
                        children: [
                          jsxRuntimeExports.jsx(Tag, {
                            color: h.running ? "processing" : h.status === "completed" ? "green" : "default",
                            children: h.status || "idle"
                          }),
                          jsxRuntimeExports.jsxs(Text$7, {
                            children: [
                              jsxRuntimeExports.jsx(Clock3, {
                                size: 14,
                                style: {
                                  verticalAlign: -2
                                }
                              }),
                              " Cursor: ",
                              formatDateTime$4(h.cursor)
                            ]
                          }),
                          jsxRuntimeExports.jsxs(Text$7, {
                            children: [
                              "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0434\u0436\u043E\u0431\u044B:",
                              " ",
                              jsxRuntimeExports.jsx("strong", {
                                children: h.active_jobs && h.active_jobs.length > 0 ? h.active_jobs.join(", ") : h.current_job || "\u2014"
                              })
                            ]
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx(Progress, {
                        percent: q,
                        status: h.status === "failed" ? "exception" : "active"
                      }),
                      jsxRuntimeExports.jsxs(Text$7, {
                        type: "secondary",
                        children: [
                          "\u041E\u043A\u043D\u043E: ",
                          formatDateTime$4(h.window_from),
                          " \u2192 ",
                          formatDateTime$4(h.window_to),
                          " \xB7",
                          " ",
                          "\u0448\u0430\u0433\u043E\u0432 ",
                          h.processed_steps || h.processed_windows || 0,
                          " ",
                          "\u0438\u0437 ",
                          h.total_steps || h.total_windows || 0
                        ]
                      }),
                      jsxRuntimeExports.jsxs(Text$7, {
                        type: "secondary",
                        children: [
                          "\u041C\u0438\u043D\u0443\u0442\u043D\u044B\u0435 \u043E\u043A\u043D\u0430: ",
                          h.processed_windows || 0,
                          " \u0438\u0437 ",
                          h.total_windows || 0
                        ]
                      }),
                      h.last_error && jsxRuntimeExports.jsx(Alert, {
                        type: "error",
                        showIcon: true,
                        message: h.last_error
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Card, {
          title: "\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
          style: {
            borderRadius: 16
          },
          children: jsxRuntimeExports.jsx(ForwardTable, {
            dataSource: i,
            columns: te,
            loading: d,
            rowKey: "id",
            pagination: false,
            scroll: {
              x: 900
            }
          })
        })
      ]
    });
  };
}
