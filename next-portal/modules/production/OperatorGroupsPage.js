// Recovered from the production release. Shared dependencies are bound once.
export default function bindOperatorGroupsPage({
  Navigate,
  jsxRuntimeExports
}) {
  return function OperatorGroupsPage() {
    return jsxRuntimeExports.jsx(Navigate, {
      to: "/operator/feedback?tab=groups",
      replace: true
    });
  };
}
