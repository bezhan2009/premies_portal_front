// Recovered from the production release. Shared dependencies are bound once.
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
    }), S = "http://10.65.10.20:5000", { exportToExcel: C } = useExcelExport(), { items: _, requestSort: R, sortConfig: D } = useTableSort(i), T = (fe, de = "success") => {
      w({
        show: true,
        message: fe,
        type: de
      });
    }, O = () => {
      w({
        show: false,
        message: "",
        type: "success"
      });
    }, M = reactExports.useCallback(async () => {
      try {
        f(true);
        const de = (await apiClient(`${S}/pvn`)).data;
        Array.isArray(de) ? u(de) : de && Array.isArray(de.data) ? u(de.data) : u([]);
      } catch (fe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", fe), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", "error"), u([]);
      } finally {
        f(false);
      }
    }, [
      S
    ]);
    reactExports.useEffect(() => {
      M();
    }, [
      M
    ]);
    const H = async (fe) => {
      if (fields.filter((Ae) => ![
        "ID",
        "CreatedAt",
        "UpdatedAt"
      ].includes(Ae.key)).some((Ae) => {
        const ce = fe[Ae.key];
        return ce == null || ce.toString().trim() === "";
      })) {
        T("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", "error");
        return;
      }
      try {
        f(true);
        const Ae = {
          ...fe,
          currency: parseInt(fe.currency, 10)
        }, ce = await apiClient.post(`${S}/pvn`, Ae);
        if (ce.status === 200 || ce.status === 201) T("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D\u0430", "success"), await M(), m({
          ...emptyForm
        }), g(false);
        else throw new Error("\u041D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430");
      } catch (Ae) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:", Ae), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      } finally {
        f(false);
      }
    }, Y = async (fe) => {
      if (!fe || !fe.ID) return;
      if (fields.filter((Ae) => ![
        "ID",
        "CreatedAt",
        "UpdatedAt"
      ].includes(Ae.key)).some((Ae) => {
        const ce = fe[Ae.key];
        return ce == null || ce.toString().trim() === "";
      })) {
        T("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", "error");
        return;
      }
      try {
        f(true);
        const Ae = {
          ...fe,
          currency: parseInt(fe.currency, 10)
        };
        if ((await apiClient.patch(`${S}/pvn/${fe.ID}`, Ae)).status === 200) T("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430", "success"), await M(), E(false), A(null);
        else throw new Error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F");
      } catch (Ae) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F:", Ae), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "error");
      } finally {
        f(false);
      }
    }, ee = (fe) => {
      A({
        ...fe
      }), E(true);
    }, ne = () => {
      E(false), A(null);
    }, ie = () => {
      try {
        const fe = fields.map(({ key: de, label: he }) => ({
          key: de,
          label: he
        }));
        C(_, fe, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u041F\u0412\u041D"), T("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u0443\u0441\u043F\u0435\u0448\u043D\u043E", "success");
      } catch (fe) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430:", fe), T("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435 \u0432 Excel", "error");
      }
    }, se = (fe, de, he) => {
      if (fe == null || fe === "") return "-";
      if (he === "ID") return Number.isInteger(fe) ? fe.toString() : Math.floor(fe).toString();
      if (de === "datetime") try {
        const Ae = new Date(fe);
        return isNaN(Ae.getTime()) ? fe : Ae.toLocaleString("ru-RU");
      } catch {
        return fe;
      }
      return he === "currency" && typeof fe == "number" ? {
        810: "RUB",
        840: "USD",
        978: "EUR",
        398: "KZT",
        972: "TJS"
      }[fe] || fe : de === "number" && typeof fe == "number" ? fe.toString() : String(fe);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        j.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: j.message,
          type: j.type,
          onClose: O,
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
                  className: "export-excel-btn",
                  onClick: () => g(true),
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "export-excel-btn",
                  onClick: ie,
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
          onSave: H,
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
                  children: fields.map(({ key: fe, label: de }) => jsxRuntimeExports.jsxs("th", {
                    onClick: () => R(fe),
                    className: "sortable-header",
                    children: [
                      de,
                      jsxRuntimeExports.jsx(SortIcon, {
                        sortConfig: D,
                        sortKey: fe
                      })
                    ]
                  }, fe))
                })
              }),
              jsxRuntimeExports.jsx("tbody", {
                children: Array.isArray(_) && _.length > 0 ? _.map((fe) => jsxRuntimeExports.jsx("tr", {
                  onDoubleClick: () => ee(fe),
                  style: {
                    cursor: "pointer"
                  },
                  children: fields.map((de) => jsxRuntimeExports.jsx("td", {
                    children: se(fe[de.key], de.type, de.key)
                  }, de.key))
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
