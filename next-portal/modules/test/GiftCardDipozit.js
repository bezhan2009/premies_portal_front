// Recovered from the test release. Shared dependencies are bound once.
export default function bindGiftCardDipozit({
  CheckBox,
  Input,
  Select,
  Spinner,
  apiClientApplicationDipozit,
  depositCurrency,
  jsxRuntimeExports,
  reactExports,
  save,
  useFormStore,
  useNavigate,
  useParams
}) {
  return function GiftCardDipozit({ edit: i = false }) {
    const [u, d] = reactExports.useState(false), { data: f, errors: p, setData: m, validate: h, setDataMore: g } = useFormStore(), v = useNavigate(), { id: A } = useParams(), b = {
      client_code: {
        required: true
      },
      is_capitalize: {
        required: true
      },
      accrued_account: {
        required: true
      }
    }, E = async () => {
      if (h(b)) try {
        if (i) {
          const C = await apiClientApplicationDipozit.put(`deposits/${A}`, {
            ...f,
            deposit_term_month: +(f == null ? void 0 : f.deposit_term_month),
            sum_of_deposit: +(f == null ? void 0 : f.sum_of_deposit)
          });
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", C), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!"), v(0);
        } else {
          const C = await apiClientApplicationDipozit.post("deposits", {
            ...f,
            deposit_term_month: +(f == null ? void 0 : f.deposit_term_month),
            sum_of_deposit: +(f == null ? void 0 : f.sum_of_deposit)
          });
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", C), v(0), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!");
        }
      } catch (S) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438:", S), alert("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0434\u0430\u043D\u043D\u044B\u0445");
      }
    }, j = async () => {
      if (i) try {
        d(true), console.log("edit id", A);
        const S = (await apiClientApplicationDipozit(`/deposits/${A}`)).data;
        g({
          ...S
        });
      } catch (w) {
        console.error(w);
      } finally {
        d(false);
      }
    };
    return console.log("data", f), reactExports.useEffect(() => {
      j();
    }, []), jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsx("div", {
        className: "gift-card content-page",
        children: u ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsxs("main", {
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "content-form",
              children: [
                jsxRuntimeExports.jsx(Input, {
                  className: "div1",
                  placeholder: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                  onChange: (w) => m("client_code", w),
                  value: f == null ? void 0 : f.client_code,
                  error: p,
                  id: "client_code"
                }),
                jsxRuntimeExports.jsx(CheckBox, {
                  yes: "\u0414\u0430",
                  no: "\u041D\u0435\u0442",
                  className: "div2 form-check-box",
                  title: "\u041A\u0430\u043F\u0438\u0442\u0430\u043B",
                  value: f.is_capitalize,
                  onChange: (w) => m("is_capitalize", w)
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div3",
                  placeholder: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
                  onChange: (w) => m("type_of_deposit", w),
                  value: f == null ? void 0 : f.type_of_deposit,
                  error: p,
                  id: "type_of_deposit"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div4",
                  placeholder: "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                  onChange: (w) => m("withdraw_account", w),
                  value: f == null ? void 0 : f.withdraw_account,
                  error: p,
                  id: "withdraw_account"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div5",
                  placeholder: "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                  onChange: (w) => m("accrued_account", w),
                  value: f == null ? void 0 : f.accrued_account,
                  error: p,
                  id: "accrued_account"
                }),
                " ",
                jsxRuntimeExports.jsx(Input, {
                  className: "div6",
                  placeholder: "\u041C\u0435\u0441\u044F\u0446\u044B",
                  onChange: (w) => m("deposit_term_month", w),
                  value: f == null ? void 0 : f.deposit_term_month,
                  error: p,
                  id: "deposit_term_month"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div7",
                  placeholder: "\u0421\u0443\u043C\u043C\u0430",
                  onChange: (w) => m("sum_of_deposit", w),
                  value: f == null ? void 0 : f.sum_of_deposit,
                  error: p,
                  id: "sum_of_deposit"
                }),
                jsxRuntimeExports.jsx(Select, {
                  className: "div8",
                  id: "deposit_currency",
                  value: f == null ? void 0 : f.deposit_currency,
                  onChange: (w) => m("deposit_currency", w),
                  options: depositCurrency,
                  error: p
                })
              ]
            }),
            jsxRuntimeExports.jsx("footer", {
              children: jsxRuntimeExports.jsxs("button", {
                onClick: () => E(),
                children: [
                  jsxRuntimeExports.jsx("img", {
                    src: save,
                    alt: ""
                  }),
                  jsxRuntimeExports.jsx("span", {
                    children: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
                  })
                ]
              })
            })
          ]
        })
      })
    });
  };
}
