// Recovered from the production release. Shared dependencies are bound once.
import BackfillResult from '../../client/BackfillResult';
import DayRepair from '../../client/DayRepair';
export default function bindDailyTasksPage({
  Alert,
  Button$2,
  Card$1,
  Checkbox,
  Clock3,
  DailyJobActivity,
  DailyJobHealth,
  DatePicker,
  ForwardTable,
  JOB_DESCRIPTIONS,
  Modal$2,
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
  createManualRequestID,
  dayjs,
  formatDateTime$4,
  formatLocalInputDateTime,
  hasJobHistory,
  historicalJobIDs,
  jsxRuntimeExports,
  manualRunLabel,
  manualRunPending,
  reactExports,
  selectedHistoricalIDs,
  staticMethods
}) {
  const repairUI = { Alert, Button: Button$2, Card: Card$1, Checkbox, DatePicker, Modal: Modal$2, Space: Space$1, Tag, Text: Text$7 };
  return () => {
    var _a;
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(false), [p, m] = reactExports.useState(false), [h, g] = reactExports.useState(null), [v, A] = reactExports.useState(formatLocalInputDateTime()), [b, E] = reactExports.useState(48), [j, w] = reactExports.useState(5), [S, C] = reactExports.useState(null), [_, R] = reactExports.useState(""), [D, T] = reactExports.useState(null), [O, M] = reactExports.useState(null), [H, Y] = reactExports.useState(""), [ee, ne] = reactExports.useState(false), [ie, se] = reactExports.useState(null), fe = reactExports.useRef(false), de = reactExports.useMemo(() => historicalJobIDs(i), [
      i
    ]), he = reactExports.useMemo(() => selectedHistoricalIDs(i, S), [
      i,
      S
    ]), Ae = i.some(manualRunPending), ce = i.some((Te) => Te.running === true), oe = async () => {
      var _a2, _b, _c, _d;
      if (!fe.current) {
        fe.current = true, ne(true);
        try {
          const Te = await apiClient.get("/daily-tasks/jobs/activity", {
            timeout: 12e3
          });
          if (!((_a2 = Te.data) == null ? void 0 : _a2.jobs) || !((_b = Te.data) == null ? void 0 : _b.checked_at)) throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0436\u0443\u0440\u043D\u0430\u043B\u0430 \u0437\u0430\u0434\u0430\u0447");
          M(Te.data), Y("");
        } catch (Te) {
          Y(((_d = (_c = Te == null ? void 0 : Te.response) == null ? void 0 : _c.data) == null ? void 0 : _d.error) || Te.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0436\u0443\u0440\u043D\u0430\u043B \u0437\u0430\u0434\u0430\u0447");
        } finally {
          fe.current = false, ne(false);
        }
      }
    }, pe = async (Te = false) => {
      Te || f(true);
      try {
        const Ie = await apiClient.get("/daily-tasks/jobs");
        u(Ie.data);
      } catch (Ie) {
        console.error("Failed to fetch jobs:", Ie), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447");
      } finally {
        Te || f(false);
      }
    }, ue = async () => {
      try {
        const Te = await apiClient.get("/daily-tasks/jobs/backfill/status");
        g(Te.data);
      } catch (Te) {
        console.error("Failed to fetch backfill status:", Te);
      }
    };
    reactExports.useEffect(() => {
      pe(), ue(), oe();
    }, []), reactExports.useEffect(() => {
      const Te = window.setInterval(() => {
        document.hidden || (oe(), !(h == null ? void 0 : h.running) && !Ae && !ce && pe(true));
      }, 3e4);
      return () => window.clearInterval(Te);
    }, [
      h == null ? void 0 : h.running,
      Ae,
      ce
    ]), reactExports.useEffect(() => {
      if (!(h == null ? void 0 : h.running) && !Ae && !ce) return;
      const Te = window.setInterval(() => {
        ue(), pe(true);
      }, 5e3);
      return () => window.clearInterval(Te);
    }, [
      h == null ? void 0 : h.running,
      Ae,
      ce
    ]);
    const le = async (Te, Ie, ke) => {
      try {
        await apiClient.put(`/daily-tasks/jobs/${Te}`, {
          interval_seconds: Ie,
          enabled: ke
        }), staticMethods.success("\u0417\u0430\u0434\u0430\u0447\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430"), pe();
      } catch ($e) {
        console.error("Failed to update job:", $e), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0437\u0430\u0434\u0430\u0447\u0438");
      }
    }, ve = (Te, Ie) => C(Ie ? [
      .../* @__PURE__ */ new Set([
        ...he,
        Te
      ])
    ] : he.filter((ke) => ke !== Te)), ge = (Te) => {
      let Ie;
      try {
        Ie = createManualRequestID();
      } catch {
        staticMethods.error("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
        return;
      }
      T({
        job: Te,
        requestID: Ie
      });
    }, be = async () => {
      var _a2, _b;
      if (!D || _) return;
      const { job: Te, requestID: Ie } = D;
      R(Te.id);
      try {
        const ke = await apiClient.post(`/daily-tasks/jobs/${encodeURIComponent(Te.id)}/run`, {
          request_id: Ie,
          confirmed: true
        });
        u(($e) => $e.map((ct) => ct.id === Te.id ? {
          ...ct,
          manual_run: ke.data
        } : ct)), ke.data.message ? staticMethods.info(ke.data.message) : staticMethods.info("\u0417\u0430\u043F\u0440\u043E\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u043F\u0438\u0441\u043A\u0435."), T(null), await pe(true);
      } catch (ke) {
        staticMethods.error(((_b = (_a2 = ke == null ? void 0 : ke.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || ke.message || "\u041F\u0440\u0438\u0451\u043C \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u043C."), await pe(true);
      } finally {
        R("");
      }
    }, Ee = async () => {
      var _a2, _b, _c, _d;
      if (!he.length) {
        staticMethods.warning("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u0437\u0430\u0434\u0430\u0447\u0443 \u0434\u043B\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434");
        return;
      }
      const Te = new Date(v.replace(" ", "T"));
      if (Number.isNaN(Te.getTime())) {
        staticMethods.error("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u0441\u0442\u0430\u0440\u0442\u0430");
        return;
      }
      const Ie = new Date(Te.getTime() - b * 60 * 60 * 1e3);
      m(true);
      try {
        const ke = await apiClient.post("/daily-tasks/jobs/backfill", {
          start_at: v,
          end_at: formatLocalInputDateTime(Ie),
          step_minutes: j,
          job_ids: he
        });
        g(ke.data), staticMethods.success("Backfill \u0437\u0430\u043F\u0443\u0449\u0435\u043D");
      } catch (ke) {
        console.error("Failed to start backfill:", ke), staticMethods.error(((_b = (_a2 = ke == null ? void 0 : ke.response) == null ? void 0 : _a2.data) == null ? void 0 : _b.error) || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C backfill"), ((_d = (_c = ke == null ? void 0 : ke.response) == null ? void 0 : _c.data) == null ? void 0 : _d.status) && g(ke.response.data.status);
      } finally {
        m(false);
      }
    }, _e = async () => {
      g((Te) => Te && {
        ...Te,
        running: false,
        status: "canceled",
        active_jobs: [],
        current_job: "",
        job_progress: Object.fromEntries(Object.entries(Te.job_progress || {}).map(([Ie, ke]) => [
          Ie,
          {
            ...ke,
            running: false,
            status: ke.status === "completed" ? "completed" : "canceled"
          }
        ]))
      }), m(true);
      try {
        const Te = await apiClient.delete("/daily-tasks/jobs/backfill");
        g(Te.data), pe(), staticMethods.success("Backfill \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D");
      } catch (Te) {
        console.error("Failed to cancel backfill:", Te), staticMethods.error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C backfill");
      } finally {
        m(false);
      }
    }, xe = reactExports.useMemo(() => {
      const Te = (h == null ? void 0 : h.total_steps) || (h == null ? void 0 : h.total_windows) || 0, Ie = (h == null ? void 0 : h.processed_steps) || (h == null ? void 0 : h.processed_windows) || 0;
      return Te ? Math.min(100, Math.round(Ie / Te * 100)) : 0;
    }, [
      h
    ]), Se = {
      title: "\u0420\u0430\u0431\u043E\u0442\u0430 \u0434\u0436\u043E\u0431\u0430 / \u0436\u0443\u0440\u043D\u0430\u043B",
      key: "activity",
      width: 230,
      render: (Te, Ie) => {
        var _a2;
        return jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: 4,
          children: [
            jsxRuntimeExports.jsx(DailyJobHealth, {
              job: Ie,
              activity: (_a2 = O == null ? void 0 : O.jobs) == null ? void 0 : _a2[Ie.id],
              checkedAt: O == null ? void 0 : O.checked_at
            }),
            jsxRuntimeExports.jsx(Button$2, {
              size: "small",
              onClick: () => {
                se(Ie.id), oe();
              },
              children: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
            })
          ]
        });
      }
    }, je = [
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
        render: (Te, Ie) => Ie.id === "cashback_balance_alert" ? jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: 2,
          children: [
            jsxRuntimeExports.jsx("strong", {
              children: Te
            }),
            jsxRuntimeExports.jsx(Text$7, {
              type: "secondary",
              children: JOB_DESCRIPTIONS[Ie.id]
            }),
            jsxRuntimeExports.jsx(Text$7, {
              type: "secondary",
              children: "\u0421\u0447\u0451\u0442 26202972190810638243 \xB7 \u043F\u043E\u0440\u043E\u0433 \u2264 4 000 \u0441\u043E\u043C\u043E\u043D\u0438"
            }),
            jsxRuntimeExports.jsxs(Text$7, {
              children: [
                "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0431\u0430\u043B\u0430\u043D\u0441: ",
                Ie.last_balance ? `${Ie.last_balance} \u0441\u043E\u043C\u043E\u043D\u0438` : "\u2014"
              ]
            }),
            Ie.last_result && jsxRuntimeExports.jsx(Text$7, {
              type: "secondary",
              children: Ie.last_result
            }),
            Ie.last_error && jsxRuntimeExports.jsx(Text$7, {
              type: "danger",
              children: Ie.last_error
            }),
            Ie.enabled && Ie.available !== false && jsxRuntimeExports.jsxs(Text$7, {
              type: "secondary",
              children: [
                "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430: ",
                formatDateTime$4(Ie.next_run)
              ]
            })
          ]
        }) : jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: 2,
          children: [
            jsxRuntimeExports.jsx("strong", {
              children: Te
            }),
            jsxRuntimeExports.jsx(Text$7, {
              type: "secondary",
              children: JOB_DESCRIPTIONS[Ie.id] || Ie.description || "\u0424\u043E\u043D\u043E\u0432\u0430\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043F\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u043C\u0443 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E."
            })
          ]
        })
      },
      {
        title: "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B, \u0441\u0435\u043A",
        dataIndex: "interval",
        key: "interval",
        width: 150,
        render: (Te, Ie) => Ie.id === "cashback_balance_alert" ? jsxRuntimeExports.jsx(Text$7, {
          children: Ie.schedule || "08:00 / 16:00 \xB7 \u0414\u0443\u0448\u0430\u043D\u0431\u0435"
        }) : jsxRuntimeExports.jsx(TypedInputNumber, {
          min: 1,
          value: Math.round(Te / 1e9),
          onChange: (ke) => le(Ie.id, ke, Ie.enabled),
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
        render: (Te, Ie) => jsxRuntimeExports.jsxs(Space$1, {
          children: [
            jsxRuntimeExports.jsx(Switch, {
              disabled: Ie.id === "cashback_balance_alert" && Ie.available === false,
              checked: Te,
              onChange: (ke) => le(Ie.id, Ie.interval / 1e9, ke)
            }),
            jsxRuntimeExports.jsx(Tag, {
              color: Ie.id === "cashback_balance_alert" && Ie.available === false ? "orange" : Te ? "green" : "red",
              children: Ie.id === "cashback_balance_alert" && Ie.available === false ? "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D" : Te ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D"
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
        render: (Te, Ie) => {
          if (Ie.backfill_time) {
            const ke = Ie.backfill_progress_percentage || 0, $e = Ie.backfill_running;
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
                      color: $e ? "processing" : Ie.backfill_status === "completed" ? "green" : "default",
                      children: Ie.backfill_status || "backfill"
                    }),
                    jsxRuntimeExports.jsx(Text$7, {
                      children: formatDateTime$4(Ie.backfill_time)
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Progress, {
                  size: "small",
                  percent: ke,
                  status: Ie.backfill_status === "canceled" ? "exception" : $e ? "active" : "normal"
                }),
                jsxRuntimeExports.jsxs(Text$7, {
                  type: "secondary",
                  children: [
                    Ie.backfill_processed_steps || 0,
                    " / ",
                    Ie.backfill_total_steps || 0
                  ]
                })
              ]
            });
          }
          return jsxRuntimeExports.jsx(Text$7, {
            type: "secondary",
            children: formatDateTime$4(Ie.last_run)
          });
        }
      },
      Se
    ];
    return jsxRuntimeExports.jsxs("div", {
      className: "daily-tasks-page",
      style: {
        padding: 24,
        background: "var(--bg-color, #f6f7fb)",
        minHeight: "100%"
      },
      children: [
        jsxRuntimeExports.jsx(DailyJobActivity, {
          job: i.find((Te) => Te.id === ie),
          activity: (_a = O == null ? void 0 : O.jobs) == null ? void 0 : _a[ie],
          checkedAt: O == null ? void 0 : O.checked_at,
          error: H,
          loading: ee,
          onRefresh: oe,
          onClose: () => se(null)
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          open: !!D,
          title: `\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437: ${(D == null ? void 0 : D.job.name) || (D == null ? void 0 : D.job.id) || ""}?`,
          okText: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437",
          cancelText: "\u041E\u0442\u043C\u0435\u043D\u0430",
          onOk: be,
          onCancel: () => {
            _ || T(null);
          },
          confirmLoading: !!_,
          maskClosable: false,
          closable: !_,
          cancelButtonProps: {
            disabled: !!_
          },
          children: jsxRuntimeExports.jsxs(Space$1, {
            direction: "vertical",
            children: [
              jsxRuntimeExports.jsx(Text$7, {
                children: JOB_DESCRIPTIONS[D == null ? void 0 : D.job.id] || (D == null ? void 0 : D.job.description)
              }),
              jsxRuntimeExports.jsx(Text$7, {
                children: "\u0411\u0443\u0434\u0435\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u043E\u0434\u0438\u043D \u0448\u0442\u0430\u0442\u043D\u044B\u0439 \u0446\u0438\u043A\u043B \u043F\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0434\u0430\u043D\u043D\u044B\u043C, \u043D\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043F\u0435\u0440\u0438\u043E\u0434\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B \u043F\u043B\u0430\u0442\u0435\u0436\u0438 \u0438\u043B\u0438 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u043E \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044E \u0437\u0430\u0434\u0430\u0447\u0438. \u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435, \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u043D\u0435 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F."
              })
            ]
          })
        }),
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
                pe(), ue(), oe();
              },
              loading: d,
              children: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C"
            })
          ]
        }),
        H && jsxRuntimeExports.jsx(Alert, {
          type: "warning",
          showIcon: true,
          message: `\u0416\u0443\u0440\u043D\u0430\u043B \u0437\u0430\u0434\u0430\u0447: ${H}`,
          style: {
            marginBottom: 16
          }
        }),
        jsxRuntimeExports.jsx(DayRepair, {
          ui: repairUI,
          api: apiClient,
          dayjs,
          formatDate: formatDateTime$4
        }),
        jsxRuntimeExports.jsxs(Card$1, {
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
              description: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0433\u043B\u0443\u0431\u0438\u043D\u0430 48 \u0447\u0430\u0441\u043E\u0432. \u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0434\u0436\u043E\u0431\u043E\u0432 \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043A\u0430\u043A \u0440\u0430\u043D\u044C\u0448\u0435. \u041A\u0435\u0448\u0431\u044D\u043A \u043F\u043E \u043A\u0430\u0440\u0442\u0430\u043C \u0437\u0430 \u043F\u0440\u043E\u0448\u043B\u044B\u0435 \u0434\u043D\u0438 \u0432\u044B\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C, \u043D\u043E \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u0439 \u043E\u043D \u0441\u0442\u043E\u0438\u0442 \u0434\u0430\u0442\u043E\u0439 \u0432\u044B\u043F\u043B\u0430\u0442\u044B, \u0430 \u043D\u0435 \u0434\u0430\u0442\u043E\u0439 \u043F\u043E\u043A\u0443\u043F\u043A\u0438. Proxy Pay, QR-\u043A\u0435\u0448\u0431\u044D\u043A \u0438 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0438 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u043E\u0432 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u0432\u044B\u0448\u0435."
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
                          onChange: (Te, Ie) => A(Ie),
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
                          onChange: (Te) => E(Te || 48),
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
                          onChange: (Te) => w(Te || 5),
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
                      disabled: (h == null ? void 0 : h.running) || !he.length || d,
                      onClick: Ee,
                      style: {
                        marginTop: 22
                      },
                      children: "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C backfill"
                    }),
                    (h == null ? void 0 : h.running) && jsxRuntimeExports.jsx(Button$2, {
                      danger: true,
                      size: "large",
                      loading: p,
                      onClick: _e,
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
                    jsxRuntimeExports.jsx("p", {
                      children: "\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u043E\u0431\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u044E\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442 \u043E\u0434\u0438\u043D \u0446\u0438\u043A\u043B \u043F\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0434\u0430\u043D\u043D\u044B\u043C; \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F."
                    }),
                    jsxRuntimeExports.jsxs(Checkbox, {
                      checked: de.length > 0 && he.length === de.length,
                      indeterminate: he.length > 0 && he.length < de.length,
                      disabled: d || (h == null ? void 0 : h.running),
                      onChange: (Te) => C(Te.target.checked ? null : []),
                      children: [
                        "\u0412\u0441\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0441 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u043E\u0439 \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 (",
                        de.length,
                        ")"
                      ]
                    }),
                    jsxRuntimeExports.jsx(ForwardTable, {
                      rowKey: "id",
                      loading: d,
                      dataSource: i,
                      pagination: false,
                      scroll: {
                        x: 1100
                      },
                      style: {
                        marginTop: 12
                      },
                      columns: [
                        ...je.slice(0, 2),
                        Se,
                        {
                          title: "\u0420\u0435\u0436\u0438\u043C",
                          key: "mode",
                          width: 140,
                          render: (Te, Ie) => jsxRuntimeExports.jsx(Tag, {
                            color: hasJobHistory(Ie) ? "blue" : "purple",
                            children: hasJobHistory(Ie) ? "\u0417\u0430 \u043F\u0435\u0440\u0438\u043E\u0434" : "\u0420\u0430\u0437\u043E\u0432\u044B\u0439 \u0446\u0438\u043A\u043B"
                          })
                        },
                        {
                          title: "\u0417\u0430\u043F\u0443\u0441\u043A",
                          key: "launch",
                          width: 230,
                          render: (Te, Ie) => hasJobHistory(Ie) ? jsxRuntimeExports.jsx(Checkbox, {
                            checked: he.includes(Ie.id),
                            disabled: d || (h == null ? void 0 : h.running),
                            onChange: (ke) => ve(Ie.id, ke.target.checked),
                            children: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432 \u043F\u0435\u0440\u0438\u043E\u0434"
                          }) : jsxRuntimeExports.jsx(Button$2, {
                            title: Ie.run_once_reason || "\u041E\u0434\u0438\u043D \u0448\u0442\u0430\u0442\u043D\u044B\u0439 \u0446\u0438\u043A\u043B; \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u044B\u0435 \u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B",
                            disabled: Ie.run_once_supported !== true || Ie.available === false || manualRunPending(Ie) || Ie.running === true || _ !== "",
                            loading: _ === Ie.id || manualRunPending(Ie),
                            onClick: () => ge(Ie),
                            children: "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437"
                          })
                        },
                        {
                          title: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0440\u0430\u0437\u043E\u0432\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A",
                          key: "manual",
                          width: 300,
                          render: (Te, Ie) => {
                            var _a2, _b;
                            return !hasJobHistory(Ie) && jsxRuntimeExports.jsxs(Space$1, {
                              direction: "vertical",
                              size: 2,
                              children: [
                                jsxRuntimeExports.jsx(Tag, {
                                  color: manualRunPending(Ie) ? "processing" : ((_a2 = Ie.manual_run) == null ? void 0 : _a2.status) === "failed" ? "red" : "default",
                                  children: manualRunLabel(Ie.manual_run)
                                }),
                                ((_b = Ie.manual_run) == null ? void 0 : _b.message) && jsxRuntimeExports.jsx(Text$7, {
                                  type: Ie.manual_run.status === "failed" ? "danger" : "secondary",
                                  children: Ie.manual_run.message
                                }),
                                Ie.manual_run && jsxRuntimeExports.jsxs(Text$7, {
                                  type: "secondary",
                                  children: [
                                    formatDateTime$4(Ie.manual_run.started_at || Ie.manual_run.created_at),
                                    " \xB7 \u2116 ",
                                    Ie.manual_run.id
                                  ]
                                })
                              ]
                            });
                          }
                        }
                      ]
                    })
                  ]
                }),
                h && jsxRuntimeExports.jsx(Card$1, {
                  size: "small",
                  style: {
                    background: "var(--bg-surface, #fbfcff)",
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
                        percent: xe,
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
                      jsxRuntimeExports.jsx(BackfillResult, {
                        ui: repairUI,
                        status: h,
                        jobs: i
                      })
                    ]
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(Card$1, {
          title: "\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
          style: {
            borderRadius: 16
          },
          children: jsxRuntimeExports.jsx(ForwardTable, {
            dataSource: i,
            columns: je,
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
