// Recovered from the production release. Shared dependencies are bound once.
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
  useAppearanceStore,
  useFormStore,
  useNavigate,
  useParams
}) {
  return function GiftCardDipozit({ edit: i = false }) {
    const u = useAppearanceStore((S) => S.style === "neumorphic"), [d, f] = reactExports.useState(false), { data: p, errors: m, setData: h, validate: g, setDataMore: v } = useFormStore(), A = useNavigate(), { id: b } = useParams(), E = {
      client_code: {
        required: true
      },
      is_capitalize: {
        required: true
      },
      accrued_account: {
        required: true
      }
    }, j = async () => {
      if (g(E)) try {
        if (i) {
          const _ = await apiClientApplicationDipozit.put(`deposits/${b}`, {
            ...p,
            deposit_term_month: +(p == null ? void 0 : p.deposit_term_month),
            sum_of_deposit: +(p == null ? void 0 : p.sum_of_deposit)
          });
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", _), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!"), A(0);
        } else {
          const _ = await apiClientApplicationDipozit.post("deposits", {
            ...p,
            deposit_term_month: +(p == null ? void 0 : p.deposit_term_month),
            sum_of_deposit: +(p == null ? void 0 : p.sum_of_deposit)
          });
          console.log("\u0423\u0441\u043F\u0435\u0448\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E:", _), A(0), alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B!");
        }
      } catch (C) {
        console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438:", C), alert("\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0434\u0430\u043D\u043D\u044B\u0445");
      }
    }, w = async () => {
      if (i) try {
        f(true), console.log("edit id", b);
        const C = (await apiClientApplicationDipozit(`/deposits/${b}`)).data;
        v({
          ...C
        });
      } catch (S) {
        console.error(S);
      } finally {
        f(false);
      }
    };
    return console.log("data", p), reactExports.useEffect(() => {
      w();
    }, []), jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: jsxRuntimeExports.jsx("div", {
        className: "gift-card content-page daily-deposit-form",
        children: d ? jsxRuntimeExports.jsx(Spinner, {}) : jsxRuntimeExports.jsxs("main", {
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "content-form",
              children: [
                jsxRuntimeExports.jsx(Input, {
                  className: "div1",
                  placeholder: "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
                  title: u ? "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430" : void 0,
                  onChange: (S) => h("client_code", S),
                  value: p == null ? void 0 : p.client_code,
                  error: m,
                  id: "client_code"
                }),
                jsxRuntimeExports.jsx(CheckBox, {
                  yes: "\u0414\u0430",
                  no: "\u041D\u0435\u0442",
                  className: "div2 form-check-box",
                  title: "\u041A\u0430\u043F\u0438\u0442\u0430\u043B",
                  value: p.is_capitalize,
                  onChange: (S) => h("is_capitalize", S)
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div3",
                  placeholder: "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430",
                  title: u ? "\u0422\u0438\u043F \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430" : void 0,
                  onChange: (S) => h("type_of_deposit", S),
                  value: p == null ? void 0 : p.type_of_deposit,
                  error: m,
                  id: "type_of_deposit"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div4",
                  placeholder: "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                  title: u ? "\u0412\u044B\u0432\u043E\u0434\u043D\u044B\u0439 \u0441\u0447\u0435\u0442" : void 0,
                  onChange: (S) => h("withdraw_account", S),
                  value: p == null ? void 0 : p.withdraw_account,
                  error: m,
                  id: "withdraw_account"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div5",
                  placeholder: "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442",
                  title: u ? "\u041D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0435\u0442" : void 0,
                  onChange: (S) => h("accrued_account", S),
                  value: p == null ? void 0 : p.accrued_account,
                  error: m,
                  id: "accrued_account"
                }),
                " ",
                jsxRuntimeExports.jsx(Input, {
                  className: "div6",
                  placeholder: "\u041C\u0435\u0441\u044F\u0446\u044B",
                  title: u ? "\u0421\u0440\u043E\u043A, \u043C\u0435\u0441\u044F\u0446\u0435\u0432" : void 0,
                  onChange: (S) => h("deposit_term_month", S),
                  value: p == null ? void 0 : p.deposit_term_month,
                  error: m,
                  id: "deposit_term_month"
                }),
                jsxRuntimeExports.jsx(Input, {
                  className: "div7",
                  placeholder: "\u0421\u0443\u043C\u043C\u0430",
                  title: u ? "\u0421\u0443\u043C\u043C\u0430" : void 0,
                  onChange: (S) => h("sum_of_deposit", S),
                  value: p == null ? void 0 : p.sum_of_deposit,
                  error: m,
                  id: "sum_of_deposit"
                }),
                jsxRuntimeExports.jsx(Select, {
                  className: "div8",
                  id: "deposit_currency",
                  value: p == null ? void 0 : p.deposit_currency,
                  onChange: (S) => h("deposit_currency", S),
                  options: depositCurrency,
                  error: m
                })
              ]
            }),
            jsxRuntimeExports.jsx("footer", {
              children: jsxRuntimeExports.jsxs("button", {
                onClick: () => j(),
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
