// Recovered from the production release. Shared dependencies are bound once.
export default function bindSettingsPage({
  AppearanceControls,
  Settings2,
  jsxRuntimeExports
}) {
  return function SettingsPage() {
    return jsxRuntimeExports.jsxs("div", {
      className: "settings-page content-page",
      children: [
        jsxRuntimeExports.jsxs("header", {
          className: "settings-page__header",
          children: [
            jsxRuntimeExports.jsx("div", {
              className: "settings-page__heading-icon",
              children: jsxRuntimeExports.jsx(Settings2, {
                size: 24
              })
            }),
            jsxRuntimeExports.jsxs("div", {
              children: [
                jsxRuntimeExports.jsx("h1", {
                  children: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430"
                }),
                jsxRuntimeExports.jsx("p", {
                  children: "\u0412\u0430\u0448\u0435 \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E. \u0422\u0435\u043C\u0430, \u0446\u0432\u0435\u0442 \u0438 \u0434\u0435\u0442\u0430\u043B\u0438 \u2014 \u0442\u0430\u043A, \u043A\u0430\u043A \u0443\u0434\u043E\u0431\u043D\u043E \u0432\u0430\u043C."
                })
              ]
            })
          ]
        }),
        jsxRuntimeExports.jsx(AppearanceControls, {})
      ]
    });
  };
}
