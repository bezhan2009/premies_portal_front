// Recovered from the production release. Shared dependencies are bound once.
export default function bindCheckout({
  AlertMessage,
  CheckoutTable,
  FaArrowLeft,
  TransactionsChart,
  fetchTransactionsByATM,
  jsxRuntimeExports,
  reactExports,
  useNavigate,
  useParams,
  useSearchParams
}) {
  return function Checkout() {
    const { id: i } = useParams(), [u] = useSearchParams(), d = useNavigate(), [f, p] = reactExports.useState([]), [m, h] = reactExports.useState(true), [g, v] = reactExports.useState(null), [A, b] = reactExports.useState(null), E = u.get("from"), j = u.get("to"), w = () => {
      d(-1);
    }, S = (C, _ = "success") => {
      b({
        message: C,
        type: _
      }), setTimeout(() => b(null), 3500);
    };
    return reactExports.useEffect(() => {
      (async () => {
        if (!i || !E || !j) {
          v("\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B: ID \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u0430, \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0438\u043B\u0438 \u0434\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F"), h(false);
          return;
        }
        try {
          h(true);
          const _ = await fetchTransactionsByATM(i, E, j);
          p(_), v(null), S(`\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E ${_.length} \u0437\u0430\u043F\u0438\u0441\u0435\u0439`, "success");
        } catch (_) {
          v(_.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439"), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439:", _), S(`\u041E\u0448\u0438\u0431\u043A\u0430: ${_.message}`, "error");
        } finally {
          h(false);
        }
      })();
    }, [
      i,
      E,
      j
    ]), g ? jsxRuntimeExports.jsx("div", {
      className: "content-page",
      children: jsxRuntimeExports.jsxs("div", {
        className: "block_info_prems content-page",
        align: "center",
        children: [
          jsxRuntimeExports.jsx("button", {
            className: "back-button",
            onClick: w,
            "aria-label": "\u041D\u0430\u0437\u0430\u0434",
            title: "\u041D\u0430\u0437\u0430\u0434",
            children: jsxRuntimeExports.jsx(FaArrowLeft, {})
          }),
          jsxRuntimeExports.jsxs("div", {
            className: "error-container",
            children: [
              jsxRuntimeExports.jsxs("div", {
                className: "error-message",
                children: [
                  "\u041E\u0448\u0438\u0431\u043A\u0430: ",
                  g
                ]
              }),
              jsxRuntimeExports.jsx("button", {
                onClick: () => window.location.reload(),
                className: "retry-button",
                children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043F\u044B\u0442\u043A\u0443"
              })
            ]
          })
        ]
      })
    }) : jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
      children: [
        jsxRuntimeExports.jsx("div", {
          className: "content-page",
          children: jsxRuntimeExports.jsxs("div", {
            className: "block_info_prems",
            align: "center",
            style: {
              position: "relative"
            },
            children: [
              jsxRuntimeExports.jsx("button", {
                className: "back-button",
                onClick: w,
                "aria-label": "\u041D\u0430\u0437\u0430\u0434",
                title: "\u041D\u0430\u0437\u0430\u0434",
                children: jsxRuntimeExports.jsx(FaArrowLeft, {})
              }),
              jsxRuntimeExports.jsxs("div", {
                className: "flex flex-col gap-10 p-4",
                children: [
                  jsxRuntimeExports.jsx("div", {
                    className: "mt-5",
                    children: jsxRuntimeExports.jsx(TransactionsChart, {
                      transactions: f
                    })
                  }),
                  jsxRuntimeExports.jsx("div", {
                    children: jsxRuntimeExports.jsx(CheckoutTable, {
                      transactions: f
                    })
                  })
                ]
              })
            ]
          })
        }),
        A && jsxRuntimeExports.jsx(AlertMessage, {
          message: A.message,
          type: A.type,
          onClose: () => b(null)
        })
      ]
    });
  };
}
