// Recovered from the production release. Shared dependencies are bound once.
export default function bindProxyPayPage({
  DailyProxyFXBatches,
  DailyProxyFXJobControl20261204,
  ProxyPayManualJournal,
  Tabs,
  TransferLedger,
  jsxRuntimeExports,
  reactExports
}) {
  return function ProxyPayPage() {
    const [journalTab, setJournalTab] = reactExports.useState('transfers');
    const [reconciliationRequest, setReconciliationRequest] = reactExports.useState(null);
    reactExports.useEffect(() => {
      const open = event => {
        const detail = event.detail;
        if (!detail || !['unknown-kr', 'unknown-payments'].includes(detail.filter)) return;
        const scope = detail.scope;
        if (!scope || (scope.all_time !== true && (!/^\d{4}-\d{2}-\d{2}$/.test(scope.from || '') || !/^\d{4}-\d{2}-\d{2}$/.test(scope.to || '') || scope.from > scope.to))) return;
        setReconciliationRequest(previous => ({id: (previous?.id || 0) + 1, filter: detail.filter,
          scope: scope.all_time === true ? {all_time: true} : {all_time: false, from: scope.from, to: scope.to}}));
        setJournalTab('journal');
      };
      window.addEventListener('proxy-reconciliation-open-journal', open);
      return () => window.removeEventListener('proxy-reconciliation-open-journal', open);
    }, []);
    return reactExports.createElement(reactExports.Fragment,null,reactExports.createElement(DailyProxyFXJobControl20261204),reactExports.createElement(DailyProxyFXBatches),jsxRuntimeExports.jsx(Tabs, {
      activeKey: journalTab,
      onChange: setJournalTab,
      items: [
        {
          key: "transfers",
          label: "\u041F\u0435\u0440\u0435\u0432\u043E\u0434\u044B P2P",
          children: jsxRuntimeExports.jsx(TransferLedger, {})
        },
        {
          key: "journal",
          label: "\u0416\u0443\u0440\u043D\u0430\u043B \u043F\u0440\u043E\u0432\u043E\u0434\u043E\u043A",
          children: jsxRuntimeExports.jsx(ProxyPayManualJournal, {reconciliationRequest})
        }
      ]
    }));
  };
}
