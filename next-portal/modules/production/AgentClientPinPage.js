// Recovered from the production release. Shared dependencies are bound once.
export default function bindAgentClientPinPage({
  AgentClientPinManagement,
  PinHistory,
  Tabs,
  jsxRuntimeExports,
  reactExports
}) {
  return function AgentClientPinPage() {
    const [i, u] = reactExports.useState("pins"), [d, f] = reactExports.useState(0);
    return jsxRuntimeExports.jsx(Tabs, {
      activeKey: i,
      onChange: u,
      items: [
        {
          key: "pins",
          label: "PIN-\u043A\u043E\u0434\u044B",
          children: jsxRuntimeExports.jsx(AgentClientPinManagement, {
            onPinsChanged: () => f((p) => p + 1)
          })
        },
        {
          key: "history",
          label: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0438\u043D\u043E\u0432",
          children: jsxRuntimeExports.jsx(PinHistory, {
            active: i === "history",
            revision: d
          })
        }
      ]
    });
  };
}
