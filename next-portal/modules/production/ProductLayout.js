// Recovered from the production release. Shared dependencies are bound once.
export default function bindProductLayout({
  Content,
  Layout,
  Outlet,
  jsxRuntimeExports,
  useLocation
}) {
  return () => {
    const i = useLocation();
    return ((d) => d.includes("cards") ? "product_cards" : d.includes("credits") ? "product_credits" : d.includes("accounts") ? "product_accounts" : d.includes("deposits") ? "product_deposits" : d.includes("transfers") ? "product_transfers" : "products")(i.pathname), jsxRuntimeExports.jsx("div", {
      className: "applications-list product-bank-page content-page",
      children: jsxRuntimeExports.jsx(Layout, {
        style: {
          background: "transparent",
          minHeight: "auto"
        },
        children: jsxRuntimeExports.jsx(Content, {
          style: {
            padding: "0 24px 24px",
            background: "#ffffff",
            borderRadius: 20,
            boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
            overflow: "initial"
          },
          children: jsxRuntimeExports.jsx(Outlet, {})
        })
      })
    });
  };
}
