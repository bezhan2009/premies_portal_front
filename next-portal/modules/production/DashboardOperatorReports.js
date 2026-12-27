import {Reports} from '../../client/extensions';
// Recovered from the production release. Shared dependencies are bound once.
export default function bindDashboardOperatorReports({
  jsxRuntimeExports
}) {
  return function DashboardOperatorReports() { return jsxRuntimeExports.jsx(Reports, {}); };
}
