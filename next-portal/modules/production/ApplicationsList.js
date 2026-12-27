// Recovered from the production release. Shared dependencies are bound once.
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
  NativeTableFrame,
  PAGE_SIZE$1,
  PASSPORT_DOCUMENTS,
  Phone,
  RESIDENT_OPTIONS,
  STATUS_TABS,
  Search$1,
  Select,
  SlidersHorizontal,
  Spinner,
  apiClientApplication,
  formatDate$2,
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
  useAppearanceStore,
  useFormStore,
  useNavigate,
  useSearchParams,
  useWebSocket
}) {
  return function ApplicationsList() {
    const i = useAppearanceStore((zt) => zt.style === "neumorphic"), { setData: u } = useFormStore(), d = useNavigate(), [f] = useSearchParams(), p = f.get("search") || "", [m, h] = reactExports.useState([]), [g, v] = reactExports.useState([]), [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(null), [w, S] = reactExports.useState(false), [C, _] = reactExports.useState(false), [R, D] = reactExports.useState(""), [T, O] = reactExports.useState("all"), [M, H] = reactExports.useState(1), [Y, ee] = reactExports.useState(0), [ne, ie] = reactExports.useState(0), [se, fe] = reactExports.useState(1), [de, he] = reactExports.useState({}), [Ae, ce] = reactExports.useState(p), oe = reactExports.useRef(0), [pe, ue] = reactExports.useState({
      query: p,
      fullName: "",
      phone: "",
      resident: "",
      card: "",
      channel: "",
      operator: "",
      dateFrom: "",
      dateTo: ""
    }), [le, ve] = reactExports.useState({
      show: false,
      message: "",
      type: "info"
    }), be = (() => {
      const zt = "ws://10.65.10.20:7676";
      return !zt.includes("localhost") && !zt.includes("127.0.0.1") ? zt + "/applications/portal" : `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.hostname}:7676/applications/portal`;
    })(), Ee = reactExports.useCallback(() => ({
      Authorization: `Bearer ${localStorage.getItem("access_token")}`
    }), []), _e = reactExports.useCallback(async () => {
      var _a;
      const zt = ++oe.current;
      try {
        b(true);
        const or = {
          with_meta: true,
          page: M,
          page_size: PAGE_SIZE$1
        }, _r = STATUS_TABS.find((rr) => rr.key === T);
        ((_a = _r == null ? void 0 : _r.ids) == null ? void 0 : _a.length) === 1 && (or.status_id = _r.ids[0]), pe.dateFrom && (or.date_from = pe.dateFrom), pe.dateTo && (or.date_to = pe.dateTo), Ae.trim() && (or.search = Ae.trim());
        const $t = await apiClientApplication.get(C ? "/applications/archive" : "/applications", {
          params: or,
          headers: Ee()
        });
        if (zt !== oe.current) return;
        const ir = $t.data || {}, Pr = Array.isArray(ir) ? ir : ir.items || [];
        v(Pr), ee(Array.isArray(ir) ? Pr.length : Number(ir.total || 0)), ie(Array.isArray(ir) ? Pr.length : Number(ir.all_total || 0)), fe(Array.isArray(ir) ? 1 : Math.max(1, Number(ir.total_pages || 1))), he(Array.isArray(ir) ? {} : ir.status_counts || {});
      } catch (or) {
        console.log("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0437\u0430\u044F\u0432\u043E\u043A:", or);
      } finally {
        zt === oe.current && b(false);
      }
    }, [
      T,
      C,
      M,
      Ae,
      pe.dateFrom,
      pe.dateTo,
      Ee
    ]), xe = reactExports.useCallback((zt) => {
      ve({
        show: true,
        message: `\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 #${zt.ID} \u043E\u0442 ${getRequestCreator(zt)}`,
        type: "info"
      }), C || _e();
    }, [
      C,
      _e
    ]);
    useWebSocket(be, xe, [
      C
    ]);
    const Se = async () => {
      try {
        const zt = "http://10.65.10.20:7575", or = localStorage.getItem("access_token"), _r = await fetch(`${zt}/automation/application`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${or}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            application_ids: m
          })
        });
        if (!_r.ok) throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 \u0444\u0430\u0439\u043B\u0430");
        const $t = await _r.blob(), ir = window.URL.createObjectURL($t), Pr = document.createElement("a");
        Pr.href = ir, Pr.download = "\u041E\u0442\u0447\u0435\u0442 \u0437\u0430\u044F\u0432\u043E\u043A.xlsx", document.body.appendChild(Pr), Pr.click(), Pr.remove(), window.URL.revokeObjectURL(ir);
      } catch (zt) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u0433\u0440\u0443\u0437\u043A\u0438:", zt);
      }
    }, je = (zt, or) => {
      ue((_r) => ({
        ..._r,
        [zt]: or
      }));
    }, Te = reactExports.useMemo(() => {
      if (!Array.isArray(g)) return [];
      const zt = pe.query.trim().toLowerCase(), or = pe.fullName.trim().toLowerCase(), _r = pe.card.trim().toLowerCase(), $t = pe.channel.trim().toLowerCase(), ir = pe.operator.trim().toLowerCase(), Pr = STATUS_TABS.find((rr) => rr.key === T);
      return g.filter((rr) => {
        var _a;
        const wr = getFullName(rr).toLowerCase(), Tr = stringifyForSearch(rr).toLowerCase(), cr = getStatusId(rr), xr = T === "all" || ((_a = Pr == null ? void 0 : Pr.ids) == null ? void 0 : _a.includes(cr)), Ur = !zt || Tr.includes(zt), er = !or || wr.includes(or), mr = !pe.phone || String((rr == null ? void 0 : rr.phone_number) || "").includes(pe.phone), nr = !pe.resident || (pe.resident === "\u0414\u0430" ? rr == null ? void 0 : rr.is_resident : !(rr == null ? void 0 : rr.is_resident)), yr = !_r || String((rr == null ? void 0 : rr.card_name) || "").toLowerCase().includes(_r), rn = !$t || getRequestCreator(rr).toLowerCase().includes($t), mn = !ir || String((rr == null ? void 0 : rr.operator_fio) || "").toLowerCase().includes(ir);
        return xr && Ur && er && mr && nr && yr && rn && mn;
      });
    }, [
      T,
      pe,
      g
    ]), Ie = reactExports.useMemo(() => Object.keys(de).length ? STATUS_TABS.reduce((zt, or) => (zt[or.key] = or.ids ? or.ids.reduce((_r, $t) => _r + Number(de[$t] || 0), 0) : ne, zt), {}) : getStatusStats(g), [
      ne,
      de,
      g
    ]), ke = se, $e = (M - 1) * PAGE_SIZE$1, ct = Te, jt = ct.length > 0 && ct.every((zt) => m.includes(zt.ID)), St = reactExports.useMemo(() => [
      .../* @__PURE__ */ new Set([
        1,
        ke,
        M - 1,
        M,
        M + 1
      ])
    ].filter((or) => or >= 1 && or <= ke).sort((or, _r) => or - _r), [
      M,
      ke
    ]), it = [
      {
        key: "all",
        label: "\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u044F\u0432\u043E\u043A",
        value: Ie.all || 0,
        icon: Inbox,
        tone: "neutral"
      },
      {
        key: "processed",
        label: "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E",
        value: Ie.processed || 0,
        icon: Clock3,
        tone: "warning"
      },
      {
        key: "approved",
        label: "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043E",
        value: Ie.approved || 0,
        icon: CircleCheck,
        tone: "success"
      },
      {
        key: "rejected",
        tabKey: "bad-data",
        label: "\u041E\u0442\u043A\u0430\u0437/\u0440\u0438\u0441\u043A\u0438",
        value: (Ie["bad-data"] || 0) + (Ie["card-denied"] || 0) + (Ie["not-approved"] || 0),
        icon: CircleX,
        tone: "danger"
      }
    ], Ft = (zt) => {
      const or = ct.map((_r) => _r.ID);
      h((_r) => zt ? [
        .../* @__PURE__ */ new Set([
          ..._r,
          ...or
        ])
      ] : _r.filter(($t) => !or.includes($t)));
    }, kt = (zt, or) => {
      h((_r) => or ? _r.includes(zt) ? _r : [
        ..._r,
        zt
      ] : _r.filter(($t) => $t !== zt));
    }, pr = () => {
      const zt = Te.map((_r) => _r.ID), or = zt.length > 0 && zt.every((_r) => m.includes(_r));
      h((_r) => or ? _r.filter(($t) => !zt.includes($t)) : [
        .../* @__PURE__ */ new Set([
          ..._r,
          ...zt
        ])
      ]);
    }, Ir = async (zt) => {
      if (!zt || m.length === 0) return;
      if (g.filter((_r) => m.includes(_r.ID) && getStatusId(_r) === 7).length > 0) {
        ve({
          show: true,
          message: "\u041D\u0435\u043B\u044C\u0437\u044F \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0434\u043B\u044F \u0437\u0430\u044F\u0432\u043E\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043D\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u044B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u043E\u043C",
          type: "error"
        });
        return;
      }
      try {
        await Promise.all(m.map((_r) => apiClientApplication.patch(`/applications/${_r}`, {
          application_status_id: +zt
        }, {
          headers: Ee()
        }))), u("status", ""), D(""), _e(), h([]);
      } catch (_r) {
        console.error(_r);
      }
    }, vr = async (zt) => {
      try {
        await apiClientApplication.patch(`/applications/${zt.ID}`, {}, {
          headers: Ee()
        });
      } catch (or) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430:", or);
      } finally {
        d(`/agent/card/${zt.ID}`);
      }
    };
    return reactExports.useEffect(() => {
      _e();
    }, [
      _e
    ]), reactExports.useEffect(() => {
      const zt = window.setTimeout(() => ce(pe.query), 350);
      return () => window.clearTimeout(zt);
    }, [
      pe.query
    ]), reactExports.useEffect(() => {
      H(1);
    }, [
      T,
      C,
      Ae,
      pe.dateFrom,
      pe.dateTo
    ]), reactExports.useEffect(() => {
      M > ke && H(ke);
    }, [
      M,
      ke
    ]), jsxRuntimeExports.jsx("div", {
      className: "applications-list content-page applications-list-redesign",
      children: jsxRuntimeExports.jsxs("main", {
        children: [
          le.show && jsxRuntimeExports.jsx(AlertMessage, {
            message: le.message,
            type: le.type,
            onClose: () => ve({
              ...le,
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
            children: it.map((zt) => {
              const or = zt.icon;
              return jsxRuntimeExports.jsxs("button", {
                type: "button",
                className: `applications-stat applications-stat--${zt.tone}`,
                onClick: () => O(zt.tabKey || zt.key),
                children: [
                  jsxRuntimeExports.jsx("span", {
                    className: "applications-stat__icon",
                    children: jsxRuntimeExports.jsx(or, {
                      size: 20
                    })
                  }),
                  jsxRuntimeExports.jsxs("span", {
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: zt.value
                      }),
                      jsxRuntimeExports.jsx("small", {
                        children: zt.label
                      })
                    ]
                  })
                ]
              }, zt.key);
            })
          }),
          !i && jsxRuntimeExports.jsx("section", {
            className: "applications-tabs",
            "aria-label": "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0443",
            children: STATUS_TABS.map((zt) => jsxRuntimeExports.jsxs("button", {
              type: "button",
              className: T === zt.key ? "active" : "",
              onClick: () => O(zt.key),
              children: [
                zt.label,
                jsxRuntimeExports.jsx("span", {
                  children: Ie[zt.key] || 0
                })
              ]
            }, zt.key))
          }),
          jsxRuntimeExports.jsxs("section", {
            className: "applications-toolbar",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "applications-pagination",
                children: [
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: () => H((zt) => Math.max(1, zt - 1)),
                    disabled: M === 1,
                    "aria-label": "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                    children: jsxRuntimeExports.jsx(ChevronLeft, {
                      size: 17
                    })
                  }),
                  St.map((zt) => jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: M === zt ? "active" : "",
                    onClick: () => H(zt),
                    children: zt
                  }, zt)),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: () => H((zt) => Math.min(ke, zt + 1)),
                    disabled: M === ke,
                    "aria-label": "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
                    children: jsxRuntimeExports.jsx(ChevronRight, {
                      size: 17
                    })
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("label", {
                className: "applications-search",
                children: [
                  jsxRuntimeExports.jsx(Search$1, {
                    size: 19
                  }),
                  jsxRuntimeExports.jsx("input", {
                    type: "search",
                    placeholder: "\u041F\u043E\u0438\u0441\u043A: \u0424\u0418\u041E, \u0442\u0435\u043B\u0435\u0444\u043E\u043D, ID, \u043A\u0430\u0440\u0442\u0430",
                    value: pe.query,
                    onChange: (zt) => je("query", zt.target.value)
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
                    value: pe.dateFrom,
                    onChange: (zt) => je("dateFrom", zt),
                    placeholder: "\u041E\u0442",
                    variant: "compact"
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u043F\u043E"
                  }),
                  jsxRuntimeExports.jsx(CustomDateInput, {
                    id: "applications-date-to",
                    value: pe.dateTo,
                    onChange: (zt) => je("dateTo", zt),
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
                    className: w ? "applications-action active" : "applications-action",
                    onClick: () => S((zt) => !zt),
                    children: [
                      jsxRuntimeExports.jsx(SlidersHorizontal, {
                        size: 18
                      }),
                      "\u0424\u0438\u043B\u044C\u0442\u0440\u044B"
                    ]
                  }),
                  jsxRuntimeExports.jsxs("button", {
                    type: "button",
                    className: C ? "applications-action active" : "applications-action",
                    onClick: () => {
                      _((zt) => !zt), O("all"), H(1), h([]);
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
                    onClick: pr,
                    disabled: Te.length === 0,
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
                    onClick: Se,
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
          w && jsxRuntimeExports.jsxs("section", {
            className: "applications-filters animate-slideIn",
            children: [
              jsxRuntimeExports.jsxs("label", {
                children: [
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0424\u0418\u041E"
                  }),
                  jsxRuntimeExports.jsx("input", {
                    placeholder: "\u041A\u043B\u0438\u0435\u043D\u0442",
                    value: pe.fullName,
                    onChange: (zt) => je("fullName", zt.target.value)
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
                    value: pe.phone,
                    onChange: (zt) => je("phone", zt.target.value)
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
                    value: pe.resident,
                    onChange: (zt) => je("resident", zt),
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
                    value: pe.card,
                    onChange: (zt) => je("card", zt.target.value)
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
                    value: pe.channel,
                    onChange: (zt) => je("channel", zt.target.value)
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
                    value: pe.operator,
                    onChange: (zt) => je("operator", zt.target.value)
                  })
                ]
              })
            ]
          }),
          m.length > 0 && jsxRuntimeExports.jsxs("section", {
            className: "applications-bulk",
            children: [
              jsxRuntimeExports.jsxs("span", {
                children: [
                  "\u0412\u044B\u0431\u0440\u0430\u043D\u043E \u0437\u0430\u044F\u0432\u043E\u043A: ",
                  m.length
                ]
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "applications-bulk__actions",
                children: [
                  jsxRuntimeExports.jsx(Select, {
                    id: "bulk-status",
                    className: "applications-bulk-status-select",
                    value: R,
                    onChange: (zt) => {
                      D(zt), Ir(zt);
                    },
                    options: status.filter((zt, or) => or > 0 && zt.value),
                    placeholder: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0442\u0443\u0441",
                    autoSelectFirst: false,
                    "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u044F\u0432\u043E\u043A"
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    className: "applications-clear-selection",
                    onClick: () => h([]),
                    children: "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0431\u043E\u0440"
                  })
                ]
              })
            ]
          }),
          jsxRuntimeExports.jsxs("section", {
            className: "applications-table-card",
            children: [
              jsxRuntimeExports.jsxs(NativeTableFrame, {
                tableId: "card-applications-v2",
                children: [
                  jsxRuntimeExports.jsxs("table", {
                    "data-flex-ignore": i ? "true" : void 0,
                    children: [
                      jsxRuntimeExports.jsx("thead", {
                        children: jsxRuntimeExports.jsxs("tr", {
                          children: [
                            jsxRuntimeExports.jsx("th", {
                              className: "applications-checkbox-cell",
                              children: jsxRuntimeExports.jsx("input", {
                                type: "checkbox",
                                checked: jt,
                                onChange: (zt) => Ft(zt.target.checked),
                                onClick: (zt) => zt.stopPropagation(),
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
                            jsxRuntimeExports.jsxs("th", {
                              children: [
                                "\u0421\u0442\u0430\u0442\u0443\u0441",
                                i && jsxRuntimeExports.jsx("select", {
                                  "aria-label": "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438",
                                  value: T,
                                  onChange: (zt) => {
                                    O(zt.target.value), H(1);
                                  },
                                  children: STATUS_TABS.map((zt) => jsxRuntimeExports.jsxs("option", {
                                    value: zt.key,
                                    children: [
                                      zt.label,
                                      " (",
                                      Ie[zt.key] || 0,
                                      ")"
                                    ]
                                  }, zt.key))
                                })
                              ]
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
                          ct.map((zt) => {
                            const or = getStatusGroup(zt), _r = getFullName(zt);
                            return jsxRuntimeExports.jsxs("tr", {
                              className: m.includes(zt.ID) ? "applications-row--selected" : "",
                              children: [
                                jsxRuntimeExports.jsx("td", {
                                  className: "applications-checkbox-cell",
                                  onClick: ($t) => $t.stopPropagation(),
                                  children: jsxRuntimeExports.jsx("input", {
                                    type: "checkbox",
                                    checked: m.includes(zt.ID),
                                    onChange: ($t) => kt(zt.ID, $t.target.checked),
                                    "aria-label": `\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 ${zt.ID}`
                                  })
                                }),
                                jsxRuntimeExports.jsxs("td", {
                                  className: "applications-id",
                                  children: [
                                    "#",
                                    zt.ID
                                  ]
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-client",
                                    children: [
                                      jsxRuntimeExports.jsx("span", {
                                        className: "applications-avatar",
                                        children: getInitials(zt)
                                      }),
                                      jsxRuntimeExports.jsxs("span", {
                                        children: [
                                          jsxRuntimeExports.jsx("strong", {
                                            children: _r
                                          }),
                                          jsxRuntimeExports.jsx("small", {
                                            children: zt.phone_number || "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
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
                                      zt.receiving_office || "\u041E\u0444\u0438\u0441 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                                    ]
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-card-info",
                                    children: [
                                      jsxRuntimeExports.jsx("strong", {
                                        children: zt.card_name || zt.card_type || "\u041A\u0430\u0440\u0442\u0430 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430"
                                      }),
                                      jsxRuntimeExports.jsx("small", {
                                        children: zt.card_code || zt.last_card_numbers || "\u041A\u043E\u0434 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
                                      })
                                    ]
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: "applications-channel",
                                    children: getRequestCreator(zt)
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: `applications-status applications-status--${or}`,
                                    children: getStatusLabel(zt)
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsx("span", {
                                    className: "applications-operator",
                                    children: zt.operator_fio || "\u041D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D"
                                  })
                                }),
                                jsxRuntimeExports.jsx("td", {
                                  children: jsxRuntimeExports.jsxs("div", {
                                    className: "applications-row-actions",
                                    children: [
                                      jsxRuntimeExports.jsxs("button", {
                                        type: "button",
                                        className: "applications-details-btn",
                                        onClick: ($t) => {
                                          $t.stopPropagation(), j(zt);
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
                                        onClick: ($t) => {
                                          $t.stopPropagation(), vr(zt);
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
                            }, zt.ID);
                          }),
                          !A && ct.length === 0 && jsxRuntimeExports.jsx("tr", {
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
                  }, i ? "soft-volume" : "classic"),
                  A && jsxRuntimeExports.jsx("div", {
                    className: "applications-loading",
                    children: jsxRuntimeExports.jsx(Spinner, {})
                  })
                ]
              }),
              jsxRuntimeExports.jsx("footer", {
                className: "applications-table-footer",
                children: jsxRuntimeExports.jsxs("span", {
                  children: [
                    "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E",
                    " ",
                    ct.length === 0 ? "0" : `${$e + 1}-${Math.min($e + ct.length, Y)}`,
                    " ",
                    "\u0438\u0437 ",
                    Y,
                    " \u0437\u0430\u044F\u0432\u043E\u043A"
                  ]
                })
              })
            ]
          }),
          E && jsxRuntimeExports.jsx("div", {
            className: "application-details-overlay",
            onClick: () => j(null),
            children: jsxRuntimeExports.jsxs("div", {
              className: "application-details-modal",
              onClick: (zt) => zt.stopPropagation(),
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
                                (E == null ? void 0 : E.ID) || ""
                              ]
                            }),
                            jsxRuntimeExports.jsx("span", {
                              className: `applications-status applications-status--${getStatusGroup(E)}`,
                              children: getStatusLabel(E)
                            })
                          ]
                        }),
                        jsxRuntimeExports.jsx("p", {
                          children: getFullName(E)
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      className: "application-details-modal__close",
                      onClick: () => j(null),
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
                          children: E.phone_number || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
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
                          children: E.card_name || E.card_type || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430"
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
                          children: E.inn || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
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
                          children: E.receiving_office || "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"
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
                          children: formatDate$2(E.CreatedAt)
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
                          children: E.operator_fio || "\u041D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D"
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
                            PASSPORT_DOCUMENTS.filter((zt) => E == null ? void 0 : E[zt.key]).length,
                            " \u0438\u0437",
                            " ",
                            PASSPORT_DOCUMENTS.length
                          ]
                        })
                      ]
                    }),
                    jsxRuntimeExports.jsx("div", {
                      className: "application-documents__grid",
                      children: PASSPORT_DOCUMENTS.map((zt) => {
                        const or = E == null ? void 0 : E[zt.key], _r = getUploadUrl(or);
                        return jsxRuntimeExports.jsxs("button", {
                          type: "button",
                          className: or ? "application-document" : "application-document application-document--empty",
                          onClick: () => {
                            _r && window.open(_r, "_blank");
                          },
                          disabled: !or,
                          children: [
                            or ? jsxRuntimeExports.jsx("img", {
                              src: _r,
                              alt: zt.label
                            }) : jsxRuntimeExports.jsxs("span", {
                              children: [
                                jsxRuntimeExports.jsx(FileImage, {
                                  size: 34
                                }),
                                "\u041D\u0435\u0442 \u0444\u0430\u0439\u043B\u0430"
                              ]
                            }),
                            jsxRuntimeExports.jsx("small", {
                              children: zt.label
                            })
                          ]
                        }, zt.key);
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
