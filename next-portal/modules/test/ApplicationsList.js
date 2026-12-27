// Recovered from the test release. Shared dependencies are bound once.
export default function bindApplicationsList({
  AlertMessage,
  Archive,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleX,
  Clock3,
  CreditCard,
  CustomDateInput,
  Download,
  ExternalLink,
  Eye,
  FileImage,
  FileText,
  Inbox,
  MapPin,
  PAGE_SIZE,
  PASSPORT_DOCUMENTS,
  Phone,
  RESIDENT_OPTIONS,
  STATUS_TABS,
  Search$1,
  Select,
  SlidersHorizontal,
  Spinner,
  apiClientApplication,
  formatDate$1,
  getFullName,
  getInitials,
  getRequestCreator,
  getStatusGroup,
  getStatusId,
  getStatusLabel,
  getStatusStats,
  getUploadUrl,
  jsxRuntimeExports,
  reactExports,
  status,
  stringifyForSearch,
  useFormStore,
  useNavigate,
  useSearchParams,
  useWebSocket
}) {
  return function ApplicationsList() {
    const { setData: i } = useFormStore(), u = useNavigate(), [d] = useSearchParams(), f = d.get("search") || "", [p, m] = reactExports.useState([]), [h, g] = reactExports.useState([]), [v, A] = reactExports.useState(false), [b, E] = reactExports.useState(null), [j, w] = reactExports.useState(false), [S, C] = reactExports.useState(false), [_, R] = reactExports.useState(""), [M, T] = reactExports.useState("all"), [D, O] = reactExports.useState(1), [q, Y] = reactExports.useState(0), [te, ne] = reactExports.useState(0), [le, ce] = reactExports.useState(1), [fe, ue] = reactExports.useState({}), [ge, me] = reactExports.useState(f), se = reactExports.useRef(0), [oe, pe] = reactExports.useState({
      query: f,
      fullName: "",
      phone: "",
      resident: "",
      card: "",
      channel: "",
      operator: "",
      dateFrom: "",
      dateTo: ""
    }), [xe, ie] = reactExports.useState({
      show: false,
      message: "",
      type: "info"
    }), Ae = (() => {
      const Ht = "ws://10.65.10.19:7676";
      return !Ht.includes("localhost") && !Ht.includes("127.0.0.1") ? Ht + "/applications/portal" : `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.hostname}:7676/applications/portal`;
    })(), ye = reactExports.useCallback(() => ({
      Authorization: `Bearer ${localStorage.getItem("access_token")}`
    }), []), _e = reactExports.useCallback(async () => {
      var _a;
      const Ht = ++se.current;
      try {
        A(true);
        const wr = {
          with_meta: true,
          page: D,
          page_size: PAGE_SIZE
        }, cr = STATUS_TABS.find((mn) => mn.key === M);
        ((_a = cr == null ? void 0 : cr.ids) == null ? void 0 : _a.length) === 1 && (wr.status_id = cr.ids[0]), oe.dateFrom && (wr.date_from = oe.dateFrom), oe.dateTo && (wr.date_to = oe.dateTo), ge.trim() && (wr.search = ge.trim());
        const _r = await apiClientApplication.get(S ? "/applications/archive" : "/applications", {
          params: wr,
          headers: ye()
        });
        if (Ht !== se.current) return;
        const lr = _r.data || {}, dr = Array.isArray(lr) ? lr : lr.items || [];
        g(dr), Y(Array.isArray(lr) ? dr.length : Number(lr.total || 0)), ne(Array.isArray(lr) ? dr.length : Number(lr.all_total || 0)), ce(Array.isArray(lr) ? 1 : Math.max(1, Number(lr.total_pages || 1))), ue(Array.isArray(lr) ? {} : lr.status_counts || {});
      } catch (wr) {
        console.log("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", wr);
      } finally {
        Ht === se.current && A(false);
      }
    }, [
      M,
      S,
      D,
      ge,
      oe.dateFrom,
      oe.dateTo,
      ye
    ]), we = reactExports.useCallback((Ht) => {
      ie({
        show: true,
        message: `\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 #${Ht.ID} \u043E\u0442 ${getRequestCreator(Ht)}`,
        type: "info"
      }), S || _e();
    }, [
      S,
      _e
    ]);
    useWebSocket(Ae, we, [
      S
    ]);
    const ve = async () => {
      try {
        const Ht = "http://10.65.10.19:7575", wr = localStorage.getItem("access_token"), cr = await fetch(`${Ht}/automation/application`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${wr}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            application_ids: p
          })
        });
        if (!cr.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0444\u0430\u0439\u043B\u0430");
        const _r = await cr.blob(), lr = window.URL.createObjectURL(_r), dr = document.createElement("a");
        dr.href = lr, dr.download = "\u041E\u0442\u0447\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A.xlsx", document.body.appendChild(dr), dr.click(), dr.remove(), window.URL.revokeObjectURL(lr);
      } catch (Ht) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", Ht);
      }
    }, Se = (Ht, wr) => {
      pe((cr) => ({
        ...cr,
        [Ht]: wr
      }));
    }, Re = reactExports.useMemo(() => {
      if (!Array.isArray(h)) return [];
      const Ht = oe.query.trim().toLowerCase(), wr = oe.fullName.trim().toLowerCase(), cr = oe.card.trim().toLowerCase(), _r = oe.channel.trim().toLowerCase(), lr = oe.operator.trim().toLowerCase(), dr = STATUS_TABS.find((mn) => mn.key === M);
      return h.filter((mn) => {
        var _a;
        const Rr = getFullName(mn).toLowerCase(), Nr = stringifyForSearch(mn).toLowerCase(), Wr = getStatusId(mn), Pr = M === "all" || ((_a = dr == null ? void 0 : dr.ids) == null ? void 0 : _a.includes(Wr)), Ir = !Ht || Nr.includes(Ht), zr = !wr || Rr.includes(wr), or = !oe.phone || String((mn == null ? void 0 : mn.phone_number) || "").includes(oe.phone), Ar = !oe.resident || (oe.resident === "\u0414\u0430" ? mn == null ? void 0 : mn.is_resident : !(mn == null ? void 0 : mn.is_resident)), ar = !cr || String((mn == null ? void 0 : mn.card_name) || "").toLowerCase().includes(cr), br = !_r || getRequestCreator(mn).toLowerCase().includes(_r), rn = !lr || String((mn == null ? void 0 : mn.operator_fio) || "").toLowerCase().includes(lr);
        return Pr && Ir && zr && or && Ar && ar && br && rn;
      });
    }, [
      M,
      oe,
      h
    ]), $e = reactExports.useMemo(() => Object.keys(fe).length ? STATUS_TABS.reduce((Ht, wr) => (Ht[wr.key] = wr.ids ? wr.ids.reduce((cr, _r) => cr + Number(fe[_r] || 0), 0) : te, Ht), {}) : getStatusStats(h), [
      te,
      fe,
      h
    ]), Pe = le, Te = (D - 1) * PAGE_SIZE, Ie = Re, jt = Ie.length > 0 && Ie.every((Ht) => p.includes(Ht.ID)), ut = reactExports.useMemo(() => [
      .../* @__PURE__ */ new Set([
        1,
        Pe,
        D - 1,
        D,
        D + 1
      ])
    ].filter((wr) => wr >= 1 && wr <= Pe).sort((wr, cr) => wr - cr), [
      D,
      Pe
    ]), it = [
      {
        key: "all",
        label: "\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u044F\u0432\u043E\u043A",
        value: $e.all || 0,
        icon: Inbox,
        tone: "neutral"
      },
      {
        key: "processed",
        label: "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E",
        value: $e.processed || 0,
        icon: Clock3,
        tone: "warning"
      },
      {
        key: "approved",
        label: "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043E",
        value: $e.approved || 0,
        icon: CircleCheck,
        tone: "success"
      },
      {
        key: "rejected",
        tabKey: "bad-data",
        label: "\u041E\u0442\u043A\u0430\u0437/\u0440\u0438\u0441\u043A\u0438",
        value: ($e["bad-data"] || 0) + ($e["card-denied"] || 0) + ($e["not-approved"] || 0),
        icon: CircleX,
        tone: "danger"
      }
    ], Je = (Ht) => {
      const wr = Ie.map((cr) => cr.ID);
      m((cr) => Ht ? [
        .../* @__PURE__ */ new Set([
          ...cr,
          ...wr
        ])
      ] : cr.filter((_r) => !wr.includes(_r)));
    }, $t = (Ht, wr) => {
      m((cr) => wr ? cr.includes(Ht) ? cr : [
        ...cr,
        Ht
      ] : cr.filter((_r) => _r !== Ht));
    }, kt = () => {
      const Ht = Re.map((cr) => cr.ID), wr = Ht.length > 0 && Ht.every((cr) => p.includes(cr));
      m((cr) => wr ? cr.filter((_r) => !Ht.includes(_r)) : [
        .../* @__PURE__ */ new Set([
          ...cr,
          ...Ht
        ])
      ]);
    }, sr = async (Ht) => {
      if (!Ht || p.length === 0) return;
      if (h.filter((cr) => p.includes(cr.ID) && getStatusId(cr) === 7).length > 0) {
        ie({
          show: true,
          message: "\u041D\u0435\u043B\u044C\u0437\u044F \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0434\u043B\u044F \u0437\u0430\u044F\u0432\u043E\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043D\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u043E\u043C",
          type: "error"
        });
        return;
      }
      try {
        await Promise.all(p.map((cr) => apiClientApplication.patch(`/applications/${cr}`, {
          application_status_id: +Ht
        }, {
          headers: ye()
        }))), i("status", ""), R(""), _e(), m([]);
      } catch (cr) {
        console.error(cr);
      }
    }, Cr = async (Ht) => {
      try {
        await apiClientApplication.patch(`/applications/${Ht.ID}`, {}, {
          headers: ye()
        });
      } catch (wr) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430:", wr);
      } finally {
        u(`/agent/card/${Ht.ID}`);
      }
    };
    return reactExports.useEffect(() => {
      _e();
    }, [
      _e
    ]), reactExports.useEffect(() => {
      const Ht = window.setTimeout(() => me(oe.query), 350);
      return () => window.clearTimeout(Ht);
    }, [
      oe.query
    ]), reactExports.useEffect(() => {
      O(1);
    }, [
      M,
      S,
      ge,
      oe.dateFrom,
      oe.dateTo
    ]), reactExports.useEffect(() => {
      D > Pe && O(Pe);
    }, [
      D,
      Pe
    ]), jsxRuntimeExports.jsx("div", {
      className: "applications-list content-page applications-list-redesign",
      children: jsxRuntimeExports.jsxs("main", {
        children: [
          xe.show && jsxRuntimeExports.jsx(AlertMessage, {
            message: xe.message,
            type: xe.type,
            onClose: () => ie({
              ...xe,
              show: false
            }),
            duration: 5e3
          }),
          jsxRuntimeExports.jsx("section", {
            className: "applications-hero",
            children: jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("h1", {
                  children: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u044B"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0437\u0430\u044F\u0432\u043E\u043A \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u043D\u0430 \u0432\u044B\u043F\u0443\u0441\u043A \u043A\u0430\u0440\u0442"
                })
              ]
            })
          }),
          jsxRuntimeExports.jsx("section", {
            className: "applications-stats",
            children: it.map((Ht) => {
              const wr = Ht.icon;
              return jsxRuntimeExports.jsxs("button", {
                type: "button",
                className: `applications-stat applications-stat--${Ht.tone}`,
                onClick: () => T(Ht.tabKey || Ht.key),
                children: [
                  jsxRuntimeExports.jsx("span", {
                    className: "applications-stat__icon",
                    children: jsxRuntimeExports.jsx(wr, {
                      size: 20
                    })
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: Ht.value
                      }),
                      jsxRuntimeExports.jsx("small", {
                        children: Ht.label
                      })
                    ]
                  })
                ]
              }, Ht.key);
            })
          }),
          jsxRuntimeExports.jsx("section", {
            className: "applications-tabs",
            "aria-label": "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0443",
            children: STATUS_TABS.map((Ht) => jsxRuntimeExports.jsxs("button", {
              type: "button",
              className: M === Ht.key ? "active" : "",
              onClick: () => T(Ht.key),
              children: [
                Ht.label,
                jsxRuntimeExports.jsx("span", {
                  children: $e[Ht.key] || 0
                })
              ]
            }, Ht.key))
          }),
          jsxRuntimeExports.jsxs("section", {
            className: "applications-toolbar",
            children: [
              jsxRuntimeExports.jsxs("label", {
                className: "applications-search",
                children: [
                  jsxRuntimeExports.jsx(Search$1, {
                    size: 19
                  }),
                  jsxRuntimeExports.jsx("input", {
                    type: "search",
                    placeholder: "\u041F\u043E\u0438\u0441\u043A: \u0424\u0418\u041E, \u0442\u0435\u043B\u0435\u0444\u043E\u043D, ID, \u043A\u0430\u0440\u0442\u0430",
                    value: oe.query,
                    onChange: (Ht) => Se("query", Ht.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "applications-period-range",
                "aria-label": "\u041F\u0435\u0440\u0438\u043E\u0434 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438",
                children: [
                  jsxRuntimeExports.jsx(CalendarDays, {
                    size: 18
                  }),
                  jsxRuntimeExports.jsx(CustomDateInput, {
                    id: "applications-date-from",
                    value: oe.dateFrom,
                    onChange: (Ht) => Se("dateFrom", Ht),
                    placeholder: "\u041E\u0442",
                    variant: "compact"
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u043F\u043E"
                  }),
                  jsxRuntimeExports.jsx(CustomDateInput, {
                    id: "applications-date-to",
                    value: oe.dateTo,
                    onChange: (Ht) => Se("dateTo", Ht),
                    placeholder: "\u0414\u043E",
                    variant: "compact"
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "applications-toolbar__actions",
                children: [
                  jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    className: j ? "applications-action active" : "applications-action",
                    onClick: () => w((Ht) => !Ht),
                    children: [
                      jsxRuntimeExports.jsx(SlidersHorizontal, {
                        size: 18
                      }),
                      "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    className: S ? "applications-action active" : "applications-action",
                    onClick: () => {
                      C((Ht) => !Ht), T("all"), O(1), m([]);
                    },
                    children: [
                      jsxRuntimeExports.jsx(Archive, {
                        size: 18
                      }),
                      "\u0410\u0440\u0445\u0438\u0432"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    className: "applications-action",
                    onClick: kt,
                    disabled: Re.length === 0,
                    children: [
                      jsxRuntimeExports.jsx(CircleCheck, {
                        size: 18
                      }),
                      "\u0412\u044B\u0431\u0440\u0430\u0442\u044C"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    className: "applications-action applications-action--primary",
                    onClick: ve,
                    children: [
                      jsxRuntimeExports.jsx(Download, {
                        size: 18
                      }),
                      "\u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430"
                    ]
                  })
                ]
              })
            ]
          }),
          j && jsxRuntimeExports.jsxs("section", {
            className: "applications-filters animate-slideIn",
            children: [
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0424\u0418\u041E"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041A\u043B\u0438\u0435\u043D\u0442",
                    value: oe.fullName,
                    onChange: (Ht) => Se("fullName", Ht.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "992...",
                    value: oe.phone,
                    onChange: (Ht) => Se("phone", Ht.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0442"
                  }),
                  jsxRuntimeExports.jsx(Select, {
                    id: "resident",
                    value: oe.resident,
                    onChange: (Ht) => Se("resident", Ht),
                    options: RESIDENT_OPTIONS,
                    placeholder: "\u0412\u0441\u0435"
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041A\u0430\u0440\u0442\u0430"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0422\u0438\u043F \u043A\u0430\u0440\u0442\u044B",
                    value: oe.card,
                    onChange: (Ht) => Se("card", Ht.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041A\u0430\u043D\u0430\u043B"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A",
                    value: oe.channel,
                    onChange: (Ht) => Se("channel", Ht.target.value)
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u0424\u0418\u041E \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",
                    value: oe.operator,
                    onChange: (Ht) => Se("operator", Ht.target.value)
                  })
                ]
              })
            ]
          }),
          p.length > 0 && jsxRuntimeExports.jsxs("section", {
            className: "applications-bulk",
            children: [
              jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u0412\u044B\u0431\u0440\u0430\u043D\u043E \u0437\u0430\u044F\u0432\u043E\u043A: ",
                  p.length
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "applications-bulk__actions",
                children: [
                  jsxRuntimeExports.jsx(Select, {
                    id: "bulk-status",
                    className: "applications-bulk-status-select",
                    value: _,
                    onChange: (Ht) => {
                      R(Ht), sr(Ht);
                    },
                    options: status.filter((Ht, wr) => wr > 0 && Ht.value),
                    placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0442\u0443\u0441",
                    autoSelectFirst: false,
                    "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u044F\u0432\u043E\u043A"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "applications-clear-selection",
                    onClick: () => m([]),
                    children: "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0431\u043E\u0440"
                  })
                ]
              })
            ]
          }),
          jsxRuntimeExports.jsxs("section", {
            className: "applications-table-card",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "applications-table-wrap",
                children: [
                  jsxRuntimeExports.jsxs("table", {
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              className: "applications-checkbox-cell",
                              children: jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                checked: jt,
                                onChange: (Ht) => Je(Ht.target.checked),
                                onClick: (Ht) => Ht.stopPropagation(),
                                "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u0437\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"
                              })
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "ID"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041A\u043B\u0438\u0435\u043D\u0442"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041E\u0444\u0438\u0441 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041A\u0430\u0440\u0442\u0430"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041A\u0430\u043D\u0430\u043B"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0421\u0442\u0430\u0442\u0443\u0441"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440"
                            }),
                            jsxRuntimeExports.jsx("th", {
                              children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
                            })
                          ]
                        })
                      }),
                      jsxRuntimeExports.jsxs("tbody", {
                        children: [
                          Ie.map((Ht) => {
                            const wr = getStatusGroup(Ht), cr = getFullName(Ht);
                            return jsxRuntimeExports.jsxs("tr", {
                              className: p.includes(Ht.ID) ? "applications-row--selected" : "",
                              children: [
                                jsxRuntimeExports.jsx("td", {
                                  className: "applications-checkbox-cell",
                                  onClick: (_r) => _r.stopPropagation(),
                                  children: jsxRuntimeExports.jsx("input", {
                                    type: "checkbox",
                                    checked: p.includes(Ht.ID),
                                    onChange: (_r) => $t(Ht.ID, _r.target.checked),
                                    "aria-label": `\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 ${Ht.ID}`
                                  })
                                }),
                                jsxRuntimeExports.jsxs("td", {
                                  className: "applications-id",
                                  children: [
                                    "#",
                                    Ht.ID
                                  ]
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-client",
                                    children: [
                                      jsxRuntimeExports.jsx("span", {
                                        className: "applications-avatar",
                                        children: getInitials(Ht)
                                      }),
                                      jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          jsxRuntimeExports.jsx("strong", {
                                            children: cr
                                          }),
                                          jsxRuntimeExports.jsx("small", {
                                            children: Ht.phone_number || "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                                          })
                                        ]
                                      })
                                    ]
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("span", {
                                    className: "applications-office",
                                    children: [
                                      jsxRuntimeExports.jsx(BriefcaseBusiness, {
                                        size: 16
                                      }),
                                      Ht.receiving_office || "\u041E\u0444\u0438\u0441 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                                    ]
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-card-info",
                                    children: [
                                      jsxRuntimeExports.jsx("strong", {
                                        children: Ht.card_name || Ht.card_type || "\u041A\u0430\u0440\u0442\u0430 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430"
                                      }),
                                      jsxRuntimeExports.jsx("small", {
                                        children: Ht.card_code || Ht.last_card_numbers || "\u041A\u043E\u0434 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                                      })
                                    ]
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: "applications-channel",
                                    children: getRequestCreator(Ht)
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: `applications-status applications-status--${wr}`,
                                    children: getStatusLabel(Ht)
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: "applications-operator",
                                    children: Ht.operator_fio || "\u041D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D"
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-row-actions",
                                    children: [
                                      jsxRuntimeExports.jsxs("button", {
                                        type: "button",
                                        className: "applications-details-btn",
                                        onClick: (_r) => {
                                          _r.stopPropagation(), E(Ht);
                                        },
                                        children: [
                                          jsxRuntimeExports.jsx(FileText, {
                                            size: 16
                                          }),
                                          "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"
                                        ]
                                      }),
                                      jsxRuntimeExports.jsxs("button", {
                                        type: "button",
                                        className: "applications-open-btn",
                                        onClick: (_r) => {
                                          _r.stopPropagation(), Cr(Ht);
                                        },
                                        children: [
                                          jsxRuntimeExports.jsx(ExternalLink, {
                                            size: 16
                                          }),
                                          "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0437\u0430\u044F\u0432\u043A\u0435"
                                        ]
                                      })
                                    ]
                                  })
                                })
                              ]
                            }, Ht.ID);
                          }),
                          !v && Ie.length === 0 && jsxRuntimeExports.jsx("tr", {
                            children: jsxRuntimeExports.jsx("td", {
                              colSpan: 9,
                              children: jsxRuntimeExports.jsx("div", {
                                className: "applications-empty",
                                children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F"
                              })
                            })
                          })
                        ]
                      })
                    ]
                  }),
                  v && jsxRuntimeExports.jsx("div", {
                    className: "applications-loading",
                    children: jsxRuntimeExports.jsx(Spinner, {})
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("footer", {
                className: "applications-table-footer",
                children: [
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E",
                      " ",
                      Ie.length === 0 ? "0" : `${Te + 1}-${Math.min(Te + Ie.length, q)}`,
                      " ",
                      "\u0438\u0437 ",
                      q,
                      " \u0437\u0430\u044F\u0432\u043E\u043A"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "applications-pagination",
                    children: [
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: () => O((Ht) => Math.max(1, Ht - 1)),
                        disabled: D === 1,
                        "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                        children: jsxRuntimeExports.jsx(ChevronLeft, {
                          size: 17
                        })
                      }),
                      ut.map((Ht) => jsxRuntimeExports.jsx("button", {
                        type: "button",
                        className: D === Ht ? "active" : "",
                        onClick: () => O(Ht),
                        children: Ht
                      }, Ht)),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: () => O((Ht) => Math.min(Pe, Ht + 1)),
                        disabled: D === Pe,
                        "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                        children: jsxRuntimeExports.jsx(ChevronRight, {
                          size: 17
                        })
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          b && jsxRuntimeExports.jsx("div", {
            className: "application-details-overlay",
            onClick: () => E(null),
            children: jsxRuntimeExports.jsxs("div", {
              className: "application-details-modal",
              onClick: (Ht) => Ht.stopPropagation(),
              children: [
                jsxRuntimeExports.jsxs("header", {
                  className: "application-details-modal__header",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      children: [
                        jsxRuntimeExports.jsxs("div", {
                          className: "application-details-modal__title",
                          children: [
                            jsxRuntimeExports.jsxs("h2", {
                              children: [
                                "\u0417\u0430\u044F\u0432\u043A\u0430 #",
                                (b == null ? void 0 : b.ID) || ""
                              ]
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: `applications-status applications-status--${getStatusGroup(b)}`,
                              children: getStatusLabel(b)
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: getFullName(b)
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "application-details-modal__close",
                      onClick: () => E(null),
                      "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                      children: "\xD7"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "application-details-modal__grid",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(Phone, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: b.phone_number || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(CreditCard, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u041A\u0430\u0440\u0442\u0430"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: b.card_name || b.card_type || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(MapPin, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0418\u041D\u041D"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: b.inn || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(Building2, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u041E\u0444\u0438\u0441 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: b.receiving_office || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(CalendarDays, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: formatDate$1(b.CreatedAt)
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-detail-card",
                      children: [
                        jsxRuntimeExports.jsx(Eye, {
                          size: 21
                        }),
                        jsxRuntimeExports.jsx("span", {
                          children: "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440"
                        }),
                        jsxRuntimeExports.jsx("strong", {
                          children: b.operator_fio || "\u041D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D"
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("section", {
                  className: "application-documents",
                  children: [
                    jsxRuntimeExports.jsxs("div", {
                      className: "application-documents__head",
                      children: [
                        jsxRuntimeExports.jsx("h3", {
                          children: "\u0421\u043A\u0430\u043D\u044B \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"
                        }),
                        jsxRuntimeExports.jsxs("span", {
                          children: [
                            "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E",
                            " ",
                            PASSPORT_DOCUMENTS.filter((Ht) => b == null ? void 0 : b[Ht.key]).length,
                            " \u0438\u0437",
                            " ",
                            PASSPORT_DOCUMENTS.length
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("div", {
                      className: "application-documents__grid",
                      children: PASSPORT_DOCUMENTS.map((Ht) => {
                        const wr = b == null ? void 0 : b[Ht.key], cr = getUploadUrl(wr);
                        return jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: wr ? "application-document" : "application-document application-document--empty",
                          onClick: () => {
                            cr && window.open(cr, "_blank");
                          },
                          disabled: !wr,
                          children: [
                            wr ? jsxRuntimeExports.jsx("img", {
                              src: cr,
                              alt: Ht.label
                            }) : jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FileImage, {
                                  size: 34
                                }),
                                "\u041D\u0435\u0442 \u0444\u0430\u0439\u043B\u0430"
                              ]
                            }),
                            jsxRuntimeExports.jsx("small", {
                              children: Ht.label
                            })
                          ]
                        }, Ht.key);
                      })
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    });
  };
}
