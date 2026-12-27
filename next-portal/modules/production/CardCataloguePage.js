// Recovered from the production release. Shared dependencies are bound once.
export default function bindCardCataloguePage({
  CardCatalogueView,
  cardOpeningPath,
  jsxRuntimeExports,
  useCardCatalogue,
  useNavigate
}) {
  return function CardCataloguePage() {
    const i = useCardCatalogue(), u = useNavigate();
    return jsxRuntimeExports.jsx(CardCatalogueView, {
      ...i,
      onOpenCard: (d) => u(cardOpeningPath(d))
    });
  };
}
