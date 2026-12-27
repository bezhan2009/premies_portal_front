// Recovered from the test release. Shared dependencies are bound once.
export default function bindComplianceRequests({
  Button$2,
  Card,
  ComplianceMatches,
  DocumentPreviewModal,
  Empty,
  FileText,
  ForwardTable,
  Input$1,
  Modal$2,
  PassportScanCard,
  Select$1,
  Space$1,
  Spin,
  Tag,
  Text$3,
  applicationDocument,
  complianceInfoRows,
  detailCards,
  emptyValue,
  filterComplianceRequests,
  findDocumentByType,
  formatComplianceCreatedAt,
  formatDateTime,
  getClientDocumentTypeLabel,
  getClientDocumentsByINN,
  jsxRuntimeExports,
  matchEntries,
  reactExports,
  resolveClientDocumentUrl,
  staticMethods,
  statusMeta$1
}) {
  return function ComplianceRequests() {
    var _a, _b;
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState({
      search: "",
      status: "",
      source: "",
      score: "",
      from: "",
      to: ""
    }), [p, m] = reactExports.useState(1), [h, g] = reactExports.useState(10), v = (_e, we) => {
      f((ve) => ({
        ...ve,
        [_e]: we ?? ""
      })), m(1);
    }, [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(null), [w, S] = reactExports.useState(null), [C, _] = reactExports.useState(false), [R, M] = reactExports.useState(false), [T, D] = reactExports.useState([]), [O, q] = reactExports.useState(false), [Y, te] = reactExports.useState(null), ne = async () => {
      b(true);
      try {
        const _e = localStorage.getItem("access_token"), ve = await fetch("http://10.65.10.19:7575/compliance/requests", {
          headers: {
            Authorization: `Bearer ${_e}`,
            "Content-Type": "application/json"
          }
        });
        if (!ve.ok) throw new Error("Failed to fetch compliance requests");
        const Se = await ve.json();
        u(Se || []);
      } catch (_e) {
        console.error("Error fetching compliance requests:", _e), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0437\u0430\u044F\u0432\u043E\u043A \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430");
      } finally {
        b(false);
      }
    }, le = async (_e) => {
      if (S(_e), j(null), D([]), te(null), M(false), _(true), _e.client_identifier ? (q(true), getClientDocumentsByINN(_e.client_identifier).then((we) => D(Array.isArray(we) ? we : [])).catch((we) => {
        console.error("Error fetching client documents:", we), D([]);
      }).finally(() => q(false))) : q(false), !!_e.application_id) {
        M(true);
        try {
          const we = localStorage.getItem("access_token"), Se = await fetch(`http://10.65.10.19:7676/applications/${_e.application_id}`, {
            headers: {
              Authorization: `Bearer ${we}`,
              "Content-Type": "application/json"
            }
          });
          if (!Se.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438");
          const Re = await Se.json();
          j(Re);
        } catch (we) {
          console.error("Error fetching application details:", we), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430\u044F\u0432\u043A\u0438");
        } finally {
          M(false);
        }
      }
    };
    reactExports.useEffect(() => {
      ne();
    }, []);
    const ce = async (_e, we) => {
      try {
        const ve = _e.id, Se = localStorage.getItem("access_token"), $e = await fetch(`http://10.65.10.19:7575/compliance/requests/${ve}/status`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${Se}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: we
          })
        });
        if (!$e.ok) {
          let Te = "Failed to update status";
          try {
            const Ie = await $e.json();
            Te = Ie.error || Ie.message || Te;
          } catch {
          }
          throw new Error(Te);
        }
        const Pe = $e.headers.get("Content-Type");
        if (Pe && Pe.includes("application/octet-stream")) {
          const Te = await $e.blob(), Ie = window.URL.createObjectURL(Te), jt = document.createElement("a");
          jt.style.display = "none", jt.href = Ie;
          let ut = "compliance_report.docx";
          const it = $e.headers.get("Content-Disposition");
          if (it && it.indexOf("filename=") !== -1) {
            const $t = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(it);
            $t != null && $t[1] && (ut = $t[1].replace(/['"]/g, ""));
          }
          jt.download = ut, document.body.appendChild(jt), jt.click(), window.URL.revokeObjectURL(Ie);
        }
        we === "rejected" && _e.application_id && await fetch(`http://10.65.10.19:7676/applications/${_e.application_id}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${Se}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            application_status_id: 7
          })
        }), staticMethods.success(`\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E ${we === "approved" ? "\u043F\u0440\u0438\u043D\u044F\u0442\u0430" : "\u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430"}`), S((Te) => (Te == null ? void 0 : Te.id) === _e.id ? {
          ...Te,
          status: we,
          updated_at: (/* @__PURE__ */ new Date()).toISOString()
        } : Te), ne();
      } catch (ve) {
        console.error("Error updating status:", ve), staticMethods.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${ve.message || "\u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430"}`);
      }
    }, fe = (_e, we) => {
      const ve = we === "approved" ? "\u043F\u0440\u0438\u043D\u044F\u0442\u044C" : "\u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C";
      window.confirm(`\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 ${ve} \u044D\u0442\u0443 \u0437\u0430\u044F\u0432\u043A\u0443?`) && ce(_e, we);
    }, ue = (_e) => {
      if (!_e) return [];
      if (Array.isArray(_e)) return _e;
      if (typeof _e == "object") return [
        _e
      ];
      try {
        const we = JSON.parse(_e);
        return Array.isArray(we) ? we : [
          we
        ];
      } catch {
        return [];
      }
    }, ge = (_e) => ue(_e.best_match).filter(Boolean).sort((we, ve) => Number(ve.similarity || 0) - Number(we.similarity || 0))[0] || null, me = () => {
      _(false), j(null), S(null), D([]), te(null);
    }, se = [
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        width: 70
      },
      {
        title: "\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F",
        dataIndex: "created_at",
        key: "created_at",
        width: 160,
        render: formatComplianceCreatedAt
      },
      {
        title: "\u041A\u043B\u0438\u0435\u043D\u0442 / \u0418\u041D\u041D / \u0442\u0435\u043B\u0435\u0444\u043E\u043D",
        dataIndex: "client_full_name",
        key: "client_full_name",
        width: 260,
        render: (_e, we) => jsxRuntimeExports.jsxs("div", {
          className: "compliance-client-cell",
          children: [
            jsxRuntimeExports.jsx("strong", {
              children: emptyValue(we.client_full_name)
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0418\u041D\u041D: ",
                emptyValue(we.client_identifier)
              ]
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0422\u0435\u043B.: ",
                emptyValue(we.client_phone)
              ]
            })
          ]
        })
      },
      {
        title: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435",
        key: "best_match",
        width: 320,
        render: (_e, we) => ge(we) ? jsxRuntimeExports.jsx(ComplianceMatches, {
          value: we.best_match,
          requestId: we.id
        }) : jsxRuntimeExports.jsx(Text$3, {
          type: "secondary",
          children: "-"
        })
      },
      {
        title: "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
        dataIndex: "compliance_score",
        key: "compliance_score",
        width: 110,
        render: (_e) => jsxRuntimeExports.jsx("strong", {
          style: {
            fontSize: "16px",
            color: "#1890ff"
          },
          children: _e || 0
        })
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        width: 140,
        render: (_e) => {
          let we = "blue", ve = "\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435";
          return _e === "approved" && (we = "green", ve = "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043E"), _e === "rejected" && (we = "red", ve = "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E"), jsxRuntimeExports.jsx(Tag, {
            color: we,
            children: ve
          });
        }
      },
      {
        title: "\u0414\u043E\u043F. \u0418\u043D\u0444\u043E",
        key: "extra",
        width: 240,
        render: (_e, we) => jsxRuntimeExports.jsxs("details", {
          children: [
            jsxRuntimeExports.jsx("summary", {
              children: "\u0410\u043D\u043A\u0435\u0442\u0430 \u043A\u043B\u0438\u0435\u043D\u0442\u0430"
            }),
            jsxRuntimeExports.jsxs(Space$1, {
              direction: "vertical",
              size: "small",
              children: [
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u0417\u0430\u043D\u044F\u0442\u043E\u0441\u0442\u044C: ",
                    emptyValue(we.client_occupation)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u041C\u0435\u0442\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F: ",
                    emptyValue(we.monthly_income)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 (\u0421\u0443\u043C\u043C\u0430/\u041A\u043E\u043B-\u0432\u043E): ",
                    emptyValue(we.total_outgoing_transactions_amount),
                    " / ",
                    emptyValue(we.total_outgoing_transactions_count)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u041A\u0430\u0441\u0441\u0430 (\u0421\u0443\u043C\u043C\u0430/\u041A\u043E\u043B-\u0432\u043E): ",
                    emptyValue(we.total_cash_transactions_amount),
                    " / ",
                    emptyValue(we.total_cash_transactions_count)
                  ]
                }),
                jsxRuntimeExports.jsx(Text$3, {
                  children: jsxRuntimeExports.jsxs("b", {
                    children: [
                      "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430: ",
                      we.compliance_score || 0
                    ]
                  })
                })
              ]
            })
          ]
        })
      },
      {
        title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
        key: "actions",
        width: 230,
        render: (_e, we) => jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: "small",
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              onClick: () => le(we),
              children: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"
            }),
            (!we.status || we.status.toLowerCase() === "pending") && jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  onClick: () => fe(we, "approved"),
                  children: "\u041E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  danger: true,
                  onClick: () => fe(we, "rejected"),
                  children: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C"
                })
              ]
            })
          ]
        })
      }
    ], oe = E ? [
      applicationDocument(E.front_side_of_the_passport, "front_side_of_the_passport", "\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"),
      applicationDocument(E.back_side_of_the_passport, "back_side_of_the_passport", "\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"),
      applicationDocument(E.selfie_with_passport, "selfie_with_passport", "\u0421\u0435\u043B\u0444\u0438 \u0441 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u043C")
    ].filter(Boolean) : [], pe = [
      ...T,
      ...oe
    ].filter((_e, we, ve) => {
      const Se = resolveClientDocumentUrl(_e);
      return Se && ve.findIndex((Re) => resolveClientDocumentUrl(Re) === Se) === we;
    }), xe = E ? [
      E.surname,
      E.name,
      E.patronymic
    ].filter(Boolean).join(" ") : "", ie = statusMeta$1[w == null ? void 0 : w.status] || statusMeta$1.pending, be = w ? ge(w) : null, Ae = [
      {
        type: "front_side_of_the_passport",
        title: "\u041B\u0438\u0446\u0435\u0432\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430"
      },
      {
        type: "back_side_of_the_passport",
        title: "\u0417\u0430\u0434\u043D\u044F\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430"
      },
      {
        type: "selfie_with_passport",
        title: "\u0421\u043A\u0430\u043D \u0441 \u043B\u0438\u0446\u043E\u043C"
      }
    ].map((_e) => ({
      ..._e,
      document: findDocumentByType(pe, _e.type)
    })), ye = Ae.filter((_e) => _e.document).length;
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs(Card, {
          title: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u041A\u043E\u043C\u043F\u043B\u0430\u0439\u043D\u0441",
          className: "compliance-requests-table",
          style: {
            margin: "20px"
          },
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "compliance-request-filters",
              children: [
                jsxRuntimeExports.jsx(Input$1.Search, {
                  "aria-label": "\u041F\u043E\u0438\u0441\u043A \u0437\u0430\u044F\u0432\u043E\u043A \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
                  placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u043E\u043B\u044F\u043C \u0437\u0430\u044F\u0432\u043A\u0438",
                  allowClear: true,
                  value: d.search,
                  onChange: (_e) => v("search", _e.target.value)
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438",
                  placeholder: "\u0412\u0441\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044B",
                  allowClear: true,
                  value: d.status || void 0,
                  onChange: (_e) => v("status", _e),
                  options: Object.entries(statusMeta$1).map(([_e, we]) => ({
                    value: _e,
                    label: we.label
                  }))
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0411\u0430\u0437\u0430 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F",
                  placeholder: "\u0412\u0441\u0435 \u0431\u0430\u0437\u044B \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439",
                  allowClear: true,
                  showSearch: true,
                  value: d.source || void 0,
                  onChange: (_e) => v("source", _e),
                  options: [
                    ...new Set(i.flatMap((_e) => matchEntries(_e.best_match).map((we) => we.source)).filter(Boolean))
                  ].sort().map((_e) => ({
                    value: _e,
                    label: _e
                  }))
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
                  placeholder: "\u0412\u0441\u0435 \u0431\u0430\u043B\u043B\u044B",
                  allowClear: true,
                  value: d.score === "" ? void 0 : d.score,
                  onChange: (_e) => v("score", _e),
                  options: [
                    ...new Set(i.map((_e) => Number(_e.compliance_score || 0)))
                  ].sort((_e, we) => _e - we).map((_e) => ({
                    value: _e,
                    label: String(_e)
                  }))
                }),
                jsxRuntimeExports.jsxs("label", {
                  children: [
                    "\u0421\u043E\u0437\u0434\u0430\u043D\u0430 \u0441",
                    jsxRuntimeExports.jsx(Input$1, {
                      type: "date",
                      value: d.from,
                      onChange: (_e) => v("from", _e.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("label", {
                  children: [
                    "\u0421\u043E\u0437\u0434\u0430\u043D\u0430 \u043F\u043E",
                    jsxRuntimeExports.jsx(Input$1, {
                      type: "date",
                      min: d.from || void 0,
                      value: d.to,
                      onChange: (_e) => v("to", _e.target.value)
                    })
                  ]
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  onClick: () => {
                    f({
                      search: "",
                      status: "",
                      source: "",
                      score: "",
                      from: "",
                      to: ""
                    }), m(1);
                  },
                  children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C"
                })
              ]
            }),
            jsxRuntimeExports.jsx(ForwardTable, {
              dataSource: filterComplianceRequests(i, d),
              columns: se,
              rowKey: "id",
              loading: A,
              tableLayout: "fixed",
              pagination: {
                current: p,
                pageSize: h,
                showSizeChanger: true,
                onChange: (_e, we) => {
                  m(_e), g(we);
                },
                showTotal: (_e) => `\u0412\u0441\u0435\u0433\u043E: ${_e}`
              },
              scroll: {
                x: 1630
              }
            })
          ]
        }),
        jsxRuntimeExports.jsx(Modal$2, {
          title: null,
          open: C,
          onCancel: me,
          footer: null,
          width: 980,
          className: "compliance-request-modal",
          closeIcon: null,
          children: R ? jsxRuntimeExports.jsx("div", {
            className: "compliance-request-modal__loading",
            children: jsxRuntimeExports.jsx(Spin, {
              size: "large"
            })
          }) : w ? jsxRuntimeExports.jsxs("div", {
            className: "compliance-request-details",
            children: [
              jsxRuntimeExports.jsxs("header", {
                className: "compliance-request-hero",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    children: [
                      jsxRuntimeExports.jsxs("div", {
                        className: "compliance-request-title-row",
                        children: [
                          jsxRuntimeExports.jsxs("h2", {
                            children: [
                              "\u0417\u0430\u044F\u0432\u043A\u0430 #",
                              w.id
                            ]
                          }),
                          jsxRuntimeExports.jsx(Tag, {
                            color: ie.color,
                            children: ie.label
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: emptyValue(w.client_full_name || xe)
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: me,
                    "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    children: "\xD7"
                  })
                ]
              }),
              jsxRuntimeExports.jsx("section", {
                className: "compliance-detail-grid",
                children: detailCards(w, E, xe).map(({ icon: _e, label: we, value: ve }) => {
                  const Se = _e;
                  return jsxRuntimeExports.jsxs("article", {
                    className: "compliance-detail-tile",
                    children: [
                      jsxRuntimeExports.jsx(Se, {
                        size: 20
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: we
                      }),
                      jsxRuntimeExports.jsx("strong", {
                        children: emptyValue(ve)
                      })
                    ]
                  }, we);
                })
              }),
              jsxRuntimeExports.jsxs("section", {
                className: "compliance-section-card",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-section-title",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u0421\u043A\u0430\u043D\u044B \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430"
                      }),
                      jsxRuntimeExports.jsxs("span", {
                        children: [
                          "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ",
                          ye,
                          " \u0438\u0437 3"
                        ]
                      })
                    ]
                  }),
                  O ? jsxRuntimeExports.jsxs("div", {
                    className: "compliance-documents__loading",
                    children: [
                      jsxRuntimeExports.jsx(Spin, {
                        size: "small"
                      }),
                      " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                    ]
                  }) : jsxRuntimeExports.jsx("div", {
                    className: "compliance-passport-grid",
                    children: Ae.map((_e) => jsxRuntimeExports.jsx(PassportScanCard, {
                      title: _e.title,
                      document: _e.document,
                      onPreview: te
                    }, _e.type))
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("section", {
                className: "compliance-section-card",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-section-title",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u0412\u0441\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"
                      }),
                      jsxRuntimeExports.jsxs("span", {
                        children: [
                          pe.length,
                          " \u0444\u0430\u0439\u043B(\u043E\u0432)"
                        ]
                      })
                    ]
                  }),
                  O ? jsxRuntimeExports.jsxs("div", {
                    className: "compliance-documents__loading",
                    children: [
                      jsxRuntimeExports.jsx(Spin, {
                        size: "small"
                      }),
                      " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                    ]
                  }) : pe.length ? jsxRuntimeExports.jsx("div", {
                    className: "compliance-documents",
                    children: pe.map((_e) => jsxRuntimeExports.jsx(Button$2, {
                      icon: jsxRuntimeExports.jsx(FileText, {
                        size: 16
                      }),
                      onClick: () => te(_e),
                      children: getClientDocumentTypeLabel(_e.document_type, _e.title)
                    }, _e.id || _e.ID || _e.path))
                  }) : jsxRuntimeExports.jsx(Empty, {
                    image: Empty.PRESENTED_IMAGE_SIMPLE,
                    description: "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442"
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("section", {
                className: "compliance-section-card",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-section-title",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438"
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: "\u0412\u0441\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0437\u0430\u044F\u0432\u043A\u0438"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-info-list",
                    children: [
                      complianceInfoRows(w).map(([_e, we]) => jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: _e
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue(we)
                          })
                        ]
                      }, _e)),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0412\u0435\u0440\u043E\u044F\u0442\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsxs("strong", {
                            children: [
                              emptyValue(w.match_similarity),
                              w.match_similarity !== null && w.match_similarity !== void 0 ? "%" : ""
                            ]
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F"
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue(be == null ? void 0 : be.source)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: "\u041D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0435 \u0438\u043C\u044F"
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue(((_a = be == null ? void 0 : be.data) == null ? void 0 : _a.full_name) || ((_b = be == null ? void 0 : be.data) == null ? void 0 : _b.name))
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435"
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: formatDateTime(w.updated_at || (E == null ? void 0 : E.UpdatedAt))
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("section", {
                className: "compliance-section-card",
                children: [
                  jsxRuntimeExports.jsx("h3", {
                    children: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0432\u0441\u0435\u0445 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439"
                  }),
                  jsxRuntimeExports.jsx(ComplianceMatches, {
                    value: w.best_match,
                    requestId: w.id
                  })
                ]
              }),
              jsxRuntimeExports.jsxs("section", {
                className: "compliance-section-card",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "compliance-section-title",
                    children: [
                      jsxRuntimeExports.jsx("h3", {
                        children: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F Compliance"
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: ie.label
                      })
                    ]
                  }),
                  !w.status || w.status.toLowerCase() === "pending" ? jsxRuntimeExports.jsxs(Space$1, {
                    wrap: true,
                    children: [
                      jsxRuntimeExports.jsx(Button$2, {
                        type: "primary",
                        onClick: () => fe(w, "approved"),
                        children: "\u041E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"
                      }),
                      jsxRuntimeExports.jsx(Button$2, {
                        danger: true,
                        onClick: () => fe(w, "rejected"),
                        children: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C"
                      })
                    ]
                  }) : jsxRuntimeExports.jsxs(Text$3, {
                    type: "secondary",
                    children: [
                      "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E \u0437\u0430\u044F\u0432\u043A\u0435 \u0443\u0436\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E: ",
                      ie.label.toLowerCase(),
                      "."
                    ]
                  })
                ]
              })
            ]
          }) : jsxRuntimeExports.jsx(Empty, {
            description: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442"
          })
        }),
        jsxRuntimeExports.jsx(DocumentPreviewModal, {
          isOpen: !!Y,
          onClose: () => te(null),
          document: Y
        })
      ]
    });
  };
}
