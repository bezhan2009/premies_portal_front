// Recovered from the production release. Shared dependencies are bound once.
export default function bindGroupsPage({
  Navigate,
  jsxRuntimeExports
}) {
  return function GroupsPage() {
    return jsxRuntimeExports.jsx(Navigate, {
      to: "/feedback?tab=groups",
      replace: true
    });
  };
}
