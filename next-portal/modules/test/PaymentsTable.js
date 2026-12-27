// Recovered from the test release. Shared dependencies are bound once.
export default function bindPaymentsTable({
  AddPaymentModal,
  AlertMessage,
  SortIcon,
  Spinner,
  apiClient,
  emptyForm$2,
  fields$1,
  jsxRuntimeExports,
  reactExports,
  useExcelExport,
  useTableSort
}) {
  return () => {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState({
      ...emptyForm$2
    }), [h, g] = reactExports.useState(false), [v, A] = reactExports.useState("internal"), [b, E] = reactExports.useState({
      show: false,
      message: "",
      type: "success"
    }), j = "http://10.65.10.19:7575", { exportToExcel: w } = useExcelExport(), { items: S, requestSort: C, sortConfig: _ } = useTableSort(i), R = (Y, te = "success") => {
      E({
        show: true,
        message: Y,
        type: te
      });
    }, M = () => {
      E({
        show: false,
        message: "",
        type: "success"
      });
    }, T = reactExports.useCallback(async () => {
      try {
        f(true);
        const te = await (await apiClient(`${j}/payments`)).data;
        Array.isArray(te) ? u(te) : te && Array.isArray(te.data) ? u(te.data) : u([]);
      } catch (Y) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438:", Y), R("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445", "error"), u([]);
      } finally {
        f(false);
      }
    }, [
      j
    ]);
    reactExports.useEffect(() => {
      T();
    }, [
      T
    ]);
    const D = async () => {
      if (fields$1.filter((ne) => v === "internal" ? ![
        "id",
        "created_at",
        "updated_at",
        "bic"
      ].includes(ne.key) : ![
        "id",
        "created_at",
        "updated_at"
      ].includes(ne.key)).some((ne) => {
        const le = p[ne.key];
        return le == null || le.toString().trim() === "";
      })) {
        R("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", "error");
        return;
      }
      if (isNaN(parseFloat(p.cashback_amount))) {
        R("\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430", "error");
        return;
      }
      try {
        f(true);
        const ne = {
          beneficiary_idn: p.beneficiary_idn,
          beneficiary_iban: p.beneficiary_iban,
          beneficiary_name: p.beneficiary_name,
          payment_details: p.payment_details,
          payer_idn: p.payer_idn,
          payer_name: p.payer_name,
          payer_iban: p.payer_iban,
          cashback_amount: parseFloat(p.cashback_amount)
        };
        v === "domestic" && (ne.bic = p.bic);
        const le = await apiClient.post("/payments", ne);
        if (le.status === 200 || le.status === 201) R("\u041F\u043B\u0430\u0442\u0451\u0436 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u043D", "success"), await T(), m({
          ...emptyForm$2
        }), g(false), A("internal");
        else throw new Error("\u041D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430");
      } catch (ne) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0430:", ne), R("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0438 \u043F\u043B\u0430\u0442\u0435\u0436\u0430", "error");
      } finally {
        f(false);
      }
    }, O = () => {
      try {
        const Y = fields$1.map(({ key: te, label: ne }) => ({
          key: te,
          label: ne
        }));
        w(S, Y, "\u041F\u043B\u0430\u0442\u0435\u0436\u0438"), R("\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u0443\u0441\u043F\u0435\u0448\u043D\u043E", "success");
      } catch (Y) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430:", Y), R("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435 \u0432 Excel", "error");
      }
    }, q = (Y, te, ne) => {
      if (Y == null || Y === "") return "-";
      if (ne === "id") return Number.isInteger(Y) ? Y.toString() : Math.floor(Y).toString();
      if (te === "datetime") try {
        const le = new Date(Y);
        return isNaN(le.getTime()) ? Y : le.toLocaleString("ru-RU");
      } catch {
        return Y;
      }
      return ne === "cashback_amount" && typeof Y == "number" ? Y.toFixed(2) : te === "number" && typeof Y == "number" ? Y.toString() : String(Y);
    };
    return jsxRuntimeExports.jsxs("div", {
      className: "block_info_prems content-page",
      children: [
        b.show && jsxRuntimeExports.jsx(AlertMessage, {
          message: b.message,
          type: b.type,
          onClose: M,
          duration: 3e3
        }),
        jsxRuntimeExports.jsxs("div", {
          className: "table-header-actions",
          style: {
            margin: "16px"
          },
          children: [
            jsxRuntimeExports.jsx("h2", {
              children: "\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439"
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
                  children: "+ \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043B\u0430\u0442\u0435\u0436"
                }),
                jsxRuntimeExports.jsx("button", {
                  className: "export-excel-btn",
                  onClick: O,
                  children: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432 Excel"
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(AddPaymentModal, {
          isOpen: h,
          onClose: () => {
            g(false), m({
              ...emptyForm$2
            }), A("internal");
          },
          newItem: p,
          setNewItem: m,
          onSave: D,
          fields: fields$1,
          paymentType: v,
          setPaymentType: A
        }),
        d ? jsxRuntimeExports.jsx("div", {
          style: {
            padding: "16px"
          },
          children: jsxRuntimeExports.jsx(Spinner, {
            center: true,
            label: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439"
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
                  children: fields$1.map(({ key: Y, label: te }) => jsxRuntimeExports.jsxs("th", {
                    onClick: () => C(Y),
                    className: "sortable-header",
                    children: [
                      te,
                      jsxRuntimeExports.jsx(SortIcon, {
                        sortConfig: _,
                        sortKey: Y
                      })
                    ]
                  }, Y))
                })
              }),
              jsxRuntimeExports.jsx("tbody", {
                children: Array.isArray(S) && S.length > 0 ? S.map((Y) => jsxRuntimeExports.jsx("tr", {
                  children: fields$1.map((te) => jsxRuntimeExports.jsx("td", {
                    children: q(Y[te.key], te.type, te.key)
                  }, te.key))
                }, Y.id)) : jsxRuntimeExports.jsx("tr", {
                  children: jsxRuntimeExports.jsx("td", {
                    colSpan: fields$1.length,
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
