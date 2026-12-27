// Recovered from the production release. Shared dependencies are bound once.
export default function bindQRMerchants({
  MerchantAdminPanel,
  jsxRuntimeExports
}) {
  return function QRMerchants() {
    return jsxRuntimeExports.jsx("section", {
      className: "content-page qr-merchants-page",
      children: jsxRuntimeExports.jsx(MerchantAdminPanel, {})
    });
  };
}
