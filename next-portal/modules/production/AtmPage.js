// Recovered from the production release. Shared dependencies are bound once.
export default function bindAtmPage({
  AtmMap,
  AtmStickyTable,
  fetchATM$1,
  jsxRuntimeExports,
  reactExports
}) {
  return function AtmPage() {
    const [i, u] = reactExports.useState([]), [d, f] = reactExports.useState(true), [p, m] = reactExports.useState(null);
    return reactExports.useEffect(() => {
      (async () => {
        try {
          f(true);
          const g = await fetchATM$1();
          u(g), m(null);
        } catch (g) {
          m(g.message || "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445"), console.error("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u043E\u0432:", g);
        } finally {
          f(false);
        }
      })();
    }, []), p ? jsxRuntimeExports.jsx("div", {
      className: "dashboard-container",
      children: jsxRuntimeExports.jsx("div", {
        className: "block_info_prems content-page",
        align: "center",
        children: jsxRuntimeExports.jsxs("div", {
          className: "error-container",
          children: [
            jsxRuntimeExports.jsxs("div", {
              className: "error-message",
              children: [
                "\u0412\u043E\u0437\u043D\u0438\u043A\u043B\u0430 \u043D\u0435\u043F\u0440\u0435\u0434\u0432\u0438\u0434\u0435\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430: ",
                p
              ]
            }),
            jsxRuntimeExports.jsx("button", {
              onClick: () => window.location.reload(),
              className: "retry-button",
              children: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043F\u044B\u0442\u043A\u0443"
            })
          ]
        })
      })
    }) : jsxRuntimeExports.jsx("div", {
      className: "dashboard-container",
      children: jsxRuntimeExports.jsx("div", {
        className: "block_info_prems content-page",
        align: "center",
        children: jsxRuntimeExports.jsxs("div", {
          className: "flex flex-col gap-8 w-[95%] mx-auto ",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "mt-5",
              children: jsxRuntimeExports.jsx(AtmMap, {
                bankomats: i
              })
            }),
            jsxRuntimeExports.jsx("div", {
              children: jsxRuntimeExports.jsx(AtmStickyTable, {})
            })
          ]
        })
      })
    });
  };
}
