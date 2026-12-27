// Recovered from the test release. Shared dependencies are bound once.
export default function bindPVNSettings({
  AddPvnSettingModal,
  AlertMessage,
  SortIcon,
  Spinner,
  apiClient,
  emptyForm,
  fields,
  jsxRuntimeExports,
  reactExports,
  useExcelExport,
  useTableSort
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState({
      ...emptyForm
    }), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState(null), [b, E] = reactExports.useState(false), [j, w] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), S = "http://10.65.10.19:5000", { exportToExcel: C } = useExcelExport(), { items: _, requestSort: R, sortConfig: M } = useTableSort(i), T = (fe, ue = "success") => {
      w({
        show: true,
        message: fe,
        type: ue
      });
    }, D = () => {
      w({
        show: false,
        message: "",
        type: "success"
      });
    }, O = reactExports.useCallback(async () => {
      try {
        f(true);
        const ue = (await apiClient(`${S}/pvn`)).data;
        Array.isArray(ue) ? u(ue) : ue && Array.isArray(ue.data) ? u(ue.data) : u([]);
      } catch (fe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", fe), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", "error"), u([]);
      } finally {
        f(false);
      }
    }, [
      S
    ]);
    reactExports.useEffect(() => {
      O();
    }, [
      O
    ]);
    const q = async (fe) => {
      if (fields.filter((me) => ![
        "ID",
        "CreatedAt",
        "UpdatedAt"
      ].includes(me.key)).some((me) => {
        const se = fe[me.key];
        return se == null || se.toString().trim() === "";
      })) {
        T("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", "error");
        return;
      }
      try {
        f(true);
        const me = {
          ...fe,
          currency: parseInt(fe.currency, 10)
        }, se = await apiClient.post(`${S}/pvn`, me);
        if (se.status === 200 || se.status === 201) T("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430", "success"), await O(), m({
          ...emptyForm
        }), g(false);
        else throw new Error("\u041D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430");
      } catch (me) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:", me), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      } finally {
        f(false);
      }
    }, Y = async (fe) => {
      if (!fe || !fe.ID) return;
      if (fields.filter((me) => ![
        "ID",
        "CreatedAt",
        "UpdatedAt"
      ].includes(me.key)).some((me) => {
        const se = fe[me.key];
        return se == null || se.toString().trim() === "";
      })) {
        T("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", "error");
        return;
      }
      try {
        f(true);
        const me = {
          ...fe,
          currency: parseInt(fe.currency, 10)
        };
        if ((await apiClient.patch(`${S}/pvn/${fe.ID}`, me)).status === 200) T("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430", "success"), await O(), E(false), A(null);
        else throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F");
      } catch (me) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F:", me), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      } finally {
        f(false);
      }
    }, te = (fe) => {
      A({
        ...fe
      }), E(true);
    }, ne = () => {
      E(false), A(null);
    }, le = () => {
      try {
        const fe = fields.map(({ key: ue, label: ge }) => ({
          key: ue,
          label: ge
        }));
        C(_, fe, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u041F\u0412\u041D"), T("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u0443\u0441\u043F\u0435\u0448\u043D\u043E", "success");
      } catch (fe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430:", fe), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435 \u0432 Excel", "error");
      }
    }, ce = (fe, ue, ge) => {
      if (fe == null || fe === "") return "-";
      if (ge === "ID") return Number.isInteger(fe) ? fe.toString() : Math.floor(fe).toString();
      if (ue === "datetime") try {
        const me = new Date(fe);
        return isNaN(me.getTime()) ? fe : me.toLocaleString("ru-RU");
      } catch {
        return fe;
      }
      return ge === "currency" && typeof fe == "number" ? {
        810: "RUB",
        840: "USD",
        978: "EUR",
        398: "KZT",
        972: "TJS"
      }[fe] || fe : ue === "number" && typeof fe == "number" ? fe.toString() : String(fe);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        j.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: j.message,
          type: j.type,
          onClose: D,
          duration: 3e3
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px"
          },
          children: [
            jsxRuntimeExports.jsx("h2", {
              children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u041F\u0412\u041D"
            }),
            jsxRuntimeExports.jsxs("div", {
              style: {
                display: "flex",
                gap: "10px",
                alignItems: "center"
              },
              children: [
                jsxRuntimeExports.jsx("button", {
                  className: "action-buttons__btn",
                  onClick: () => g(true),
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "export-excel-btn",
                  onClick: le,
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(AddPvnSettingModal, {
          isOpen: h,
          onClose: () => {
            g(false), m({
              ...emptyForm
            });
          },
          data: p,
          onSave: q,
          isEdit: false
        }),
        jsxRuntimeExports.jsx(AddPvnSettingModal, {
          isOpen: b,
          onClose: ne,
          data: v,
          onUpdate: Y,
          isEdit: true
        }),
        d ? jsxRuntimeExports.jsx("div", {
          style: {
            padding: "16px"
          },
          children: jsxRuntimeExports.jsx(Spinner, {
            center: true,
            label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u041F\u0412\u041D"
          })
        }) : jsxRuntimeExports.jsx("div", {
          style: {
            overflowX: "auto",
            width: "100%"
          },
          children: jsxRuntimeExports.jsxs("table", {
            className: "table-reports",
            style: {
              minWidth: "max-content"
            },
            children: [
              jsxRuntimeExports.jsx("thead", {
                children: jsxRuntimeExports.jsx("tr", {
                  children: fields.map(({ key: fe, label: ue }) => jsxRuntimeExports.jsxs("th", {
                    onClick: () => R(fe),
                    className: "sortable-header",
                    children: [
                      ue,
                      jsxRuntimeExports.jsx(SortIcon, {
                        sortConfig: M,
                        sortKey: fe
                      })
                    ]
                  }, fe))
                })
              }),
              jsxRuntimeExports.jsx("tbody", {
                children: Array.isArray(_) && _.length > 0 ? _.map((fe) => jsxRuntimeExports.jsx("tr", {
                  onDoubleClick: () => te(fe),
                  style: {
                    cursor: "pointer"
                  },
                  children: fields.map((ue) => jsxRuntimeExports.jsx("td", {
                    children: ce(fe[ue.key], ue.type, ue.key)
                  }, ue.key))
                }, fe.ID)) : jsxRuntimeExports.jsx("tr", {
                  children: jsxRuntimeExports.jsx("td", {
                    colSpan: fields.length,
                    style: {
                      textAlign: "center"
                    },
                    children: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"
                  })
                })
              })
            ]
          })
        })
      ]
    });
  };
}
