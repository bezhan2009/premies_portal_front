// Recovered from the production release. Shared dependencies are bound once.
export default function bindComplianceRequests({
  Button$2,
  Card$1,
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
    }), [p, m] = reactExports.useState(1), [h, g] = reactExports.useState(10), v = (Ee, _e) => {
      f((xe) => ({
        ...xe,
        [Ee]: _e ?? ""
      })), m(1);
    }, [A, b] = reactExports.useState(false), [E, j] = reactExports.useState(null), [w, S] = reactExports.useState(null), [C, _] = reactExports.useState(false), [R, D] = reactExports.useState(false), [T, O] = reactExports.useState([]), [M, H] = reactExports.useState(false), [Y, ee] = reactExports.useState(null), ne = async () => {
      b(true);
      try {
        const Ee = localStorage.getItem("access_token"), xe = await fetch("http://10.65.10.20:7575/compliance/requests", {
          headers: {
            Authorization: `Bearer ${Ee}`,
            "Content-Type": "application/json"
          }
        });
        if (!xe.ok) throw new Error("Failed to fetch compliance requests");
        const Se = await xe.json();
        u(Se || []);
      } catch (Ee) {
        console.error("Error fetching compliance requests:", Ee), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0437\u0430\u044F\u0432\u043E\u043A \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430");
      } finally {
        b(false);
      }
    }, ie = async (Ee) => {
      if (S(Ee), j(null), O([]), ee(null), D(false), _(true), Ee.client_identifier ? (H(true), getClientDocumentsByINN(Ee.client_identifier).then((_e) => O(Array.isArray(_e) ? _e : [])).catch((_e) => {
        console.error("Error fetching client documents:", _e), O([]);
      }).finally(() => H(false))) : H(false), !!Ee.application_id) {
        D(true);
        try {
          const _e = localStorage.getItem("access_token"), Se = await fetch(`http://10.65.10.20:7676/applications/${Ee.application_id}`, {
            headers: {
              Authorization: `Bearer ${_e}`,
              "Content-Type": "application/json"
            }
          });
          if (!Se.ok) throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438");
          const je = await Se.json();
          j(je);
        } catch (_e) {
          console.error("Error fetching application details:", _e), staticMethods.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430\u044F\u0432\u043A\u0438");
        } finally {
          D(false);
        }
      }
    };
    reactExports.useEffect(() => {
      ne();
    }, []);
    const se = async (Ee, _e) => {
      try {
        const xe = Ee.id, Se = localStorage.getItem("access_token"), Te = await fetch(`http://10.65.10.20:7575/compliance/requests/${xe}/status`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${Se}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: _e
          })
        });
        if (!Te.ok) {
          let ke = "Failed to update status";
          try {
            const $e = await Te.json();
            ke = $e.error || $e.message || ke;
          } catch {
          }
          throw new Error(ke);
        }
        const Ie = Te.headers.get("Content-Type");
        if (Ie && Ie.includes("application/octet-stream")) {
          const ke = await Te.blob(), $e = window.URL.createObjectURL(ke), ct = document.createElement("a");
          ct.style.display = "none", ct.href = $e;
          let jt = "compliance_report.docx";
          const St = Te.headers.get("Content-Disposition");
          if (St && St.indexOf("filename=") !== -1) {
            const Ft = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(St);
            Ft != null && Ft[1] && (jt = Ft[1].replace(/['"]/g, ""));
          }
          ct.download = jt, document.body.appendChild(ct), ct.click(), window.URL.revokeObjectURL($e);
        }
        _e === "rejected" && Ee.application_id && await fetch(`http://10.65.10.20:7676/applications/${Ee.application_id}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${Se}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            application_status_id: 7
          })
        }), staticMethods.success(`\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E ${_e === "approved" ? "\u043F\u0440\u0438\u043D\u044F\u0442\u0430" : "\u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430"}`), S((ke) => (ke == null ? void 0 : ke.id) === Ee.id ? {
          ...ke,
          status: _e,
          updated_at: (/* @__PURE__ */ new Date()).toISOString()
        } : ke), ne();
      } catch (xe) {
        console.error("Error updating status:", xe), staticMethods.error(`\u041E\u0448\u0438\u0431\u043A\u0430: ${xe.message || "\u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430"}`);
      }
    }, fe = (Ee, _e) => {
      const xe = _e === "approved" ? "\u043F\u0440\u0438\u043D\u044F\u0442\u044C" : "\u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C";
      window.confirm(`\u0412\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u044B, \u0447\u0442\u043E \u0445\u043E\u0442\u0438\u0442\u0435 ${xe} \u044D\u0442\u0443 \u0437\u0430\u044F\u0432\u043A\u0443?`) && se(Ee, _e);
    }, de = (Ee) => {
      if (!Ee) return [];
      if (Array.isArray(Ee)) return Ee;
      if (typeof Ee == "object") return [
        Ee
      ];
      try {
        const _e = JSON.parse(Ee);
        return Array.isArray(_e) ? _e : [
          _e
        ];
      } catch {
        return [];
      }
    }, he = (Ee) => de(Ee.best_match).filter(Boolean).sort((_e, xe) => Number(xe.similarity || 0) - Number(_e.similarity || 0))[0] || null, Ae = () => {
      _(false), j(null), S(null), O([]), ee(null);
    }, ce = [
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
        render: (Ee, _e) => jsxRuntimeExports.jsxs("div", {
          className: "compliance-client-cell",
          children: [
            jsxRuntimeExports.jsx("strong", {
              children: emptyValue(_e.client_full_name)
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0418\u041D\u041D: ",
                emptyValue(_e.client_identifier)
              ]
            }),
            jsxRuntimeExports.jsxs("span", {
              children: [
                "\u0422\u0435\u043B.: ",
                emptyValue(_e.client_phone)
              ]
            })
          ]
        })
      },
      {
        title: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435",
        key: "best_match",
        width: 320,
        render: (Ee, _e) => he(_e) ? jsxRuntimeExports.jsx(ComplianceMatches, {
          value: _e.best_match,
          requestId: _e.id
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
        render: (Ee) => jsxRuntimeExports.jsx("strong", {
          style: {
            fontSize: "16px",
            color: "#1890ff"
          },
          children: Ee || 0
        })
      },
      {
        title: "\u0421\u0442\u0430\u0442\u0443\u0441",
        dataIndex: "status",
        key: "status",
        width: 140,
        render: (Ee) => {
          let _e = "blue", xe = "\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435";
          return Ee === "approved" && (_e = "green", xe = "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u043E"), Ee === "rejected" && (_e = "red", xe = "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E"), jsxRuntimeExports.jsx(Tag, {
            color: _e,
            children: xe
          });
        }
      },
      {
        title: "\u0414\u043E\u043F. \u0418\u043D\u0444\u043E",
        key: "extra",
        width: 240,
        render: (Ee, _e) => jsxRuntimeExports.jsxs("details", {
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
                    emptyValue(_e.client_occupation)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u041C\u0435\u0442\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F: ",
                    emptyValue(_e.monthly_income)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 (\u0421\u0443\u043C\u043C\u0430/\u041A\u043E\u043B-\u0432\u043E): ",
                    emptyValue(_e.total_outgoing_transactions_amount),
                    " / ",
                    emptyValue(_e.total_outgoing_transactions_count)
                  ]
                }),
                jsxRuntimeExports.jsxs(Text$3, {
                  children: [
                    "\u041A\u0430\u0441\u0441\u0430 (\u0421\u0443\u043C\u043C\u0430/\u041A\u043E\u043B-\u0432\u043E): ",
                    emptyValue(_e.total_cash_transactions_amount),
                    " / ",
                    emptyValue(_e.total_cash_transactions_count)
                  ]
                }),
                jsxRuntimeExports.jsx(Text$3, {
                  children: jsxRuntimeExports.jsxs("b", {
                    children: [
                      "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430: ",
                      _e.compliance_score || 0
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
        render: (Ee, _e) => jsxRuntimeExports.jsxs(Space$1, {
          direction: "vertical",
          size: "small",
          children: [
            jsxRuntimeExports.jsx(Button$2, {
              onClick: () => ie(_e),
              children: "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"
            }),
            (!_e.status || _e.status.toLowerCase() === "pending") && jsxRuntimeExports.jsxs(Space$1, {
              children: [
                jsxRuntimeExports.jsx(Button$2, {
                  type: "primary",
                  onClick: () => fe(_e, "approved"),
                  children: "\u041E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"
                }),
                jsxRuntimeExports.jsx(Button$2, {
                  danger: true,
                  onClick: () => fe(_e, "rejected"),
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
    ].filter((Ee, _e, xe) => {
      const Se = resolveClientDocumentUrl(Ee);
      return Se && xe.findIndex((je) => resolveClientDocumentUrl(je) === Se) === _e;
    }), ue = E ? [
      E.surname,
      E.name,
      E.patronymic
    ].filter(Boolean).join(" ") : "", le = statusMeta$1[w == null ? void 0 : w.status] || statusMeta$1.pending, ve = w ? he(w) : null, ge = [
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
    ].map((Ee) => ({
      ...Ee,
      document: findDocumentByType(pe, Ee.type)
    })), be = ge.filter((Ee) => Ee.document).length;
    return jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsxs(Card$1, {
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
                  onChange: (Ee) => v("search", Ee.target.value)
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0421\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u044F\u0432\u043A\u0438",
                  placeholder: "\u0412\u0441\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044B",
                  allowClear: true,
                  value: d.status || void 0,
                  onChange: (Ee) => v("status", Ee),
                  options: Object.entries(statusMeta$1).map(([Ee, _e]) => ({
                    value: Ee,
                    label: _e.label
                  }))
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0411\u0430\u0437\u0430 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F",
                  placeholder: "\u0412\u0441\u0435 \u0431\u0430\u0437\u044B \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439",
                  allowClear: true,
                  showSearch: true,
                  value: d.source || void 0,
                  onChange: (Ee) => v("source", Ee),
                  options: [
                    ...new Set(i.flatMap((Ee) => matchEntries(Ee.best_match).map((_e) => _e.source)).filter(Boolean))
                  ].sort().map((Ee) => ({
                    value: Ee,
                    label: Ee
                  }))
                }),
                jsxRuntimeExports.jsx(Select$1, {
                  "aria-label": "\u0411\u0430\u043B\u043B \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441\u0430",
                  placeholder: "\u0412\u0441\u0435 \u0431\u0430\u043B\u043B\u044B",
                  allowClear: true,
                  value: d.score === "" ? void 0 : d.score,
                  onChange: (Ee) => v("score", Ee),
                  options: [
                    ...new Set(i.map((Ee) => Number(Ee.compliance_score || 0)))
                  ].sort((Ee, _e) => Ee - _e).map((Ee) => ({
                    value: Ee,
                    label: String(Ee)
                  }))
                }),
                jsxRuntimeExports.jsxs("label", {
                  children: [
                    "\u0421\u043E\u0437\u0434\u0430\u043D\u0430 \u0441",
                    jsxRuntimeExports.jsx(Input$1, {
                      type: "date",
                      value: d.from,
                      onChange: (Ee) => v("from", Ee.target.value)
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
                      onChange: (Ee) => v("to", Ee.target.value)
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
              columns: ce,
              rowKey: "id",
              loading: A,
              tableLayout: "fixed",
              pagination: {
                current: p,
                pageSize: h,
                showSizeChanger: true,
                onChange: (Ee, _e) => {
                  m(Ee), g(_e);
                },
                showTotal: (Ee) => `\u0412\u0441\u0435\u0433\u043E: ${Ee}`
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
          onCancel: Ae,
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
                            color: le.color,
                            children: le.label
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsx("p", {
                        children: emptyValue(w.client_full_name || ue)
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("button", {
                    type: "button",
                    onClick: Ae,
                    "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
                    children: "\xD7"
                  })
                ]
              }),
              jsxRuntimeExports.jsx("section", {
                className: "compliance-detail-grid",
                children: detailCards(w, E, ue).map(({ icon: Ee, label: _e, value: xe }) => {
                  const Se = Ee;
                  return jsxRuntimeExports.jsxs("article", {
                    className: "compliance-detail-tile",
                    children: [
                      jsxRuntimeExports.jsx(Se, {
                        size: 20
                      }),
                      jsxRuntimeExports.jsx("span", {
                        children: _e
                      }),
                      jsxRuntimeExports.jsx("strong", {
                        children: emptyValue(xe)
                      })
                    ]
                  }, _e);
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
                          be,
                          " \u0438\u0437 3"
                        ]
                      })
                    ]
                  }),
                  M ? jsxRuntimeExports.jsxs("div", {
                    className: "compliance-documents__loading",
                    children: [
                      jsxRuntimeExports.jsx(Spin, {
                        size: "small"
                      }),
                      " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                    ]
                  }) : jsxRuntimeExports.jsx("div", {
                    className: "compliance-passport-grid",
                    children: ge.map((Ee) => jsxRuntimeExports.jsx(PassportScanCard, {
                      title: Ee.title,
                      document: Ee.document,
                      onPreview: ee
                    }, Ee.type))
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
                  M ? jsxRuntimeExports.jsxs("div", {
                    className: "compliance-documents__loading",
                    children: [
                      jsxRuntimeExports.jsx(Spin, {
                        size: "small"
                      }),
                      " \u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432\u2026"
                    ]
                  }) : pe.length ? jsxRuntimeExports.jsx("div", {
                    className: "compliance-documents",
                    children: pe.map((Ee) => jsxRuntimeExports.jsx(Button$2, {
                      icon: jsxRuntimeExports.jsx(FileText, {
                        size: 16
                      }),
                      onClick: () => ee(Ee),
                      children: getClientDocumentTypeLabel(Ee.document_type, Ee.title)
                    }, Ee.id || Ee.ID || Ee.path))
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
                      complianceInfoRows(w).map(([Ee, _e]) => jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: Ee
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue(_e)
                          })
                        ]
                      }, Ee)),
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
                            children: emptyValue(ve == null ? void 0 : ve.source)
                          })
                        ]
                      }),
                      jsxRuntimeExports.jsxs("div", {
                        children: [
                          jsxRuntimeExports.jsx("span", {
                            children: "\u041D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0435 \u0438\u043C\u044F"
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: emptyValue(((_a = ve == null ? void 0 : ve.data) == null ? void 0 : _a.full_name) || ((_b = ve == null ? void 0 : ve.data) == null ? void 0 : _b.name))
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
                        children: le.label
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
                      le.label.toLowerCase(),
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
          onClose: () => ee(null),
          document: Y
        })
      ]
    });
  };
}
