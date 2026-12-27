// Recovered from the production release. Shared dependencies are bound once.
export default function bindBankCataloguePage({
  BankCatalogueView,
  jsxRuntimeExports,
  useBankCatalogue
}) {
  return function BankCataloguePage({ kind: i, canEdit: u = true, onOpenCalculator: d }) {
    const f = useBankCatalogue(i);
    return jsxRuntimeExports.jsx(BankCatalogueView, {
      kind: i,
      ...f,
      canEdit: u,
      onOpenCalculator: d
    }, i);
  };
}
