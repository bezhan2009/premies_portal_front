// Recovered from the test release. Shared dependencies are bound once.
export default function bindBulkAbsSearchPage({
  loadWorkbook,
  ALL_FIELDS,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  CloudUpload,
  DEFAULT_FIELDS,
  Download,
  FIELD_GROUPS,
  FileDown,
  FileSpreadsheet,
  HelmetExport,
  IDENTIFIER_OPTIONS,
  LoaderCircle,
  PAGE_SIZE_OPTIONS,
  Play,
  Search$1,
  buildCardExportColumns,
  getErrorMessage,
  isCardFieldKey,
  jsxRuntimeExports,
  loadClientResult,
  logAuditAction,
  mapWithConcurrency,
  reactExports,
  resolveBulkClientCodes,
  useExcelExport,
  valueForField,
}) {
  return function BulkAbsSearchPage() {
    const { exportToExcel: i } = useExcelExport(), [u, d] = reactExports.useState("telefon"), [f, p] = reactExports.useState(DEFAULT_FIELDS), [m, h] = reactExports.useState(null), [g, v] = reactExports.useState([]), [A, b] = reactExports.useState([]), [E, j] = reactExports.useState(""), [w, S] = reactExports.useState(""), [C, _] = reactExports.useState(false), [R, M] = reactExports.useState({
      done: 0,
      total: 0
    }), [T, D] = reactExports.useState(1), [O, q] = reactExports.useState(50), Y = IDENTIFIER_OPTIONS.find((Ae) => Ae.value === u) || IDENTIFIER_OPTIONS[0], te = A.filter((Ae) => Ae.status === "success").length, ne = A.length - te, le = Math.max(1, Math.ceil(A.length / O)), ce = A.slice((T - 1) * O, T * O), fe = R.total ? Math.round(R.done / R.total * 100) : 0, ue = reactExports.useMemo(() => ALL_FIELDS.filter((Ae) => f.includes(Ae.key)), [
      f
    ]), ge = () => {
      v([]), b([]), M({
        done: 0,
        total: 0
      }), D(1), j(""), S("");
    }, me = (Ae) => {
      d(Ae.target.value), h(null), ge();
    }, se = async (Ae) => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync, readSync} = workbook;
      if (h(Ae), b([]), M({
        done: 0,
        total: 0
      }), D(1), j(""), S(""), !Ae) {
        v([]);
        return;
      }
      try {
        const ye = await Ae.arrayBuffer(), _e = readSync(ye, {
          type: "array"
        }), we = _e.Sheets[_e.SheetNames[0]];
        if (!we) throw new Error("\u0412 Excel-\u0444\u0430\u0439\u043B\u0435 \u043D\u0435\u0442 \u043B\u0438\u0441\u0442\u043E\u0432");
        const ve = utils$1.sheet_to_json(we, {
          header: 1,
          raw: false,
          defval: ""
        });
        if (!ve.length) throw new Error("Excel-\u0444\u0430\u0439\u043B \u043F\u0443\u0441\u0442");
        const Re = ve[0].map((Te) => String(Te).trim().toLowerCase()).indexOf(Y.column.toLowerCase());
        if (Re < 0) throw new Error(`\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u043A\u043E\u043B\u043E\u043D\u043A\u0430 \u201C${Y.column}\u201D. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0448\u0430\u0431\u043B\u043E\u043D.`);
        const $e = ve.slice(1).flatMap((Te, Ie) => {
          const jt = String(Te[Re] ?? "").trim();
          return jt ? [
            {
              value: jt,
              sourceRow: Ie + 2
            }
          ] : [];
        });
        if (!$e.length) throw new Error(`\u0412 \u043A\u043E\u043B\u043E\u043D\u043A\u0435 \u201C${Y.column}\u201D \u043D\u0435\u0442 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439`);
        if ($e.some((Te) => /e\+\d+/i.test(Te.value))) throw new Error(`Excel \u043F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043B \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0432 \u043D\u0430\u0443\u0447\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442. \u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u043E\u043D\u043A\u0435 \u201C${Y.column}\u201D \u0444\u043E\u0440\u043C\u0430\u0442 \u201C\u0422\u0435\u043A\u0441\u0442\u201D \u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0444\u0430\u0439\u043B \u0441\u043D\u043E\u0432\u0430.`);
        v($e);
        const Pe = $e.length - new Set($e.map((Te) => Te.value)).size;
        j(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u0441\u0442\u0440\u043E\u043A: ${$e.length}${Pe ? `. \u041F\u043E\u0432\u0442\u043E\u0440\u044F\u044E\u0449\u0438\u0445\u0441\u044F \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439: ${Pe}` : ""}.`);
      } catch (ye) {
        console.error(ye), v([]), S(ye.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C Excel-\u0444\u0430\u0439\u043B");
      }
    }, oe = async () => {
      const workbook = await loadWorkbook();
      if (!workbook) return;
      const {utils$1, writeFileSync, readSync} = workbook;
      const Ae = utils$1.aoa_to_sheet([
        [
          Y.column
        ],
        [
          Y.example
        ]
      ]);
      Ae["!cols"] = [
        {
          wch: Math.max(Y.column.length + 4, 24)
        }
      ], Ae.A2 && (Ae.A2.t = "s", Ae.A2.z = "@");
      const ye = utils$1.book_new();
      utils$1.book_append_sheet(ye, Ae, "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B"), writeFileSync(ye, `\u0428\u0430\u0431\u043B\u043E\u043D_${Y.column}.xlsx`);
    }, pe = (Ae) => {
      p((ye) => ye.includes(Ae) ? ye.filter((_e) => _e !== Ae) : [
        ...ye,
        Ae
      ]), b([]), D(1);
    }, xe = (Ae) => {
      const ye = Ae.fields.map((_e) => _e.key);
      p((_e) => [
        .../* @__PURE__ */ new Set([
          ..._e,
          ...ye
        ])
      ]), b([]), D(1);
    }, ie = async () => {
      if (!g.length) {
        S(`\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B \u0441 \u043A\u043E\u043B\u043E\u043D\u043A\u043E\u0439 \u201C${Y.column}\u201D`);
        return;
      }
      if (!f.length) {
        S("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u043F\u043E\u043B\u0435 \u0434\u043B\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430");
        return;
      }
      _(true), S(""), j(""), b([]), D(1), M({
        done: 0,
        total: g.length
      }), logAuditAction({
        action: "\u041F\u0430\u043A\u0435\u0442\u043D\u044B\u0439 \u043F\u043E\u0438\u0441\u043A \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u0432 \u0410\u0411\u0421",
        details: `\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440: ${Y.label}; \u0441\u0442\u0440\u043E\u043A: ${g.length}; \u043F\u043E\u043B\u0435\u0439: ${f.length}`
      });
      try {
        const ye = (await mapWithConcurrency(g, 3, async (ve) => {
          try {
            const Se = await resolveBulkClientCodes(u, ve.value);
            if (!Se.length) return [
              {
                id: `${ve.sourceRow}-not-found`,
                inputValue: ve.value,
                sourceRow: ve.sourceRow,
                clientCode: "",
                status: "error",
                error: "\u041A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"
              }
            ];
            const Re = [];
            for (const $e of Se) try {
              Re.push(await loadClientResult(ve, $e, f));
            } catch (Pe) {
              Re.push({
                id: `${ve.sourceRow}-${$e}-error`,
                inputValue: ve.value,
                sourceRow: ve.sourceRow,
                clientCode: $e,
                status: "error",
                error: getErrorMessage(Pe)
              });
            }
            return Re;
          } catch (Se) {
            return [
              {
                id: `${ve.sourceRow}-lookup-error`,
                inputValue: ve.value,
                sourceRow: ve.sourceRow,
                clientCode: "",
                status: "error",
                error: getErrorMessage(Se)
              }
            ];
          }
        }, () => M((ve) => ({
          ...ve,
          done: ve.done + 1
        })))).flat().filter(Boolean);
        b(ye);
        const _e = ye.filter((ve) => ve.status === "success").length, we = ye.length - _e;
        j(`\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430. \u041D\u0430\u0439\u0434\u0435\u043D\u043E: ${_e}${we ? `, \u0441 \u043E\u0448\u0438\u0431\u043A\u043E\u0439 \u0438\u043B\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${we}` : ""}.`);
      } finally {
        _(false);
      }
    }, be = () => {
      const Ae = ue.filter((Se) => isCardFieldKey(Se.key)).map((Se) => Se.key), ye = buildCardExportColumns(A, Ae);
      let _e = false;
      const we = ue.flatMap((Se) => isCardFieldKey(Se.key) ? _e ? [] : (_e = true, ye) : [
        {
          key: (Re) => Re.status === "success" ? valueForField(Re, Se.key) : "",
          label: Se.label
        }
      ]), ve = [
        {
          key: "sourceRow",
          label: "\u0421\u0442\u0440\u043E\u043A\u0430 Excel"
        },
        {
          key: "inputValue",
          label: Y.label
        },
        {
          key: (Se) => Se.status === "success" ? "\u041D\u0430\u0439\u0434\u0435\u043D" : "\u041E\u0448\u0438\u0431\u043A\u0430",
          label: "\u0421\u0442\u0430\u0442\u0443\u0441"
        },
        {
          key: (Se) => Se.error || "",
          label: "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439"
        },
        ...we
      ];
      i(A, ve, `\u041F\u0430\u043A\u0435\u0442\u043D\u044B\u0439_\u043F\u043E\u0438\u0441\u043A_\u0410\u0411\u0421_${Y.column}`);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "bulk-abs-page",
      children: [
        jsxRuntimeExports.jsx(HelmetExport, {
          children: jsxRuntimeExports.jsx("title", {
            children: "\u041F\u0430\u043A\u0435\u0442\u043D\u044B\u0439 \u043F\u043E\u0438\u0441\u043A \u0410\u0411\u0421"
          })
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "bulk-abs-hero",
          children: [
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("span", {
                  className: "bulk-abs-eyebrow",
                  children: "\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 \u2022 \u0410\u0411\u0421"
                }),
                jsxRuntimeExports.jsx("h1", {
                  children: "\u041F\u0430\u043A\u0435\u0442\u043D\u044B\u0439 \u043F\u043E\u0438\u0441\u043A \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u043E\u0432, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 \u0435\u0434\u0438\u043D\u0443\u044E \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u0441 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u043E\u043C \u0432 Excel."
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "bulk-abs-hero__icon",
              children: jsxRuntimeExports.jsx(Search$1, {
                size: 30
              })
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "bulk-abs-panel",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-steps",
              children: [
                jsxRuntimeExports.jsx("span", {
                  className: "is-active",
                  children: "1. \u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0438 \u0444\u0430\u0439\u043B"
                }),
                jsxRuntimeExports.jsx("span", {
                  className: f.length ? "is-active" : "",
                  children: "2. \u041F\u043E\u043B\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430"
                }),
                jsxRuntimeExports.jsx("span", {
                  className: A.length ? "is-active" : "",
                  children: "3. \u0422\u0430\u0431\u043B\u0438\u0446\u0430"
                })
              ]
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-upload-grid",
              children: [
                jsxRuntimeExports.jsxs("label", {
                  className: "bulk-abs-field",
                  children: [
                    jsxRuntimeExports.jsx("span", {
                      children: "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440"
                    }),
                    jsxRuntimeExports.jsx("select", {
                      value: u,
                      onChange: me,
                      disabled: C,
                      children: IDENTIFIER_OPTIONS.map((Ae) => jsxRuntimeExports.jsxs("option", {
                        value: Ae.value,
                        children: [
                          Ae.label,
                          " (",
                          Ae.column,
                          ")"
                        ]
                      }, Ae.value))
                    }),
                    jsxRuntimeExports.jsxs("small", {
                      children: [
                        "\u0422\u043E\u0447\u043D\u043E\u0435 \u0438\u043C\u044F \u043A\u043E\u043B\u043E\u043D\u043A\u0438: ",
                        jsxRuntimeExports.jsx("strong", {
                          children: Y.column
                        })
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("label", {
                  className: `bulk-abs-file ${m ? "has-file" : ""}`,
                  children: [
                    jsxRuntimeExports.jsx("input", {
                      type: "file",
                      accept: ".xlsx,.xls",
                      disabled: C,
                      onChange: (Ae) => {
                        var _a;
                        return se(((_a = Ae.target.files) == null ? void 0 : _a[0]) || null);
                      }
                    }),
                    m ? jsxRuntimeExports.jsx(CircleCheck, {
                      size: 22
                    }) : jsxRuntimeExports.jsx(CloudUpload, {
                      size: 22
                    }),
                    jsxRuntimeExports.jsx("span", {
                      children: m ? m.name : "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 Excel-\u0444\u0430\u0439\u043B"
                    }),
                    jsxRuntimeExports.jsx("small", {
                      children: g.length ? `${g.length} \u0441\u0442\u0440\u043E\u043A \u0433\u043E\u0442\u043E\u0432\u043E \u043A \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435` : ".xlsx \u0438\u043B\u0438 .xls"
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "bulk-abs-button is-secondary",
                  onClick: oe,
                  disabled: C,
                  children: [
                    jsxRuntimeExports.jsx(FileDown, {
                      size: 18
                    }),
                    "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D"
                  ]
                })
              ]
            }),
            (E || w) && jsxRuntimeExports.jsxs("div", {
              className: `bulk-abs-message ${w ? "is-error" : "is-success"}`,
              children: [
                w ? jsxRuntimeExports.jsx(CircleAlert, {
                  size: 18
                }) : jsxRuntimeExports.jsx(CircleCheck, {
                  size: 18
                }),
                jsxRuntimeExports.jsx("span", {
                  children: w || E
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "bulk-abs-panel",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-panel__header",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("h2", {
                      children: "\u041A\u0430\u043A\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C"
                    }),
                    jsxRuntimeExports.jsx("p", {
                      children: "\u0414\u043B\u044F \u043A\u0430\u0440\u0442 \u043A\u0430\u0436\u0434\u044B\u0439 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440, \u043A\u0430\u0436\u0434\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u0438 \u043A\u0430\u0436\u0434\u043E\u0435 \u0435\u0451 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432\u044B\u0433\u0440\u0443\u0436\u0430\u044E\u0442\u0441\u044F \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u043E\u043B\u0431\u0446\u044B Excel."
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  className: "bulk-abs-inline-actions",
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => {
                        p(ALL_FIELDS.map((Ae) => Ae.key)), b([]);
                      },
                      children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0451"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => {
                        p(DEFAULT_FIELDS), b([]);
                      },
                      children: "\u041E\u0441\u043D\u043E\u0432\u043D\u044B\u0435"
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => {
                        p([]), b([]);
                      },
                      children: "\u0421\u043D\u044F\u0442\u044C \u0432\u044B\u0431\u043E\u0440"
                    })
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "bulk-abs-field-groups",
              children: FIELD_GROUPS.map((Ae) => jsxRuntimeExports.jsxs("div", {
                className: "bulk-abs-field-group",
                children: [
                  jsxRuntimeExports.jsxs("div", {
                    className: "bulk-abs-field-group__title",
                    children: [
                      jsxRuntimeExports.jsx("strong", {
                        children: Ae.name
                      }),
                      jsxRuntimeExports.jsx("button", {
                        type: "button",
                        onClick: () => xe(Ae),
                        children: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B"
                      })
                    ]
                  }),
                  jsxRuntimeExports.jsx("div", {
                    className: "bulk-abs-checks",
                    children: Ae.fields.map((ye) => {
                      const _e = f.includes(ye.key);
                      return jsxRuntimeExports.jsxs("label", {
                        className: _e ? "is-checked" : "",
                        children: [
                          jsxRuntimeExports.jsx("input", {
                            type: "checkbox",
                            checked: _e,
                            onChange: () => pe(ye.key),
                            disabled: C
                          }),
                          jsxRuntimeExports.jsx("span", {
                            className: "bulk-abs-checkbox",
                            children: _e && jsxRuntimeExports.jsx(Check, {
                              size: 13
                            })
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: ye.label
                          })
                        ]
                      }, ye.key);
                    })
                  })
                ]
              }, Ae.name))
            }),
            jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-run-row",
              children: [
                jsxRuntimeExports.jsxs("span", {
                  children: [
                    "\u0412\u044B\u0431\u0440\u0430\u043D\u043E \u043F\u043E\u043B\u0435\u0439: ",
                    jsxRuntimeExports.jsx("strong", {
                      children: f.length
                    }),
                    " \u2022 \u0421\u0442\u0440\u043E\u043A Excel: ",
                    jsxRuntimeExports.jsx("strong", {
                      children: g.length
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "bulk-abs-button is-primary",
                  onClick: ie,
                  disabled: C || !g.length || !f.length,
                  children: [
                    C ? jsxRuntimeExports.jsx(LoaderCircle, {
                      className: "bulk-abs-spin",
                      size: 18
                    }) : jsxRuntimeExports.jsx(Play, {
                      size: 18
                    }),
                    C ? "\u041F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445..." : "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435"
                  ]
                })
              ]
            }),
            C && jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-progress",
              "aria-label": `\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E ${R.done} \u0438\u0437 ${R.total}`,
              children: [
                jsxRuntimeExports.jsxs("div", {
                  className: "bulk-abs-progress__meta",
                  children: [
                    jsxRuntimeExports.jsxs("span", {
                      children: [
                        "\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E ",
                        R.done,
                        " \u0438\u0437 ",
                        R.total
                      ]
                    }),
                    jsxRuntimeExports.jsxs("strong", {
                      children: [
                        fe,
                        "%"
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsx("div", {
                  className: "bulk-abs-progress__track",
                  children: jsxRuntimeExports.jsx("span", {
                    style: {
                      width: `${fe}%`
                    }
                  })
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsxs("section", {
          className: "bulk-abs-panel bulk-abs-results",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-panel__header",
              children: [
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("h2", {
                      children: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B"
                    }),
                    jsxRuntimeExports.jsxs("p", {
                      children: [
                        "\u0412\u0441\u0435\u0433\u043E \u0441\u0442\u0440\u043E\u043A: ",
                        A.length,
                        " \u2022 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ",
                        te,
                        " \u2022 \u043E\u0448\u0438\u0431\u043A\u0438: ",
                        ne
                      ]
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("button", {
                  type: "button",
                  className: "bulk-abs-button is-export",
                  onClick: be,
                  disabled: !A.length || C,
                  children: [
                    jsxRuntimeExports.jsx(Download, {
                      size: 18
                    }),
                    "\u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0441\u0451 \u0432 Excel"
                  ]
                })
              ]
            }),
            jsxRuntimeExports.jsx("div", {
              className: "bulk-abs-table-wrap",
              children: jsxRuntimeExports.jsxs("table", {
                className: "bulk-abs-table",
                children: [
                  jsxRuntimeExports.jsx("thead", {
                    children: jsxRuntimeExports.jsxs("tr", {
                      children: [
                        jsxRuntimeExports.jsx("th", {
                          children: "\u0421\u0442\u0440\u043E\u043A\u0430"
                        }),
                        jsxRuntimeExports.jsx("th", {
                          children: Y.label
                        }),
                        jsxRuntimeExports.jsx("th", {
                          children: "\u0421\u0442\u0430\u0442\u0443\u0441"
                        }),
                        ue.map((Ae) => jsxRuntimeExports.jsx("th", {
                          children: Ae.label
                        }, Ae.key))
                      ]
                    })
                  }),
                  jsxRuntimeExports.jsx("tbody", {
                    children: ce.length ? ce.map((Ae) => jsxRuntimeExports.jsxs("tr", {
                      className: Ae.status === "success" ? "" : "is-error",
                      children: [
                        jsxRuntimeExports.jsx("td", {
                          children: Ae.sourceRow
                        }),
                        jsxRuntimeExports.jsx("td", {
                          className: "bulk-abs-mono",
                          children: Ae.inputValue
                        }),
                        jsxRuntimeExports.jsx("td", {
                          children: jsxRuntimeExports.jsxs("span", {
                            className: `bulk-abs-status is-${Ae.status}`,
                            children: [
                              Ae.status === "success" ? jsxRuntimeExports.jsx(CircleCheck, {
                                size: 14
                              }) : jsxRuntimeExports.jsx(CircleX, {
                                size: 14
                              }),
                              Ae.status === "success" ? "\u041D\u0430\u0439\u0434\u0435\u043D" : Ae.error
                            ]
                          })
                        }),
                        ue.map((ye) => jsxRuntimeExports.jsx("td", {
                          className: "bulk-abs-multiline",
                          children: Ae.status === "success" ? valueForField(Ae, ye.key) : "\u2014"
                        }, ye.key))
                      ]
                    }, Ae.id)) : jsxRuntimeExports.jsx("tr", {
                      children: jsxRuntimeExports.jsxs("td", {
                        colSpan: 3 + ue.length,
                        className: "bulk-abs-empty",
                        children: [
                          jsxRuntimeExports.jsx(FileSpreadsheet, {
                            size: 30
                          }),
                          jsxRuntimeExports.jsx("strong", {
                            children: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442"
                          }),
                          jsxRuntimeExports.jsx("span", {
                            children: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 Excel, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u043E\u0438\u0441\u043A."
                          })
                        ]
                      })
                    })
                  })
                ]
              })
            }),
            A.length > 0 && jsxRuntimeExports.jsxs("div", {
              className: "bulk-abs-pagination",
              children: [
                jsxRuntimeExports.jsxs("label", {
                  children: [
                    "\u0421\u0442\u0440\u043E\u043A \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435",
                    jsxRuntimeExports.jsx("select", {
                      value: O,
                      onChange: (Ae) => {
                        q(Number(Ae.target.value)), D(1);
                      },
                      children: PAGE_SIZE_OPTIONS.map((Ae) => jsxRuntimeExports.jsx("option", {
                        value: Ae,
                        children: Ae
                      }, Ae))
                    })
                  ]
                }),
                jsxRuntimeExports.jsxs("span", {
                  children: [
                    "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 ",
                    T,
                    " \u0438\u0437 ",
                    le
                  ]
                }),
                jsxRuntimeExports.jsxs("div", {
                  children: [
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => D((Ae) => Math.max(1, Ae - 1)),
                      disabled: T === 1,
                      children: jsxRuntimeExports.jsx(ChevronLeft, {
                        size: 17
                      })
                    }),
                    jsxRuntimeExports.jsx("button", {
                      type: "button",
                      onClick: () => D((Ae) => Math.min(le, Ae + 1)),
                      disabled: T === le,
                      children: jsxRuntimeExports.jsx(ChevronRight, {
                        size: 17
                      })
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  };
}
