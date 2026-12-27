// Recovered from the production release. Shared dependencies are bound once.
export default function bindQRRewardsWorkspace({
  QRRewardLimits,
  QRRewardPayouts,
  QRRewardSettings,
  Tabs,
  Typography,
  jsxRuntimeExports,
  useAppearanceStore,
  useLocation,
  useNavigate
}) {
  return function QRRewardsWorkspace() {
    const i = useAppearanceStore((p) => p.style === "neumorphic"), u = useNavigate(), { pathname: d } = useLocation(), f = i && d.endsWith("/limits") ? "limits" : d.endsWith("/settings") ? "settings" : "payouts";
    return jsxRuntimeExports.jsxs("section", {
      style: {
        padding: 24,
        maxWidth: 1900,
        margin: "0 auto"
      },
      children: [
        jsxRuntimeExports.jsx(Typography.Title, {
          level: 2,
          children: "\u041A\u0435\u0448\u0431\u044D\u043A \u043F\u043E QR"
        }),
        jsxRuntimeExports.jsx(Tabs, {
          activeKey: f,
          onChange: (p) => u(p === "payouts" ? "/cashback/qr-list" : `/cashback/qr-list/${p}`),
          items: [
            {
              key: "settings",
              label: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A\u0435\u0448\u0431\u0435\u043A\u0430"
            },
            {
              key: "payouts",
              label: "\u0412\u044B\u043F\u043B\u0430\u0442\u0430 \u043A\u0435\u0448\u0431\u0435\u043A\u0430"
            },
            ...i ? [
              {
                key: "limits",
                label: "\u041B\u0438\u043C\u0438\u0442\u044B \u043D\u0430 \u0432\u044B\u043F\u043B\u0430\u0442\u0443"
              }
            ] : []
          ]
        }),
        f === "limits" ? jsxRuntimeExports.jsx(QRRewardLimits, {}) : f === "settings" ? jsxRuntimeExports.jsx(QRRewardSettings, {}) : jsxRuntimeExports.jsx(QRRewardPayouts, {})
      ]
    });
  };
}
